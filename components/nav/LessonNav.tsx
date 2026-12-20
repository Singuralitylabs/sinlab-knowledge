import Link from "next/link";
import MembersOnlyBadge from "@/components/content/MembersOnlyBadge";
import { type Lesson, lessonHref } from "@/lib/themes";

export interface LessonNavProps {
  prev: Lesson | null;
  next: Lesson | null;
  /**
   * Mark members-only neighbours with a lock. Set on public lessons, where the
   * reader may be a visitor; on members-only pages every reader is a member.
   */
  markMembersOnly?: boolean;
}

function NavTitle({ lesson, markMembersOnly }: { lesson: Lesson; markMembersOnly: boolean }) {
  return (
    <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
      {lesson.frontmatter.title}
      {markMembersOnly && lesson.frontmatter.access !== "public" ? (
        <>
          {" "}
          <MembersOnlyBadge />
        </>
      ) : null}
    </span>
  );
}

/**
 * Renders previous/next links between lessons within the same module. When a
 * neighbour is missing the slot is omitted entirely (no empty placeholder
 * pushing the remaining link out of position).
 */
export default function LessonNav({ prev, next, markMembersOnly = false }: LessonNavProps) {
  if (!prev && !next) return null;

  return (
    <nav
      aria-label="モジュール内の前後リンク"
      className="mt-12 grid gap-3 border-t border-gray-200 pt-6 sm:grid-cols-2"
    >
      {prev ? (
        <Link
          href={lessonHref(prev)}
          className="group flex flex-col gap-1 rounded-lg border border-gray-200 px-4 py-3 transition hover:border-blue-400 hover:bg-blue-50/50"
        >
          <span className="text-xs uppercase tracking-wider text-gray-500 group-hover:text-blue-700">
            ← 前のレッスン
          </span>
          <NavTitle lesson={prev} markMembersOnly={markMembersOnly} />
        </Link>
      ) : null}
      {next ? (
        <Link
          href={lessonHref(next)}
          className={`group flex flex-col gap-1 rounded-lg border border-gray-200 px-4 py-3 transition hover:border-blue-400 hover:bg-blue-50/50 sm:text-right ${
            prev ? "" : "sm:col-start-2"
          }`}
        >
          <span className="text-xs uppercase tracking-wider text-gray-500 group-hover:text-blue-700">
            次のレッスン →
          </span>
          <NavTitle lesson={next} markMembersOnly={markMembersOnly} />
        </Link>
      ) : null}
    </nav>
  );
}
