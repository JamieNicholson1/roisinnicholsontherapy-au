import { NextResponse } from "next/server"
import { training } from "@/lib/training-config"
import {
  accessCookieOptions,
  getStripe,
  signAccessToken,
  verifyAccessToken,
} from "@/lib/training"

export const runtime = "nodejs"

function redirectTo(request: Request, path: string) {
  return NextResponse.redirect(new URL(path, request.url))
}

export async function GET(request: Request) {
  const url = new URL(request.url)
  const token = url.searchParams.get("token")
  const sessionId = url.searchParams.get("session_id")

  let email: string | null = null

  if (token) {
    email = verifyAccessToken(token)
    if (!email) return redirectTo(request, `${training.accessPath}?error=expired`)
  } else if (sessionId) {
    const stripe = getStripe()
    if (!stripe || !sessionId.startsWith("cs_")) {
      return redirectTo(request, training.path)
    }
    try {
      const session = await stripe.checkout.sessions.retrieve(sessionId)
      const paid =
        session.payment_status === "paid" && session.metadata?.product === training.productId
      const sessionEmail = session.customer_details?.email ?? session.customer_email
      if (!paid || !sessionEmail) return redirectTo(request, training.path)
      email = sessionEmail.trim().toLowerCase()
    } catch (error) {
      console.error("Training session check failed", error)
      return redirectTo(request, training.path)
    }
  } else {
    return redirectTo(request, training.accessPath)
  }

  let fresh: string
  try {
    fresh = signAccessToken(email)
  } catch (error) {
    console.error("Training access cookie failed", error)
    return redirectTo(request, training.accessPath)
  }

  const response = redirectTo(
    request,
    sessionId ? `${training.watchPath}?welcome=1` : training.watchPath
  )
  const cookie = accessCookieOptions()
  response.cookies.set(cookie.name, fresh, {
    httpOnly: cookie.httpOnly,
    secure: cookie.secure,
    sameSite: cookie.sameSite,
    path: cookie.path,
    maxAge: cookie.maxAge,
  })
  return response
}
