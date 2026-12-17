import { NextResponse } from "next/server"
import { training } from "@/lib/training-config"
import { siteConfig } from "@/lib/constants"
import {
  buyerEmailText,
  getStripe,
  ownerEmailText,
  sendTrainingEmail,
} from "@/lib/training"

export const runtime = "nodejs"

export async function POST(request: Request) {
  const stripe = getStripe()
  const secret = process.env.STRIPE_WEBHOOK_SECRET
  if (!stripe || !secret) {
    return NextResponse.json({ error: "Webhook is not configured" }, { status: 500 })
  }

  const signature = request.headers.get("stripe-signature")
  if (!signature) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 })
  }

  const payload = await request.text()
  let event
  try {
    event = stripe.webhooks.constructEvent(payload, signature, secret)
  } catch (error) {
    console.error("Training webhook signature failed", error)
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 })
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object
    if (session.metadata?.product !== training.productId || session.payment_status !== "paid") {
      return NextResponse.json({ received: true })
    }

    const email = (session.customer_details?.email ?? session.customer_email)?.trim().toLowerCase()
    if (!email) return NextResponse.json({ received: true })

    try {
      const sent = await sendTrainingEmail(
        email,
        "Your training is ready — Working with Baby Loss",
        buyerEmailText()
      )
      if (!sent) {
        return NextResponse.json({ error: "Email failed" }, { status: 500 })
      }
      await sendTrainingEmail(
        siteConfig.email,
        "New training purchase — Working with Baby Loss",
        ownerEmailText({ email, name: session.customer_details?.name })
      )
    } catch (error) {
      console.error("Training purchase emails failed", error)
      return NextResponse.json({ error: "Email failed" }, { status: 500 })
    }
  }

  return NextResponse.json({ received: true })
}
