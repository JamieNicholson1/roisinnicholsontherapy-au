"use client"

import { useCallback, useEffect, useRef, useState } from "react"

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
  {
    quote:
      "I reached out because Roisin had been through what I had been through, and I thought she would understand. She really does understand, and is so compassionate. After three miscarriages in six months I did not feel like I could trust my body or my instinct — she helped me heal so that I could move forward in hope of having a healthy pregnancy. It's like talking to a friend, but without any judgment as to how you're feeling, or advice as to how you should be feeling. I feel more like myself than I have in months.",
    attribution: "Sinead",
    context: "Recurrent miscarriage support",
  },
  {
    quote:
      "I reached out because the grief I had been holding on to was starting to impact my everyday life. Working together has been a really positive experience — I've felt listened to, understood and supported without feeling judged. Roisin makes it feel okay to talk about the loss, even when the emotions are difficult or overwhelming, and I've never felt rushed or pressured to 'move on'. I particularly appreciate being able to go at my own pace. The sessions have given me a safe space to work through my grief, and I'm really grateful for that.",
    attribution: "Lori",
    context: "Baby loss grief support",
  },
]

const ROTATE_MS = 8000

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="bg-card rounded-lg p-8 md:p-10 border border-border/40 flex flex-col h-full">
      <div
        className="font-heading text-4xl text-primary/30 leading-none mb-4"
        aria-hidden="true"
      >
        &ldquo;
      </div>
      <blockquote className="font-body text-sm md:text-base text-muted-foreground leading-relaxed flex-grow">
        {t.quote}
      </blockquote>
      <figcaption className="mt-6 pt-5 border-t border-border/40">
        <p className="font-heading text-base text-foreground">{t.attribution}</p>
        <p className="font-body text-xs text-muted-foreground mt-0.5">
          {t.context}
        </p>
      </figcaption>
    </figure>
  )
}

interface TestimonialsProps {
  heading?: string
  testimonials?: Testimonial[]
}

export function Testimonials({
  heading = "In Their Words",
  testimonials = allTestimonials,
}: TestimonialsProps) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = testimonials.length
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const goTo = useCallback(
    (i: number) => setIndex(((i % count) + count) % count),
    [count]
  )

  useEffect(() => {
    if (count <= 1 || paused) return
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % count)
    }, ROTATE_MS)
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [count, paused])

  return (
    <section className="py-20 md:py-28 bg-secondary">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-12">
          <p className="font-body text-xs tracking-[0.2em] text-primary uppercase mb-3">
            Client Experiences
          </p>
          <h2 className="font-heading text-3xl md:text-4xl text-foreground text-balance">
            {heading}
          </h2>
        </div>

        {count === 1 ? (
          <div className="max-w-2xl mx-auto">
            <TestimonialCard t={testimonials[0]} />
          </div>
        ) : (
          <div
            className="max-w-3xl mx-auto"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            aria-roledescription="carousel"
            aria-label="Client testimonials"
          >
            <div className="overflow-hidden rounded-lg">
              <div
                className="flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${index * 100}%)` }}
              >
                {testimonials.map((t) => (
                  <div
                    key={t.attribution}
                    className="w-full shrink-0 px-0.5"
                    aria-hidden={testimonials[index].attribution !== t.attribution}
                  >
                    <TestimonialCard t={t} />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-center gap-6 mt-8">
              <button
                type="button"
                onClick={() => goTo(index - 1)}
                aria-label="Previous testimonial"
                className="h-10 w-10 rounded-full border border-border/60 bg-card text-foreground flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <span aria-hidden="true">&larr;</span>
              </button>
              <div className="flex items-center gap-2.5">
                {testimonials.map((t, i) => (
                  <button
                    key={t.attribution}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Go to testimonial ${i + 1} of ${count}`}
                    aria-current={i === index}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === index
                        ? "w-6 bg-primary"
                        : "w-2 bg-primary/30 hover:bg-primary/50"
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => goTo(index + 1)}
                aria-label="Next testimonial"
                className="h-10 w-10 rounded-full border border-border/60 bg-card text-foreground flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <span aria-hidden="true">&rarr;</span>
              </button>
            </div>
          </div>
        )}

        <p className="font-body text-xs text-muted-foreground text-center mt-8 max-w-md mx-auto">
          Shared with kind permission. Identifying details are limited at each
          client&apos;s request.
        </p>
      </div>
    </section>
  )
}
