"use client"

import { useState } from "react"

const outcomes = [
  "Describe the main types of baby loss, and why the published numbers undercount them",
  "Explain why this grief so often arrives with trauma",
  "Recognise five common responses that harm, and what to do instead",
  "Use self-disclosure safely when you have your own experience of loss",
  "Know when to refer on, and how to look after yourself in the work",
]

export function TrainingCertificate() {
  const [name, setName] = useState("")
  const issued = new Date().toLocaleDateString("en-AU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })
  const printedName = name.trim()

  return (
    <>
      <div className="print:hidden mb-10 max-w-xl">
        <label htmlFor="certificate-name" className="font-body text-sm text-foreground mb-2 block">
          Name to print
        </label>
        <input
          id="certificate-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          autoComplete="name"
          className="w-full rounded-sm font-body text-sm bg-card border border-border text-foreground px-4 py-3 outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10"
        />
        <button
          type="button"
          onClick={() => window.print()}
          disabled={!printedName}
          className="mt-4 inline-flex items-center justify-center rounded-sm bg-primary px-8 py-3.5 font-body text-sm font-medium text-primary-foreground hover:bg-primary-dark disabled:opacity-50"
        >
          Print or save as PDF
        </button>
        <p className="font-body text-sm text-muted-foreground leading-relaxed mt-4">
          The hours, outcomes and signature stay as they are. If you log this with PACFA, the
          reflection is theirs to write, on PACFA’s own reflective review template.
        </p>
      </div>

      <article className="bg-white text-[#3B3329] border border-[#6B7F5E]/40 px-8 py-10 md:px-14 md:py-14 shadow-sm print:shadow-none print:border-0">
        <p className="font-body text-[10px] tracking-[0.25em] uppercase text-[#6B7F5E]">
          Roisin Nicholson Therapy
        </p>
        <h1 className="font-heading text-4xl md:text-5xl mt-6 leading-tight">
          Certificate of attendance
        </h1>
        <p className="font-body text-sm mt-8">This certifies that</p>
        <p className="font-heading text-3xl md:text-4xl mt-2 min-h-12 border-b border-[#C4A67D] pb-2">
          {printedName || " "}
        </p>
        <p className="font-body text-sm leading-relaxed mt-6 max-w-xl">
          has completed <span className="italic">Working with Baby Loss: what every therapist needs to know</span>, a 1-hour professional development recording.
        </p>
        <ul className="mt-6 space-y-2">
          {outcomes.map((outcome) => (
            <li key={outcome} className="font-body text-xs leading-relaxed pl-4 relative">
              <span className="absolute left-0 text-[#6B7F5E]">·</span>
              {outcome}
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div>
            <p className="font-heading text-2xl">Róisín Nicholson</p>
            <p className="font-body text-xs mt-1">
              PACFA Reg. Clinical Counsellor 33963
              <br />
              BACP Accredited
            </p>
          </div>
          <p className="font-body text-xs">Issued {issued}</p>
        </div>
      </article>
    </>
  )
}
