"use client";

import { useEffect, useState } from "react";
import { createClientSupabaseClient } from "@/lib/supabase/client";

export type ClientAuthState = "loading" | "signedIn" | "signedOut";

/**
 * Browser-side sign-in state for UI hints only (header buttons, the join
 * call-to-action). Reading auth on the client keeps public pages free of
 * cookie access so they can stay statically rendered. Never use this to gate
 * content: access control lives in `requireLessonAccess` on the server.
 */
export function useAuthState(): ClientAuthState {
  const [state, setState] = useState<ClientAuthState>("loading");

  useEffect(() => {
    const supabase = createClientSupabaseClient();
    supabase.auth.getUser().then(({ data: { user } }) => {
      setState(user ? "signedIn" : "signedOut");
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setState(session?.user ? "signedIn" : "signedOut");
    });
    return () => subscription.unsubscribe();
  }, []);

  return state;
}
