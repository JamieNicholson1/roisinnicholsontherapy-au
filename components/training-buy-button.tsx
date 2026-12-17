"use client"

import { useState } from "react"
import { training } from "@/lib/training-config"

export function TrainingBuyButton({
  variant = "primary",
  className = "",
}: {
  variant?: "primary" | "light"
  className?: string
}) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function buy() {
    setLoading(true)
    setError("")
    try {
      const res = await fetch("/api/training/checkout", { method: "POST" })
      const data = (await res.json()) as { url?: string; error?: string }
      if (data.url) {
        window.location.href = data.url
        return
      }
      setError(data.error || "The payment page could not be opened. Please try again.")
      setLoading(false)
    } catch {
      setError("The payment page could not be opened. Please try again.")
      setLoading(false)
    }
  }

  const styles =
    variant === "light"
      ? "bg-white text-[#3B3329] hover:bg-white/90"
      : "bg-primary text-primary-foreground hover:bg-primary-dark"

  return (
    <div className={className}>
      <button
        type="button"
        onClick={buy}
        disabled={loading}
        className={`inline-flex items-center justify-center rounded-sm px-10 py-4 font-body text-sm font-semibold transition-all duration-200 hover:shadow-lg disabled:opacity-70 ${styles}`}
      >
        {loading ? "Opening secure payment…" : `Buy the training — ${training.priceLabel}`}
      </button>
      {error ? (
        <p
          className={`font-body text-sm mt-3 ${variant === "light" ? "text-white" : "text-red-700"}`}
          role="alert"
        >
          {error}
        </p>
      ) : null}
    </div>
  )
}
