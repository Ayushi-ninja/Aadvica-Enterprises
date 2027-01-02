import { MessageCircle } from "lucide-react";
import { IS_DEV } from "@/lib/placeholders";

const RAW_WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() ??
  "[PLACEHOLDER: WHATSAPP_NUMBER]";

const DIGITS_ONLY = RAW_WHATSAPP_NUMBER.replace(/\D/g, "");
const HAS_REAL_NUMBER =
  RAW_WHATSAPP_NUMBER.length > 0 &&
  !RAW_WHATSAPP_NUMBER.includes("PLACEHOLDER") &&
  DIGITS_ONLY.length >= 8;

export function WhatsAppButton() {
  // Hide completely in production until a real WhatsApp number is configured
  if (!HAS_REAL_NUMBER && !IS_DEV) {
    return null;
  }

  if (!HAS_REAL_NUMBER) {
    return (
      <div
        title="Set NEXT_PUBLIC_WHATSAPP_NUMBER in .env.local to enable in production"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-dashed border-accent/50 bg-white/95 px-4 py-2.5 text-xs font-semibold text-ink shadow-lg backdrop-blur-sm"
      >
        <MessageCircle className="h-4 w-4 text-accent" aria-hidden="true" />
        <span>WhatsApp</span>
        <span className="font-mono text-[10px] text-accent">
          [PLACEHOLDER]
        </span>
      </div>
    );
  }

  const href = `https://wa.me/${DIGITS_ONLY}?text=${encodeURIComponent(
    "Hello Aadvica Enterprises, I would like to enquire about a prefabricated structure."
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-accent-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
}
