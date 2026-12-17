import { NextResponse } from "next/server"
import { training } from "@/lib/training-config"
import {
  getStripe,
  hasTrainingPurchase,
  normaliseEmail,
  resetEmailText,
  sendTrainingEmail,
  signAccessToken,
} from "@/lib/training"

export const runtime = "nodejs"

export async function POST(request: Request) {
  if (!getStripe() || !process.env.TRAINING_LINK_SECRET || !process.env.RESEND_API_KEY) {
    return NextResponse.json(
      { error: "Watch links are not available just yet. Please email me and I will help." },
      { status: 503 }
    )
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Please enter the email you paid with." }, { status: 400 })
  }

  const email = normaliseEmail(
    body && typeof body === "object" && "email" in body ? (body as { email?: unknown }).email : null
  )
  if (!email) {
    return NextResponse.json({ error: "Please enter the email you paid with." }, { status: 400 })
  }

  try {
    const purchased = await hasTrainingPurchase(email)
    if (purchased) {
      const sent = await sendTrainingEmail(
        email,
        "Choose a new password — Working with Baby Loss",
        resetEmailText(signAccessToken(email, "reset"))
      )
      if (!sent) {
        return NextResponse.json(
          { error: "I could not send the email just now. Please try again in a few minutes." },
          { status: 502 }
        )
      }
    }
  } catch (error) {
    console.error("Training access link failed", error)
    return NextResponse.json(
      { error: "I could not send the email just now. Please try again in a few minutes." },
      { status: 502 }
    )
  }

  return NextResponse.json({
    ok: true,
    message:
      "If this address has a purchase, a password link is on its way. It is only for choosing a password, and it lasts one hour.",
  })
}
