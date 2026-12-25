// ============================================================
// FILE: src/app/layout.js
// PURPOSE: Root layout with complete SEO setup including
//          canonical URLs, JSON-LD schema, Open Graph images,
//          and all meta tags required for Google ranking.
// PLACEMENT: src/app/layout.js (REPLACE existing file)
// ============================================================

import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/next"
import Script from 'next/script';

// ── Google Font setup ────────────────────────────────────────
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

// ── Site base URL ────────────────────────────────────────────
const BASE_URL = 'https://www.sandcalculator.online';

// ── Site-wide SEO Metadata ───────────────────────────────────
export const metadata = {
  // ── Basic ──────────────────────────────────────────────────
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'Sand Calculator — Cubic Yards, Tons & 50 lb Bags',
    template: '%s | Sand Calculator',
  },
  description:
    'Free sand and material calculators for cubic yards, US tons, and bags — sand, aggregate, gravel, topsoil, cement, lawn seed, sod, and fertilizer.',
  keywords: [
    'sand calculator',
    'sand estimator',
    'how much sand do i need',
    'cubic yards of sand',
    'sand calculator for pavers',
    'aquarium sand calculator',
    'pool sand calculator',
    'sandbox sand calculator',
    'sand for artificial grass',
    'sand and cement calculator',
    'sand for concrete',
    'sand for brickwork',
    'sand calculator online free',
    'sand weight calculator',
    'sand volume calculator',
    'aggregate calculator',
    'gravel calculator',
    'crushed stone calculator',
    'topsoil calculator',
    'dirt calculator',
    'mulch calculator',
    'cement calculator',
    'lawn seed calculator',
    'sod calculator',
    'fertilizer calculator',
  ],


  // ── Authors ────────────────────────────────────────────────
  authors: [{ name: 'Sand Calculator', url: BASE_URL }],
  creator: 'Sand Calculator',
  publisher: 'Sand Calculator',

  // ── Open Graph ─────────────────────────────────────────────
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: BASE_URL,
    siteName: 'Sand Calculator',
    title: 'Sand Calculator — Cubic Yards, Tons & 50 lb Bags',
    description:
      'Calculate how much sand you need in cubic yards, US tons, and 50 lb bags for yards, pavers, pools, aquariums, sandboxes and more.',
  },

  // ── Twitter ────────────────────────────────────────────────
  twitter: {
    card: 'summary_large_image',
    title: 'Sand Calculator — Cubic Yards, Tons & 50 lb Bags',
    description:
      'Calculate how much sand you need in cubic yards, US tons, and 50 lb bags.',
  },

  // ── Robots ─────────────────────────────────────────────────
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  // ── Verification (add after Google Search Console setup) ───
  // verification: {
  //   google: 'your-google-verification-code',
  // },
};

// ── Website JSON-LD Schema ───────────────────────────────────
const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Sand Calculator',
  url: BASE_URL,
  description:
    'Free online material calculators for sand, aggregate, stone, soil, cement, and lawn projects.',
};

// ── Organization JSON-LD Schema ──────────────────────────────
const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Sand Calculator',
  url: BASE_URL,
  logo: `${BASE_URL}/logo.svg`,
  sameAs: [],
  contactPoint: {
    '@type': 'ContactPoint',
    email: 'contact@sandcalculator.online',
    contactType: 'customer service',
  },
};

// ── Root Layout Component ────────────────────────────────────
const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const ADSENSE_ID = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable} data-scroll-behavior="smooth">
      <head>
        {/* ── JSON-LD Structured Data ── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />

        {/* ── Favicon tags — using brand logo ── */}
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="icon" href="/favicon.svg" sizes="any" type="image/svg+xml" />
        <link rel="shortcut icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/logo.svg" />

        {/* ── Theme color for mobile browsers ── */}
        <meta name="theme-color" content="#FAF6EF" />

        {/* ── Geo targeting (optional but helpful) ── */}
        <meta name="geo.region" content="US" />
        <meta name="language" content="English" />
      </head>
      <body className="bg-dark-950 text-gray-100 font-sans antialiased flex flex-col min-h-screen">

        {/* ── Site Header ── */}
        <Header />

        {/* ── Main content ── */}
        <main className="flex-grow">
          {children}
        </main>

        {/* ── Site Footer ── */}
        <Footer />

        {/* ── Vercel Analytics ── */}
        <Analytics />

        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="google-analytics" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
            </Script>
          </>
        )}
        {ADSENSE_ID && (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_ID}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}

        {/* ── Vercel Speed Insights ── */}
        <SpeedInsights />



      </body>
    </html>
  );
}