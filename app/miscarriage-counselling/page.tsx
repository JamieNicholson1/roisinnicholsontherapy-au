import type { Metadata } from "next"
import Link from "next/link"
import { CTASection } from "@/components/cta-section"
import { Testimonials, allTestimonials } from "@/components/testimonials"

export const metadata: Metadata = {
  title: "Miscarriage Counselling Australia — Online Support",
  description:
    "Online miscarriage counselling across Australia with a specialist baby loss therapist who has lived it. Compassionate support for early pregnancy loss, missed miscarriage, recurrent loss and ectopic pregnancy.",
  alternates: { canonical: "/miscarriage-counselling" },
}

const faqs = [
  {
    question: "Is it normal to still be grieving months after a miscarriage?",
    answer:
      "Yes. Grief after miscarriage doesn't follow a timeline, and it doesn't correspond to how many weeks pregnant you were. You were building a future with your baby from the moment you knew. It's also common for grief to arrive late — hitting hardest after everyone else has moved on, around your due date, or when a friend announces a pregnancy.",
  },
  {
    question: "Do I qualify for support if my loss was very early?",
    answer:
      "Absolutely. There is no loss 'too early' to grieve. Whether you experienced a chemical pregnancy at five weeks or a missed miscarriage at twelve, your loss is real and your grief is valid. Many of my clients tell me they didn't feel 'allowed' to grieve an early loss — this is exactly the space where you are.",
  },
  {
    question: "My partner and I are grieving differently. Is that normal?",
    answer:
      "Very. Partners often grieve on different timelines and in different ways, and this mismatch can create real strain. Therapy can help you understand each other's grief without needing it to look the same.",
  },
  {
    question: "How does online miscarriage counselling work in Australia?",
    answer:
      "Sessions are held via secure video from wherever you feel safest — your sofa, your car, wherever works. I work with clients across all Australian states and time zones from my base in Perth. There are no waiting rooms, no clinical settings, and no need to explain the basics of pregnancy loss to your therapist.",
  },
]

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
    {
      "@type": "Service",
      name: "Miscarriage Counselling",
      serviceType: "Grief counselling",
      description:
        "Online counselling for miscarriage and early pregnancy loss across Australia, with a specialist baby loss therapist with lived experience.",
      provider: {
        "@id": "https://www.roisinnicholsontherapy.com.au/#organization",
      },
      areaServed: { "@type": "Country", name: "Australia" },
      availableChannel: {
        "@type": "ServiceChannel",
        serviceUrl:
          "https://www.roisinnicholsontherapy.com.au/miscarriage-counselling",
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
          name: "Miscarriage Counselling",
          item: "https://www.roisinnicholsontherapy.com.au/miscarriage-counselling",
        },
      ],
    },
  ],
}

export default function MiscarriageCounsellingPage() {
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
              Miscarriage Counselling
            </p>
            <h1 className="font-heading text-4xl md:text-5xl text-foreground leading-tight mb-6">
              Miscarriage Counselling, Online Across Australia
            </h1>
            <p className="font-body text-lg text-muted-foreground leading-relaxed">
              Your loss is real, whatever the world calls &ldquo;early.&rdquo;
              I&apos;m Roisin — a psychotherapist specialising in baby loss,
              and a mum who has experienced miscarriage myself. This is a space
              to grieve a baby the world may never have met.
            </p>
          </div>
        </div>
      </section>

      {/* Understanding */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight mb-8">
              The Grief Nobody Prepares You For
            </h2>
            <div className="space-y-5 mb-10">
              <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                One in four pregnancies in Australia ends in miscarriage — and
                yet it remains one of the loneliest griefs there is. You may
                have been told to &ldquo;try again,&rdquo; that it
                &ldquo;wasn&apos;t meant to be,&rdquo; or that &ldquo;at least
                it was early.&rdquo; None of those words hold the truth: you
                lost your baby, and the future you had already begun to imagine.
              </p>
              <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                Whether you experienced a missed miscarriage, a chemical
                pregnancy, recurrent losses, an ectopic pregnancy, or a
                termination for medical reasons — your grief deserves real
                support, not minimising.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {[
                "Grieving a loss others dismiss as \u201cearly\u201d",
                "Anger, guilt or blaming your own body",
                "Anxiety around trying again",
                "Grief that resurfaces at due dates and anniversaries",
                "Feeling alone while the world moves on",
                "Strain between you and your partner",
              ].map((item) => (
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

      {/* How therapy helps */}
      <section className="py-20 md:py-28 bg-secondary">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight mb-8 text-center">
              How Counselling Can Help After Miscarriage
            </h2>
            <div className="space-y-4">
              {[
                {
                  title: "Space to Grieve Without Judgement",
                  text: "A place where your loss is treated as exactly what it is — the loss of your baby. No minimising, no timelines, no pressure to be 'over it.'",
                },
                {
                  title: "Tools for Anxiety and Intrusive Thoughts",
                  text: "Grounding techniques and practical strategies for the waves of anxiety, the what-ifs, and the thoughts that ambush you in ordinary moments.",
                },
                {
                  title: "Support Through Medical Follow-Up",
                  text: "Appointments, scans and investigations after loss can be deeply triggering. We can build strategies for advocating for yourself in medical settings.",
                },
                {
                  title: "Navigating Relationships After Loss",
                  text: "Partners who grieve differently, friends who say the wrong thing, family who never mention it — support for the relational side of grief.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-card rounded-lg p-6 md:p-8 border border-border/40"
                >
                  <h3 className="font-heading text-xl text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <Testimonials
        heading="From a Client Who Has Been Where You Are"
        testimonials={[allTestimonials[1], allTestimonials[2]]}
      />

      {/* FAQ */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight mb-12 text-center">
              Questions You Might Have
            </h2>
            <div className="space-y-8">
              {faqs.map((item) => (
                <div
                  key={item.question}
                  className="border-b border-border/40 pb-8 last:border-0"
                >
                  <h3 className="font-heading text-xl md:text-2xl text-foreground mb-4">
                    &ldquo;{item.question}&rdquo;
                  </h3>
                  <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>

            <p className="font-body text-sm text-muted-foreground leading-relaxed mt-12 text-center">
              Pregnant again after miscarriage? You may also want to read about{" "}
              <Link
                href="/pregnancy-after-loss"
                className="text-primary underline underline-offset-2 hover:text-primary-dark transition-colors"
              >
                pregnancy after loss support
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <CTASection
        heading="You Don't Have to Carry This Alone"
        description="I'm now welcoming clients across Australia. Join the waitlist and I'll be in touch personally to arrange your first session."
      />
    </>
  )
}
