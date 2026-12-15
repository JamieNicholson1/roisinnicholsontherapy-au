import type { Metadata } from "next"
import { GuideArticle } from "@/components/guide-article"

const question = "What can I say after a stillbirth?"
const answer =
  "After a stillbirth, the most helpful thing to say is simple. If you know the baby's name, use it. Say that you are sorry their baby died. You do not need to explain the death, look for a reason, or tell the parents how they should feel."

export const metadata: Metadata = {
  title: "What to Say After a Stillbirth",
  description:
    "Simple words for friends and family after a stillbirth, and a note for parents who do not owe anyone a long reply. From Roisin Nicholson, a bereaved mum and PACFA registered counsellor in Australia.",
  alternates: { canonical: "/guides/what-to-say-after-a-stillbirth" },
}

export default function StillbirthWordsGuidePage() {
  return (
    <GuideArticle
      path="/guides/what-to-say-after-a-stillbirth"
      question={question}
      answer={answer}
      related={[
        { href: "/stillbirth-support", label: "Stillbirth counselling" },
        { href: "/pregnancy-after-loss", label: "Pregnancy after loss" },
      ]}
    >
      <section>
        <h2 className="font-heading text-2xl md:text-3xl text-foreground mb-4">
          If you are the parent
        </h2>
        <p>
          You do not have to teach people how to talk to you, and you do not
          have to answer every message. A short reply is enough: &ldquo;Thank
          you. I can&apos;t talk much at the moment.&rdquo; If you want one
          person who already understands stillbirth, that is what the therapy
          is for. You can also call Red Nose Grief and Loss on 1300 308 307.
          If you are in immediate danger, call 000.
        </p>
      </section>
      <section>
        <h2 className="font-heading text-2xl md:text-3xl text-foreground mb-4">
          If you love someone whose baby died
        </h2>
        <p>Words that usually land gently:</p>
        <ul className="mt-4 space-y-2 list-disc pl-5">
          <li>&ldquo;I am so sorry that [baby&apos;s name] died.&rdquo;</li>
          <li>&ldquo;I don&apos;t know what to say. I am here.&rdquo;</li>
          <li>
            &ldquo;I can bring dinner on Thursday. I won&apos;t stay unless you
            want me to.&rdquo;
          </li>
        </ul>
        <p className="mt-4">
          Use the baby&apos;s name if the parents have shared it. Say the word
          died. Offer one specific thing, and then do it. Send the message
          again in a month, when other people have gone quiet.
        </p>
      </section>
      <section>
        <h2 className="font-heading text-2xl md:text-3xl text-foreground mb-4">
          What tends to hurt, even when it is meant kindly
        </h2>
        <ul className="space-y-2 list-disc pl-5">
          <li>&ldquo;At least you can try again.&rdquo;</li>
          <li>&ldquo;Everything happens for a reason.&rdquo;</li>
          <li>&ldquo;You are so strong.&rdquo;</li>
          <li>
            Comparing the loss with someone else&apos;s story, or rushing them
            toward hope.
          </li>
        </ul>
        <p className="mt-4">
          Silence is kinder than a sentence that tries to make the death
          smaller. My own son, Arlo, was stillborn. I know how ordinary
          comments can land.
        </p>
      </section>
    </GuideArticle>
  )
}
