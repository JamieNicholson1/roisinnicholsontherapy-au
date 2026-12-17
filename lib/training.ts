import { createHmac, randomBytes, scrypt, timingSafeEqual } from "crypto"
import { promisify } from "util"
import Stripe from "stripe"
import { siteConfig } from "@/lib/constants"
import { training } from "@/lib/training-config"

const COOKIE = "rnt_cpd"
const SESSION_SECONDS = training.sessionDays * 24 * 60 * 60
const RESET_SECONDS = 60 * 60
const scryptAsync = promisify(scrypt)

export function getStripe() {
  const key = process.env.STRIPE_SECRET_KEY?.trim().replace(/^["']|["']$/g, "")
  if (!key) return null
  return new Stripe(key)
}

function loomEmbed(url: string) {
  const match = url.match(/^https:\/\/www\.loom\.com\/(?:share|embed)\/([\w-]+)/)
  if (!match) return null
  return `https://www.loom.com/embed/${match[1]}?hide_share=true&hideEmbedTopBar=true&hide_title=true&hide_owner=true`
}

export function trainingVideoSrc() {
  const vimeo = process.env.TRAINING_VIMEO_ID?.trim()
  if (vimeo && /^\d+$/.test(vimeo)) {
    return `https://player.vimeo.com/video/${vimeo}?dnt=1&title=0&byline=0&portrait=0`
  }

  const embed = process.env.TRAINING_EMBED_URL?.trim() || training.loomUrl
  const loom = loomEmbed(embed)
  if (loom) return loom
  if (
    /^https:\/\/player\.vimeo\.com\/video\/\d+([?#]|$)/.test(embed) ||
    /^https:\/\/www\.youtube-nocookie\.com\/embed\/[\w-]+([?#]|$)/.test(embed)
  ) {
    return embed
  }
  return null
}

export function trainingSaleBlocker() {
  if (!getStripe()) return "stripe"
  if (!process.env.TRAINING_LINK_SECRET) return "link"
  if (!trainingVideoSrc()) return "video"
  if (!process.env.RESEND_API_KEY) return "resend"
  if (!process.env.TRAINING_EMAIL_FROM) return "from"
  return null
}

export function trainingReadyToSell() {
  return trainingSaleBlocker() === null
}

function emailConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.TRAINING_EMAIL_FROM)
}

function linkSecret() {
  return process.env.TRAINING_LINK_SECRET ?? ""
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex")
  const derived = (await scryptAsync(password, salt, 32)) as Buffer
  return `scrypt$${salt}$${derived.toString("hex")}`
}

export async function verifyPassword(password: string, stored: string) {
  const [scheme, salt, hash] = stored.split("$")
  if (scheme !== "scrypt" || !salt || !hash) return false
  const derived = (await scryptAsync(password, salt, 32)) as Buffer
  const hashBuf = Buffer.from(hash, "hex")
  if (derived.length !== hashBuf.length) return false
  return timingSafeEqual(derived, hashBuf)
}

export function signAccessToken(email: string, purpose: "session" | "reset" = "session") {
  const secret = linkSecret()
  if (!secret) throw new Error("TRAINING_LINK_SECRET is not set")
  const payload = Buffer.from(
    JSON.stringify({
      e: email,
      p: purpose,
      exp: Math.floor(Date.now() / 1000) + (purpose === "reset" ? RESET_SECONDS : SESSION_SECONDS),
    })
  ).toString("base64url")
  const sig = createHmac("sha256", secret).update(payload).digest("base64url")
  return `${payload}.${sig}`
}

export function verifyAccessToken(
  token: string | undefined | null,
  purpose: "session" | "reset" = "session"
) {
  const secret = linkSecret()
  if (!secret || !token) return null
  const dot = token.indexOf(".")
  if (dot <= 0) return null
  const payload = token.slice(0, dot)
  const sig = token.slice(dot + 1)
  const expectedSig = createHmac("sha256", secret).update(payload).digest("base64url")
  const actualBuf = Buffer.from(sig)
  const expectedBuf = Buffer.from(expectedSig)
  if (actualBuf.length !== expectedBuf.length || !timingSafeEqual(actualBuf, expectedBuf)) {
    return null
  }
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString()) as {
      e?: unknown
      p?: unknown
      exp?: unknown
    }
    if (typeof data.e !== "string" || typeof data.exp !== "number") return null
    if (data.p !== purpose) return null
    if (data.exp < Math.floor(Date.now() / 1000)) return null
    return data.e
  } catch {
    return null
  }
}

export function accessCookieOptions() {
  return {
    name: COOKIE,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: SESSION_SECONDS,
  }
}

export function readCookieName() {
  return COOKIE
}

function stripeEmailQuery(email: string) {
  const escaped = email.replace(/\\/g, "\\\\").replace(/'/g, "\\'")
  return `email:'${escaped}'`
}

export function normaliseEmail(value: unknown) {
  if (typeof value !== "string") return null
  const email = value.trim().toLowerCase()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null
  return email
}

export async function findPaidCustomer(email: string) {
  const stripe = getStripe()
  if (!stripe) return null

  const customers = await stripe.customers.search({
    query: stripeEmailQuery(email),
    limit: 5,
  })

  for (const customer of customers.data) {
    const sessions = await stripe.checkout.sessions.list({
      customer: customer.id,
      limit: 20,
    })
    const paid = sessions.data.some(
      (session) =>
        session.payment_status === "paid" && session.metadata?.product === training.productId
    )
    if (paid) return customer
  }

  return null
}

export async function hasTrainingPurchase(email: string) {
  return Boolean(await findPaidCustomer(email))
}

export async function savePassword(email: string, password: string) {
  const stripe = getStripe()
  const customer = await findPaidCustomer(email)
  if (!stripe || !customer) return false
  const hash = await hashPassword(password)
  await stripe.customers.update(customer.id, {
    metadata: { ...customer.metadata, cpd_pw: hash },
  })
  return true
}

export async function sendTrainingEmail(to: string, subject: string, text: string) {
  const key = process.env.RESEND_API_KEY
  const from = process.env.TRAINING_EMAIL_FROM
  if (!key || !from) {
    console.error("Training email is not configured")
    return false
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from, to: [to], subject, text }),
  })

  if (!res.ok) {
    console.error("Training email failed", await res.text())
    return false
  }
  return true
}

export function buyerEmailText() {
  return [
    "Your training is on the website.",
    "",
    "On the device you paid with, open the page below. It will remember you, so you can leave and come back without asking for a new link.",
    "Choose a password on that page. On another phone or computer, sign in with this email address and that password.",
    "",
    `${siteConfig.url}${training.watchPath}`,
    "",
    "The handout and your certificate of attendance are on that page too.",
    "",
    "The recording talks about babies who have died, including my own losses. Pause whenever you need to.",
    "",
    "Róisín",
  ].join("\n")
}

export function resetEmailText(token: string) {
  return [
    "Use this link to choose a new password for Working with Baby Loss.",
    "It lasts one hour, and it only sets the password. It is not the way you watch the training.",
    "",
    `${siteConfig.url}${training.accessPath}?reset=${encodeURIComponent(token)}`,
    "",
    "Róisín",
  ].join("\n")
}

export function ownerEmailText(details: { email: string; name?: string | null }) {
  return [
    "A new Working with Baby Loss training has been paid.",
    "",
    `Name: ${details.name || "—"}`,
    `Email: ${details.email}`,
    `Amount: ${training.priceLabel}`,
    "",
    "Please send their certificate of attendance.",
  ].join("\n")
}
