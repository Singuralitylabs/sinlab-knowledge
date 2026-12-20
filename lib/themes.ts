import { type ContentModule, type Lesson, loadContentTree, type Theme } from "./content/loader";

export type { ContentModule, Lesson, Theme };

export function getThemes(): Theme[] {
  return loadContentTree().themes;
}

export function getTheme(themeSlug: string): Theme | null {
  return getThemes().find((t) => t.slug === themeSlug) ?? null;
}

export function getModule(themeSlug: string, moduleSlug: string): ContentModule | null {
  const theme = getTheme(themeSlug);
  if (!theme) return null;
  return theme.modules.find((m) => m.slug === moduleSlug) ?? null;
}

/** Returns a top-level lecture in a module (file-type or directory-type). */
export function getLesson(
  themeSlug: string,
  moduleSlug: string,
  lessonSlug: string,
): Lesson | null {
  const mod = getModule(themeSlug, moduleSlug);
  if (!mod) return null;
  return mod.lessons.find((l) => l.slug === lessonSlug) ?? null;
}

/** Returns a detail sub-page under a directory-type lecture. */
export function getDetail(
  themeSlug: string,
  moduleSlug: string,
  lectureSlug: string,
  detailSlug: string,
): Lesson | null {
  const lecture = getLesson(themeSlug, moduleSlug, lectureSlug);
  if (!lecture) return null;
  return lecture.details.find((d) => d.slug === detailSlug) ?? null;
}

/**
 * Returns the sibling list that defines the prev/next scope for the given
 * lesson. Top-level lectures navigate among lectures (skipping details);
 * details navigate among their sibling details.
 */
function siblingLessons(lesson: Lesson, mod: ContentModule): Lesson[] {
  if (!lesson.parentSlug) return mod.lessons;
  const parent = mod.lessons.find((l) => l.slug === lesson.parentSlug);
  return parent ? parent.details : [];
}

/**
 * Pure prev/next resolution against an already-loaded module. Separated from
 * {@link getAdjacentLessonsInModule} so the scoping rules can be unit-tested
 * without touching the filesystem-backed content tree.
 */
export function resolveAdjacentLessons(
  lesson: Lesson,
  mod: ContentModule,
): { prev: Lesson | null; next: Lesson | null } {
  const siblings = siblingLessons(lesson, mod);
  const idx = siblings.findIndex((l) => l.slug === lesson.slug);
  return {
    prev: idx > 0 ? siblings[idx - 1] : null,
    next: idx >= 0 && idx < siblings.length - 1 ? siblings[idx + 1] : null,
  };
}

export function getAdjacentLessonsInModule(lesson: Lesson): {
  prev: Lesson | null;
  next: Lesson | null;
} {
  const mod = getModule(lesson.themeSlug, lesson.moduleSlug);
  if (!mod) return { prev: null, next: null };
  return resolveAdjacentLessons(lesson, mod);
}

/** Pure core of {@link getAllLessonPaths}: collect lesson/detail paths from a theme list. */
export function collectAllLessonPaths(themes: Theme[]): { themeSlug: string; slug: string[] }[] {
  const paths: { themeSlug: string; slug: string[] }[] = [];
  for (const theme of themes) {
    for (const mod of theme.modules) {
      for (const lesson of mod.lessons) {
        paths.push({ themeSlug: theme.slug, slug: [mod.slug, lesson.slug] });
        for (const detail of lesson.details) {
          paths.push({ themeSlug: theme.slug, slug: [mod.slug, lesson.slug, detail.slug] });
        }
      }
    }
  }
  return paths;
}

export function getAllLessonPaths(): { themeSlug: string; slug: string[] }[] {
  return collectAllLessonPaths(getThemes());
}

/** Pure core of {@link getAllModulePaths}: collect module paths from a theme list. */
export function collectAllModulePaths(themes: Theme[]): { themeSlug: string; slug: string[] }[] {
  const paths: { themeSlug: string; slug: string[] }[] = [];
  for (const theme of themes) {
    for (const mod of theme.modules) {
      paths.push({ themeSlug: theme.slug, slug: [mod.slug] });
    }
  }
  return paths;
}

export function getAllModulePaths(): { themeSlug: string; slug: string[] }[] {
  return collectAllModulePaths(getThemes());
}

/** Pure core of {@link getLessonsByTag}: collect lessons/details carrying a tag. */
export function collectLessonsByTag(themes: Theme[], tag: string): Lesson[] {
  const lessons: Lesson[] = [];
  for (const theme of themes) {
    for (const mod of theme.modules) {
      for (const lesson of mod.lessons) {
        if (lesson.frontmatter.tags.includes(tag)) lessons.push(lesson);
        for (const detail of lesson.details) {
          if (detail.frontmatter.tags.includes(tag)) lessons.push(detail);
        }
      }
    }
  }
  return lessons;
}

export function getLessonsByTag(tag: string): Lesson[] {
  return collectLessonsByTag(getThemes(), tag);
}

/** URL of a lecture or detail page under `/themes`. */
export function lessonHref(lesson: Lesson): string {
  const base = `/themes/${lesson.themeSlug}/${lesson.moduleSlug}`;
  return lesson.parentSlug
    ? `${base}/${lesson.parentSlug}/${lesson.slug}`
    : `${base}/${lesson.slug}`;
}

export function isPublicLesson(lesson: Lesson): boolean {
  return lesson.frontmatter.access === "public";
}

/**
 * Pure core of the manifest read by `proxy.ts`: every lecture or detail that is
 * explicitly `access: "public"`. A detail is listed only on its own flag, never
 * because its parent lecture is public. Listing pages are public by structure
 * (see `lib/auth/route-protection.ts`) and are not listed. Sorted for a stable
 * generated file.
 */
export function collectPublicLessonPaths(themes: Theme[]): string[] {
  return collectPublicLessons(themes).map(lessonHref).sort();
}

/**
 * Every page under `/themes` an anonymous visitor can read: the listing pages
 * plus the public lessons. Used for the sitemap.
 */
export function collectPublicPaths(themes: Theme[]): string[] {
  const paths = new Set<string>(["/themes"]);
  for (const theme of themes) {
    paths.add(`/themes/${theme.slug}`);
    for (const mod of theme.modules) {
      paths.add(`/themes/${theme.slug}/${mod.slug}`);
    }
  }
  for (const p of collectPublicLessonPaths(themes)) paths.add(p);
  return [...paths].sort();
}

/** Pure core of {@link getPublicLessons}: public lectures and details in content order. */
export function collectPublicLessons(themes: Theme[]): Lesson[] {
  const lessons: Lesson[] = [];
  for (const theme of themes) {
    for (const mod of theme.modules) {
      for (const lesson of mod.lessons) {
        if (isPublicLesson(lesson)) lessons.push(lesson);
        for (const detail of lesson.details) {
          if (isPublicLesson(detail)) lessons.push(detail);
        }
      }
    }
  }
  return lessons;
}

export function getPublicLessons(): Lesson[] {
  return collectPublicLessons(getThemes());
}
