"use client"

import { useState, type FormEvent } from "react"
import { training } from "@/lib/training-config"

export function TrainingPasswordForm({ resetToken }: { resetToken?: string }) {
  const [password, setPassword] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle")
  const [message, setMessage] = useState("")

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    setStatus("loading")
    setMessage("")
    try {
      const res = await fetch("/api/training/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password, reset: resetToken }),
      })
      const data = (await res.json()) as { url?: string; error?: string }
      if (!res.ok || !data.url) {
        setStatus("error")
        setMessage(data.error || "The password could not be saved.")
        return
      }
      window.location.href = data.url
    } catch {
      setStatus("error")
      setMessage("The password could not be saved. Please try again.")
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label htmlFor="new-password" className="font-body text-sm text-foreground mb-2 block">
          Choose a password
        </label>
        <input
          id="new-password"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-sm font-body text-sm bg-card border border-border text-foreground px-4 py-3 outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10"
        />
        <p className="font-body text-xs text-muted-foreground mt-2">At least 8 characters.</p>
      </div>
      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex items-center justify-center rounded-sm bg-primary px-8 py-3.5 font-body text-sm font-medium text-primary-foreground hover:bg-primary-dark transition-all duration-200 disabled:opacity-70"
      >
        {status === "loading" ? "Saving…" : "Save password"}
      </button>
      {message ? (
        <p className="font-body text-sm leading-relaxed text-red-700" role="alert">
          {message}
        </p>
      ) : null}
      <p className="font-body text-xs text-muted-foreground">
        You only do this once. After that, {training.sessionDays} days on this device, and your password on any other.
      </p>
    </form>
  )
}
