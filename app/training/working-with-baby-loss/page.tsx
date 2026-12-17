import type { Metadata } from "next"
import Link from "next/link"
import { siteConfig } from "@/lib/constants"
import { training } from "@/lib/training-config"
import { TrainingBuyButton } from "@/components/training-buy-button"
import { CheckIcon } from "@/components/icons"

export const metadata: Metadata = {
  title: "Working with Baby Loss — Training for Therapists",
  description:
    "A 70-minute self-paced training for counsellors and psychotherapists on how to sit with baby loss. Watch in your own time. A$149, with a certificate of attendance.",
  alternates: { canonical: training.path },
}

const outcomes = [
  "Describe the main types of baby loss, and why the published numbers undercount them",
  "Explain why this grief so often arrives with trauma",
  "Recognise five common responses that harm, and what to do instead",
  "Use self-disclosure safely when you have your own experience of loss",
  "Know when to refer on, and how to look after yourself in the work",
]

const contents = [
  {
    title: "You can't fix this",
    text: "Their baby has died. The urge to make it better usually belongs to our discomfort. The work is to stay.",
  },
  {
    title: "The losses you will meet",
    text: "Miscarriage, ectopic pregnancy, stillbirth, termination for medical reasons, and why the statistics are lower than the room you are actually sitting in.",
  },
  {
    title: "What was lost",
    text: "A baby, a future, and often a loss that happened inside the body. What the research shows about grief and trauma together.",
  },
  {
    title: "Five things that harm",
    text: "“Move on.” “Foetus” or “it.” Avoiding the baby. “I don't know what to say.” Making it about your feelings — and what you could say instead.",
  },
  {
    title: "Language, partners, and disclosure",
    text: "How language changes across different losses, how to include partners and dads, and how to speak about your own loss without taking the room.",
  },
  {
    title: "Knowing your limits",
    text: "When to refer, how to come back to the question you wrote at the start, and a way to ground yourself before you leave the session.",
  },
]

export default function TrainingPage() {
  return (
    <>
      <section className="pt-36 pb-20 md:pt-44 md:pb-28 bg-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-white/[0.03] -translate-y-1/2 translate-x-1/3" />
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="font-body text-xs tracking-[0.2em] text-white/60 uppercase mb-4">
              For therapists
            </p>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-white leading-[1.1] mb-4">
              {training.title}
            </h1>
            <p className="font-heading text-2xl md:text-3xl text-white/80 mb-6">
              {training.subtitle}
            </p>
            <p className="font-body text-lg text-white/80 leading-relaxed mb-8 max-w-2xl mx-auto">
              A 70-minute recording for counsellors who want to sit with bereaved parents
              without rushing to fix what cannot be fixed. Watch it in pieces. Come back whenever
              you need.
            </p>
            <TrainingBuyButton variant="light" className="flex flex-col items-center" />
            <p className="font-body text-sm text-white/60 mt-4">{training.priceLabel} once · Self-paced</p>
            <p className="mt-6">
              <Link
                href={training.accessPath}
                className="font-body text-sm text-white/80 underline underline-offset-2 hover:text-white"
              >
                Already purchased? Sign in
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 border-b border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto text-center">
            {[
              { label: training.duration, sublabel: "Pause whenever you need" },
              { label: "Your own pace", sublabel: "This page remembers you" },
              { label: "Handout", sublabel: "Download it from the same page" },
            ].map((item) => (
              <div key={item.label}>
                <p className="font-heading text-2xl text-foreground">{item.label}</p>
                <p className="font-body text-sm text-muted-foreground mt-2">{item.sublabel}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight mb-8 text-center">
            This is for you if
          </h2>
          <div className="space-y-4">
            {[
              "A client has brought a pregnancy or baby loss to you, or you know that one day someone will",
              "You are afraid of saying the wrong thing, and you would rather be steady than clever",
              "You want a clear picture of miscarriage, stillbirth, TFMR and ectopic pregnancy without pretending one hour makes you a specialist",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 bg-secondary rounded-lg p-5 border border-border/40"
              >
                <CheckIcon className="shrink-0 mt-0.5 text-primary" />
                <p className="font-body text-sm text-foreground leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-secondary">
        <div className="mx-auto max-w-3xl px-6">
          <p className="font-body text-xs tracking-[0.2em] text-primary uppercase mb-4 text-center">
            Learning outcomes
          </p>
          <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight mb-4 text-center">
            By the end you will be able to
          </h2>
          <p className="font-body text-sm text-muted-foreground text-center mb-10 max-w-xl mx-auto">
            Written so you can record the hour in your own CPD log. This is not a formal
            qualification and it is not endorsed as one.
          </p>
          <ol className="space-y-4">
            {outcomes.map((item, index) => (
              <li key={item} className="flex items-start gap-4 bg-card rounded-lg p-5 border border-border/40">
                <span className="font-heading text-2xl text-primary/40 leading-none">{index + 1}</span>
                <p className="font-body text-sm text-foreground leading-relaxed">{item}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight mb-10 text-center">
            What we cover
          </h2>
          <div className="space-y-4">
            {contents.map((item) => (
              <div key={item.title} className="bg-card rounded-lg p-6 border border-border/40">
                <h3 className="font-heading text-xl text-foreground mb-2">{item.title}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-secondary">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight mb-8 text-center">
            How watching works
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              "You pay once, in Australian dollars, and the recording opens on this website.",
              "Choose a password. On this device the page remembers you, so you can stop halfway and come back tomorrow.",
              "On a different phone or computer, sign in with your email and that password. There is no new link each time you watch.",
              "Your purchase does not expire. Come back next month if you want to hear a section again.",
            ].map((item) => (
              <div key={item} className="bg-card rounded-lg p-5 border border-border/40">
                <p className="font-body text-sm text-foreground leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 bg-card rounded-lg p-6 md:p-8 border border-border/40 text-center">
            <p className="font-heading text-xl text-foreground leading-relaxed">
              The recording talks about babies who have died, including my own. Pause it. Step
              away. Come back when you have the capacity. Looking after yourself here is part of
              the training.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <p className="font-body text-xs tracking-[0.2em] text-primary uppercase mb-4">
            Who you are learning from
          </p>
          <h2 className="font-heading text-3xl text-foreground mb-6">Róisín Nicholson</h2>
          <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed mb-6">
            I am a PACFA registered clinical counsellor. My practice is grief, with a particular
            focus on baby loss, and I have been on both sides of the therapy room. My son Arlo was
            stillborn. What I teach comes from my training, from the parents I sit with, and from
            that.
          </p>
          <Link
            href="/about"
            className="font-body text-sm text-primary underline underline-offset-2 hover:text-primary-dark"
          >
            Read more about me
          </Link>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-primary">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <p className="font-heading text-5xl text-white mb-3">{training.priceLabel}</p>
          <p className="font-body text-white/70 mb-8">Once. {training.duration}. Certificate of attendance included.</p>
          <TrainingBuyButton variant="light" className="flex flex-col items-center" />
          <p className="font-body text-xs text-white/50 mt-6 max-w-md mx-auto leading-relaxed">
            Educational training for professionals. It is not therapy and it does not establish a
            therapeutic relationship. Payment is processed by Stripe. Questions:{" "}
            <a href={`mailto:${siteConfig.email}`} className="underline underline-offset-2">
              {siteConfig.email}
            </a>
          </p>
        </div>
      </section>
    </>
  )
}
