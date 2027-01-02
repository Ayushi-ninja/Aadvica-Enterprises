export const SHOW_PLACEHOLDERS =
  process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS === "true";

export const IS_DEV = process.env.NODE_ENV !== "production";

export function isPlaceholderValue(value: string | null | undefined): boolean {
  if (!value) return true;
  return value.includes("[PLACEHOLDER");
}

/**
 * Unfilled [PLACEHOLDER] cards for clients, projects, blogs, and certifications
 * are shown only when NEXT_PUBLIC_SHOW_PLACEHOLDERS=true.
 * Verified real items are always shown.
 */
export function shouldRenderCard(hasVerifiedData: boolean): boolean {
  if (hasVerifiedData) return true;
  return SHOW_PLACEHOLDERS;
}
