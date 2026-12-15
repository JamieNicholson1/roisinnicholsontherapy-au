import { siteConfig } from "@/lib/constants"

interface CTASectionProps {
  heading?: string
  description?: string
  compact?: boolean
}

export function CTASection({
  heading = "Ready to Take the First Step?",
  description = "There are spaces now. Book a free 15-minute call, or email me if you would rather write. Ongoing therapy, if we choose to work together, is A$180 per session.",
  compact = false,
}: CTASectionProps) {
  return (
    <section
      id="book"
      className={`relative bg-primary overflow-hidden scroll-mt-24 ${
        compact ? "py-16 md:py-20" : "py-24 md:py-32"
      }`}
    >
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/[0.03] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-white/[0.03] translate-y-1/2 -translate-x-1/2" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="max-w-xl mx-auto text-center mb-10">
          <h2
            className={`font-heading text-white leading-tight text-balance mb-4 ${
              compact ? "text-2xl md:text-3xl" : "text-3xl md:text-4xl"
            }`}
          >
            {heading}
          </h2>

          <p className="font-body text-sm md:text-base text-white/75 leading-relaxed max-w-md mx-auto">
            {description}
          </p>
        </div>

        <div className="max-w-lg mx-auto mb-10 rounded-lg bg-white/10 border border-white/20 p-6">
          <h3 className="font-heading text-lg text-white mb-3 text-center">
            Before You Book
          </h3>
          <ul className="space-y-2.5">
            {[
              "All sessions are online via secure video, anywhere in Australia",
              "Sessions are also available for clients in New Zealand",
              "I am unable to work with clients based in the USA or Canada due to licensing requirements",
              "I do not provide crisis or emergency support",
              "Therapy is not a substitute for medical or psychiatric care",
            ].map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 font-body text-sm text-white/80 leading-relaxed"
              >
                <span className="mt-1.5 h-2 w-2 rounded-full bg-white/40 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={siteConfig.freeCallUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-sm bg-white px-8 py-4 font-body text-sm font-medium text-[#3B3329] hover:bg-white/90 transition-all duration-200 hover:shadow-lg w-full sm:w-auto"
          >
            Book a free 15-minute call
          </a>
          <a
            href={`mailto:${siteConfig.email}?subject=A%20question%20before%20booking`}
            className="inline-flex items-center justify-center rounded-sm border border-white/40 px-8 py-4 font-body text-sm text-white hover:bg-white/10 transition-all duration-200 w-full sm:w-auto"
          >
            Email me
          </a>
        </div>
        <p className="font-body text-xs text-white/60 text-center mt-4">
          {siteConfig.email}
        </p>
      </div>
    </section>
  )
}
