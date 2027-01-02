export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (raw && raw.length > 0 && !raw.includes("PLACEHOLDER")) {
    return raw.replace(/\/+$/, "");
  }
  return "http://localhost:3000";
}
