// Paths outside these prefixes skip the auth check.
const PROTECTED_PREFIXES = ["/themes"];

/**
 * Whether `proxy.ts` should apply its optimistic login redirect to a path.
 * `publicPaths` is an exact-match allow-list (listing pages and lessons with
 * `access: "public"`) generated from content/, so an unknown or mistyped path
 * stays protected (fail-closed). Kept free of Next/Supabase imports so the
 * rule is unit-testable; the page still runs the authoritative member check.
 */
export function isProtectedPath(pathname: string, publicPaths: ReadonlySet<string>): boolean {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (publicPaths.has(normalized)) return false;
  return PROTECTED_PREFIXES.some(
    (prefix) => normalized === prefix || normalized.startsWith(`${prefix}/`),
  );
}
