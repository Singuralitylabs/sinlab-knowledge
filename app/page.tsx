import ContentIndex from "@/components/content/ContentIndex";
import LessonCard from "@/components/content/LessonCard";
import ThemeCard from "@/components/theme/ThemeCard";
import { getSite } from "@/lib/site";
import { getPublicLessons, getThemes } from "@/lib/themes";

export default function Home() {
  const site = getSite();
  const themes = getThemes();
  const publicLessons = getPublicLessons();
  const themeColorBySlug = new Map(themes.map((t) => [t.slug, t.meta.color] as const));

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-16">
      <section className="mb-16 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
          {site.title}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-gray-600">{site.description}</p>
      </section>

      {publicLessons.length > 0 ? (
        <section className="mb-16">
          <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
            公開中の記事
          </h2>
          <p className="mb-6 text-sm text-gray-600">
            ログインなしで読める記事です。その他の記事はシンギュラリティ・ラボの会員向けに公開しています。
          </p>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {publicLessons.map((lesson) => (
              <li key={lesson.pathSegments.join("/")}>
                <LessonCard
                  lesson={lesson}
                  themeColor={themeColorBySlug.get(lesson.themeSlug) ?? "gray"}
                />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section>
        <h2 className="mb-6 text-xs font-semibold uppercase tracking-wider text-gray-500">
          テーマ
        </h2>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {themes.map((theme) => (
            <li key={theme.slug}>
              <ThemeCard theme={theme} />
            </li>
          ))}
        </ul>
      </section>

      <ContentIndex themes={themes} />
    </main>
  );
}
