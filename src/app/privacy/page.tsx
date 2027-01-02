import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";
import { shouldRenderCard } from "@/lib/placeholders";

export const metadata: Metadata = {
  title: "Privacy Policy (Draft) — Aadvica Enterprises",
  description:
    "How Aadvica Enterprises collects, uses, and protects enquiry information submitted through this website.",
  robots: { index: false, follow: false },
};

export default function PrivacyPage() {
  const showPlaceholders = shouldRenderCard(false);

  return (
    <div className="flex min-h-svh flex-col bg-white blueprint-lines">
      <main className="flex-1 px-4 pb-20 pt-28 sm:px-8 sm:pt-32">
        <article className="mx-auto max-w-3xl">
          <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Legal
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.25rem,5vw,3.75rem)] font-bold leading-[0.96] tracking-[-0.04em] text-ink">
            Privacy Policy
          </h1>

          <div
            role="note"
            className="mt-5 rounded-2xl border border-dashed border-accent/45 bg-accent-soft px-4 py-3 text-xs font-medium text-ink sm:text-sm"
          >
            <strong>Draft for owner review:</strong> Please review and have
            qualified legal counsel approve this Privacy Policy before launch.
            {showPlaceholders && (
              <>
                {" "}
                Effective date:{" "}
                <PlaceholderBadge label="PLACEHOLDER: EXACT_DATE" />
              </>
            )}
          </div>

          <div className="floating-card mt-8 space-y-6 rounded-3xl p-6 text-sm leading-relaxed text-ink-muted sm:p-8 sm:text-base">
            <section>
              <h2 className="font-display text-lg font-bold text-ink">
                1. Information We Collect
              </h2>
              <p className="mt-2">
                When you submit the enquiry form on our{" "}
                <Link href="/contact" className="text-accent hover:underline">
                  Contact Us
                </Link>{" "}
                page, we collect the details you provide: your name, email
                address, optional phone number, selected service, and project
                message.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-ink">
                2. How We Use Your Information
              </h2>
              <p className="mt-2">
                Submitted details are used solely to review your requirement,
                prepare a response or estimate, and communicate with you about
                your enquiry. We do not sell or trade your personal information.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-ink">
                3. Storage &amp; Access Controls
              </h2>
              <p className="mt-2">
                Website enquiries are stored in a protected database with Row
                Level Security enabled so public visitors can submit enquiries
                but cannot read, modify, or delete stored records.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-ink">
                4. External Links (WhatsApp)
              </h2>
              <p className="mt-2">
                If you choose to click our WhatsApp button (when enabled), you
                will be redirected to WhatsApp, which operates under its own
                privacy policy and terms.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-ink">
                5. Requests &amp; Updates
              </h2>
              <p className="mt-2">
                To request correction or removal of an enquiry you submitted,
                please reach out via our{" "}
                <Link href="/contact" className="text-accent hover:underline">
                  Contact Us
                </Link>{" "}
                page.
                {showPlaceholders && (
                  <>
                    {" "}
                    Contact: <PlaceholderBadge label="PLACEHOLDER: EMAIL" />
                  </>
                )}
              </p>
            </section>
          </div>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
