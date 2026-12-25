import type { Metadata } from "next";
import Script from "next/script";
import { GoogleTagManager } from "@next/third-parties/google";
import BookConsultationModal from "@/components/BookConsultationModal";
import CostCalculatorModal from "@/components/CostCalculatorModal";
import ConversionTracker from "@/components/ConversionTracker";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import MobileStickyBar from "@/components/MobileStickyBar";
import JsonLd from "@/components/JsonLd";
import { BRAND_NAME, SITE_URL, buildRootGraphSchema } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Insignia Living | Luxury Interiors & Bespoke Systems Bangalore",
  description:
    "Crafting spaces that feel timeless. Discover bespoke luxury interiors, Italian modular kitchens, and custom wardrobe systems by Insignia Living in Bangalore.",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    title: "Insignia Living | Luxury Interiors & Bespoke Systems Bangalore",
    description:
      "Crafting spaces that feel timeless. Discover bespoke luxury interiors, Italian modular kitchens, and custom wardrobe systems by Insignia Living in Bangalore.",
    url: `${SITE_URL}/`,
    siteName: BRAND_NAME,
    locale: "en_IN",
    type: "website",
    images: [{ url: `${SITE_URL}/hero/hero-1.webp`, alt: "Insignia Living Architectural Kitchen" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Insignia Living | Luxury Interiors & Bespoke Systems Bangalore",
    description:
      "Crafting spaces that feel timeless. Discover bespoke luxury interiors, Italian modular kitchens, and custom wardrobe systems by Insignia Living in Bangalore.",
    images: [`${SITE_URL}/hero/hero-1.webp`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "48x48" },
      { url: "/favicon-48x48.png?v=2", type: "image/png", sizes: "48x48" },
      { url: "/favicon-96x96.png?v=2", type: "image/png", sizes: "96x96" },
      { url: "/icon-192x192.png?v=2", type: "image/png", sizes: "192x192" },
    ],
    shortcut: ["/favicon.ico?v=2"],
    apple: [{ url: "/apple-touch-icon.png?v=2", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      {process.env.VERCEL_ENV === "production" && (
        <GoogleTagManager gtmId="GTM-PT787XFN" />
      )}
      <head>
        <link rel="preconnect" href="https://cdnjs.cloudflare.com" />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=Inter:wght@200;300;400;500;600&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/glightbox/dist/css/glightbox.min.css"
        />
        <link rel="stylesheet" href="/styles.css?v=5.0" />
        <link rel="stylesheet" href="/blog.css?v=2.0" />
      </head>
      <body>
        <JsonLd data={buildRootGraphSchema()} />
        {children}
        <ConversionTracker />
        <FloatingWhatsApp />
        <MobileStickyBar />
        <BookConsultationModal />
        <CostCalculatorModal />
        <Script
          src="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js"
          strategy="beforeInteractive"
        />
        <Script
          src="https://cdn.jsdelivr.net/npm/glightbox/dist/js/glightbox.min.js"
          strategy="beforeInteractive"
        />
      </body>
    </html>
  );
}
