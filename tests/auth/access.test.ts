import { describe, expect, test } from "bun:test";
import { decideLessonAccess, postLoginDestination } from "@/lib/auth/access";
import type { ServerAuthResult } from "@/lib/auth/server-auth";

const user = { id: "u1" } as unknown as NonNullable<ServerAuthResult["user"]>;

describe("decideLessonAccess", () => {
  test("public lessons are readable without login", () => {
    expect(decideLessonAccess("public", { user: null, status: null })).toBe("allow");
    expect(decideLessonAccess("public", null)).toBe("allow");
  });

  test("members-only lessons send anonymous visitors to login", () => {
    expect(decideLessonAccess("members", { user: null, status: null })).toBe("login");
    expect(decideLessonAccess("members", null)).toBe("login");
  });

  test("a missing access value is treated as members-only (fail-closed)", () => {
    expect(decideLessonAccess(undefined, { user: null, status: null })).toBe("login");
  });

  test("only active members pass", () => {
    expect(decideLessonAccess("members", { user, status: "active" })).toBe("allow");
    expect(decideLessonAccess("members", { user, status: "pending" })).toBe("pending");
    expect(decideLessonAccess("members", { user, status: null })).toBe("pending");
    expect(decideLessonAccess("members", { user, status: "rejected" })).toBe("rejected");
  });
});

describe("postLoginDestination", () => {
  test("active members return to where they started", () => {
    expect(postLoginDestination("active", "/themes/t/m/l")).toBe("/themes/t/m/l");
  });

  test("pending and rejected users see their status first", () => {
    expect(postLoginDestination("pending", "/themes")).toBe("/pending");
    expect(postLoginDestination("rejected", "/themes")).toBe("/rejected");
  });

  test("an unknown status falls through to returnTo; lesson pages re-check it", () => {
    expect(postLoginDestination(null, "/themes")).toBe("/themes");
  });
});
