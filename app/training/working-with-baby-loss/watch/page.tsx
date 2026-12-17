import type { Metadata } from "next"
import Link from "next/link"
import { cookies } from "next/headers"
import { training } from "@/lib/training-config"
import { siteConfig } from "@/lib/constants"
import { TrainingPasswordForm } from "@/components/training-password-form"
import { TrainingSignInForm } from "@/components/training-sign-in-form"
import { readCookieName, trainingVideoSrc, verifyAccessToken } from "@/lib/training"

export const metadata: Metadata = {
  title: "Watch — Working with Baby Loss",
  robots: { index: false, follow: false },
}

export default async function WatchPage({
  searchParams,
}: {
  searchParams: Promise<{ welcome?: string }>
}) {
  const params = await searchParams
  const jar = await cookies()
  const email = verifyAccessToken(jar.get(readCookieName())?.value)
  const video = trainingVideoSrc()

  if (!email) {
    return (
      <section className="pt-36 pb-24 md:pt-44">
        <div className="mx-auto max-w-xl px-6">
          <p className="font-body text-xs tracking-[0.2em] text-primary uppercase mb-4">
            For therapists
          </p>
          <h1 className="font-heading text-4xl text-foreground mb-4">Sign in to watch</h1>
          <p className="font-body text-muted-foreground leading-relaxed mb-8">
            This page remembers you after you sign in. You will not need a new link each time you
            come back.
          </p>
          <TrainingSignInForm />
        </div>
      </section>
    )
  }

  return (
    <section className="pt-36 pb-24 md:pt-44">
      <div className="mx-auto max-w-4xl px-6">
        <p className="font-body text-xs tracking-[0.2em] text-primary uppercase mb-4">
          {training.title}
        </p>
        <h1 className="font-heading text-4xl md:text-5xl text-foreground mb-4">
          {training.subtitle}
        </h1>
        <p className="font-body text-sm text-muted-foreground leading-relaxed mb-8 max-w-2xl">
          This recording talks about babies who have died, including my own losses. Pause whenever
          you need to. This device remembers you for {training.sessionDays} days, so you can leave
          and come back to this same page.
        </p>

        {params.welcome === "1" ? (
          <div className="mb-8 rounded-lg border border-border/40 bg-secondary p-6 md:p-8">
            <h2 className="font-heading text-2xl text-foreground mb-2">Choose a password</h2>
            <p className="font-body text-sm text-muted-foreground leading-relaxed mb-5">
              This is so you can open the training on another device. You only choose it once.
            </p>
            <TrainingPasswordForm />
          </div>
        ) : null}

        {video ? (
          <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-black shadow-lg">
            <iframe
              src={video}
              className="absolute inset-0 h-full w-full"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              title={training.title}
            />
          </div>
        ) : (
          <div className="rounded-lg border border-border/40 bg-secondary p-8">
            <p className="font-body text-foreground leading-relaxed">
              Your payment is confirmed. The video player is not connected on this site yet. Email{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-primary underline underline-offset-2"
              >
                {siteConfig.email}
              </a>{" "}
              and I will make sure you can watch it.
            </p>
          </div>
        )}

        <div className="mt-8 rounded-lg border border-border/40 bg-card p-6 md:flex md:items-center md:justify-between gap-6">
          <div>
            <h2 className="font-heading text-2xl text-foreground mb-2">Your handout</h2>
            <p className="font-body text-sm text-muted-foreground leading-relaxed max-w-xl">
              Six pages to keep beside you: the losses you will meet, language that holds, the five
              things that harm, reflection prompts, and where to signpost.
            </p>
          </div>
          <a
            href="/api/training/handout"
            className="mt-4 md:mt-0 inline-flex shrink-0 items-center justify-center rounded-sm bg-primary px-6 py-3 font-body text-sm font-medium text-primary-foreground hover:bg-primary-dark"
          >
            Download the handout
          </a>
        </div>

        <p className="font-body text-sm text-muted-foreground mt-8">
          On another device,{" "}
          <Link href={training.accessPath} className="text-primary underline underline-offset-2">
            sign in
          </Link>{" "}
          with your password. Your{" "}
          <Link
            href={training.certificatePath}
            className="text-primary underline underline-offset-2"
          >
            certificate of attendance
          </Link>{" "}
          is ready to print for {email}.
        </p>
      </div>
    </section>
  )
}
