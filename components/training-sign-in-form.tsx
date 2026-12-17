"use client"

import { useState, type FormEvent } from "react"
import { training } from "@/lib/training-config"

export function TrainingSignInForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle")
  const [message, setMessage] = useState("")

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    setStatus("loading")
    setMessage("")
    try {
      const res = await fetch("/api/training/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })
      const data = (await res.json()) as { url?: string; error?: string }
      if (!res.ok || !data.url) {
        setStatus("error")
        setMessage(data.error || "Sign-in did not work just now.")
        return
      }
      window.location.href = data.url
    } catch {
      setStatus("error")
      setMessage("Sign-in did not work just now. Please try again.")
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label htmlFor="training-email" className="font-body text-sm text-foreground mb-2 block">
          Email address used at checkout
        </label>
        <input
          id="training-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-sm font-body text-sm bg-card border border-border text-foreground px-4 py-3 outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10"
        />
      </div>
      <div>
        <label htmlFor="training-password" className="font-body text-sm text-foreground mb-2 block">
          Password
        </label>
        <input
          id="training-password"
          type="password"
          required
          minLength={8}
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-sm font-body text-sm bg-card border border-border text-foreground px-4 py-3 outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10"
        />
      </div>
      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex items-center justify-center rounded-sm bg-primary px-8 py-3.5 font-body text-sm font-medium text-primary-foreground hover:bg-primary-dark transition-all duration-200 disabled:opacity-70"
      >
        {status === "loading" ? "Signing in…" : "Sign in and watch"}
      </button>
      {message ? (
        <p className="font-body text-sm leading-relaxed text-red-700" role="alert">
          {message}
        </p>
      ) : null}
      <p className="font-body text-sm text-muted-foreground">
        <a href={`${training.accessPath}?forgot=1`} className="underline underline-offset-2 hover:text-primary">
          Forgot your password?
        </a>
      </p>
    </form>
  )
}
