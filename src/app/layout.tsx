import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { getSiteUrl } from "@/lib/site";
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
  metadataBase: new URL(getSiteUrl()),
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
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
  const contactPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim();

  const isSet = (value?: string): value is string =>
    Boolean(value && value.length > 0 && !value.includes("PLACEHOLDER"));

  const organizationJsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Aadvica Enterprises",
    description:
      "Prefabricated steel structures and modular building engineering.",
  };

  if (isSet(siteUrl)) organizationJsonLd.url = siteUrl;
  if (isSet(contactEmail)) organizationJsonLd.email = contactEmail;
  if (isSet(contactPhone)) organizationJsonLd.telephone = contactPhone;

  const streetAddress = process.env.NEXT_PUBLIC_STREET_ADDRESS?.trim();
  const addressLocality = process.env.NEXT_PUBLIC_CITY?.trim();
  const addressRegion = process.env.NEXT_PUBLIC_STATE?.trim();
  const postalCode = process.env.NEXT_PUBLIC_POSTAL_CODE?.trim();
  const addressCountry = process.env.NEXT_PUBLIC_COUNTRY?.trim();

  const address: Record<string, string> = {};
  if (isSet(streetAddress)) address.streetAddress = streetAddress;
  if (isSet(addressLocality)) address.addressLocality = addressLocality;
  if (isSet(addressRegion)) address.addressRegion = addressRegion;
  if (isSet(postalCode)) address.postalCode = postalCode;
  if (isSet(addressCountry)) address.addressCountry = addressCountry;

  if (Object.keys(address).length > 0) {
    organizationJsonLd.address = {
      "@type": "PostalAddress",
      ...address,
    };
  }

  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased bg-white text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <Navbar />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
