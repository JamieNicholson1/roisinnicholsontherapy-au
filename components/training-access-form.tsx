"use client"

import { useState, type FormEvent } from "react"

export function TrainingAccessForm() {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "sent" | "error">("idle")
  const [message, setMessage] = useState("")

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    setStatus("loading")
    setMessage("")
    try {
      const res = await fetch("/api/training/access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      })
      const data = (await res.json()) as { message?: string; error?: string }
      if (!res.ok) {
        setStatus("error")
        setMessage(data.error || "I could not send the email just now.")
        return
      }
      setStatus("sent")
      setMessage(data.message || "If there is a purchase for this address, an email is on its way.")
    } catch {
      setStatus("error")
      setMessage("I could not send the email just now. Please try again.")
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label htmlFor="reset-email" className="font-body text-sm text-foreground mb-2 block">
          Email address used at checkout
        </label>
        <input
          id="reset-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-sm font-body text-sm bg-card border border-border text-foreground px-4 py-3 outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10"
        />
      </div>
      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex items-center justify-center rounded-sm bg-primary px-8 py-3.5 font-body text-sm font-medium text-primary-foreground hover:bg-primary-dark transition-all duration-200 disabled:opacity-70"
      >
        {status === "loading" ? "Sending…" : "Email me a password link"}
      </button>
      {message ? (
        <p
          className={`font-body text-sm leading-relaxed ${status === "error" ? "text-red-700" : "text-foreground"}`}
          role="status"
        >
          {message}
        </p>
      ) : null}
    </form>
  )
}
