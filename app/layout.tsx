import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Manrope, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import DeferredMaterialSymbols from "./components/DeferredMaterialSymbols";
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

export const metadata: Metadata = {
  title: "Star Uniform | Premium Professional Attire",
  description:
    "Premium uniforms for chef, hotel, restaurant, bar, and catering — crafted for your brand.",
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
        {/* Preconnect to Google Fonts and R2 CDN for faster resource loading */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://pub-e2e706ed2ae544689d07df5df488ae62.r2.dev" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <DeferredMaterialSymbols />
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

        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
