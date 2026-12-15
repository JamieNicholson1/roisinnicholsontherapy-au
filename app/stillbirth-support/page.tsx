import type { Metadata } from "next"
import Link from "next/link"
import { CTASection } from "@/components/cta-section"

export const metadata: Metadata = {
  title: "Stillbirth Support Australia — Counselling With Lived Experience",
  description:
    "Online stillbirth counselling across Australia with a bereaved mum and baby loss therapist. Support for grief, birth trauma and life after stillbirth, from someone who truly understands.",
  alternates: { canonical: "/stillbirth-support" },
}

const faqs = [
  {
    question: "How can talking possibly help with something this big?",
    answer:
      "Nothing makes stillbirth okay, and I will never pretend otherwise. But grief this heavy was never meant to be carried in silence. Having one space where you can say the unsayable — the anger, the guilt, the moments you can't share with family — changes how the weight sits. My own son was stillborn; I know from both sides of the room that it helps.",
  },
  {
    question: "It's been years since my baby died. Is it too late for support?",
    answer:
      "It is never too late. Many parents seek support years after their loss — often triggered by a subsequent pregnancy, a child reaching a milestone their baby never did, or grief that simply never had space. Your baby matters as much now as they did then.",
  },
  {
    question: "I keep replaying the birth. Is that normal?",
    answer:
      "Yes. Stillbirth is both a bereavement and, for many parents, a trauma. Replaying events, flashbacks, avoiding reminders and hypervigilance are common trauma responses. Therapy can help you process the traumatic elements gently, at your pace, alongside the grief.",
  },
  {
    question: "Can my partner and I get support together?",
    answer:
      "My sessions are individual, but I often work with parents whose partners are also grieving, and supporting how you grieve alongside each other is a natural part of the work. I can also point you towards Australian organisations offering couples and peer support, such as Red Nose Grief and Loss.",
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
      name: "Stillbirth Support",
      serviceType: "Grief counselling",
      description:
        "Online stillbirth counselling across Australia with a bereaved mother and baby loss therapist. Support for grief, birth trauma and life after stillbirth.",
      provider: {
        "@id": "https://www.roisinnicholsontherapy.com.au/#organization",
      },
      areaServed: { "@type": "Country", name: "Australia" },
      availableChannel: {
        "@type": "ServiceChannel",
        serviceUrl:
          "https://www.roisinnicholsontherapy.com.au/stillbirth-support",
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
          name: "Stillbirth Support",
          item: "https://www.roisinnicholsontherapy.com.au/stillbirth-support",
        },
      ],
    },
  ],
}

export default function StillbirthSupportPage() {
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
              Stillbirth Support
            </p>
            <h1 className="font-heading text-4xl md:text-5xl text-foreground leading-tight mb-6">
              Stillbirth Support From Someone Who Has Lived It
            </h1>
            <p className="font-body text-lg text-muted-foreground leading-relaxed">
              My first baby, my son Arlo, was stillborn. When I sit with parents
              whose babies have died, I&apos;m not imagining what it feels like
              — I know. Online counselling across Australia for the grief, the
              trauma, and everything nobody prepares you for.
            </p>
          </div>
        </div>
      </section>

      {/* Understanding */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight mb-8">
              A Grief the World Struggles to Hold
            </h2>
            <div className="space-y-5 mb-10">
              <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                Six babies are stillborn every day in Australia. Behind each one
                is a family living the unthinkable: you gave birth to your baby,
                you held them, you named them — and you left the hospital with
                empty arms. The world often doesn&apos;t know what to do with
                this grief. People avoid saying your baby&apos;s name. They ask
                how you are and hope you&apos;ll say &ldquo;fine.&rdquo;
              </p>
              <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                Here, your baby is spoken about by name. Your grief — however
                messy, angry, numb or contradictory — has room. And the trauma
                that so often comes with stillbirth is treated with the care it
                needs.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {[
                "Grief and trauma tangled together",
                "Replaying the birth, the scans, the moment you knew",
                "Anger — at your body, the hospital, the universe",
                "Loving and missing a baby you held",
                "Facing a world that avoids your baby's name",
                "Deciding if or when you could try again",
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
                  title: "Grief Support That Honours Your Baby",
                  text: "A space where your baby is real, named and remembered. We grieve them together — there is no pressure to 'move on' from someone you love.",
                },
                {
                  title: "Gentle Work With Birth Trauma",
                  text: "Many parents carry trauma from the birth itself. We work with this gently and at your pace, with grounding tools for flashbacks and anxiety.",
                },
                {
                  title: "The Practical Weight of Loss",
                  text: "Returning to work, answering \u201cdo you have children?\u201d, managing anniversaries, due dates and the nursery — support for the parts of life after stillbirth nobody warns you about.",
                },
                {
                  title: "When You're Ready — What Comes Next",
                  text: "Whether you're considering another pregnancy or know you never will, there's space for that conversation without any agenda.",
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
              Pregnant again after stillbirth? You may also want to read about{" "}
              <Link
                href="/pregnancy-after-loss"
                className="text-primary underline underline-offset-2 hover:text-primary-dark transition-colors"
              >
                pregnancy after loss support
              </Link>
              . If you are looking for words, there is a short guide on{" "}
              <Link
                href="/guides/what-to-say-after-a-stillbirth"
                className="text-primary underline underline-offset-2 hover:text-primary-dark transition-colors"
              >
                what to say after a stillbirth
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <CTASection
        heading="Your Baby Matters. So Do You."
      />
    </>
  )
}
