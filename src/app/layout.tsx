import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aadvica Enterprises — Prefabricated & Modular Steel Structures",
  description:
    "Aadvica Enterprises designs and delivers prefabricated steel structures, modular buildings, and insulated panel systems engineered for rapid assembly.",
  keywords: [
    "Aadvica Enterprises",
    "prefabricated structures",
    "modular steel buildings",
    "PEB",
    "pre-engineered buildings",
    "insulated sandwich panels",
  ],
  openGraph: {
    title: "Aadvica Enterprises — Prefabricated Structures",
    description:
      "Modular steel spaces and prefabricated structures built for speed, precision, and scale.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Aadvica Enterprises",
    description:
      "Prefabricated steel structures and modular building engineering.",
    url: "[PLACEHOLDER: WEBSITE_URL]",
    email: "[PLACEHOLDER: EMAIL]",
    telephone: "[PLACEHOLDER: PHONE]",
    address: {
      "@type": "PostalAddress",
      streetAddress: "[PLACEHOLDER: STREET_ADDRESS]",
      addressLocality: "[PLACEHOLDER: CITY]",
      addressRegion: "[PLACEHOLDER: STATE]",
      postalCode: "[PLACEHOLDER: POSTAL_CODE]",
      addressCountry: "[PLACEHOLDER: COUNTRY]",
    },
  };

  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased bg-white text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        {children}
      </body>
    </html>
  );
}
