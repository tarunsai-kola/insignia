import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Playfair_Display } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import ConversionTracker from "@/components/ConversionTracker";
import DynamicModals from "@/components/DynamicModals";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import MobileStickyBar from "@/components/MobileStickyBar";
import JsonLd from "@/components/JsonLd";
import { BRAND_NAME, SITE_URL, buildRootGraphSchema } from "@/lib/seo";
import "../../public/fa-subset.css";
import "../../public/styles.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-playfair",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-cormorant",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Insignia Living | Luxury Interiors & Bespoke Systems Bangalore",
  description:
    "Crafting spaces that feel timeless. Discover bespoke luxury interiors, Italian modular kitchens, and custom wardrobe systems by Insignia Living in Bangalore.",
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
    <html
      lang="en-IN"
      className={`${playfair.variable} ${cormorant.variable} ${inter.variable}`}
    >
      {process.env.VERCEL_ENV === "production" && (
        <GoogleTagManager gtmId="GTM-PT787XFN" />
      )}
      <head />
      <body>
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        <JsonLd data={buildRootGraphSchema()} />
        {children}
        <ConversionTracker />
        <FloatingWhatsApp />
        <MobileStickyBar />
        <DynamicModals />
      </body>
    </html>
  );
}
