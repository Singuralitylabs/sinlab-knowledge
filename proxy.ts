import { type NextRequest, NextResponse } from "next/server";
import { isProtectedPath } from "@/lib/auth/route-protection";
import { PUBLIC_LESSON_PATHS } from "@/lib/content/public-paths.generated";
import { createProxySupabaseClient } from "@/lib/supabase/proxy";

const publicLessonPaths: ReadonlySet<string> = new Set(PUBLIC_LESSON_PATHS);

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!isProtectedPath(pathname, publicLessonPaths)) {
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

  // The strict status check lives in requireLessonAccess (lib/auth/access.ts); proxy stays optimistic
  // (Next.js 16 recommended pattern).
  return response;
}

export const config = {
  // Run the proxy only on paths that need the auth check.
  matcher: ["/themes/:path*"],
};
