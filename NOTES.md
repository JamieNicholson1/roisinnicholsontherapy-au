# Roisin Nicholson Therapy (AU) — Launch Notes & Follow-Ups

Working notes for the Australian site launch (roisinnicholsontherapy.com.au).
This repo was forked from the UK site (roisinnicholsontherapy.com) on
9 Aug 2026. Brand decision updated 16 Aug 2026: keeping **Roisin Nicholson
Therapy** (Still Held was explored and dropped).

## Blocking before deploy

- [ ] **Register domains** (ABN exists, so can be done today):
      `roisinnicholsontherapy.com.au` (primary),
      `babylosstherapy.com.au` (defensive, redirect to primary)
- [x] **Mailchimp** — DONE (Aug 2026): decided to share the single existing
      audience (paid plan bills per contact; separate AU audience would
      double-count anyone on both). AU signups are tagged `source:au-site`
      plus `country:` and `support:` tags. Env vars set on Vercel production.
      Tested end-to-end on the live site. To segment AU signups in
      Mailchimp: Audience > Tags > `source:au-site`.
- [x] **Meta ads tracking** — DONE (Sep 2026): pixel live (dataset
      28377680295215785), browser Lead event with dedup eventId, AND
      Conversions API active (META_CAPI_TOKEN in Vercel production; verified
      end-to-end via live signup — events_received:1). Note: Meta's Events
      Manager tokens carry a misleading `read_ads_dataset_quality` scope but
      CAN send events. Remaining: (1) update privacy policy to disclose Meta
      Pixel; (2) Meta restricts health-related targeting — keep ad
      creative/events generic (Lead, PageView only).
- [ ] **UK site**: add reciprocal hreflang tags (`en-GB` self, `en-AU` ->
      www.roisinnicholsontherapy.com.au, `x-default` -> UK). The AU site
      already emits its half. Optionally tag UK-site signups
      `source:uk-site` for symmetry.
- [ ] **Email address**: set up info@roisinnicholsontherapy.com.au
      (referenced throughout site)
- [x] **Confirm session price**: A$180 / 50 min as of Sep 2026 (brief said
      "over A$200")
- [ ] New Vercel project + point domain

## Content follow-ups (from Jamie)

- [x] **Two client reviews** — DONE: Amy (first-name consent) + F, 35
      (gender/age consent). Live on homepage + miscarriage-counselling +
      pregnancy-after-loss pages.
- [x] **Full qualifications list** — DONE: MA Nottingham 2019, BACP Accred
      2021, Foundation for Infant Loss 2024, Rainbow Baby certification 2024,
      EMDR trained 2026, 7 yrs/2,000+ hrs. On About + JSON-LD.
- [x] **PACFA registration** — DONE (Sep 2026): "PACFA Reg. Clinical
      Counsellor" — exact designation used on legal pages, About, homepage
      badge, JSON-LD, llms.txt. Next: publish membership number when to
      hand; apply for health-fund provider numbers (Medibank/ahm, Bupa,
      ARHG batch) via the PACFA portal.
- [x] **EMDR** — DONE (Dec 2026): About credential now reads "EMDR trained — EMDR Academy (2026)".
- [x] **Press & podcasts** — DONE: Irish Times feature (Mar 2026) + two
      Healing After Infant Loss podcast episodes, linked on About page.
- [x] **Meta Pixel** — DONE: AU pixel 28377680295215785 live in layout via
      components/meta-pixel.tsx, plus server-side CAPI in the waitlist route.
- [ ] **OG image** — create a branded Open Graph image (1200x630) and add
      `images` to openGraph/twitter metadata in layout.tsx.
- [ ] **Images** — new Perth golden-hour portraits installed (homepage/About).
      Still reusing UK shots: roisin-therapy.jpg (Therapy page, square),
      roisin-lifestyle.jpg (About outside-of-work, square), hero-bg.jpg
      (homepage hero background). Replace when more AU photos exist.

## Legal / compliance

- [ ] Terms & privacy adapted from UK versions (jurisdiction → Australia,
      Privacy Act 1988, OAIC, AU crisis lines). **Needs review by an
      Australian lawyer** — especially course refund policy under Australian
      Consumer Law.
- [ ] Confirm GST treatment of counselling fees (health services exemption?)
      with an AU accountant.
- [ ] Professional indemnity insurance valid for practising in Australia.

## SEO growth tasks (post-launch)

- [ ] Google Business Profile: "Roisin Nicholson Therapy — Baby Loss
      Counselling" (Perth, online service area). Biggest local-search lever.
- [ ] Google Search Console: verify domain, submit sitemap.
- [ ] Backlink outreach: Red Nose Grief and Loss, Pink Elephants Support
      Network, Bears of Hope, COPE directory, GP referral lists, AU
      counselling directories.
- [ ] Blog/articles targeting long-tail queries ("what to say to someone
      whose baby died", "returning to work after stillbirth australia", etc.)
- [ ] When UK site winds down: 301-redirect roisinnicholsontherapy.com to
      the .com.au to transfer domain authority.

## Strategy decisions made

- Brand: **Roisin Nicholson Therapy** (16 Aug 2026) — continuity with her
  .com, Instagram (@roisinnicholson.therapy, 10k followers) and UK identity.
  "Still Held" was explored (domains were available; a Canadian namesake
  foundation exists) and dropped in favour of her name.
- Palette: UK sage/cream retained for brand continuity across both sites.
- Domain: roisinnicholsontherapy.com.au primary; babylosstherapy.com.au
  defensive.
- SEO strategy: keyword targeting via service pages
  (/miscarriage-counselling, /stillbirth-support, /pregnancy-after-loss),
  not via the domain name.
- Business model: Phase 1 = premium 1:1 therapy (A$220, waitlist-gated) to
  fund transition off UK evening clients. Phase 2 = rebuild course funnel.
  Phase 3 = professional training arm using "perinatal loss" language for
  clinicians/midwives (can live under a product brand later).
- Terminology: consumer pages use "baby loss / miscarriage / stillbirth"
  (what parents search); "perinatal loss" reserved for future professional
  audience.
- The existing Teachery course stays linked as-is for launch.
- Arlo's name is public and used on the site (About, homepage, stillbirth
  page) — per Jamie, 9 Aug 2026. Roisin to approve exact passages.
