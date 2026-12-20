import { describe, expect, test } from "bun:test";
import { decideLessonAccess } from "@/lib/auth/access";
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
