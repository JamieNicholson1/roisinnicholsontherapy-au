import { cookies } from "next/headers"
import { NextResponse } from "next/server"
import { training } from "@/lib/training-config"
import {
  accessCookieOptions,
  readCookieName,
  savePassword,
  signAccessToken,
  verifyAccessToken,
} from "@/lib/training"

export const runtime = "nodejs"

function withSession(email: string) {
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

export async function POST(request: Request) {
  if (!process.env.TRAINING_LINK_SECRET || !process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json(
      { error: "Passwords are not available just yet. Please email me and I will help." },
      { status: 503 }
    )
  }

  let body: { password?: unknown; reset?: unknown }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Choose a password of at least 8 characters." }, { status: 400 })
  }

  const password = typeof body.password === "string" ? body.password : ""
  if (password.length < 8 || password.length > 72) {
    return NextResponse.json({ error: "Choose a password of at least 8 characters." }, { status: 400 })
  }

  const reset = typeof body.reset === "string" ? body.reset : ""
  const jar = await cookies()
  const signedIn = verifyAccessToken(jar.get(readCookieName())?.value)
  const email = signedIn ?? verifyAccessToken(reset, "reset")
  if (!email) {
    return NextResponse.json(
      { error: "This page has expired. Sign in, or ask for a password email again." },
      { status: 401 }
    )
  }

  try {
    const saved = await savePassword(email, password)
    if (!saved) {
      return NextResponse.json(
        { error: "I could not find a purchase for this email." },
        { status: 404 }
      )
    }
  } catch (error) {
    console.error("Training password save failed", error)
    return NextResponse.json({ error: "The password could not be saved. Please try again." }, { status: 502 })
  }

  return withSession(email)
}
