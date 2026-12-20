import { describe, expect, test } from "bun:test";
import { isProtectedPath } from "@/lib/auth/route-protection";

const publicPaths = new Set(["/themes", "/themes/t", "/themes/t/m", "/themes/t/m/open"]);

describe("isProtectedPath", () => {
  test("listed paths skip the redirect, with or without a trailing slash", () => {
    expect(isProtectedPath("/themes", publicPaths)).toBe(false);
    expect(isProtectedPath("/themes/t/m/open", publicPaths)).toBe(false);
    expect(isProtectedPath("/themes/t/m/open/", publicPaths)).toBe(false);
  });

  test("unlisted lesson paths under /themes stay protected", () => {
    expect(isProtectedPath("/themes/t/m/closed", publicPaths)).toBe(true);
    // A public lecture does not open its details.
    expect(isProtectedPath("/themes/t/m/open/detail", publicPaths)).toBe(true);
    expect(isProtectedPath("/themes/unknown", publicPaths)).toBe(true);
  });

  test("an empty allow-list protects all of /themes", () => {
    expect(isProtectedPath("/themes", new Set())).toBe(true);
    expect(isProtectedPath("/themes/t/m/open", new Set())).toBe(true);
  });

  test("paths outside /themes are never protected", () => {
    expect(isProtectedPath("/", publicPaths)).toBe(false);
    expect(isProtectedPath("/about", publicPaths)).toBe(false);
    expect(isProtectedPath("/themesx", publicPaths)).toBe(false);
  });
});
