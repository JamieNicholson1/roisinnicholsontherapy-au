const pressItems = [
  {
    outlet: "The Irish Times",
    type: "Feature article",
    title:
      "Grieving abroad: 'Every Irish emigrant expects and dreads the phone call they know will come'",
    description:
      "Roisin was interviewed as a psychotherapist specialising in grief and baby loss, on mourning from afar and the rituals that help.",
    href: "https://www.irishtimes.com/abroad/2026/03/29/grieving-abroad-every-irish-emigrant-expects-and-dreads-the-phone-call-they-know-will-come/",
  },
  {
    outlet: "Healing After Infant Loss podcast",
    type: "Podcast episode",
    title:
      "Stillbirth at 31 Weeks, Miscarriage Without Knowing and Pregnancy After Loss — Roisin's Story",
    description:
      "Roisin shares her own story of losing her son Arlo, her miscarriage, and her pregnancies after loss.",
    href: "https://www.youtube.com/watch?v=zuy97Wakhmo",
  },
  {
    outlet: "Healing After Infant Loss podcast",
    type: "Podcast episode",
    title:
      "Baby Loss Therapy: How It Helps After Miscarriage or Stillbirth",
    description:
      "A conversation about what baby loss therapy actually looks like, and how it helps.",
    href: "https://www.youtube.com/watch?v=yCxnYLs-iW8",
  },
]

export function PressSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="font-body text-xs tracking-[0.2em] text-primary uppercase mb-3">
              As Featured In
            </p>
            <h2 className="font-heading text-3xl md:text-4xl text-foreground text-balance">
              Listen &amp; Read
            </h2>
          </div>

          <div className="space-y-4">
            {pressItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-card rounded-lg p-6 md:p-7 border border-border/40 hover:border-primary/40 hover:shadow-md transition-all duration-200 group"
              >
                <div className="flex items-baseline justify-between gap-4 mb-2">
                  <p className="font-body text-xs tracking-[0.15em] text-primary uppercase">
                    {item.outlet}
                  </p>
                  <p className="font-body text-xs text-muted-foreground shrink-0">
                    {item.type}
                  </p>
                </div>
                <h3 className="font-heading text-lg md:text-xl text-foreground leading-snug mb-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
