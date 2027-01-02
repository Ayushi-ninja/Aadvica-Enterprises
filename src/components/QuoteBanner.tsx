import Link from "next/link";

interface QuoteBannerProps {
  heading?: string;
  description?: string;
  buttonLabel?: string;
}

export function QuoteBanner({
  heading = "Planning a structure, interior, or fabrication project?",
  description = "Share your site details and requirements. Our team will review your brief and follow up with next steps.",
  buttonLabel = "Request Quote",
}: QuoteBannerProps) {
  return (
    <section className="relative z-30 bg-[#0f172a] text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-16 md:flex-row md:items-center md:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">
            Start a Conversation
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            {heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            {description}
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-flex shrink-0 items-center justify-center rounded-md bg-amber-500 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
        >
          {buttonLabel}
        </Link>
      </div>
    </section>
  );
}
