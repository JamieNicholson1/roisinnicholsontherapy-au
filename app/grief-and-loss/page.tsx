import type { Metadata } from "next"
import Link from "next/link"
import { CTASection } from "@/components/cta-section"

export const metadata: Metadata = {
  title: "Grief Counselling Australia — Grief & Loss Support Online",
  description:
    "Online grief counselling across Australia with Roisin Nicholson. Support after the death of a parent, partner, sibling, child or friend, sudden or traumatic loss, and grief that feels complicated or stuck.",
  alternates: { canonical: "/grief-and-loss" },
}

const lossTypes = [
  "The death of a parent, partner, sibling or child",
  "The loss of a close friend",
  "Sudden, traumatic or unexpected loss",
  "Loss after a long illness or caring role",
  "Grief that feels complicated, delayed or \u201cstuck\u201d",
  "Losses that aren\u2019t a death \u2014 a friendship ending, leaving home and family behind when you move countries, or losing the person you were before parenthood",
]

const feelings = [
  "Like everyone else has moved on but you can\u2019t",
  "Guilt about what you did or didn\u2019t say",
  "Exhausted from holding it together for others",
  "Anxious, foggy, or not quite yourself",
  "Unsure who you are without them",
]

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Grief & Loss Support",
      serviceType: "Grief counselling",
      description:
        "Online grief counselling across Australia for the death of a parent, partner, sibling, child or friend, sudden or traumatic loss, and losses that aren't a death.",
      provider: {
        "@id": "https://www.roisinnicholsontherapy.com.au/#organization",
      },
      areaServed: { "@type": "Country", name: "Australia" },
      availableChannel: {
        "@type": "ServiceChannel",
        serviceUrl: "https://www.roisinnicholsontherapy.com.au/grief-and-loss",
        name: "Online video sessions",
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.roisinnicholsontherapy.com.au/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Grief & Loss Support",
          item: "https://www.roisinnicholsontherapy.com.au/grief-and-loss",
        },
      ],
    },
  ],
}

export default function GriefAndLossPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Hero */}
      <section className="pt-36 pb-16 md:pt-44 md:pb-20 bg-secondary">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="font-body text-xs tracking-[0.2em] text-primary uppercase mb-4">
              Grief &amp; Loss Support
            </p>
            <h1 className="font-heading text-4xl md:text-5xl text-foreground leading-tight mb-6">
              When Someone You Love Is Gone
            </h1>
            <p className="font-body text-lg text-muted-foreground leading-relaxed">
              Whether you&apos;ve lost a parent, a partner, a sibling, a friend
              or someone the world didn&apos;t quite understand your bond with
              &mdash; your grief deserves space. There&apos;s no right way to do
              this and no timeline you&apos;re meant to follow.
            </p>
          </div>
        </div>
      </section>

      {/* Grief is grief */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight mb-8">
              Grief Is Grief
            </h2>
            <div className="space-y-5 mb-14">
              <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                I came to this work through my own loss. Losing my son taught me
                how isolating grief can be &mdash; how quickly the world expects
                you to be &ldquo;doing better,&rdquo; and how lonely it is to
                carry something others can&apos;t see. That experience shapes
                how I sit with every client, whatever their loss.
              </p>
              <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                Grief doesn&apos;t follow rules. You might feel numb one day and
                overwhelmed the next. You might be surprised by anger, relief,
                guilt, or how much the small things hurt. All of it belongs.
              </p>
            </div>

            <h3 className="font-heading text-2xl md:text-3xl text-foreground leading-tight mb-6">
              Support for Many Kinds of Loss
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {lossTypes.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 bg-secondary rounded-lg p-4"
                >
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-primary shrink-0" />
                  <p className="font-body text-sm text-foreground leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* You might be feeling */}
      <section className="py-20 md:py-28 bg-secondary">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight mb-8 text-center">
              You Might Be Feeling&hellip;
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {feelings.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 bg-card rounded-lg p-5 border border-border/40"
                >
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-primary shrink-0" />
                  <p className="font-body text-sm text-foreground leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How I can help + when grief overlaps */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight mb-8">
              How I Can Help
            </h2>
            <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed mb-14">
              A gentle, unhurried space to talk about the person you&apos;ve lost
              &mdash; who they were, what you shared, and what their absence has
              left behind. Together we can work with the waves of grief, any
              trauma around how they died, and the practical and emotional
              reality of rebuilding a life that includes your loss rather than
              leaving it behind. I draw on person-centred, trauma-informed and
              somatic approaches, and use EMDR where it may help.
            </p>

            <div className="bg-secondary rounded-lg p-6 md:p-8">
              <h3 className="font-heading text-2xl text-foreground mb-4">
                When Grief Overlaps
              </h3>
              <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                Sometimes losses stack up. Many people come to me grieving a
                parent while pregnant or after a baby loss. Sometimes they find
                an old grief reawakened by a new one. Because{" "}
                <Link
                  href="/stillbirth-support"
                  className="text-primary underline underline-offset-2 hover:text-primary-dark transition-colors"
                >
                  perinatal loss
                </Link>{" "}
                is such a central part of my work, I understand how these
                griefs can tangle together, and I want to let you know we can
                make room for all of them.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="py-20 md:py-28 bg-secondary">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <div className="w-12 h-px bg-accent mx-auto mb-8" />
          <blockquote className="font-heading text-2xl md:text-3xl lg:text-4xl text-foreground leading-snug text-balance">
            &ldquo;Grief is not something to move on from. It&apos;s something
            you learn to carry, and you don&apos;t have to carry it
            alone.&rdquo;
          </blockquote>
          <div className="w-12 h-px bg-accent mx-auto mt-8" />
        </div>
      </section>

      <CTASection
        heading="You Don't Have to Carry This Alone"
        description="I'm welcoming clients across Australia. Join the waitlist and I'll be in touch personally to arrange your first session."
      />
    </>
  )
}
