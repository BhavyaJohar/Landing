import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/fraunces/wght-italic.css";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "./globals.css";
import { siteConfig } from "@/lib/site";
import { Header } from "@/components/ui/header";
import { Footer } from "@/components/ui/footer";

const googleAnalyticsId = process.env.NEXT_PUBLIC_GA_ID;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", rel: "icon" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/android-chrome-192x192.png",
    shortcut: "/favicon.ico",
  },
  manifest: "/site.webmanifest",
  title: {
    default: "Sentinel Gradient - AI and Machine Learning Research",
    template: "%s | Sentinel Gradient",
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    siteName: siteConfig.shortName,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@SentinelGradient",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        {children}
        <Footer />
        <Analytics />
        {googleAnalyticsId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`}
              strategy="afterInteractive"
            />
            <Script
              id="gtag-init"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${googleAnalyticsId}', { page_path: window.location.pathname });
            `,
              }}
            />
          </>
        ) : null}
      </body>
    </html>
  );
}
