import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { BannerProvider } from '@/components/banner-provider'
import { WaitlistBanner } from '@/components/waitlist-banner'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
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
    default: 'Still Held | Baby Loss Therapy Australia',
    template: '%s | Still Held',
  },
  description: siteConfig.description,
  keywords: [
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
  },
  openGraph: {
    type: 'website',
    locale: 'en_AU',
    url: siteConfig.url,
    siteName: 'Still Held',
    title: 'Still Held | Baby Loss Therapy Australia',
    description: siteConfig.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Still Held | Baby Loss Therapy Australia',
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#9D6B5E',
}

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': `${siteConfig.url}/#organization`,
      name: 'Still Held',
      alternateName: 'Still Held Baby Loss Therapy',
      description: siteConfig.description,
      url: siteConfig.url,
      email: siteConfig.email,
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
      jobTitle: 'Person-Centred Psychotherapist',
      description:
        'BACP accredited (UK) person-centred psychotherapist specialising in baby loss, miscarriage, stillbirth and pregnancy after loss. Based in Perth, Western Australia, working online across Australia.',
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
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
