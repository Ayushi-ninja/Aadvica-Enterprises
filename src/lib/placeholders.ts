export const IS_DEV = process.env.NODE_ENV !== "production";

export function isPlaceholderValue(value: string | null | undefined): boolean {
  if (!value) return true;
  return value.includes("[PLACEHOLDER");
}

/**
 * Unfilled [PLACEHOLDER] cards for clients, projects, and certifications
 * are shown in development only and hidden automatically in production builds.
 */
export function shouldRenderCard(hasVerifiedData: boolean): boolean {
  if (hasVerifiedData) return true;
  return IS_DEV;
}
