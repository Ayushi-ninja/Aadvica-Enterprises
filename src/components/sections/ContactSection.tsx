"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Clock, Mail, MapPin, Phone } from "lucide-react";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative flex w-full items-center bg-white/95 px-4 pb-16 pt-24 backdrop-blur-sm sm:px-6 sm:pb-24 sm:pt-28 lg:px-10"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left column: Heading + contact placeholder cards */}
        <div className="lg:col-span-5">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent-soft px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Project Inquiry
          </div>

          <h2
            id="contact-heading"
            className="font-display text-[clamp(2.2rem,5vw,3.75rem)] font-bold leading-[0.96] tracking-[-0.035em] text-ink"
          >
            Scope your
            <br />
            <span className="text-accent">next structure.</span>
          </h2>

          <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
            Share your site location, approximate bay dimensions, and intended
            use. Replace the placeholder contact details below with verified
            Aadvica Enterprises channels.
          </p>

          <div className="mt-6 space-y-3">
            <div className="floating-card flex items-center gap-3.5 rounded-2xl p-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-ink-muted">Phone</p>
                <PlaceholderBadge label="PLACEHOLDER: PHONE" className="mt-1 inline-block" />
              </div>
            </div>

            <div className="floating-card flex items-center gap-3.5 rounded-2xl p-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-ink-muted">Email</p>
                <PlaceholderBadge label="PLACEHOLDER: EMAIL" className="mt-1 inline-block" />
              </div>
            </div>

            <div className="floating-card flex items-center gap-3.5 rounded-2xl p-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-ink-muted">Office & Works</p>
                <PlaceholderBadge label="PLACEHOLDER: ADDRESS" className="mt-1 inline-block" />
              </div>
            </div>

            <div className="floating-card flex items-center gap-3.5 rounded-2xl p-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <Clock className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-ink-muted">Working Hours</p>
                <PlaceholderBadge label="PLACEHOLDER: HOURS" className="mt-1 inline-block" />
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Accessible inquiry form */}
        <div className="lg:col-span-7">
          <div className="floating-card rounded-3xl p-6 sm:p-8">
            {submitted ? (
              <div className="flex flex-col items-start gap-4 py-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-ink">
                  Inquiry preview captured
                </h3>
                <p className="max-w-md text-sm leading-relaxed text-ink-muted">
                  This form is currently in front-end demo mode and did not send
                  an email. Connect it to your preferred backend or email API at{" "}
                  <PlaceholderBadge label="PLACEHOLDER: FORM_ENDPOINT" />.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="inline-flex items-center justify-center rounded-xl border border-line bg-white px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  Reset Form
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink"
                    >
                      Work Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      placeholder="name@company.com"
                      className="mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-type"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink"
                    >
                      Structure Type
                    </label>
                    <select
                      id="contact-type"
                      name="structureType"
                      defaultValue="industrial"
                      className="mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    >
                      <option value="industrial">Industrial / PEB Shed</option>
                      <option value="warehouse">Warehouse / Logistics</option>
                      <option value="office">Modular Site Office</option>
                      <option value="custom">Custom Prefab Enclosure</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="contact-location"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink"
                    >
                      Site City / Area
                    </label>
                    <input
                      id="contact-location"
                      name="location"
                      type="text"
                      placeholder="City, State"
                      className="mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink"
                  >
                    Project Brief
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Share approximate length × width × height, insulation needs, and target timeline..."
                    className="mt-1.5 w-full resize-none rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                  />
                </div>

                <div className="flex flex-col items-start justify-between gap-3 pt-2 sm:flex-row sm:items-center">
                  <p className="text-xs text-ink-muted">
                    Demo form — connect endpoint before launch.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover sm:w-auto"
                  >
                    Send Inquiry
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
