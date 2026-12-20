"use client";

import { track } from "@vercel/analytics";
import { usePathname } from "next/navigation";
import { useAuthState } from "@/lib/auth/use-auth-state";
import { buildJoinUrl } from "@/lib/join-url";

export interface JoinCtaProps {
  joinUrl: string;
}

/**
 * Call to action at the end of a public lesson. Shown only to signed-out
 * visitors: signed-in readers are already members (or pending approval) and
 * would only see noise. The single destination is the community sign-up page
 * by design — several competing links dilute the funnel.
 */
export default function JoinCta({ joinUrl }: JoinCtaProps) {
  const authState = useAuthState();
  const pathname = usePathname();
  if (authState !== "signedOut") return null;

  return (
    <aside
      aria-label="シンギュラリティ・ラボへの参加案内"
      className="mt-12 rounded-xl border border-blue-200 bg-blue-50 px-6 py-6"
    >
      <p className="text-base font-semibold text-gray-900">
        この記事は Sinlab Knowledge の公開記事です
      </p>
      <p className="mt-2 text-sm leading-relaxed text-gray-700">
        Sinlab Knowledge では、Web 開発や AI 駆動開発などの解説記事を体系的にまとめています。
        オンラインコミュニティ「シンギュラリティ・ラボ」に入会すると、すべての記事を読めます。
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <a
          href={buildJoinUrl(joinUrl, "lesson-end")}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("join_cta_click", { placement: "lesson-end" })}
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          シンギュラリティ・ラボに入会する
        </a>
        <a
          href={`/login?returnTo=${encodeURIComponent(pathname)}`}
          className="text-sm text-gray-600 underline hover:text-gray-900"
        >
          会員の方はログイン
        </a>
      </div>
    </aside>
  );
}
