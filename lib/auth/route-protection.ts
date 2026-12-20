// Paths outside these prefixes skip the auth check.
const PROTECTED_PREFIXES = ["/themes"];

/**
 * Listing pages (`/themes`, `/themes/<theme>`, `/themes/<theme>/<module>`) are
 * public by structure: they only render titles and descriptions, never a lesson
 * body, so adding a theme or module needs no regenerated manifest.
 */
function isListingPath(pathname: string): boolean {
  const segments = pathname.split("/").filter(Boolean);
  return segments[0] === "themes" && segments.length <= 3 && segments.every((s) => s !== "..");
}

/**
 * Whether `proxy.ts` should apply its optimistic login redirect to a path.
 * Lesson and detail paths (three or more segments under `/themes`) pass only
 * when they are in `publicLessonPaths`, an exact-match allow-list of lessons
 * with `access: "public"` generated from content/, so an unknown or mistyped
 * lesson path stays protected (fail-closed). Kept free of Next/Supabase imports
 * so the rule is unit-testable; the page still runs the authoritative check.
 */
export function isProtectedPath(pathname: string, publicLessonPaths: ReadonlySet<string>): boolean {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (isListingPath(normalized)) return false;
  if (publicLessonPaths.has(normalized)) return false;
  return PROTECTED_PREFIXES.some(
    (prefix) => normalized === prefix || normalized.startsWith(`${prefix}/`),
  );
}
