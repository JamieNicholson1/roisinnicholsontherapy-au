import type { Metadata } from "next"
import { GuideArticle } from "@/components/guide-article"

const question = "What happens on the free 15-minute call?"
const answer =
  "The free call is 15 minutes, online, with me, Roisin Nicholson. It is a conversation so you can get a sense of how I work before any therapy begins. It is not a counselling session. You can tell me as much or as little as you want. If it does not feel right, that is absolutely fine. Ongoing therapy is A$180 for 50 minutes, only if we both want to continue."

export const metadata: Metadata = {
  title: "What Happens on the Free 15-Minute Call",
  description: answer,
  alternates: { canonical: "/guides/what-happens-on-the-free-call" },
}

export default function FreeCallGuidePage() {
  return (
    <GuideArticle
      path="/guides/what-happens-on-the-free-call"
      question={question}
      answer={answer}
      related={[
        { href: "/pricing", label: "Fees, payment and rebates" },
        { href: "/about", label: "About Roisin" },
        { href: "/therapy", label: "How therapy sessions work" },
      ]}
    >
      <section>
        <h2 className="font-heading text-2xl md:text-3xl text-foreground mb-4">
          What we might cover
        </h2>
        <ul className="space-y-2 list-disc pl-5">
          <li>What you are carrying, in whatever words you have.</li>
          <li>How I work, and whether I am the right person.</li>
          <li>The fee, the time, and that sessions are online.</li>
          <li>Whether you want to book a paid session, or not.</li>
        </ul>
      </section>
      <section>
        <h2 className="font-heading text-2xl md:text-3xl text-foreground mb-4">
          What it is not
        </h2>
        <p>
          There is no charge and no follow-up pressure. You do not have to
          decide on the call. It is not a crisis service. If you are in
          immediate danger, call 000. Lifeline is 13 11 14.
        </p>
      </section>
      <section>
        <h2 className="font-heading text-2xl md:text-3xl text-foreground mb-4">
          If a calendar feels like too much
        </h2>
        <p>
          Email me at info@roisinnicholsontherapy.com.au and I will reply
          myself. You do not have to book to ask a question.
        </p>
      </section>
    </GuideArticle>
  )
}
