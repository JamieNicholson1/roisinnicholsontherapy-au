import Link from "next/link"
import { siteConfig } from "@/lib/constants"

interface GuideArticleProps {
  path: string
  question: string
  answer: string
  children: React.ReactNode
  related: { href: string; label: string }[]
}

export function GuideArticle({
  path,
  question,
  answer,
  children,
  related,
}: GuideArticleProps) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer },
          },
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteConfig.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Questions",
            item: `${siteConfig.url}/guides`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: question,
            item: `${siteConfig.url}${path}`,
          },
        ],
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <article className="pt-36 pb-20 md:pt-44 md:pb-28">
        <div className="mx-auto max-w-3xl px-6">
          <p className="font-body text-xs tracking-[0.2em] text-primary uppercase mb-4">
            <Link href="/guides" className="hover:text-primary-dark transition-colors">
              Questions
            </Link>
          </p>
          <h1 className="font-heading text-4xl md:text-5xl text-foreground leading-tight mb-8">
            {question}
          </h1>
          <p className="font-body text-lg text-foreground/80 leading-relaxed mb-10">
            {answer}
          </p>
          <div className="space-y-10 font-body text-sm md:text-base text-muted-foreground leading-relaxed">
            {children}
          </div>

          {related.length > 0 && (
            <div className="mt-12 pt-8 border-t border-border/40">
              <p className="font-body text-xs tracking-[0.2em] text-primary uppercase mb-4">
                Related
              </p>
              <ul className="space-y-2">
                {related.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="font-body text-sm text-primary underline underline-offset-2 hover:text-primary-dark transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </article>

      <section className="pb-20 md:pb-28">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-heading text-3xl text-foreground leading-tight mb-4">
            If you would like to talk
          </h2>
          <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed mb-8">
            Book a free 15-minute call, or email me if a calendar feels like too
            much. If it does not feel right, that is absolutely fine.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={siteConfig.freeCallUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-sm bg-primary px-8 py-4 font-body text-sm font-medium text-primary-foreground hover:bg-primary-dark transition-all duration-200 w-full sm:w-auto"
            >
              Book a free 15-minute call
            </a>
            <a
              href={`mailto:${siteConfig.email}?subject=A%20question%20before%20booking`}
              className="inline-flex items-center justify-center rounded-sm border border-border bg-card px-8 py-4 font-body text-sm text-foreground hover:bg-background transition-all duration-200 w-full sm:w-auto"
            >
              Email me
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
