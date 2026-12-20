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
    expect(postLoginDestination({ user, status: "active" }, "/themes/t/m/l")).toBe("/themes/t/m/l");
  });

  test("non-active users whose status was read see it first", () => {
    expect(postLoginDestination({ user, status: "pending" }, "/themes")).toBe("/pending");
    // No users row / unknown status string.
    expect(postLoginDestination({ user, status: null }, "/themes")).toBe("/pending");
    expect(postLoginDestination({ user, status: "rejected" }, "/themes")).toBe("/rejected");
  });

  test("a failed status read falls through to returnTo; lesson pages re-check it", () => {
    expect(postLoginDestination({ user, status: null, readFailed: true }, "/themes")).toBe(
      "/themes",
    );
  });
});
