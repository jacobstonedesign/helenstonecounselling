import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { siteUrl, contact } from "@/lib/site-content";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const description =
  "Helen Stone is an experienced, empathic and sensitive counsellor, who will help you to understand yourself and find your way forward. Based in Bingley, Helen has extensive experience as a person centered counsellor.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Helen Stone Counselling - Bingley",
  description,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Helen Stone Counselling - Bingley",
    description,
    url: siteUrl,
    siteName: "Helen Stone Counselling",
    type: "website",
    locale: "en_GB",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Helen Stone Counselling",
  description,
  url: siteUrl,
  telephone: contact.phoneHref.replace("tel:", ""),
  email: contact.email,
  priceRange: "£30-£60",
  address: {
    "@type": "PostalAddress",
    streetAddress: "29 Rylands Ave",
    addressLocality: "Bingley",
    postalCode: "BD16 3NJ",
    addressCountry: "GB",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-foreground font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
