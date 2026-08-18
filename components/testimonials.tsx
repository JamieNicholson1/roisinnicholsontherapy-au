export interface Testimonial {
  quote: string
  attribution: string
  context: string
}

export const allTestimonials: Testimonial[] = [
  {
    quote:
      "Finding someone to talk to who has personal experience of loss made me feel seen and understood from day one. Sessions were gentle, compassionate and thoughtful conversations — no tests, no 'gotcha' moments. Our work together completely changed how I approach my feelings and honour myself in this space. The balance of grief and hope.",
    attribution: "Amy",
    context: "Pregnancy after loss support",
  },
  {
    quote:
      "We lost a baby at 12 weeks. It was the hardest time of our life and Roisin was a huge support — giving me space to talk through my feelings and the challenge of parenting a toddler during this grief. Talking about it is hard, but talking has been incredibly therapeutic. I've reached a point where I can talk about our loss without crying. I feel much more in control.",
    attribution: "F, 35",
    context: "Miscarriage support",
  },
]

interface TestimonialsProps {
  heading?: string
  testimonials?: Testimonial[]
}

export function Testimonials({
  heading = "In Their Words",
  testimonials = allTestimonials,
}: TestimonialsProps) {
  return (
    <section className="py-20 md:py-28 bg-secondary">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center mb-12">
          <p className="font-body text-xs tracking-[0.2em] text-primary uppercase mb-3">
            Client Experiences
          </p>
          <h2 className="font-heading text-3xl md:text-4xl text-foreground text-balance">
            {heading}
          </h2>
        </div>

        <div
          className={`grid gap-6 lg:gap-8 max-w-4xl mx-auto ${
            testimonials.length > 1 ? "md:grid-cols-2" : ""
          }`}
        >
          {testimonials.map((t) => (
            <figure
              key={t.attribution}
              className="bg-card rounded-lg p-8 border border-border/40 flex flex-col"
            >
              <div className="font-heading text-4xl text-primary/30 leading-none mb-4" aria-hidden="true">
                &ldquo;
              </div>
              <blockquote className="font-body text-sm md:text-base text-muted-foreground leading-relaxed flex-grow">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 pt-5 border-t border-border/40">
                <p className="font-heading text-base text-foreground">
                  {t.attribution}
                </p>
                <p className="font-body text-xs text-muted-foreground mt-0.5">
                  {t.context}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="font-body text-xs text-muted-foreground text-center mt-8 max-w-md mx-auto">
          Shared with kind permission. Identifying details are limited at each
          client&apos;s request.
        </p>
      </div>
    </section>
  )
}
