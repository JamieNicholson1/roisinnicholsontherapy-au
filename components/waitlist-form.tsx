"use client"

import type React from "react"
import { useState, type FormEvent } from "react"

interface WaitlistFormProps {
  variant?: "dark" | "light"
  disabled?: boolean
}

const supportOptions = [
  { value: "perinatal", label: "Perinatal grief (baby loss, pregnancy or parenting after loss)" },
  { value: "general", label: "General grief and loss support" },
]

const countryOptions = [
  { value: "Australia", code: "+61" },
  { value: "New Zealand", code: "+64" },
]

const stateOptions = [
  { value: "WA", label: "Western Australia (Perth time)" },
  { value: "NT", label: "Northern Territory (Darwin time)" },
  { value: "SA", label: "South Australia (Adelaide time)" },
  { value: "QLD", label: "Queensland (Brisbane time)" },
  { value: "NSW", label: "New South Wales (Sydney time)" },
  { value: "ACT", label: "Australian Capital Territory (Canberra time)" },
  { value: "VIC", label: "Victoria (Melbourne time)" },
  { value: "TAS", label: "Tasmania (Hobart time)" },
]

export function WaitlistForm({ variant = "light", disabled = false }: WaitlistFormProps) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "",
    state: "",
    support: "",
    details: "",
  })
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [message, setMessage] = useState("")

  const isDark = variant === "dark"

  const update = (field: string, value: string) => {
    setForm((prev) => {
      const next = { ...prev, [field]: value }
      // When country changes, auto-fill phone prefix
      if (field === "country") {
        if (value !== "Australia") next.state = ""
        const match = countryOptions.find((c) => c.value === value)
        // Set prefix if phone is empty, or is just a previous country prefix (with or without trailing space)
        const trimmedPhone = prev.phone.trim()
        const isJustPrefix = !trimmedPhone || countryOptions.some((c) => c.code === trimmedPhone)
        if (match && isJustPrefix) {
          next.phone = match.code + " "
        }
      }
      return next
    })
    if (status === "error") setStatus("idle")
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    if (
      !form.firstName.trim() ||
      !form.lastName.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.country.trim() ||
      (form.country === "Australia" && !form.state) ||
      !form.support
    ) {
      setStatus("error")
      setMessage("Please fill in all required fields.")
      return
    }

    setStatus("loading")
    setMessage("")

    // Shared between the browser pixel and the server-side Conversions API
    // call so Meta deduplicates the Lead event.
    const eventId =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `lead-${Date.now()}-${Math.random().toString(36).slice(2)}`

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, eventId }),
      })

      const data = await res.json()

      if (data.success) {
        setStatus("success")
        setMessage("You're on the waitlist! I'll be in touch as soon as a space opens up.")
        // Meta Pixel Lead event (no-op if the pixel isn't loaded)
        try {
          const fbq = (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq
          fbq?.("track", "Lead", {}, { eventID: eventId })
        } catch {
          // tracking must never break the form
        }
      } else {
        setStatus("error")
        setMessage(data.error || "Something went wrong. Please try again.")
      }
    } catch {
      setStatus("error")
      setMessage("Something went wrong. Please try again.")
    }
  }

  // Shared input styles
  const inputBase = `w-full rounded-sm font-body text-sm transition-all duration-200 outline-none px-4 py-3 ${
    isDark
      ? "bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:border-white/50 focus:bg-white/15"
      : "bg-card border border-border text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:ring-2 focus:ring-primary/10"
  }`

  const labelClass = `block font-body text-xs font-medium mb-1.5 ${
    isDark ? "text-white/70" : "text-muted-foreground"
  }`

  const StrikethroughField = ({ children }: { children: React.ReactNode }) => (
    <div className="relative">
      {children}
      {disabled && (
        <div className="absolute inset-0 flex items-center pointer-events-none" aria-hidden="true">
          <div className={`w-full h-px ${isDark ? "bg-white/30" : "bg-border"}`} />
        </div>
      )}
    </div>
  )

  if (status === "success") {
    return (
      <div
        className={`rounded-lg p-8 text-center ${
          isDark ? "bg-white/10" : "bg-primary/5 border border-primary/20"
        }`}
      >
        <div className="mb-3 text-2xl">✓</div>
        <p
          className={`font-heading text-xl mb-2 ${
            isDark ? "text-white" : "text-foreground"
          }`}
        >
          Thank you, {form.firstName}!
        </p>
        <p
          className={`font-body text-sm leading-relaxed ${
            isDark ? "text-white/75" : "text-muted-foreground"
          }`}
        >
          {message}
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className={`w-full max-w-lg mx-auto ${disabled ? "opacity-45 pointer-events-none select-none" : ""}`} aria-disabled={disabled || undefined}>
      <div className="grid sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label htmlFor="wl-first" className={labelClass}>
            First Name
          </label>
          <StrikethroughField>
            <input
              id="wl-first"
              type="text"
              value={form.firstName}
              onChange={(e) => update("firstName", e.target.value)}
              placeholder="First name"
              required
              disabled={disabled}
              tabIndex={disabled ? -1 : undefined}
              className={inputBase}
            />
          </StrikethroughField>
        </div>

        <div>
          <label htmlFor="wl-last" className={labelClass}>
            Last Name
          </label>
          <StrikethroughField>
            <input
              id="wl-last"
              type="text"
              value={form.lastName}
              onChange={(e) => update("lastName", e.target.value)}
              placeholder="Last name"
              required
              disabled={disabled}
              tabIndex={disabled ? -1 : undefined}
              className={inputBase}
            />
          </StrikethroughField>
        </div>
      </div>

      <div className="mb-4">
        <label htmlFor="wl-email" className={labelClass}>
          Email Address
        </label>
        <StrikethroughField>
          <input
            id="wl-email"
            type="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="your@email.com"
            required
            disabled={disabled}
            tabIndex={disabled ? -1 : undefined}
            className={inputBase}
          />
        </StrikethroughField>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label htmlFor="wl-phone" className={labelClass}>
            Phone Number
          </label>
          <StrikethroughField>
            <input
              id="wl-phone"
              type="tel"
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              placeholder="+61 400 000 000"
              required
              disabled={disabled}
              tabIndex={disabled ? -1 : undefined}
              className={inputBase}
            />
          </StrikethroughField>
        </div>

        <div>
          <label htmlFor="wl-country" className={labelClass}>
            Country
          </label>
          <StrikethroughField>
            <select
              id="wl-country"
              value={form.country}
              onChange={(e) => update("country", e.target.value)}
              required
              disabled={disabled}
              tabIndex={disabled ? -1 : undefined}
              className={`${inputBase} ${!form.country ? (isDark ? "text-white/40" : "text-muted-foreground") : ""}`}
            >
              <option value="" disabled>
                Select your country
              </option>
              {countryOptions.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.value}
                </option>
              ))}
            </select>
          </StrikethroughField>
        </div>
      </div>

      {form.country === "Australia" && (
        <div className="mb-4">
          <label htmlFor="wl-state" className={labelClass}>
            State / Time Zone
          </label>
          <StrikethroughField>
            <select
              id="wl-state"
              value={form.state}
              onChange={(e) => update("state", e.target.value)}
              required
              disabled={disabled}
              tabIndex={disabled ? -1 : undefined}
              className={`${inputBase} ${!form.state ? (isDark ? "text-white/40" : "text-muted-foreground") : ""}`}
            >
              <option value="" disabled>
                Select your state
              </option>
              {stateOptions.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </StrikethroughField>
        </div>
      )}

      <div className="mb-4">
        <label htmlFor="wl-support" className={labelClass}>
          What kind of support are you looking for?
        </label>
        <StrikethroughField>
          <select
            id="wl-support"
            value={form.support}
            onChange={(e) => update("support", e.target.value)}
            required
            disabled={disabled}
            tabIndex={disabled ? -1 : undefined}
            className={`${inputBase} ${!form.support ? (isDark ? "text-white/40" : "text-muted-foreground") : ""}`}
          >
            <option value="" disabled>
              Select the type of support
            </option>
            {supportOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </StrikethroughField>
      </div>

      <div className="mb-6">
        <label htmlFor="wl-details" className={labelClass}>
          Tell me a little about what&apos;s brought you here (optional)
        </label>
        <StrikethroughField>
          <textarea
            id="wl-details"
            value={form.details}
            onChange={(e) => update("details", e.target.value)}
            placeholder="Please share as much or as little as feels comfortable — who or what you've lost, and what support you're hoping for."
            rows={4}
            maxLength={2000}
            disabled={disabled}
            tabIndex={disabled ? -1 : undefined}
            className={`${inputBase} resize-y`}
          />
        </StrikethroughField>
      </div>

      {status === "error" && message && (
        <p
          className={`font-body text-xs mb-4 ${
            isDark ? "text-red-300" : "text-red-500"
          }`}
        >
          {message}
        </p>
      )}

      <StrikethroughField>
        <button
          type="submit"
          disabled={disabled || status === "loading"}
          className={`w-full rounded-sm font-body text-sm font-medium transition-all duration-200 px-8 py-4 ${
            isDark
              ? "bg-white text-primary-dark hover:bg-white/90 hover:shadow-xl disabled:bg-white/60"
              : "bg-primary text-primary-foreground hover:bg-primary-dark hover:shadow-md disabled:bg-primary/60"
          } disabled:cursor-not-allowed`}
        >
          {status === "loading" ? (
            <span className="inline-flex items-center justify-center gap-2">
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Submitting…
            </span>
          ) : (
            "Join the Waitlist"
          )}
        </button>
      </StrikethroughField>

      <p
        className={`font-body text-xs mt-4 text-center ${
          isDark ? "text-white/40" : "text-muted-foreground"
        }`}
      >
        This waitlist is for clients in Australia and New Zealand. Your
        information is kept completely confidential.
      </p>
    </form>
  )
}
