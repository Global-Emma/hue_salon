// app/layout.tsx
import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import { SALON_CONFIG } from "@/lib/salon-config";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  metadataBase: new URL(SALON_CONFIG.brand.siteUrl),
  title: {
    default: `${SALON_CONFIG.brand.name} | Hair & Beauty Salon in Houston, TX`,
    template: `%s | ${SALON_CONFIG.brand.name} — Houston, TX`,
  },
  description:
    "Hue Salon in Houston, Texas offers tailored haircuts, dimensional hair colouring, restorative treatments, extensions, braids, and event styling.",
  keywords: [
    "Hair salon in Houston TX",
    "Best hair salon Houston",
    "Professional hairstylist Houston",
    "Hair colouring Houston TX",
    "Hair styling Houston",
    "Beauty salon Houston Texas",
    "Hair treatment Houston",
  ],
  openGraph: {
    title: `${SALON_CONFIG.brand.name} — Houston, Texas`,
    description:
      "Your Beauty. Your Expression. Your Hue. Discover luxury hair and beauty services in Houston, TX.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SALON_CONFIG.brand.name} — Houston, TX`,
    description:
      "Your Beauty. Your Expression. Your Hue. Beauty and hair salon in Houston, Texas.",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: SALON_CONFIG.brand.name,
    areaServed: {
      "@type": "City",
      name: "Houston",
      addressRegion: "TX",
      addressCountry: "US",
    },
  };

  return (
    <html lang="en" className={`${cormorant.variable} ${plusJakarta.variable}`}>
      <body className="bg-ivory text-espresso antialiased selection:bg-gold/25 selection:text-espresso">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MotionConfig reducedMotion="user">
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </MotionConfig>
      </body>
    </html>
  );
}