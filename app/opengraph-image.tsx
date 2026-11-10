import { ImageResponse } from "next/og"

export const runtime = "edge"
export const alt = "Roisin Nicholson Therapy — Grief & Perinatal Loss Therapy Australia"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#FAF8F5",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 14,
            backgroundColor: "#6B7F5E",
            display: "flex",
          }}
        />
        <div
          style={{
            fontSize: 30,
            letterSpacing: 8,
            textTransform: "uppercase",
            color: "#6B7F5E",
            marginBottom: 28,
            display: "flex",
          }}
        >
          Grief & Perinatal Loss Therapy Australia
        </div>
        <div
          style={{
            fontSize: 84,
            color: "#3B3329",
            fontWeight: 600,
            display: "flex",
            textAlign: "center",
          }}
        >
          Roisin Nicholson
        </div>
        <div
          style={{
            fontSize: 34,
            color: "#7D7168",
            marginTop: 30,
            maxWidth: 900,
            textAlign: "center",
            display: "flex",
            fontStyle: "italic",
          }}
        >
          A safe space where none of your feelings are too much
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 40,
            fontSize: 26,
            color: "#6B7F5E",
            display: "flex",
          }}
        >
          roisinnicholsontherapy.com.au
        </div>
      </div>
    ),
    { ...size }
  )
}
