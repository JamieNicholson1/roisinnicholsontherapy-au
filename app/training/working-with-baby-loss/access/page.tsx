import type { Metadata } from "next"
import Link from "next/link"
import { training } from "@/lib/training-config"
import { TrainingAccessForm } from "@/components/training-access-form"
import { TrainingPasswordForm } from "@/components/training-password-form"
import { TrainingSignInForm } from "@/components/training-sign-in-form"

export const metadata: Metadata = {
  title: "Sign in — Working with Baby Loss",
  robots: { index: false, follow: false },
}

export default async function AccessPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; forgot?: string; reset?: string }>
}) {
  const params = await searchParams
  const reset = params.reset

  return (
    <section className="pt-36 pb-24 md:pt-44">
      <div className="mx-auto max-w-xl px-6">
        <p className="font-body text-xs tracking-[0.2em] text-primary uppercase mb-4">
          For therapists
        </p>
        {reset ? (
          <>
            <h1 className="font-heading text-4xl text-foreground mb-4">Choose a new password</h1>
            <p className="font-body text-muted-foreground leading-relaxed mb-8">
              This sets the password for the training. Watching stays on the website after you sign in.
            </p>
            <TrainingPasswordForm resetToken={reset} />
          </>
        ) : params.forgot ? (
          <>
            <h1 className="font-heading text-4xl text-foreground mb-4">Forgot your password</h1>
            <p className="font-body text-muted-foreground leading-relaxed mb-8">
              Enter the email you paid with. If there is a purchase, you will get one email to choose
              a new password. It is not a link you need each time you watch.
            </p>
            <TrainingAccessForm />
          </>
        ) : (
          <>
            <h1 className="font-heading text-4xl text-foreground mb-4">Sign in to the training</h1>
            <p className="font-body text-muted-foreground leading-relaxed mb-8">
              Use the email you paid with and the password you chose. This device will then remember
              you for {training.sessionDays} days, so you can leave the recording and come back.
            </p>
            {params.error === "expired" ? (
              <p className="font-body text-sm text-foreground bg-secondary border border-border/40 rounded-lg p-4 mb-6">
                That password link has expired. Sign in with your password, or ask for a new one.
              </p>
            ) : null}
            <TrainingSignInForm />
          </>
        )}
        <p className="mt-8">
          <Link
            href={training.path}
            className="font-body text-sm text-muted-foreground underline underline-offset-2 hover:text-primary"
          >
            Back to the training
          </Link>
        </p>
      </div>
    </section>
  )
}
