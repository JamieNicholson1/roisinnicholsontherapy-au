import type { Metadata } from "next"
import { GuideArticle } from "@/components/guide-article"

const question = "Can I see a grief counsellor online from another state?"
const answer =
  "Yes. If you live in Queensland, New South Wales, Victoria, South Australia, Western Australia, Tasmania, the ACT or the Northern Territory, you can see me online. I am Roisin Nicholson, a PACFA registered clinical counsellor (33963), based in Perth. Sessions are 50 minutes by secure video and cost A$180. I also work with clients in New Zealand. I cannot work with clients in the USA or Canada."

export const metadata: Metadata = {
  title: "Online Grief Counselling Across Australia",
  description: answer,
  alternates: { canonical: "/guides/online-counselling-across-australia" },
}

export default function OnlineCounsellingGuidePage() {
  return (
    <GuideArticle
      path="/guides/online-counselling-across-australia"
      question={question}
      answer={answer}
      related={[
        { href: "/therapy", label: "How online therapy works" },
        { href: "/grief-and-loss", label: "Grief and loss support" },
        { href: "/pricing", label: "Session fee and payment" },
      ]}
    >
      <section>
        <h2 className="font-heading text-2xl md:text-3xl text-foreground mb-4">
          You do not have to be in Perth
        </h2>
        <p>
          The session happens wherever you have a private spot and a reasonable
          internet connection. People join from the sofa, the car, or a spare
          room at work. There is no waiting room and no need to travel.
        </p>
      </section>
      <section>
        <h2 className="font-heading text-2xl md:text-3xl text-foreground mb-4">
          Time zones
        </h2>
        <p>
          I book across Australian time zones, including daylight saving, and
          New Zealand time. On the free call we pick a time that is actually
          workable for you, not a time that only suits me. If you are in
          Queensland, New South Wales, Victoria, Tasmania, South Australia, the
          ACT, the Northern Territory or New Zealand, say so when you book and
          we will use your local time.
        </p>
      </section>
      <section>
        <h2 className="font-heading text-2xl md:text-3xl text-foreground mb-4">
          What this is, and what it is not
        </h2>
        <p>
          I work with grief of all kinds, with a particular focus on
          miscarriage, stillbirth, pregnancy after loss and parenting after
          loss. I do not provide a crisis service. If you or someone else is in
          immediate danger, call 000. Lifeline is 13 11 14. For perinatal
          mental health, PANDA is 1300 726 306. Red Nose Grief and Loss is
          1300 308 307.
        </p>
      </section>
    </GuideArticle>
  )
}
