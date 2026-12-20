"use client";

import { track } from "@vercel/analytics";
import { useState } from "react";
import { useAuthState } from "@/lib/auth/use-auth-state";
import { buildJoinUrl } from "@/lib/join-url";
import { createClientSupabaseClient } from "@/lib/supabase/client";

export interface HeaderAuthMenuProps {
  /** Community sign-up page; shown as a button to signed-out visitors. */
  joinUrl: string;
}

export default function HeaderAuthMenu({ joinUrl }: HeaderAuthMenuProps) {
  const state = useAuthState();
  const [isSigningOut, setIsSigningOut] = useState(false);

  if (state === "loading") {
    return <div className="h-8 w-20 animate-pulse rounded-md bg-gray-100" aria-hidden="true" />;
  }

  if (state === "signedOut") {
    return (
      <div className="flex items-center gap-2">
        <a
          href={buildJoinUrl(joinUrl, "header")}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("join_cta_click", { placement: "header" })}
          className="rounded-md bg-blue-600 px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          シンラボに参加
        </a>
        <a
          href="/login"
          className="rounded-md bg-gray-900 px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-gray-700"
        >
          ログイン
        </a>
      </div>
    );
  }

  const handleSignOut = async () => {
    setIsSigningOut(true);
    const supabase = createClientSupabaseClient();
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  return (
    <button
      type="button"
      onClick={handleSignOut}
      disabled={isSigningOut}
      className="rounded-md border border-gray-200 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100 disabled:opacity-60"
    >
      {isSigningOut ? "..." : "ログアウト"}
    </button>
  );
}
