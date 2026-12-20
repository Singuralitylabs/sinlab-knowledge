import { redirect } from "next/navigation";
import type { LessonAccess } from "@/lib/content/schema";
import { getServerAuth, type ServerAuthResult } from "./server-auth";

export type AccessDecision = "allow" | "login" | "pending" | "rejected";

/**
 * Pure access rule for a lesson page, separated from {@link requireLessonAccess}
 * so it can be unit-tested without cookies. Anything other than an explicit
 * `public` goes through the member check (fail-closed), and only `active`
 * members pass: unknown or missing statuses are treated as pending.
 */
export function decideLessonAccess(
  access: LessonAccess | undefined,
  auth: ServerAuthResult | null,
): AccessDecision {
  if (access === "public") return "allow";
  if (!auth?.user) return "login";
  if (auth.status === "rejected") return "rejected";
  if (auth.status !== "active") return "pending";
  return "allow";
}

/**
 * Where the OAuth callback sends a freshly signed-in user. Listing pages and
 * public lessons no longer run the member check, so non-members are told their
 * status here: `rejected` → /rejected; any other non-active result that was read
 * successfully (pending, no `users` row, unknown status) → /pending. Only when
 * the read itself failed do we fall through to `returnTo`, so a transient error
 * cannot strand an active member on /pending; members-only pages re-check anyway.
 */
export function postLoginDestination(auth: ServerAuthResult, returnTo: string): string {
  if (auth.status === "rejected") return "/rejected";
  if (auth.status === "active" || auth.readFailed) return returnTo;
  return "/pending";
}

/**
 * Server-side gate for a lesson page. Public lessons return without touching
 * cookies, which keeps them statically renderable; every other lesson runs the
 * strict member check. This is the authoritative layer: `proxy.ts` only does an
 * optimistic redirect and must never be the sole guard.
 */
export async function requireLessonAccess(access: LessonAccess | undefined): Promise<void> {
  if (access === "public") return;
  const decision = decideLessonAccess(access, await getServerAuth());
  if (decision === "login") redirect("/login");
  if (decision === "rejected") redirect("/rejected");
  if (decision === "pending") redirect("/pending");
}
