import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";
import { shouldRenderCard } from "@/lib/placeholders";

export const metadata: Metadata = {
  title: "Terms & Conditions (Draft) — Aadvica Enterprises",
  description:
    "Website terms and conditions governing the use of Aadvica Enterprises information, service guides, and enquiry submissions.",
  robots: { index: false, follow: false },
};

export default function TermsPage() {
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
            Terms &amp; Conditions
          </h1>
          <div
            role="note"
            className="mt-5 rounded-2xl border border-dashed border-accent/45 bg-accent-soft px-4 py-3 text-xs font-medium text-ink sm:text-sm"
          >
            <strong>Draft for owner review:</strong> Please review and have
            qualified legal counsel approve these Terms &amp; Conditions before
            launch.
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
                1. Informational Content
              </h2>
              <p className="mt-2">
                All descriptions, 3D conceptual visualizations, and service
                overviews on this website are provided for general reference.
                Final structural drawings, specifications, timelines, and
                pricing are confirmed only through written project proposals.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-ink">
                2. Enquiries &amp; Quotations
              </h2>
              <p className="mt-2">
                Submitting an enquiry through the{" "}
                <Link href="/contact" className="text-accent hover:underline">
                  Contact Us
                </Link>{" "}
                form does not create a binding contract or order. Quotes are
                subject to site verification, material availability, and
                mutually agreed scope documents.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-ink">
                3. Intellectual Property
              </h2>
              <p className="mt-2">
                All branding, text, layouts, and custom graphics on this website
                belong to Aadvica Enterprises and may not be reproduced without
                written permission.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-ink">
                4. Acceptable Use
              </h2>
              <p className="mt-2">
                You agree not to submit automated spam, misleading information,
                or attempt to disrupt or probe the website&apos;s forms or
                infrastructure.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-ink">
                5. Changes to These Terms
              </h2>
              <p className="mt-2">
                Aadvica Enterprises may update these terms periodically.
                Continued use of the website constitutes acceptance of the
                updated terms.
                {showPlaceholders && (
                  <>
                    {" "}
                    Entity: <PlaceholderBadge label="PLACEHOLDER: LEGAL_ENTITY" />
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
