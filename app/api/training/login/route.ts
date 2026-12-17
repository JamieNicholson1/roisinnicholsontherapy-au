import { NextResponse } from "next/server"
import { training } from "@/lib/training-config"
import {
  accessCookieOptions,
  findPaidCustomer,
  getStripe,
  normaliseEmail,
  signAccessToken,
  verifyPassword,
} from "@/lib/training"

export const runtime = "nodejs"

export async function POST(request: Request) {
  if (!getStripe() || !process.env.TRAINING_LINK_SECRET) {
    return NextResponse.json(
      { error: "Sign-in is not available just yet. Please email me and I will help." },
      { status: 503 }
    )
  }

  let body: { email?: unknown; password?: unknown }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Enter the email you paid with, and your password." }, { status: 400 })
  }

  const email = normaliseEmail(body.email)
  const password = typeof body.password === "string" ? body.password : ""
  if (!email || password.length < 8) {
    return NextResponse.json({ error: "Enter the email you paid with, and your password." }, { status: 400 })
  }

  try {
    const customer = await findPaidCustomer(email)
    const hash = customer?.metadata?.cpd_pw
    const matches = hash ? await verifyPassword(password, hash) : false
    if (!customer || !matches) {
      return NextResponse.json(
        { error: "That email and password do not match a purchase." },
        { status: 401 }
      )
    }
  } catch (error) {
    console.error("Training sign-in failed", error)
    return NextResponse.json({ error: "Sign-in did not work just now. Please try again." }, { status: 502 })
  }

  const response = NextResponse.json({ ok: true, url: training.watchPath })
  const cookie = accessCookieOptions()
  response.cookies.set(cookie.name, signAccessToken(email), {
    httpOnly: cookie.httpOnly,
    secure: cookie.secure,
    sameSite: cookie.sameSite,
    path: cookie.path,
    maxAge: cookie.maxAge,
  })
  return response
}
