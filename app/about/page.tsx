import type { Metadata } from "next"
import Image from "next/image"
import { CTASection } from "@/components/cta-section"
import { PressSection } from "@/components/press-section"
import { InstagramIcon } from "@/components/icons"
import { siteConfig } from "@/lib/constants"

export const metadata: Metadata = {
  title: "About Roisin — Grief & Perinatal Loss Therapist",
  description:
    "Meet Roisin Nicholson — a PACFA registered person-centred clinical counsellor supporting grief of all kinds, including baby loss and pregnancy after loss, online across Australia. A bereaved mum with 2,000+ client hours.",
  alternates: { canonical: "/about" },
}

export default function AboutPage() {
  return (
    <>
      {/* Hero + Introduction - Image Right */}
      <section className="pt-28 pb-16 md:pt-32 md:pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <p className="font-body text-xs tracking-[0.2em] text-primary uppercase mb-4">
                About Me
              </p>
              <h1 className="font-heading text-4xl md:text-5xl text-foreground leading-tight mb-6">
                Hi, I&apos;m R&oacute;is&iacute;n (Row-sheen) 🫶
              </h1>
              <p className="font-body text-lg text-muted-foreground leading-relaxed mb-10">
              PACFA registered person-centred clinical counsellor supporting
              people through grief of every kind &mdash; with a special focus
              on baby loss and pregnancy after loss. Working online across
              Australia.
              </p>
              <h2 className="font-heading text-2xl md:text-3xl text-foreground leading-tight mb-6">
                Welcome to My Space
              </h2>
              <div className="space-y-5">
                <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                  At the heart of everything I do is a simple truth: the
                  people we lose are still ours, our love for them is still
                  real, and you deserve to be held through all of it.
                </p>
                <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                  This is a space where none of your feelings are too much, too
                  complicated or too difficult to hold. Whether you&apos;re
                  grieving a parent, partner, sibling or friend, processing
                  the loss of your baby, navigating how relationships have
                  changed after your loss or struggling with the complexities
                  of pregnancy or parenting after loss &mdash; I&apos;m here
                  for you.
                </p>
              </div>
            </div>
            <div className="relative rounded-lg overflow-hidden aspect-[3/4] shadow-lg w-full mx-auto max-w-md lg:max-w-[26rem]">
              <Image
                src="/images/roisin-portrait.jpg"
                alt="Roisin Nicholson — Grief and Perinatal Loss Therapist"
                fill
                priority
                className="object-cover object-[center_30%]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Personal Story - Image Left */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative rounded-lg overflow-hidden aspect-[3/4] shadow-lg md:order-first w-full mx-auto max-w-md lg:max-w-[26rem]">
              <Image
                src="/images/roisin-warm.jpg"
                alt="Roisin outdoors in the golden evening light"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight mb-8">
                My Story
              </h2>
              <div className="space-y-5">
                <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                  My first baby, my son Arlo, was stillborn. I later experienced a miscarriage. I now have two living children, and I parent them alongside the memory of the babies I lost. Arlo is part of our family, always.
                </p>
                <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                  I understand the deep grief that others don&apos;t always understand. I know how triggering certain situations can be, and how your life becomes &ldquo;before and after&rdquo; loss.
                </p>
                <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                  I have lived through pregnancy anxiety after loss: the fear of every appointment and scan, and the difficulty bonding with a new baby while carrying grief for another. I know what it feels like when someone asks &ldquo;Is this your first?&rdquo; and you don&apos;t know how to answer.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Growing up with grief + leaving home */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl mx-auto space-y-16">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight mb-8">
                Growing Up With Grief
              </h2>
              <div className="space-y-5">
                <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                  I grew up in Ireland, where death is never something hidden away. The house fills with people, the kettle never stops, and stories of the person who has died are told and retold, with tears and often laughter too. We speak the names of the dead. We keep showing up. Grief is something the whole community holds together.
                </p>
                <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                  That upbringing has shaped how I see grief. I believe it isn&apos;t something to fix or rush through. It&apos;s a sign of love, and it needs to be witnessed. I&apos;ve experienced a number of losses over the years, and each one has deepened my understanding that grief is something we carry, not something we &ldquo;get over.&rdquo; It&apos;s why I can sit with your grief, whatever it looks like, holding deep compassion for your loss without flinching.
                </p>
              </div>
            </div>
            <div>
              <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight mb-8">
                The Grief of Leaving Home
              </h2>
              <div className="space-y-5">
                <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                  I spent ten years in England and a year in Thailand, and my family and I now call Australia home. Each move brought new beginnings, and each one also meant loss: loss of familiar faces, of family close by, of the rhythms and rituals that made me feel like me.
                </p>
                <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                  I know what it is to grieve a life you&apos;ve left behind even when you chose to leave, and to feel unsure who you are when the people and places that held your identity are far away. Loss can feel especially isolating when you&apos;re far from the people who would usually gather around you.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How this shapes my work */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight mb-8 text-center">
              How This Shapes My Work
            </h2>
            <div className="space-y-5">
              <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                My work focuses on grief generally, and also on baby loss and pregnancy after loss, which will always be close to my heart. Alongside this I support people through grief of every kind, whether that&apos;s the death of a parent, partner, sibling or friend, a loss that came suddenly, or the quieter losses of identity, culture and connection that the world doesn&apos;t always recognise as grief.
              </p>
              <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                My lived experience, combined with my professional training, means I don&apos;t just understand grief intellectually. I understand it deep in my bones. Walking alongside people across Australia in this work means everything to me.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* My Approach */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight mb-8 text-center">
              My Approach
            </h2>
            <div className="space-y-5 mb-12">
              <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                I work in a person-centred way, which means you lead the way.
                You won&apos;t find me telling you to &ldquo;move on&rdquo; or
                that &ldquo;everything happens for a reason.&rdquo; I believe
                your grief is as unique as the love you have for the person
                you&apos;ve lost &mdash; whether that&apos;s your baby, your
                parent, your partner or your friend &mdash; and therapy should
                honour that.
              </p>
              <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                Alongside creating a safe, compassionate space for you to
                explore your feelings, I also offer practical tools for living
                with grief and anxiety. This might include grounding
                techniques, ways to navigate anniversaries, triggers and
                difficult conversations, support with trauma around how someone
                died, or &mdash; in pregnancy after loss &mdash; strategies for
                medical appointments and gentle support with bonding.
              </p>
            </div>

            {/* Approach cards */}
            <div className="grid sm:grid-cols-2 gap-5">
              {[
                {
                  title: "You Lead the Way",
                  text: "Person-centred therapy means there's no agenda — you choose what we work on.",
                },
                {
                  title: "No Toxic Positivity",
                  text: 'You won\'t hear "move on" or "everything happens for a reason" from me.',
                },
                {
                  title: "Practical Tools",
                  text: "Grounding techniques, anxiety management, and strategies for anniversaries, triggers and difficult situations.",
                },
                {
                  title: "Trauma-Informed Care",
                  text: "Person-centred, trauma-informed and somatic approaches, with EMDR where it may help.",
                },
                {
                  title: "Room for Every Loss",
                  text: "When griefs overlap — a parent and a baby, an old loss and a new one — we make room for all of them.",
                },
                {
                  title: "Pregnancy & Parenting After Loss",
                  text: "Help connecting with a new pregnancy or baby while honouring the one you lost.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-card rounded-lg p-6 border border-border/40"
                >
                  <h3 className="font-heading text-lg text-foreground mb-2">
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

      {/* Credentials */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight mb-12">
              My Credentials
            </h2>
            <div className="grid sm:grid-cols-2 gap-6 text-left">
              {[
                "MA in Person-Centred Experiential Counselling & Psychotherapy Practice — University of Nottingham (2019)",
                "BACP Accredited psychotherapist (UK) since 2021",
                "7 years as a qualified counsellor — 2,000+ client hours",
                "Foundation for Infant Loss — Pregnancy & Infant Loss Training (2024)",
                "Certified Rainbow Baby Specialist — Foundation for Infant Loss (2024)",
                "EMDR training in progress — EMDR Academy (completing 2026)",
                "PACFA Reg. Clinical Counsellor — Psychotherapy and Counselling Federation of Australia",
                "Background in schools, youth groups and charity sector, including supporting survivors of sexual violence",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <div className="mt-1.5 h-2 w-2 rounded-full bg-primary shrink-0" />
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-12 flex flex-col items-center gap-3">
              <Image
                src="/images/pacfa-rcc.png"
                alt="PACFA Registered Clinical Counsellor badge"
                width={110}
                height={110}
                className="rounded-md"
              />
              <p className="font-body text-xs text-muted-foreground">
                Mrs Roisin Nicholson · PACFA Reg. Clinical 33963
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Press */}
      <PressSection />

      {/* Outside of Work */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight mb-8">
                Outside of Work
              </h2>
              <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed mb-6">
                When I&apos;m not working, you&apos;ll find me:
              </p>
              <ul className="space-y-3">
                {[
                  "Outdoors with my kids — the WA sunshine helps",
                  "At the gym or out hiking",
                  "Nose deep in a good book",
                  "Planning our next family adventure",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 font-body text-sm text-muted-foreground leading-relaxed"
                  >
                    <span className="mt-1.5 h-2 w-2 rounded-full bg-accent shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative rounded-lg overflow-hidden aspect-square shadow-lg w-full mx-auto max-w-md lg:max-w-[26rem]">
              <Image
                src="/images/roisin-relaxed.jpg"
                alt="Roisin relaxing outdoors in the Australian evening light"
                fill
                className="object-cover object-[center_18%]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Let's Connect + Important Notice */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
            {/* Let's Connect */}
            <div>
              <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight mb-6">
                Let&apos;s Connect
              </h2>
              <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed mb-4">
                I&apos;m now welcoming clients across Australia. Spaces are
                limited &mdash; join the waitlist below and I&apos;ll be in
                touch personally. You can also follow me on Instagram for
                supportive content and updates.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <a
                  href="#waitlist"
                  className="inline-flex items-center justify-center rounded-sm bg-primary px-8 py-3.5 font-body text-sm font-medium text-primary-foreground hover:bg-primary-dark transition-all duration-200 hover:shadow-md"
                >
                  Join the Waitlist
                </a>
                <a
                  href={siteConfig.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-border bg-card/50 px-6 py-3.5 font-body text-sm text-foreground hover:bg-card transition-all duration-200"
                >
                  <InstagramIcon />
                  {siteConfig.instagramHandle}
                </a>
              </div>
            </div>

            {/* Before You Enquire */}
            <div className="bg-card rounded-lg p-8 border border-border/40">
              <h3 className="font-heading text-2xl text-foreground mb-6">
                Before You Enquire
              </h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed mb-5">
                There are a few important things to know:
              </p>
              <ul className="space-y-4">
                {[
                  "All sessions are online via secure video, anywhere in Australia",
                  "I also work with clients in New Zealand",
                  "Based in the UK or Ireland? Please enquire via roisinnicholsontherapy.com",
                  "I am unable to work with clients based in the USA or Canada due to licensing requirements",
                  "I do not provide crisis or emergency support",
                  "Therapy is not a substitute for medical or psychiatric care",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 font-body text-sm text-muted-foreground leading-relaxed"
                  >
                    <span className="mt-1.5 h-2 w-2 rounded-full bg-accent shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection compact />
    </>
  )
}
