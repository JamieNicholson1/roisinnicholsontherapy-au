# Still Held — Launch Notes & Follow-Ups

Working notes for the Still Held (stillheld.com.au) launch. This repo was
forked from the UK site (roisinnicholsontherapy.com) on 9 Aug 2026.

## Blocking before deploy

- [ ] **Register domains** (ABN exists, so can be done today):
      `stillheld.com.au` (primary), `stillheld.au`, `stillheldtherapy.com.au`,
      `babylosstherapy.com.au` (defensive, redirect to primary)
- [ ] **Claim Instagram handles**: check `@stillheld` in-app and claim
      immediately; also `@stillheld.therapy`, `@stillheld.au`.
      Note: a Canadian non-profit "Still Held Pregnancy and Infant Loss
      Foundation" (incorporated Jan 2026, Hamilton ON) exists and owns
      stillheld.com — claiming the IG handle first matters.
- [ ] **New Mailchimp audience** for AU waitlist; set env vars on Vercel:
      `MAILCHIMP_API_KEY`, `MAILCHIMP_LIST_ID`, `MAILCHIMP_SERVER_PREFIX`
- [ ] **Email address**: set up hello@stillheld.com.au (currently referenced
      throughout site)
- [ ] **Confirm session price**: currently A$220 / 50 min (brief said
      "over A$200")
- [ ] New Vercel project + point domain

## Content follow-ups (from Jamie, 9 Aug 2026)

- [ ] **Full qualifications list** — Jamie to get from Roisin: degree titles,
      institutions, years, BACP accreditation year, specialist trainings,
      client hours. Update About page credentials section.
- [ ] **ACA / PACFA registration numbers** — registration in progress for
      both; publish numbers when they land, update the "underway" wording in
      About credentials + add to JSON-LD.
- [ ] **Testimonials** — Jamie asking Roisin for consented client/course
      testimonials. Add a testimonials section to homepage + service pages.
- [ ] **Press & podcasts** — Roisin appeared on two podcasts and was featured
      in The Irish Times (article on grief and living abroad). Jamie to find
      links. Add an "As featured in" strip + link them (E-E-A-T + backlinks).
- [ ] **Meta Pixel** — removed the UK pixel from layout.tsx. Create a new
      pixel for Still Held if running Meta ads, re-add to layout.
- [ ] **OG image** — create a branded Open Graph image (1200x630) and add
      `images` to the openGraph/twitter metadata in layout.tsx.
- [ ] **Hero/portrait images** — currently reusing UK site images in
      /public/images. Consider a Perth-era photoshoot for the AU brand.

## Legal / compliance

- [ ] Terms & privacy adapted from UK versions (jurisdiction → Australia,
      Privacy Act 1988, OAIC, AU crisis lines). **Needs a proper review by an
      Australian lawyer** — especially therapy service terms and course refund
      policy under Australian Consumer Law.
- [ ] Confirm whether counselling services are GST-free (health services
      exemption) or GST applies to the A$220 price. Talk to an AU accountant.
- [ ] Business name registration for "Still Held" under the ABN (ASIC).
- [ ] Professional indemnity insurance valid for practising in Australia.
- [ ] Consider AU trademark application for "Still Held" (IP Australia) given
      the Canadian namesake.

## SEO growth tasks (post-launch)

- [ ] Google Business Profile: "Still Held — Baby Loss Therapy" (Perth,
      online service area). Single biggest local-search lever.
- [ ] Google Search Console: verify domain, submit sitemap.
- [ ] Backlink outreach: Red Nose Grief and Loss, Pink Elephants Support
      Network, Bears of Hope, COPE directory, GP referral lists, AU
      counselling directories (e.g. Psychology Today AU, GoodTherapy).
- [ ] Blog/articles targeting long-tail queries ("what to say to someone
      whose baby died", "returning to work after stillbirth australia", etc.)
- [ ] When UK site winds down: 301-redirect roisinnicholsontherapy.com to
      stillheld.com.au to transfer domain authority.

## Strategy decisions made (9 Aug 2026)

- Brand: **Still Held** — premium umbrella brand, Roisin as the face.
- Domain: stillheld.com.au primary; babylosstherapy.com.au defensive.
- SEO strategy: keyword targeting via service pages
  (/miscarriage-counselling, /stillbirth-support, /pregnancy-after-loss),
  not via the domain name.
- Business model: Phase 1 = premium 1:1 therapy (A$220, waitlist-gated) to
  fund transition off UK evening clients. Phase 2 = rebuild course funnel
  under Still Held. Phase 3 = professional training arm using "perinatal
  loss" language for clinicians/midwives.
- Terminology: consumer pages use "baby loss / miscarriage / stillbirth"
  (what parents search); "perinatal loss" reserved for future professional
  audience.
- The existing Teachery course stays linked as-is for launch; rebrand under
  Still Held later.
- Arlo's name is public and used on the site (About, homepage, stillbirth
  page) — per Jamie, 9 Aug 2026.
