import type { Metadata } from "next"
import Link from "next/link"
import { cookies } from "next/headers"
import { training } from "@/lib/training-config"
import { TrainingCertificate } from "@/components/training-certificate"
import { TrainingSignInForm } from "@/components/training-sign-in-form"
import { readCookieName, verifyAccessToken } from "@/lib/training"

export const metadata: Metadata = {
  title: "Certificate — Working with Baby Loss",
  robots: { index: false, follow: false },
}

export default async function CertificatePage() {
  const jar = await cookies()
  const email = verifyAccessToken(jar.get(readCookieName())?.value)

  if (!email) {
    return (
      <section className="pt-36 pb-24 md:pt-44">
        <div className="mx-auto max-w-xl px-6">
          <h1 className="font-heading text-4xl text-foreground mb-4">Sign in for your certificate</h1>
          <p className="font-body text-muted-foreground leading-relaxed mb-8">
            The certificate is part of the training. Sign in with the email you paid with.
          </p>
          <TrainingSignInForm />
        </div>
      </section>
    )
  }

  return (
    <section className="pt-36 pb-24 md:pt-44 print:pt-0 print:pb-0">
      <div className="mx-auto max-w-3xl px-6 print:px-0 print:max-w-none">
        <p className="print:hidden font-body text-xs tracking-[0.2em] text-primary uppercase mb-4">
          Certificate of attendance
        </p>
        <h1 className="print:hidden font-heading text-4xl text-foreground mb-4">
          Your certificate
        </h1>
        <p className="print:hidden font-body text-muted-foreground leading-relaxed mb-8">
          Add the name you want printed, then save it as a PDF. This is your attendance record for{" "}
          {email}.
        </p>
        <TrainingCertificate />
        <p className="print:hidden mt-8">
          <Link
            href={training.watchPath}
            className="font-body text-sm text-muted-foreground underline underline-offset-2 hover:text-primary"
          >
            Back to the recording
          </Link>
        </p>
      </div>
    </section>
  )
}
