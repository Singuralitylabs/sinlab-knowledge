import { describe, expect, test } from "bun:test";
import { isProtectedPath } from "@/lib/auth/route-protection";

const publicLessonPaths = new Set(["/themes/t/m/open"]);

describe("isProtectedPath", () => {
  test("listing pages are public by structure", () => {
    expect(isProtectedPath("/themes", publicLessonPaths)).toBe(false);
    expect(isProtectedPath("/themes/t", publicLessonPaths)).toBe(false);
    expect(isProtectedPath("/themes/t/new-module", publicLessonPaths)).toBe(false);
    expect(isProtectedPath("/themes/t/m/", publicLessonPaths)).toBe(false);
  });

  test("listed lesson paths skip the redirect, with or without a trailing slash", () => {
    expect(isProtectedPath("/themes/t/m/open", publicLessonPaths)).toBe(false);
    expect(isProtectedPath("/themes/t/m/open/", publicLessonPaths)).toBe(false);
  });

  test("unlisted lesson paths stay protected", () => {
    expect(isProtectedPath("/themes/t/m/closed", publicLessonPaths)).toBe(true);
    // A public lecture does not open its details.
    expect(isProtectedPath("/themes/t/m/open/detail", publicLessonPaths)).toBe(true);
    expect(isProtectedPath("/themes/t/m/x/y/z", publicLessonPaths)).toBe(true);
  });

  test("an empty allow-list protects every lesson path", () => {
    expect(isProtectedPath("/themes/t/m/open", new Set())).toBe(true);
  });

  test("paths outside /themes are never protected", () => {
    expect(isProtectedPath("/", publicLessonPaths)).toBe(false);
    expect(isProtectedPath("/about", publicLessonPaths)).toBe(false);
    expect(isProtectedPath("/themesx/a/b/c", publicLessonPaths)).toBe(false);
  });
});
