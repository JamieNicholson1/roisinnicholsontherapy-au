import type { Metadata } from "next"
import { GuideArticle } from "@/components/guide-article"

const question = "Do counsellors get a Medicare rebate in Australia?"
const answer =
  "No. Counsellors are not eligible for a Medicare rebate in Australia. A GP mental health treatment plan can rebate sessions with a psychologist, a mental health social worker or a mental health occupational therapist. It does not rebate a PACFA counsellor. My sessions are A$180, paid privately by bank transfer before the session."

export const metadata: Metadata = {
  title: "Medicare and Private Health for Counselling",
  description:
    "Counsellors in Australia are not eligible for a Medicare rebate. Roisin Nicholson explains private-pay sessions and when private health rebates are not yet available.",
  alternates: { canonical: "/guides/medicare-and-private-health" },
}

export default function MedicareGuidePage() {
  return (
    <GuideArticle
      path="/guides/medicare-and-private-health"
      question={question}
      answer={answer}
      related={[
        { href: "/pricing", label: "Pricing and how payment works" },
        { href: "/about", label: "Credentials" },
      ]}
    >
      <section>
        <h2 className="font-heading text-2xl md:text-3xl text-foreground mb-4">
          Private health
        </h2>
        <p>
          Some private health funds can rebate counselling once a counsellor
          is a PACFA clinical member with current professional insurance and is
          registered with that fund. PACFA&apos;s agreements are with Medibank,
          ahm, Bupa, HCF, and the funds in the Australian Regional Health Group.
          I am a PACFA registered clinical counsellor. I am not registered with
          those funds yet.
        </p>
        <p className="mt-4">
          Before PACFA can issue that insurance, I need to complete an
          in-person first aid course in Australia. I am planning to do this in
          mid-February 2027. Until a fund has actually registered me, there is
          no private health rebate, and I will not ask you to try to claim one.
          I will update this page when a rebate is something you can use.
        </p>
      </section>
      <section>
        <h2 className="font-heading text-2xl md:text-3xl text-foreground mb-4">
          What you pay now
        </h2>
        <p>
          A session is A$180 for 50 minutes, paid by bank transfer before we
          meet. The first conversation, a 15-minute call, is free. You can
          decide after that whether you want to continue.
        </p>
      </section>
    </GuideArticle>
  )
}
