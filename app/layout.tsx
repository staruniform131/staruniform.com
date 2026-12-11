import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Manrope, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import ConversionTracking from "./components/ConversionTracking";
import "./globals.css";


const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-headline",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const SITE_URL = "https://www.staruniform.store";
const SITE_DESCRIPTION =
  "Catering, hotel, restaurant and bar uniforms in bulk from Star Uniform, M.G Road Crossing, Kolkata. Chef coats, waiter and housekeeping uniforms with your logo. Get a quote on WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Star Uniform Kolkata | Catering, Hotel, Restaurant & Bar Uniforms",
    template: "%s",
  },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Star Uniform",
    title: "Star Uniform Kolkata | Catering, Hotel, Restaurant & Bar Uniforms",
    description: SITE_DESCRIPTION,
    images: [{ url: "/images/hero-chef.webp" }],
    locale: "en_IN",
  },
  robots: { index: true, follow: true },
};

/** Local business details for Google (shows phone, area and hours in search). */
const LOCAL_BUSINESS_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: "Star Uniform",
  url: SITE_URL,
  logo: `${SITE_URL}/images/star-uniform-logo.png`,
  image: `${SITE_URL}/images/hero-chef.webp`,
  telephone: "+91-8100674659",
  email: "staruniform118@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "M.G Road Crossing",
    addressLocality: "Kolkata",
    addressRegion: "West Bengal",
    addressCountry: "IN",
  },
  areaServed: ["Kolkata", "West Bengal", "Odisha"],
  description: SITE_DESCRIPTION,
};

/** Enables env(safe-area-inset-*) for notched phones and home-indicator spacing */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// Google Analytics 4 — staruniform.store web stream
const GA_MEASUREMENT_ID = "G-242R80SJEF";
// Google Ads conversion tag
const GOOGLE_ADS_ID = "AW-1804975853";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        {/* Fonts are self-hosted by next/font; only the image CDN needs a warm-up */}
        <link rel="dns-prefetch" href="https://pub-e2e706ed2ae544689d07df5df488ae62.r2.dev" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(LOCAL_BUSINESS_JSON_LD) }}
        />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${manrope.variable} bg-surface font-body text-on-surface antialiased selection:bg-primary selection:text-on-primary`}
      >
        {children}

        {/* Google tag (gtag.js) — GA4 + Google Ads via single loader */}
        <Script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-gtag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
            gtag('config', '${GOOGLE_ADS_ID}');
          `}
        </Script>

        <ConversionTracking />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
