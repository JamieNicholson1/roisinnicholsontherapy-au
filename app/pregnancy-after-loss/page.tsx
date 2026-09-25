import type { Metadata } from "next"
import Link from "next/link"
import { CTASection } from "@/components/cta-section"
import { Testimonials, allTestimonials } from "@/components/testimonials"

export const metadata: Metadata = {
  title: "Pregnancy After Loss Support Australia — Online Counselling",
  description:
    "Counselling for pregnancy after miscarriage or stillbirth, online across Australia. Support to hold grief and hope at once — through every scan, milestone and wave of anxiety — with a therapist who has lived it.",
  alternates: { canonical: "/pregnancy-after-loss" },
}

const faqs = [
  {
    question: "I'm pregnant again and feel terrified instead of happy. Is something wrong with me?",
    answer:
      "Nothing is wrong with you. Pregnancy after loss is one of the most anxiety-laden experiences there is — your body learned that pregnancy can end in heartbreak, and it's trying to protect you. Fear and love can exist together. Therapy can't promise you a certain outcome, but it can help you carry the fear so it doesn't swallow the whole pregnancy.",
  },
  {
    question: "I'm scared to bond with this baby. Is that normal?",
    answer:
      "Very normal, and one of the most common things I work with. Holding back can feel like self-protection — if you don't attach, it might hurt less. Gentle, gradual bonding work, at whatever pace feels safe, is a core part of pregnancy after loss support.",
  },
  {
    question: "How do I cope with scans and appointments?",
    answer:
      "Scan rooms are often where loss became real, so it makes complete sense that they trigger panic. We build a practical toolkit: grounding techniques for the waiting room, scripts for telling staff about your history so you don't have to retell the story every time, and ways to advocate for the extra reassurance you may need.",
  },
  {
    question: "Can I start therapy before trying to conceive again?",
    answer:
      "Yes — and many parents find this the most powerful time to start. Working through grief and fear before a new pregnancy can make the pregnancy itself feel less overwhelming. There's also space if you're unsure whether you'll ever feel ready. That uncertainty deserves support too.",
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
      name: "Pregnancy After Loss Support",
      serviceType: "Perinatal counselling",
      description:
        "Online counselling for pregnancy after miscarriage or stillbirth across Australia. Support for anxiety, bonding and medical appointments from a therapist with lived experience.",
      provider: {
        "@id": "https://www.roisinnicholsontherapy.com.au/#organization",
      },
      areaServed: { "@type": "Country", name: "Australia" },
      availableChannel: {
        "@type": "ServiceChannel",
        serviceUrl:
          "https://www.roisinnicholsontherapy.com.au/pregnancy-after-loss",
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
          name: "Pregnancy After Loss",
          item: "https://www.roisinnicholsontherapy.com.au/pregnancy-after-loss",
        },
      ],
    },
  ],
}

export default function PregnancyAfterLossPage() {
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
              Pregnancy After Loss
            </p>
            <h1 className="font-heading text-4xl md:text-5xl text-foreground leading-tight mb-6">
              Pregnancy After Loss Support, Online Across Australia
            </h1>
            <p className="font-body text-lg text-muted-foreground leading-relaxed">
              Pregnant again after miscarriage or stillbirth — and holding your
              breath? I&apos;ve carried two pregnancies after losing my son. I
              know what it is to carry grief and hope in the same body. Support
              to get you through every scan, every milestone, every 3am fear.
            </p>
          </div>
        </div>
      </section>

      {/* Understanding */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight mb-8">
              When Two Lines Bring Fear Instead of Joy
            </h2>
            <div className="space-y-5 mb-10">
              <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                Everyone around you expects you to be excited. Instead,
                you&apos;re counting kicks at midnight, googling symptoms,
                bracing yourself before every scan, and afraid to buy a single
                thing for the nursery. Pregnancy after loss isn&apos;t like
                other pregnancies — your innocence is gone, and pretending
                otherwise just makes it lonelier.
              </p>
              <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                This support is for you whether you&apos;re currently pregnant,
                trying to conceive, or still working out whether you&apos;ll
                ever feel ready. And it continues into parenting after loss —
                because the anxiety doesn&apos;t always end at birth.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {[
                "Fear that builds before every scan and appointment",
                "Holding back from bonding, in case",
                "Guilt — as if joy would betray the baby you lost",
                "Milestone dates that carry double meaning",
                "The \u201cis this your first?\u201d question",
                "Anxiety that continues after your rainbow baby arrives",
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
              How I Can Support You
            </h2>
            <div className="space-y-4">
              {[
                {
                  title: "Turning Fear Into Something You Can Carry",
                  text: "Practical anxiety tools — grounding, breathwork, thought strategies — built for the specific fears of pregnancy after loss, not generic relaxation advice.",
                },
                {
                  title: "Scan and Appointment Preparation",
                  text: "Strategies for the waiting room, scripts for medical staff, and ways to advocate for extra monitoring or reassurance when you need it.",
                },
                {
                  title: "Bonding at Your Own Pace",
                  text: "Gentle support to connect with this pregnancy while fully honouring the baby you lost. Loving this baby is not a betrayal of them.",
                },
                {
                  title: "Parenting After Loss",
                  text: "The baby arrives and the anxiety changes shape — checking they're breathing, intrusive thoughts, guilt when grief resurfaces. Support continues beyond the birth.",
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
        testimonials={[allTestimonials[0], allTestimonials[2]]}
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
              Still processing your loss? You may want to start with{" "}
              <Link
                href="/miscarriage-counselling"
                className="text-primary underline underline-offset-2 hover:text-primary-dark transition-colors"
              >
                miscarriage counselling
              </Link>{" "}
              or{" "}
              <Link
                href="/stillbirth-support"
                className="text-primary underline underline-offset-2 hover:text-primary-dark transition-colors"
              >
                stillbirth support
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <CTASection
        heading="Grief and Hope Can Live in the Same Heart"
        description="I'm now welcoming clients across Australia. Join the waitlist and I'll be in touch personally to arrange your first session."
      />
    </>
  )
}
