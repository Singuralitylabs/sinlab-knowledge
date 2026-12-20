import { redirect } from "next/navigation";
import type { LessonAccess } from "@/lib/content/schema";
import { getServerAuth, type ServerAuthResult, type UserStatus } from "./server-auth";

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
 * Where the OAuth callback sends a freshly signed-in user. A known `pending` or
 * `rejected` status is shown right away; `active` and an unknown status (null,
 * which also covers a failed status read right after the code exchange) go on
 * to `returnTo`. That keeps a transient read failure from stranding an active
 * member on /pending, and is safe because every members-only page re-runs the
 * strict check via `requireLessonAccess`.
 */
export function postLoginDestination(status: UserStatus | null, returnTo: string): string {
  if (status === "rejected") return "/rejected";
  if (status === "pending") return "/pending";
  return returnTo;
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
