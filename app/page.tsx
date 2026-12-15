import Image from "next/image"
import Link from "next/link"
import { Heart, Baby, Shield, Leaf } from "lucide-react"
import { ServiceCard } from "@/components/service-card"
import { CTASection } from "@/components/cta-section"
import { Testimonials } from "@/components/testimonials"
import { InstagramIcon } from "@/components/icons"
import { siteConfig } from "@/lib/constants"

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[100svh] flex items-center pt-28 bg-gradient-to-b from-secondary/60 to-background">
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 md:py-24 w-full grid md:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">
          <div className="max-w-2xl">
            {/* Main heading */}
            <h1 className="font-heading text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.15] text-foreground text-balance mb-6">
              Grief and Perinatal Loss Therapy in Australia,{" "}
              <span className="text-primary">
                With a Therapist Who Has Lived It
              </span>
            </h1>

            {/* Sub-copy */}
            <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed mb-8 max-w-xl">
              I&apos;m Roisin &mdash; a counsellor supporting people through
              grief of all kinds, with a deep focus on miscarriage, stillbirth
              and pregnancy after loss, and a mum who carries her own son with
              her. This is a space where none of your feelings are too much.
            </p>

            {/* Brief intro */}
            <p className="font-body text-sm text-muted-foreground leading-relaxed mb-10 max-w-xl">
              Online sessions across Australia, from wherever you feel safest.
              There are spaces now. Book a free 15-minute call, or email me if
              you would rather write.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={siteConfig.freeCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-sm bg-primary px-8 py-4 font-body text-sm font-medium text-primary-foreground hover:bg-primary-dark transition-all duration-200 hover:shadow-lg"
              >
                Book a free 15-minute call
              </a>
              <a
                href={`mailto:${siteConfig.email}?subject=A%20question%20before%20booking`}
                className="inline-flex items-center justify-center rounded-sm border border-border bg-card/50 px-8 py-4 font-body text-sm text-foreground hover:bg-card transition-all duration-200"
              >
                Email me
              </a>
            </div>
            <p className="mt-4">
              <Link
                href="/about"
                className="font-body text-sm text-muted-foreground underline underline-offset-2 hover:text-primary transition-colors"
              >
                Or read a little about me first
              </Link>
            </p>

            {/* Instagram link */}
            <div className="mt-8 flex items-center gap-3">
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-body text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <InstagramIcon />
                Follow {siteConfig.instagramHandle} for supportive content and resources
              </a>
            </div>
          </div>

          <figure className="w-full mx-auto max-w-md lg:max-w-[28rem]">
            <div className="relative rounded-lg overflow-hidden aspect-[4/5] shadow-xl">
              <Image
                src="/images/roisin-hero.jpg"
                alt="Roisin Nicholson, grief and perinatal loss therapist, sitting outdoors in warm evening light in Australia"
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

      {/* Trust indicators */}
      <section className="py-12 md:py-16 border-y border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
            {[
              { label: "PACFA Reg.", sublabel: "Clinical Counsellor" },
              { label: "Lived Experience", sublabel: "Grief & Baby Loss" },
              { label: "Online Australia-Wide", sublabel: "From Your Safe Space" },
              { label: "2,000+ Client Hours", sublabel: "7 Years Qualified" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-3 text-center md:text-left"
              >
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                </div>
                <div>
                  <p className="font-heading text-base text-foreground leading-tight">
                    {item.label}
                  </p>
                  <p className="font-body text-xs text-muted-foreground">
                    {item.sublabel}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 flex items-center justify-center gap-3">
            <Image
              src="/images/pacfa-rcc.png"
              alt="PACFA Registered Clinical Counsellor badge"
              width={64}
              height={64}
              className="rounded-md bg-white"
            />
            <p className="font-body text-sm text-muted-foreground text-left leading-relaxed">
              PACFA Reg. Clinical Counsellor
              <br />
              Mrs Roisin Nicholson · 33963
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-4">
            <p className="font-body text-xs tracking-[0.2em] text-primary uppercase mb-2">
              How I Can Support You
            </p>
          </div>
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl text-foreground text-balance">
              Support for Every Kind of Loss
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <ServiceCard
              title="Grief & Loss Support"
              description="Whether you've lost a parent, a partner, a sibling or a friend, your grief deserves space. No right way to do this, and no timeline to follow."
              href="/grief-and-loss"
              icon={
                <Leaf className="h-7 w-7" strokeWidth={1.5} />
              }
            />
            <ServiceCard
              title="Miscarriage Counselling"
              description="Your loss is real, whatever the world calls 'early'. A compassionate space to grieve a baby the world may never have met — at your own pace."
              href="/miscarriage-counselling"
              icon={
                <Heart className="h-7 w-7" strokeWidth={1.5} />
              }
            />
            <ServiceCard
              title="Stillbirth Support"
              description="I know this loss from the inside — my own son was stillborn. Support for the grief, the trauma, and everything nobody prepares you for."
              href="/stillbirth-support"
              icon={
                <Shield className="h-7 w-7" strokeWidth={1.5} />
              }
            />
            <ServiceCard
              title="Pregnancy After Loss"
              description="Anxiously pregnant again after loss? Support to hold grief and hope at once, one gentle step at a time — through every scan and milestone."
              href="/pregnancy-after-loss"
              icon={
                <Baby className="h-7 w-7" strokeWidth={1.5} />
              }
            />
          </div>
        </div>
      </section>

      {/* About preview section */}
      <section className="py-24 md:py-32 bg-secondary">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image column */}
            <div className="relative mx-auto w-full max-w-[20rem]">
              <div className="relative rounded-lg overflow-hidden aspect-[4/5] shadow-lg">
                <Image
                  src="/images/roisin-portrait.jpg"
                  alt="Roisin Nicholson — Grief and Perinatal Loss Therapist"
                  fill
                  className="object-cover object-[center_30%]"
                />
              </div>
            </div>

            {/* Text column */}
            <div>
              <p className="font-body text-xs tracking-[0.2em] text-primary uppercase mb-4">
                About Roisin
              </p>
              <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight mb-8">
                Hi, I&apos;m R&oacute;is&iacute;n (Row-sheen) 🫶
              </h2>

              <div className="space-y-5">
                <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                  Grief has shaped my life, and it&apos;s at the heart of my
                  work. My first baby, my son Arlo, was stillborn. I later
                  experienced a miscarriage, and I now parent two living
                  children alongside the memory of the babies I carry with me.
                </p>
                <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                  I&apos;ve known other losses too &mdash; the death of family
                  members, a very close friend, and the quieter grief of leaving
                  home and building a life far from where I started. When I tell
                  you I understand, I mean in my bones.
                </p>
                <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                  I&apos;m a PACFA registered person-centred clinical counsellor
                  working online across Australia. My work focuses on grief of
                  all kinds, including baby loss and pregnancy after loss.
                </p>
              </div>

              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center rounded-sm bg-primary px-8 py-3.5 font-body text-sm font-medium text-primary-foreground hover:bg-primary-dark transition-all duration-200 hover:shadow-md"
                >
                  Read my story
                </Link>
                <a
                  href={siteConfig.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-sm border border-border bg-card/50 px-6 py-3.5 font-body text-sm text-foreground hover:bg-card transition-all duration-200"
                >
                  <InstagramIcon />
                  {siteConfig.instagramHandle}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24 bg-secondary">
        <div className="mx-auto max-w-3xl px-6">
          <p className="font-body text-xs tracking-[0.2em] text-primary uppercase mb-4 text-center">
            Questions
          </p>
          <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight mb-10 text-center">
            Before you get in touch
          </h2>
          <ul className="space-y-5">
            {[
              {
                href: "/guides/online-counselling-across-australia",
                label: "Can I see you online from another state?",
              },
              {
                href: "/guides/medicare-and-private-health",
                label: "Is there a Medicare or private health rebate?",
              },
              {
                href: "/guides/what-to-say-after-a-stillbirth",
                label: "What can I say after a stillbirth?",
              },
              {
                href: "/guides/what-to-say-after-a-miscarriage",
                label: "What can I say after a miscarriage?",
              },
              {
                href: "/guides/what-happens-on-the-free-call",
                label: "What happens on the free 15-minute call?",
              },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-body text-base text-foreground hover:text-primary transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* Quote break */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <div className="w-12 h-px bg-accent mx-auto mb-8" />
          <blockquote className="font-heading text-2xl md:text-3xl lg:text-4xl text-foreground leading-snug text-balance">
            &ldquo;Grief is not something to move on from. It&apos;s something
            you learn to carry &mdash; and you don&apos;t have to carry it
            alone.&rdquo;
          </blockquote>
          <p className="font-heading italic text-lg text-primary mt-6">
            &mdash; I&apos;m here to help you hold it.
          </p>
          <div className="w-12 h-px bg-accent mx-auto mt-8" />
        </div>
      </section>

      {/* CTA */}
      <CTASection />
    </>
  )
}
