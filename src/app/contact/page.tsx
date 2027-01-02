import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { SiteFooter } from "@/components/SiteFooter";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";
import { shouldRenderCard } from "@/lib/placeholders";

export const metadata: Metadata = {
  title: "Contact Us — Aadvica Enterprises",
  description:
    "Send a project enquiry to Aadvica Enterprises for prefabricated structures, interior fit-outs, fabrication, or civil construction.",
};

export default function ContactPage() {
  const showPlaceholders = shouldRenderCard(false);

  return (
    <div className="flex min-h-svh flex-col bg-[#070c18] text-white">
      <main className="flex-1 pt-24 sm:pt-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-slate-300">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Contact Us
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[0.95] tracking-[-0.04em] text-white">
            Let&apos;s plan
            <br />
            <span className="text-accent">your project.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Use the form below to share your requirements and receive a response
            from our team.
          </p>

          {showPlaceholders && (
            <div className="mt-6 flex flex-wrap gap-2">
              <PlaceholderBadge label="PLACEHOLDER: PHONE" />
              <PlaceholderBadge label="PLACEHOLDER: EMAIL" />
              <PlaceholderBadge label="PLACEHOLDER: ADDRESS" />
            </div>
          )}
        </div>

        <EnquiryForm />
      </main>
      <SiteFooter />
    </div>
  );
}
