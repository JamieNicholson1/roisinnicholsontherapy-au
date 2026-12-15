import type { Metadata } from "next"
import { GuideArticle } from "@/components/guide-article"

const question = "What can I say after a miscarriage?"
const answer =
  "After a miscarriage, say that you are sorry. If the parents have named the baby, use the name. You do not need to ask how many weeks they were, find a reason that this has happened, or call this an early loss."

export const metadata: Metadata = {
  title: "What to Say After a Miscarriage",
  description:
    "Simple words for friends and family after a miscarriage, and a note for parents who do not owe anyone a long reply. From Roisin Nicholson, a bereaved mum and PACFA registered counsellor in Australia.",
  alternates: { canonical: "/guides/what-to-say-after-a-miscarriage" },
}

export default function MiscarriageWordsGuidePage() {
  return (
    <GuideArticle
      path="/guides/what-to-say-after-a-miscarriage"
      question={question}
      answer={answer}
      related={[
        { href: "/miscarriage-counselling", label: "Miscarriage counselling" },
        { href: "/pregnancy-after-loss", label: "Pregnancy after loss" },
      ]}
    >
      <section>
        <h2 className="font-heading text-2xl md:text-3xl text-foreground mb-4">
          If you are the parent
        </h2>
        <p>
          You do not have to explain the pregnancy, the weeks, or why this
          hurts. You do not have to answer every message. A short reply is
          enough: &ldquo;Thank you. I can&apos;t talk much at the moment.&rdquo;
          If you want one person who will not call this an early loss, that is
          what the therapy is for. Red Nose Grief and Loss are available to
          support you 24 hours a day, 7 days a week, on 1300 308 307. If you
          are in immediate danger, call 000.
        </p>
      </section>
      <section>
        <h2 className="font-heading text-2xl md:text-3xl text-foreground mb-4">
          If you love someone who has had a miscarriage
        </h2>
        <p>Words that usually land gently:</p>
        <ul className="mt-4 space-y-2 list-disc pl-5">
          <li>&ldquo;I am so sorry.&rdquo;</li>
          <li>
            &ldquo;I am so sorry that [name] died.&rdquo; Use the name only if
            they have named the baby.
          </li>
          <li>&ldquo;I don&apos;t know what to say. I am here.&rdquo;</li>
          <li>
            &ldquo;I can drop a meal on Thursday. I won&apos;t stay unless you
            want me to.&rdquo;
          </li>
        </ul>
        <p className="mt-4">
          Do not ask how many weeks they were. Offer one specific thing, and
          then do it. Send the message again in a few weeks, when other people
          have gone quiet.
        </p>
      </section>
      <section>
        <h2 className="font-heading text-2xl md:text-3xl text-foreground mb-4">
          What tends to hurt, even when it is meant kindly
        </h2>
        <ul className="space-y-2 list-disc pl-5">
          <li>&ldquo;At least it was an early loss.&rdquo;</li>
          <li>&ldquo;At least you can try again.&rdquo;</li>
          <li>&ldquo;Everything happens for a reason.&rdquo;</li>
          <li>&ldquo;It wasn&apos;t really a baby yet.&rdquo;</li>
        </ul>
        <p className="mt-4">
          Silence is kinder than a sentence that makes the loss smaller. I have
          had a miscarriage myself. I know how ordinary comments can land.
        </p>
      </section>
    </GuideArticle>
  )
}
