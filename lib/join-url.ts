/**
 * Append campaign parameters to the community sign-up URL so the join page's
 * analytics can attribute sign-ups to Sinlab Knowledge and to the placement
 * (`header` / `lesson-end`). Existing query parameters are preserved.
 */
export function buildJoinUrl(joinUrl: string, placement: string): string {
  const url = new URL(joinUrl);
  url.searchParams.set("utm_source", "sinlab-knowledge");
  url.searchParams.set("utm_medium", "referral");
  url.searchParams.set("utm_campaign", placement);
  return url.toString();
}
