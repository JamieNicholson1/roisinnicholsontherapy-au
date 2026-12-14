import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { BannerProvider } from '@/components/banner-provider'
import { MetaPixel } from '@/components/meta-pixel'
import { WaitlistBanner } from '@/components/waitlist-banner'
import { Header } from '@/components/header'
import { SiteFooter } from '@/components/site-footer'
import { siteConfig } from '@/lib/constants'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: 'Roisin Nicholson Therapy | Grief & Perinatal Loss Therapy Australia',
    template: '%s | Roisin Nicholson Therapy',
  },
  description: siteConfig.description,
  keywords: [
    'grief counselling Australia',
    'grief therapist online',
    'bereavement counselling Australia',
    'baby loss therapy Australia',
    'baby loss therapist',
    'miscarriage counselling Australia',
    'stillbirth support Australia',
    'pregnancy after loss counselling',
    'perinatal loss counselling',
    'grief counsellor online Australia',
    'pregnancy loss support Perth',
  ],
  alternates: {
    canonical: '/',
    languages: {
      'en-AU': 'https://www.roisinnicholsontherapy.com.au',
      'en-GB': 'https://www.roisinnicholsontherapy.com',
      'x-default': 'https://www.roisinnicholsontherapy.com',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_AU',
    url: siteConfig.url,
    siteName: "Roisin Nicholson Therapy",
    title: 'Roisin Nicholson Therapy | Grief & Perinatal Loss Therapy Australia',
    description: siteConfig.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Roisin Nicholson Therapy | Grief & Perinatal Loss Therapy Australia',
    description: siteConfig.description,
  },
  icons: {
    icon: [{ url: '/icon.png', type: 'image/png', sizes: '512x512' }],
    apple: '/apple-icon.png',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#6B7F5E',
}

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': `${siteConfig.url}/#organization`,
      name: "Roisin Nicholson Therapy",
      alternateName: "Roisin Nicholson — Grief & Perinatal Loss Therapist Australia",
      description: siteConfig.description,
      url: siteConfig.url,
      email: siteConfig.email,
      image: `${siteConfig.url}/images/roisin-icon.jpg`,
      logo: `${siteConfig.url}/images/roisin-icon.jpg`,
      areaServed: {
        '@type': 'Country',
        name: 'Australia',
      },
      priceRange: '$$',
      founder: { '@id': `${siteConfig.url}/#roisin` },
      sameAs: [siteConfig.instagram],
    },
    {
      '@type': 'Person',
      '@id': `${siteConfig.url}/#roisin`,
      name: 'Roisin Nicholson',
      image: `${siteConfig.url}/images/roisin-icon.jpg`,
      jobTitle: 'Person-Centred Psychotherapist',
      description:
        'PACFA registered, BACP accredited (UK) person-centred clinical counsellor supporting grief and loss of every kind, with a specialist focus on baby loss, miscarriage, stillbirth and pregnancy after loss. Based in Perth, Western Australia, working online across Australia. 2,000+ client hours over 7 years of qualified practice.',
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'University of Nottingham',
      },
      hasCredential: [
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'MA in Person-Centred Experiential Counselling & Psychotherapy Practice',
          educationalLevel: 'Postgraduate',
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'PACFA Reg. Clinical Counsellor (Australia)',
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'BACP Accredited Psychotherapist (UK)',
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'Foundation for Infant Loss — Pregnancy & Infant Loss Training',
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'Certified Rainbow Baby Specialist — Foundation for Infant Loss',
        },
      ],
      knowsAbout: [
        'Baby loss',
        'Miscarriage',
        'Stillbirth',
        'Pregnancy after loss',
        'Perinatal grief',
        'Grief counselling',
      ],
      url: `${siteConfig.url}/about`,
      sameAs: [siteConfig.instagram],
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-AU" className={`${cormorant.variable} ${dmSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="font-body antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:bg-primary focus:text-white focus:px-4 focus:py-2 focus:rounded-md"
        >
          Skip to main content
        </a>
        <BannerProvider>
          <WaitlistBanner />
          <Header />
          <main id="main-content">
            {children}
          </main>
        </BannerProvider>
        <SiteFooter />
        <Analytics />
        <MetaPixel />
      </body>
    </html>
  )
}
