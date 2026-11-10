import { NextResponse } from "next/server"
import crypto from "crypto"

const META_PIXEL_ID = "28377680295215785"

const ALLOWED_COUNTRIES = ["Australia", "New Zealand"]
const AU_STATES = ["WA", "NT", "SA", "QLD", "NSW", "ACT", "VIC", "TAS"]

// Roisin's Mailchimp flows key off these exact tag names
const SUPPORT_TAGS: Record<string, string> = {
  perinatal: "babyloss",
  general: "general grief",
}

/**
 * Server-side Meta Conversions API Lead event. Fire-and-forget: activates
 * only when META_CAPI_TOKEN is set in the environment, and never affects the
 * signup outcome. eventId matches the browser pixel event for deduplication.
 */
async function sendMetaLeadEvent(params: {
  email: string
  phone: string
  eventId: string
  request: Request
}) {
  const token = process.env.META_CAPI_TOKEN
  if (!token) return

  const sha256 = (v: string) =>
    crypto.createHash("sha256").update(v).digest("hex")

  const normalisedPhone = params.phone.replace(/[^0-9]/g, "")

  try {
    const res = await fetch(
      `https://graph.facebook.com/v21.0/${META_PIXEL_ID}/events?access_token=${token}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          data: [
            {
              event_name: "Lead",
              event_time: Math.floor(Date.now() / 1000),
              event_id: params.eventId,
              action_source: "website",
              event_source_url: "https://www.roisinnicholsontherapy.com.au",
              user_data: {
                em: [sha256(params.email.trim().toLowerCase())],
                ph: normalisedPhone ? [sha256(normalisedPhone)] : undefined,
                client_user_agent:
                  params.request.headers.get("user-agent") ?? undefined,
              },
            },
          ],
        }),
      }
    )
    if (!res.ok) {
      const err = await res.json().catch(() => ({}))
      console.error("Meta CAPI error (signup unaffected):", err)
    }
  } catch (e) {
    console.error("Meta CAPI request failed (signup unaffected):", e)
  }
}

export async function POST(request: Request) {
  try {
    const { firstName, lastName, email, phone, country, state, support, details, eventId } =
      await request.json()

    if (!firstName || !lastName || !email || !phone || !country || !support) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      )
    }

    if (!ALLOWED_COUNTRIES.includes(country)) {
      return NextResponse.json(
        { error: "This waitlist is for clients in Australia and New Zealand." },
        { status: 400 }
      )
    }

    if (country === "Australia" && !AU_STATES.includes(state)) {
      return NextResponse.json(
        { error: "Please select your state." },
        { status: 400 }
      )
    }

    const griefTag = SUPPORT_TAGS[support]
    if (!griefTag) {
      return NextResponse.json(
        { error: "Please choose the type of support you're looking for." },
        { status: 400 }
      )
    }

    if (!email.includes("@")) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      )
    }

    const API_KEY = process.env.MAILCHIMP_API_KEY
    const LIST_ID = process.env.MAILCHIMP_LIST_ID
    const SERVER_PREFIX = process.env.MAILCHIMP_SERVER_PREFIX

    if (!API_KEY || !LIST_ID || !SERVER_PREFIX) {
      console.error("Missing Mailchimp environment variables:", {
        hasApiKey: !!API_KEY,
        hasListId: !!LIST_ID,
        hasServerPrefix: !!SERVER_PREFIX,
      })
      return NextResponse.json(
        { error: "Waitlist is temporarily unavailable. Please try again later." },
        { status: 500 }
      )
    }

    const baseUrl = `https://${SERVER_PREFIX}.api.mailchimp.com/3.0/lists/${LIST_ID}`
    const headers = {
      Authorization: `apikey ${API_KEY}`,
      "Content-Type": "application/json",
    }

    const subscriberHash = crypto
      .createHash("md5")
      .update(email.toLowerCase())
      .digest("hex")

    // Step 1: Add or update the subscriber
    // Only use default Mailchimp merge fields (FNAME, LNAME, PHONE)
    // COUNTRY and INSURANCE are sent as tags instead to avoid merge field errors
    const memberUrl = `${baseUrl}/members/${subscriberHash}`
    const memberBody = {
      email_address: email,
      status_if_new: "subscribed",
      merge_fields: {
        FNAME: firstName,
        LNAME: lastName,
        PHONE: phone,
      },
    }

    console.log("Mailchimp request to:", memberUrl)

    const memberRes = await fetch(memberUrl, {
      method: "PUT",
      headers,
      body: JSON.stringify(memberBody),
    })

    const memberData = await memberRes.json()

    if (!memberRes.ok) {
      console.error("Mailchimp member error:", {
        status: memberRes.status,
        title: memberData.title,
        detail: memberData.detail,
        errors: memberData.errors,
      })

      if (memberData.title === "Forgotten Email Not Subscribed") {
        return NextResponse.json(
          {
            error:
              "This email was previously unsubscribed. Please use a different email or contact me directly.",
          },
          { status: 400 }
        )
      }

      if (memberData.title === "Member Exists") {
        // They're already subscribed — treat as success
        return NextResponse.json({
          success: true,
          alreadySubscribed: true,
        })
      }

      // If merge fields caused the error, retry without them
      if (memberData.detail?.includes("merge") || memberData.errors?.length) {
        console.log("Retrying without merge fields...")
        const retryRes = await fetch(memberUrl, {
          method: "PUT",
          headers,
          body: JSON.stringify({
            email_address: email,
            status_if_new: "subscribed",
            merge_fields: {
              FNAME: firstName,
              LNAME: lastName,
            },
          }),
        })

        const retryData = await retryRes.json()

        if (!retryRes.ok) {
          console.error("Mailchimp retry error:", retryData)
          return NextResponse.json(
            { error: "Something went wrong. Please try again." },
            { status: 500 }
          )
        }
      } else {
        return NextResponse.json(
          { error: "Something went wrong. Please try again." },
          { status: 500 }
        )
      }
    }

    const alreadySubscribed =
      memberData.status === "subscribed" && memberRes.status === 200

    // Step 2: Add tags — source site + "waitlist" + country + state + grief type
    // "source:au-site" distinguishes AU signups from UK-site signups in the shared audience
    const tags: { name: string; status: string }[] = [
      { name: "source:au-site", status: "active" },
      { name: "waitlist", status: "active" },
      { name: `country:${country}`, status: "active" },
      { name: griefTag, status: "active" },
    ]
    if (country === "Australia") {
      tags.push({ name: `state:${state}`, status: "active" })
    }

    try {
      const tagUrl = `${baseUrl}/members/${subscriberHash}/tags`
      const tagRes = await fetch(tagUrl, {
        method: "POST",
        headers,
        body: JSON.stringify({ tags }),
      })

      if (!tagRes.ok) {
        const tagData = await tagRes.json()
        console.error("Mailchimp tag error (subscriber still added):", tagData)
        // Don't fail the whole request — subscriber was already added
      }
    } catch (tagError) {
      console.error("Tag request failed (subscriber still added):", tagError)
      // Don't fail the whole request — subscriber was already added
    }

    // Step 3: Save the free-text answer as a note on the contact
    const note = typeof details === "string" ? details.trim().slice(0, 2000) : ""
    if (note) {
      try {
        const noteRes = await fetch(`${baseUrl}/members/${subscriberHash}/notes`, {
          method: "POST",
          headers,
          body: JSON.stringify({ note: `Waitlist — what support they're looking for:\n${note}` }),
        })
        if (!noteRes.ok) {
          console.error("Mailchimp note error (subscriber still added):", await noteRes.json())
        }
      } catch (noteError) {
        console.error("Note request failed (subscriber still added):", noteError)
      }
    }

    // Server-side Meta Lead event (no-op until META_CAPI_TOKEN is configured)
    await sendMetaLeadEvent({
      email,
      phone,
      eventId: typeof eventId === "string" && eventId ? eventId : crypto.randomUUID(),
      request,
    })

    return NextResponse.json({
      success: true,
      alreadySubscribed,
    })
  } catch (error) {
    console.error("Waitlist API error:", error)
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    )
  }
}
