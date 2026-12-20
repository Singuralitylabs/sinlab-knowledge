import type { User } from "@supabase/supabase-js";
import { cache } from "react";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export const USER_STATUSES = ["pending", "active", "rejected"] as const;
export type UserStatus = (typeof USER_STATUSES)[number];

/** Unknown status values from the DB become null (treated as pending). */
export function toUserStatus(value: unknown): UserStatus | null {
  return typeof value === "string" && (USER_STATUSES as readonly string[]).includes(value)
    ? (value as UserStatus)
    : null;
}

export interface ServerAuthResult {
  user: User | null;
  status: UserStatus | null;
  /**
   * True when the user or status could not be determined because Supabase
   * errored (not for an ordinary missing session), so `status: null` means
   * "unknown" rather than "no membership row". Lets the OAuth callback avoid
   * stranding an active member on /pending after a transient failure.
   */
  readFailed?: boolean;
}

type ServerSupabaseClient = Awaited<ReturnType<typeof createServerSupabaseClient>>;

/**
 * Pure auth-resolution core operating on a provided Supabase client. Separated
 * from {@link getServerAuth} (which is React.cache-wrapped and pulls the client
 * from request-scoped cookies) so the branching logic can be unit-tested with a
 * stub client instead of mocking `next/headers`.
 */
export async function resolveServerAuth(supabase: ServerSupabaseClient): Promise<ServerAuthResult> {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) {
    // getUser() reports a plain signed-out visitor as AuthSessionMissingError;
    // that is a definite answer, not a failed read.
    const signedOut = authError.name === "AuthSessionMissingError";
    return signedOut
      ? { user: null, status: null }
      : { user: null, status: null, readFailed: true };
  }
  if (!user) {
    return { user: null, status: null };
  }

  const { data: userRow, error: userError } = await supabase
    .from("users")
    .select("status")
    .eq("auth_id", user.id)
    .eq("is_deleted", false)
    .maybeSingle();

  if (userError) {
    return { user, status: null, readFailed: true };
  }
  if (!userRow) {
    return { user, status: null };
  }

  return { user, status: toUserStatus(userRow.status) };
}

// React.cache: callable many times per render with a single Supabase round trip.
export const getServerAuth = cache(async (): Promise<ServerAuthResult> => {
  const supabase = await createServerSupabaseClient();
  return resolveServerAuth(supabase);
});
