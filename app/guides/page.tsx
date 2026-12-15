import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Questions About Grief Counselling in Australia",
  description:
    "Plain answers from Roisin Nicholson on online grief counselling across Australia, Medicare and private health, what to say after a stillbirth, and the free 15-minute call.",
  alternates: { canonical: "/guides" },
}

const guides = [
  {
    href: "/guides/online-counselling-across-australia",
    title: "Can I see a grief counsellor online from another state?",
    text: "Yes. Sessions are by secure video in every Australian state and territory, and in New Zealand.",
  },
  {
    href: "/guides/medicare-and-private-health",
    title: "Do counsellors get a Medicare rebate?",
    text: "No. Counsellors are not eligible for Medicare. Private health rebates are not available yet either.",
  },
  {
    href: "/guides/what-to-say-after-a-stillbirth",
    title: "What can I say after a stillbirth?",
    text: "Use the baby's name if you know it. Say you are sorry. You do not need to find a reason.",
  },
  {
    href: "/guides/what-to-say-after-a-miscarriage",
    title: "What can I say after a miscarriage?",
    text: "Say you are sorry. Do not ask how many weeks they were, or call this an early loss.",
  },
  {
    href: "/guides/what-happens-on-the-free-call",
    title: "What happens on the free 15-minute call?",
    text: "It is a conversation so you can get a sense of me. It is not a therapy session, and it is free.",
  },
]

export default function GuidesPage() {
  return (
    <section className="pt-36 pb-20 md:pt-44 md:pb-28">
      <div className="mx-auto max-w-3xl px-6">
        <p className="font-body text-xs tracking-[0.2em] text-primary uppercase mb-4">
          Questions
        </p>
        <h1 className="font-heading text-4xl md:text-5xl text-foreground leading-tight mb-6">
          A few answers, before you decide
        </h1>
        <p className="font-body text-lg text-muted-foreground leading-relaxed mb-12">
          I&apos;m Roisin Nicholson, a PACFA registered clinical counsellor
          working online from Perth with people across Australia. These are the
          questions people ask before they get in touch.
        </p>
        <ul className="space-y-8">
          {guides.map((guide) => (
            <li key={guide.href} className="border-b border-border/40 pb-8">
              <h2 className="font-heading text-2xl text-foreground leading-snug mb-3">
                <Link
                  href={guide.href}
                  className="hover:text-primary transition-colors"
                >
                  {guide.title}
                </Link>
              </h2>
              <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                {guide.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
