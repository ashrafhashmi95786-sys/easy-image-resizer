import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const siteUrl = "https://easyimageresizertools.com";
const googleAnalyticsId = "G-7TQEJWK2S2";
const googleAdsenseId = "ca-pub-3619322932821521";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Easy Image Resizer Tools",
      url: siteUrl,
      logo: `${siteUrl}/logo.svg`,
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "Easy Image Resizer Tools",
      url: siteUrl,
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en",
    },
    {
      "@type": "WebApplication",
      "@id": `${siteUrl}/#webapplication`,
      name: "Easy Image Resizer Tools",
      url: siteUrl,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any",
      browserRequirements: "A modern web browser with JavaScript enabled",
      description: "Free browser-based tools to resize and compress JPG, PNG and WebP images, crop photos, set custom dimensions, and convert image formats.",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      featureList: [
        "Resize images to a maximum target of 20KB, 50KB or 100KB",
        "Custom image file-size targets from 5KB to 2000KB",
        "Image compression and quality adjustment",
        "Custom pixel dimensions and quick crop",
        "Passport-style photo and signature starter presets",
        "JPG and PNG conversion",
        "Local in-browser image processing"
      ],
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en"
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: siteUrl },
  title: { default: "Free Online Image Resizer & Photo Compressor", template: "%s | Easy Image Resizer Tools" },
  description: "Resize images to 20KB, 50KB or 100KB, compress photos, create passport photos, resize signatures and adjust dimensions — free in your browser.",
  applicationName: "Easy Image Resizer Tools",
  icons: {
    icon: [
      { url: "/favicon-96.png", type: "image/png", sizes: "96x96" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: [{ url: "/favicon.ico", type: "image/x-icon" }],
  },
  keywords: ["free online image resizer", "photo compressor", "resize image to 20KB", "resize image to 50KB", "resize image to 100KB", "image compressor online", "passport size photo resizer", "signature size reducer", "JPG to PNG", "PNG to JPG"],
  openGraph: { type: "website", locale: "en_IN", url: siteUrl, siteName: "Easy Image Resizer Tools", title: "Free Online Image Resizer & Photo Compressor", description: "Resize images to 20KB, 50KB or 100KB, compress photos, create passport photos, resize signatures and adjust dimensions — free in your browser." },
  robots: { index: true, follow: true },
  verification: {
    google: "WmwD7ZOSJjsqZT0z72r0EuQrq-_WSJPm6mFlJf5Fx0o",
    other: {
      "msvalidate.01": "C3929D689BCE822AE170B88B3DF0BEF5",
    },
  },
  other: {
    "google-adsense-account": googleAdsenseId,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <Script
        id="google-adsense"
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${googleAdsenseId}`}
        async
        crossOrigin="anonymous"
        strategy="beforeInteractive"
      />
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        {children}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', '${googleAnalyticsId}');
          `}
        </Script>
      </body>
    </html>
  );
}
