export const siteConfig = {
  name: "Roisin Nicholson Therapy",
  tagline: "Grief and Perinatal Loss Therapy Australia",
  description:
    "Online grief and perinatal loss therapy across Australia with Roisin Nicholson — a therapist who has lived it. Support for the death of someone you love, miscarriage, stillbirth and pregnancy after loss. A safe space where none of your feelings are too much.",
  email: "info@roisinnicholsontherapy.com.au",
  freeCallUrl: "https://calendar.app.google/mADqtC92getjpCW59",
  instagram: "https://www.instagram.com/roisinnicholson.therapy",
  instagramHandle: "@roisinnicholson.therapy",
  griefCourse:
    "https://life-after-baby-loss-a-safe-space-to-land.teachery.co/payment",
  url: "https://www.roisinnicholsontherapy.com.au",
  // Meta Events Manager dataset ID (public — appears in page source wherever
  // the pixel runs). The Conversions API token lives in Vercel env, not here.
  metaPixelId: "28377680295215785",
}

export const perinatalLinks = [
  { label: "Miscarriage Counselling", href: "/miscarriage-counselling" },
  { label: "Stillbirth Support", href: "/stillbirth-support" },
  { label: "TFMR Support", href: "/tfmr-support" },
  { label: "Pregnancy After Loss", href: "/pregnancy-after-loss" },
]

export interface NavLink {
  label: string
  href: string
  children?: { label: string; href: string }[]
}

export const navLinks: NavLink[] = [
  { label: "About Roisin", href: "/about" },
  { label: "Perinatal Loss", href: perinatalLinks[0].href, children: perinatalLinks },
  { label: "Grief & Loss", href: "/grief-and-loss" },
  { label: "Therapy", href: "/therapy" },
  { label: "Pricing", href: "/pricing" },
  { label: "Grief Course", href: "/grief-course" },
  { label: "For Therapists", href: "/training/working-with-baby-loss" },
]

export const serviceLinks = [
  ...perinatalLinks,
  { label: "Grief & Loss Support", href: "/grief-and-loss" },
]

export const crisisResources = [
  { name: "Emergency services", contact: "000" },
  { name: "Lifeline", contact: "13 11 14" },
  { name: "PANDA (Perinatal Mental Health)", contact: "1300 726 306" },
  { name: "Red Nose Grief and Loss", contact: "1300 308 307" },
]
