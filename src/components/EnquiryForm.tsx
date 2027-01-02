"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { SERVICE_CATEGORIES } from "@/data/services";
import {
  getSupabaseBrowserClient,
  isSupabaseConfigured,
} from "@/lib/supabase";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d\s\-()]{7,20}$/;
const MIN_FILL_MS = 2500;
const COOLDOWN_MS = 30000;
const LAST_SUBMIT_KEY = "aadvica_enquiry_last_submit";

type FieldKey = "name" | "email" | "phone" | "message";
type FieldErrors = Partial<Record<FieldKey, string>>;

type FormStatus =
  | { type: "idle" }
  | { type: "submitting" }
  | { type: "success"; message: string }
  | { type: "error"; message: string };

export function EnquiryForm() {
  const mountedAtRef = useRef<number>(Date.now());
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [structureType, setStructureType] = useState<string>("prefabricated");
  const [message, setMessage] = useState("");
  // Honeypot field: must remain empty for genuine submissions
  const [website, setWebsite] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<FormStatus>({ type: "idle" });

  const clearFieldError = (field: FieldKey) => {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  useEffect(() => {
    mountedAtRef.current = Date.now();
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Basic spam protection 1: honeypot
    if (website.trim().length > 0) {
      setStatus({
        type: "success",
        message: "Thank you. Your enquiry has been received.",
      });
      return;
    }

    // Basic spam protection 2: minimum fill time
    if (Date.now() - mountedAtRef.current < MIN_FILL_MS) {
      setStatus({
        type: "error",
        message: "Please take a moment to complete the form before submitting.",
      });
      return;
    }

    // Basic spam protection 3: browser cooldown
    try {
      const lastSubmit = Number(localStorage.getItem(LAST_SUBMIT_KEY) ?? "0");
      if (lastSubmit > 0 && Date.now() - lastSubmit < COOLDOWN_MS) {
        const waitSec = Math.ceil(
          (COOLDOWN_MS - (Date.now() - lastSubmit)) / 1000
        );
        setStatus({
          type: "error",
          message: `Please wait ${waitSec}s before sending another enquiry.`,
        });
        return;
      }
    } catch {
      // Ignore storage access errors in private browsers
    }

    // Input validation (per field, focus first invalid)
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = phone.trim();
    const cleanMessage = message.trim();

    const errors: FieldErrors = {};
    if (cleanName.length < 2 || cleanName.length > 120) {
      errors.name = "Please enter your name (2–120 characters).";
    }
    if (!EMAIL_RE.test(cleanEmail) || cleanEmail.length > 160) {
      errors.email = "Please enter a valid email address.";
    }
    if (cleanPhone.length > 0 && !PHONE_RE.test(cleanPhone)) {
      errors.phone = "Please enter a valid phone number (digits, spaces, +, -).";
    }
    if (cleanMessage.length < 10 || cleanMessage.length > 2000) {
      errors.message = "Please enter project details (10–2000 characters).";
    }

    const firstInvalid = (["name", "email", "phone", "message"] as FieldKey[]).find(
      (key) => Boolean(errors[key])
    );

    if (firstInvalid) {
      setFieldErrors(errors);
      setStatus({ type: "idle" });
      const refMap: Record<
        FieldKey,
        React.RefObject<HTMLInputElement | HTMLTextAreaElement | null>
      > = {
        name: nameRef,
        email: emailRef,
        phone: phoneRef,
        message: messageRef,
      };
      refMap[firstInvalid].current?.focus();
      return;
    }

    setFieldErrors({});

    if (!isSupabaseConfigured) {
      setStatus({
        type: "error",
        message:
          "Enquiry service is not configured yet. Please add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local.",
      });
      return;
    }

    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setStatus({
        type: "error",
        message: "Unable to initialize enquiry service.",
      });
      return;
    }

    setStatus({ type: "submitting" });

    // IMPORTANT: Do NOT chain .select() after .insert() — RLS denies SELECT for anon!
    const { error } = await supabase.from("enquiries").insert({
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone || null,
      structure_type: structureType,
      message: cleanMessage,
    });

    if (error) {
      setStatus({
        type: "error",
        message:
          "Could not save your enquiry right now. Please check your connection and try again.",
      });
      return;
    }

    try {
      localStorage.setItem(LAST_SUBMIT_KEY, String(Date.now()));
    } catch {
      // Ignore storage access errors
    }

    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
    setStructureType("prefabricated");
    setStatus({
      type: "success",
      message: "Enquiry saved. Our team will get back to you soon.",
    });
  };

  return (
    <section
      id="enquiry"
      aria-labelledby="enquiry-heading"
      className="relative z-20 w-full bg-[#070c18] px-4 py-20 text-white sm:px-8 sm:py-24"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 border-t border-white/10 pt-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-slate-300">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Enquiry
          </p>
          <h2
            id="enquiry-heading"
            className="mt-3 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[0.98] tracking-[-0.035em] text-white"
          >
            Start your
            <br />
            project brief.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300 sm:text-base">
            Share your site location, approximate structure dimensions, and
            intended use. Enquiries are stored securely.
          </p>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="floating-card-dark space-y-4 rounded-3xl p-6 sm:p-8"
          >
            {/* Honeypot anti-spam field */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="enquiry-website">Website</label>
              <input
                id="enquiry-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="enquiry-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-200"
                >
                  Full Name *
                </label>
                <input
                  ref={nameRef}
                  id="enquiry-name"
                  name="name"
                  type="text"
                  required
                  maxLength={120}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    clearFieldError("name");
                  }}
                  aria-invalid={Boolean(fieldErrors.name)}
                  aria-describedby={fieldErrors.name ? "enquiry-name-error" : undefined}
                  placeholder="Your name"
                  className={`mt-1.5 w-full rounded-xl border bg-slate-950/70 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                    fieldErrors.name
                      ? "border-red-400 focus:border-red-400 focus:ring-red-400/30"
                      : "border-white/15 focus:border-accent focus:ring-accent/30"
                  }`}
                />
                {fieldErrors.name && (
                  <p
                    id="enquiry-name-error"
                    role="alert"
                    className="mt-1.5 text-xs text-red-300"
                  >
                    {fieldErrors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="enquiry-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-200"
                >
                  Email *
                </label>
                <input
                  ref={emailRef}
                  id="enquiry-email"
                  name="email"
                  type="email"
                  required
                  maxLength={160}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearFieldError("email");
                  }}
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? "enquiry-email-error" : undefined}
                  placeholder="name@company.com"
                  className={`mt-1.5 w-full rounded-xl border bg-slate-950/70 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                    fieldErrors.email
                      ? "border-red-400 focus:border-red-400 focus:ring-red-400/30"
                      : "border-white/15 focus:border-accent focus:ring-accent/30"
                  }`}
                />
                {fieldErrors.email && (
                  <p
                    id="enquiry-email-error"
                    role="alert"
                    className="mt-1.5 text-xs text-red-300"
                  >
                    {fieldErrors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="enquiry-phone"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-200"
                >
                  Phone (Optional)
                </label>
                <input
                  ref={phoneRef}
                  id="enquiry-phone"
                  name="phone"
                  type="tel"
                  maxLength={20}
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    clearFieldError("phone");
                  }}
                  aria-invalid={Boolean(fieldErrors.phone)}
                  aria-describedby={fieldErrors.phone ? "enquiry-phone-error" : undefined}
                  placeholder="+91 ..."
                  className={`mt-1.5 w-full rounded-xl border bg-slate-950/70 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                    fieldErrors.phone
                      ? "border-red-400 focus:border-red-400 focus:ring-red-400/30"
                      : "border-white/15 focus:border-accent focus:ring-accent/30"
                  }`}
                />
                {fieldErrors.phone && (
                  <p
                    id="enquiry-phone-error"
                    role="alert"
                    className="mt-1.5 text-xs text-red-300"
                  >
                    {fieldErrors.phone}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="enquiry-type"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-200"
                >
                  Service
                </label>
                <select
                  id="enquiry-type"
                  name="structure_type"
                  value={structureType}
                  onChange={(e) => setStructureType(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-slate-950/70 px-4 py-3 text-sm text-white focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
                >
                  {SERVICE_CATEGORIES.map((category) =>
                    category.items.length > 0 ? (
                      <optgroup
                        key={category.slug}
                        label={category.shortName}
                        className="bg-slate-950 text-slate-300"
                      >
                        <option value={category.slug}>
                          All {category.shortName}
                        </option>
                        {category.items.map((item) => (
                          <option key={item.slug} value={item.slug}>
                            {item.name}
                          </option>
                        ))}
                      </optgroup>
                    ) : (
                      <option key={category.slug} value={category.slug}>
                        {category.name}
                      </option>
                    )
                  )}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="enquiry-message"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-200"
              >
                Project Details *
              </label>
              <textarea
                ref={messageRef}
                id="enquiry-message"
                name="message"
                rows={4}
                required
                minLength={10}
                maxLength={2000}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  clearFieldError("message");
                }}
                aria-invalid={Boolean(fieldErrors.message)}
                aria-describedby={fieldErrors.message ? "enquiry-message-error" : undefined}
                placeholder="Approximate dimensions, site city, and target timeline..."
                className={`mt-1.5 w-full resize-none rounded-xl border bg-slate-950/70 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                  fieldErrors.message
                    ? "border-red-400 focus:border-red-400 focus:ring-red-400/30"
                    : "border-white/15 focus:border-accent focus:ring-accent/30"
                }`}
              />
              {fieldErrors.message && (
                <p
                  id="enquiry-message-error"
                  role="alert"
                  className="mt-1.5 text-xs text-red-300"
                >
                  {fieldErrors.message}
                </p>
              )}
            </div>

            {status.type === "success" && (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{status.message}</span>
              </div>
            )}

            {status.type === "error" && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{status.message}</span>
              </div>
            )}

            <div className="flex flex-col items-start justify-between gap-3 pt-1 sm:flex-row sm:items-center">
              <p className="text-xs text-slate-400">
                Protected by honeypot &amp; rate cooldown.
              </p>
              <button
                type="submit"
                disabled={status.type === "submitting"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {status.type === "submitting" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Enquiry
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
