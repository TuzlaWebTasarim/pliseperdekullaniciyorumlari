import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  preload: true,
})

export const metadata: Metadata = {
  metadataBase: new URL('https://pliseperdekullaniciyorumlari.com'),
  title: {
    default: 'Plise Perde Kullanıcı Yorumları - Gerçek Deneyimler Keşfet',
    template: '%s | Plise Perde Kullanıcı Yorumları',
  },
  description:
    'Plise Perde Kullanıcı Yorumları - Montajdan Teslimata Kadar Her Detayı Oku. 35+ Gerçek Deneyimle En İyi Kararı Ver!',
  keywords: [
    'plise perde kullanıcı yorumları',
    'plise perde',
    'pliseli perde',
    'plise perde montajı',
    'honeycomb plise perde',
    'gece gündüz plise perde',
    'saten plise perde',
    'keten plise perde',
    'plise perde fiyatları',
  ],
  authors: [{ name: 'Plise Perde Kullanıcı Yorumları' }],
  creator: 'Plise Perde Kullanıcı Yorumları',
  publisher: 'Plise Perde Kullanıcı Yorumları',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: 'https://pliseperdekullaniciyorumlari.com',
    siteName: 'Plise Perde Kullanıcı Yorumları',
    title: 'Plise Perde Kullanıcı Yorumları - Gerçek Deneyimler Keşfet',
    description:
      'Gerçek kullanıcıların plise perde değerlendirmeleri. Montaj kalitesi, kumaş dayanıklılığı ve teslimat deneyimlerini okuyun.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Plise Perde Kullanıcı Yorumları - Gerçek Deneyimler Keşfet',
    description:
      '35 doğrulanmış kullanıcı yorumu ile plise perde montajı ve ürün deneyimleri.',
  },
  alternates: {
    canonical: 'https://pliseperdekullaniciyorumlari.com',
  },
  verification: {
    google: 'fenetre-systems-verification',
  },
}

const schemaOrg = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://www.fenetresystems.com/#organization',
      name: 'Fenetre Systems',
      url: 'https://www.fenetresystems.com',
      logo: 'https://www.fenetresystems.com/logo.png',
      telephone: '+905403363873',
      email: 'info@fenetresystems.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Cumhuriyet Mah. 2233 Sok. No:4/A',
        addressLocality: 'Gebze',
        addressRegion: 'Kocaeli',
        addressCountry: 'TR',
      },
      sameAs: [
        'https://www.facebook.com/FenetreSystems/',
        'https://www.instagram.com/fenetresystems/',
        'https://x.com/FenetreSystems',
        'https://www.linkedin.com/company/fenetresystems/',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://pliseperdekullaniciyorumlari.com/#website',
      url: 'https://pliseperdekullaniciyorumlari.com',
      name: 'Plise Perde Kullanıcı Yorumları',
      publisher: { '@id': 'https://www.fenetresystems.com/#organization' },
      inLanguage: 'tr-TR',
    },
    {
      '@type': 'Product',
      name: 'Plise Perde Montajı',
      brand: { '@type': 'Brand', name: 'Fenetre Systems' },
      description:
        'Özel ölçüye üretilen, Türkiye ve Avrupa genelinde adrese teslim plise perde montaj hizmeti.',
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.97',
        reviewCount: '35',
        bestRating: '5',
        worstRating: '1',
      },
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="theme-color" content="#83bd81" />
        <meta name="geo.region" content="TR" />
        <meta name="geo.placename" content="Gebze, Kocaeli" />
      </head>
      <body className="font-inter antialiased mobile-bottom-space">{children}</body>
    </html>
  )
}
