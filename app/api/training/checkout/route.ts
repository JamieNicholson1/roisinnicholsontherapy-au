import { NextResponse } from "next/server"
import { siteConfig } from "@/lib/constants"
import { training } from "@/lib/training-config"
import { getStripe, trainingReadyToSell, trainingSaleBlocker } from "@/lib/training"

export const runtime = "nodejs"

export async function POST() {
  if (!trainingReadyToSell()) {
    return NextResponse.json(
      {
        error: "This training is not on sale just yet. Please email me and I will help.",
        missing: trainingSaleBlocker(),
      },
      { status: 503 }
    )
  }

  const stripe = getStripe()
  if (!stripe) {
    return NextResponse.json(
      { error: "This training is not on sale just yet. Please email me and I will help." },
      { status: 503 }
    )
  }

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_creation: "always",
      billing_address_collection: "auto",
      success_url: `${siteConfig.url}/api/training/enter?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteConfig.url}${training.path}`,
      metadata: { product: training.productId },
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "aud",
            unit_amount: training.priceAudCents,
            product_data: {
              name: training.title,
              description:
                "A 70-minute training for therapists. Watch in your own time. Includes a certificate of attendance.",
            },
          },
        },
      ],
    })

    if (!session.url) {
      return NextResponse.json(
        { error: "The payment page could not be opened. Please try again." },
        { status: 500 }
      )
    }

    return NextResponse.json({ url: session.url })
  } catch (error) {
    const detail = error as { code?: string; type?: string; message?: string }
    console.error("Training checkout failed", detail.type, detail.code, detail.message)
    return NextResponse.json(
      {
        error: "The payment page could not be opened. Please try again.",
        code: detail.code ?? detail.type ?? "unknown",
      },
      { status: 500 }
    )
  }
}
