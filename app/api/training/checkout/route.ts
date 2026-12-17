import { NextResponse } from "next/server"
import { training } from "@/lib/training-config"
import { getStripe, trainingReadyToSell, trainingSaleBlocker } from "@/lib/training"

export const runtime = "nodejs"

function originFrom(request: Request) {
  const url = new URL(request.url)
  const proto = request.headers.get("x-forwarded-proto") ?? url.protocol.replace(":", "")
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? url.host
  return `${proto}://${host}`
}

export async function POST(request: Request) {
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

  const origin = originFrom(request)

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_creation: "always",
      billing_address_collection: "auto",
      success_url: `${origin}/api/training/enter?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}${training.path}`,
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
    console.error("Training checkout failed", error)
    return NextResponse.json(
      { error: "The payment page could not be opened. Please try again." },
      { status: 500 }
    )
  }
}
