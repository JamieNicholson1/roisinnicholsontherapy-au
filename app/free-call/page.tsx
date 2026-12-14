import type { Metadata } from "next"
import Image from "next/image"
import { siteConfig } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Book a Free 15-Minute Call",
  description:
    "A free 15-minute call with Roisin Nicholson, a grief and baby loss counsellor in Australia. See who she is, how she works, and what the call involves before you book.",
  alternates: { canonical: "/free-call" },
  robots: { index: false, follow: false },
}

const callPoints = [
  {
    title: "Fifteen minutes",
    text: "Long enough to meet, short enough that you are not committing to therapy.",
  },
  {
    title: "You set the pace",
    text: "Tell me as much or as little as you want. There is no form to get right.",
  },
  {
    title: "A conversation, not a session",
    text: "I will answer questions about how I work, the fee, and whether I am the right person. You do not have to decide on the call.",
  },
  {
    title: "Free, and yours to leave",
    text: "There is no charge and no follow-up pressure. If it does not feel right that's absolutely fine.",
  },
]

export default function FreeCallPage() {
  return (
    <>
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 bg-gradient-to-b from-secondary/60 to-background">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-center">
          <div className="max-w-xl">
            <p className="font-body text-xs tracking-[0.2em] text-primary uppercase mb-4">
              Free 15-minute call
            </p>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-[3.25rem] leading-[1.12] text-foreground text-balance mb-6">
              You can meet me before you decide anything.
            </h1>
            <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed mb-6">
              I&apos;m Roisin, a counsellor for grief and baby loss, and a mum
              who carries her own son with her. If you arrived here from an
              ad, this page is so you can get to know me a bit better.
            </p>
            <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed mb-10">
              The call is online, across Australia, and it is free. Ongoing
              therapy, if we choose to work together, is $180 per session.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#book"
                className="inline-flex items-center justify-center rounded-sm bg-primary px-8 py-4 font-body text-sm font-medium text-primary-foreground hover:bg-primary-dark transition-all duration-200 hover:shadow-lg"
              >
                Book a free call
              </a>
              <a
                href={`mailto:${siteConfig.email}?subject=Free%20call`}
                className="inline-flex items-center justify-center rounded-sm border border-border bg-card/50 px-8 py-4 font-body text-sm text-foreground hover:bg-card transition-all duration-200"
              >
                Email me instead
              </a>
            </div>
          </div>
          <figure className="w-full mx-auto max-w-md lg:max-w-[28rem]">
            <div className="relative rounded-lg overflow-hidden aspect-[4/5] shadow-xl">
              <Image
                src="/images/roisin-hero.jpg"
                alt="Roisin Nicholson, grief and perinatal loss therapist, sitting outdoors in warm evening light"
                fill
                className="object-cover object-[center_25%]"
                priority
              />
            </div>
            <figcaption className="mt-5 px-1">
              <p className="font-heading italic text-base md:text-lg text-primary leading-relaxed text-center">
                &ldquo;It&apos;s possible to feel both grief and hope at once.
                I&apos;m here to help you hold both.&rdquo;
              </p>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="py-12 md:py-16 border-y border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-14">
            {[
              { label: "PACFA Reg.", sublabel: "Clinical Counsellor" },
              { label: "Lived experience", sublabel: "Baby loss and grief" },
              { label: "Online", sublabel: "Across Australia" },
              { label: "A$180", sublabel: "per session if you'd like to work together" },
            ].map((item) => (
              <div key={item.label} className="text-center md:text-left">
                <p className="font-heading text-lg text-foreground leading-tight">
                  {item.label}
                </p>
                <p className="font-body text-xs text-muted-foreground">
                  {item.sublabel}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl mb-12">
            <p className="font-body text-xs tracking-[0.2em] text-primary uppercase mb-3">
              The call
            </p>
            <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight">
              What those 15 minutes are for
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {callPoints.map((point) => (
              <div
                key={point.title}
                className="bg-card rounded-lg border border-border/40 p-7"
              >
                <h3 className="font-heading text-2xl text-foreground mb-3">
                  {point.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {point.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-secondary">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative rounded-lg overflow-hidden aspect-[4/5] shadow-lg max-w-md">
            <Image
              src="/images/roisin-warm.jpg"
              alt="Roisin Nicholson outdoors in warm evening light"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <p className="font-body text-xs tracking-[0.2em] text-primary uppercase mb-4">
              Who I sit with
            </p>
            <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight mb-6">
              Grief that other people do not always know how to hold
            </h2>
            <div className="space-y-5 font-body text-sm md:text-base text-muted-foreground leading-relaxed">
              <p>
                My first baby, my son Arlo, was stillborn. I later had a
                miscarriage. I now parent two living children alongside his
                memory. I know the before-and-after of loss, and how ordinary
                questions can land like a blow.
              </p>
              <p>
                People come to me after miscarriage, stillbirth, or the death
                of someone they love, and through pregnancy after loss. The
                work is online, from wherever you feel safest in Australia.
              </p>
              <p>
                If this time of year is heavy, you can book when you have a
                little energy. There is no deadline on this page.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <figure className="bg-card rounded-lg border border-border/40 p-8 md:p-10">
            <blockquote className="font-heading text-2xl md:text-3xl text-foreground leading-snug">
              &ldquo;Finding someone to talk to who has personal experience of
              loss made me feel seen and understood from day one.&rdquo;
            </blockquote>
            <figcaption className="mt-6 font-body text-sm text-muted-foreground">
              Amy, pregnancy after loss. Shared with her consent.
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="book" className="py-20 md:py-28 bg-secondary scroll-mt-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="font-body text-xs tracking-[0.2em] text-primary uppercase mb-4">
            When you are ready
          </p>
          <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight mb-6">
            Choose a time for a free 15-minute call
          </h2>
          <p className="font-body text-base text-muted-foreground leading-relaxed mb-10">
            The next page is my calendar. Pick a time that suits you and you
            will get a confirmation by email. If a calendar feels like too
            much, write to me instead and I will reply myself.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={siteConfig.freeCallUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-sm bg-primary px-8 py-4 font-body text-sm font-medium text-primary-foreground hover:bg-primary-dark transition-all duration-200 hover:shadow-lg w-full sm:w-auto"
            >
              Open my calendar
            </a>
            <a
              href={`mailto:${siteConfig.email}?subject=A%20question%20before%20booking`}
              className="inline-flex items-center justify-center rounded-sm border border-border bg-card px-8 py-4 font-body text-sm text-foreground hover:bg-background transition-all duration-200 w-full sm:w-auto"
            >
              Email {siteConfig.email}
            </a>
          </div>
          <p className="font-body text-xs text-muted-foreground mt-8 leading-relaxed">
            Online video. Australia-wide. The call is free. Ongoing sessions
            are $180 per session, only if we both want to continue.
          </p>
        </div>
      </section>
    </>
  )
}
