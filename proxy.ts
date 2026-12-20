import { type NextRequest, NextResponse } from "next/server";
import { isProtectedPath } from "@/lib/auth/route-protection";
import { PUBLIC_PATHS } from "@/lib/content/public-paths.generated";
import { createProxySupabaseClient } from "@/lib/supabase/proxy";

const publicPaths: ReadonlySet<string> = new Set(PUBLIC_PATHS);

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!isProtectedPath(pathname, publicPaths)) {
    return NextResponse.next();
  }

  const { supabase, response } = createProxySupabaseClient(request);

  // Always call getUser(): it also refreshes the session cookie (Supabase recommendation).
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("returnTo", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // The strict status check lives in app/(protected)/layout.tsx; proxy stays optimistic
  // (Next.js 16 recommended pattern).
  return response;
}

export const config = {
  // Run the proxy only on paths that need the auth check.
  matcher: ["/themes/:path*"],
};
