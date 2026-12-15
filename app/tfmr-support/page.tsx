import type { Metadata } from "next"
import Link from "next/link"
import { CTASection } from "@/components/cta-section"

export const metadata: Metadata = {
  title: "TFMR Counselling Australia — Termination for Medical Reasons",
  description:
    "Online counselling across Australia after a termination for medical reasons. A place to grieve your baby and talk about the decision, without judgment.",
  alternates: { canonical: "/tfmr-support" },
}

const faqs = [
  {
    question: "Was it really a loss if I made the decision?",
    answer:
      "Yes. You loved your baby, and you made an impossible decision in the circumstances you were given. TFMR is a bereavement. The fact that you took part in the decision does not change your grief.",
  },
  {
    question: "I feel guilty. Can we talk about that?",
    answer:
      "Yes. Guilt is one of the most common feelings after a termination for medical reasons, and it can sit beside love, relief, anger and grief all at once. You do not have to defend the decision in here. There is room for the whole of it.",
  },
  {
    question: "People say I chose this. What do I do with that?",
    answer:
      "A lot of people do not know what to say, so they reach for 'at least you had a choice.' That sentence can land like a dismissal. You can talk here about what you want other people to understand, and about the comments you wish you could answer.",
  },
  {
    question: "I wasn't very far along. Was this still my baby?",
    answer:
      "Yes. A termination for medical reasons can happen early, after a first scan, or much later. How far along you were does not change that this was your baby.",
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
      name: "TFMR Support",
      serviceType: "Grief counselling",
      description:
        "Online counselling across Australia after a termination for medical reasons. Support for the grief, the decision, and what comes after.",
      provider: {
        "@id": "https://www.roisinnicholsontherapy.com.au/#organization",
      },
      areaServed: { "@type": "Country", name: "Australia" },
      availableChannel: {
        "@type": "ServiceChannel",
        serviceUrl: "https://www.roisinnicholsontherapy.com.au/tfmr-support",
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
          name: "TFMR Support",
          item: "https://www.roisinnicholsontherapy.com.au/tfmr-support",
        },
      ],
    },
  ],
}

export default function TfmrSupportPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <section className="pt-36 pb-16 md:pt-44 md:pb-20 bg-secondary">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="font-body text-xs tracking-[0.2em] text-primary uppercase mb-4">
              TFMR Support
            </p>
            <h1 className="font-heading text-4xl md:text-5xl text-foreground leading-tight mb-6">
              Counselling After a Termination for Medical Reasons
            </h1>
            <p className="font-body text-lg text-muted-foreground leading-relaxed">
              Your baby was wanted. The decision was made in love, often with
              very little time, and the grief that follows is real. This is
              online counselling across Australia for parents after TFMR, with
              no judgment and no need to explain the complexity of your loss.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight mb-8">
              A Loss People Struggle to Name
            </h2>
            <div className="space-y-5 mb-10">
              <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                A termination for medical reasons often follows a diagnosis.
                You may have spent days or weeks with impossible information,
                talking to doctors, and trying to decide what care looked like
                for your baby. Afterwards, some people understand. Many do not.
                You can be grieving and still be asked to justify yourself.
              </p>
              <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                I have not walked this particular road. My own losses were a
                stillbirth and a miscarriage. What I do know comes from
                supporting numerous clients through TFMR, and what it is like
                when the world will not make room for it. In this space your
                baby can be spoken about by name, if they have one. The
                decision, the grief, the anger and the love can all be here.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {[
                "Guilt that sits right beside love",
                "Replaying the diagnosis, the conversations, the day itself",
                "Feeling you have to hide how your baby died",
                "Anger at comments like \u201cat least you had a choice\u201d",
                "A partner who is grieving in a different way",
                "Wondering if you could ever be pregnant again",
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

      <section className="py-20 md:py-28 bg-secondary">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight mb-8 text-center">
              How I Can Support You
            </h2>
            <div className="space-y-4">
              {[
                {
                  title: "Your Baby Is Still Yours",
                  text: "We can talk about who they were, the name you chose, and the life you had already started to picture. There is no requirement to call this anything other than the loss of your baby.",
                },
                {
                  title: "Room for the Decision",
                  text: "You can talk about how the decision was made, what you were told, and what you wish had been different. You will not be cross-examined, and you do not have to arrive at peace with it.",
                },
                {
                  title: "The Silence Afterwards",
                  text: "Returning to work, deciding what to tell people, anniversaries, and the due date you are still counting. Support for the parts of life after TFMR that happen when everyone else has gone quiet.",
                },
                {
                  title: "If Another Pregnancy Is on Your Mind",
                  text: "Some parents know they want to try again. Some know they do not. Some are terrified of another diagnosis. There is space for that conversation whenever you want it, and not before.",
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
              Pregnant again, or thinking about it? You may also want to read
              about{" "}
              <Link
                href="/pregnancy-after-loss"
                className="text-primary underline underline-offset-2 hover:text-primary-dark transition-colors"
              >
                pregnancy after loss support
              </Link>
              . Red Nose Grief and Loss also supports families after a
              termination for medical reasons, on 1300 308 307.
            </p>
          </div>
        </div>
      </section>

      <CTASection heading="Your Baby Matters. So Do You." />
    </>
  )
}
