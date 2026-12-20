import { describe, expect, test } from "bun:test";
import { buildJoinUrl } from "@/lib/join-url";

describe("buildJoinUrl", () => {
  test("adds campaign parameters naming the placement", () => {
    const url = new URL(buildJoinUrl("https://example.com/join/", "header"));
    expect(url.pathname).toBe("/join/");
    expect(url.searchParams.get("utm_source")).toBe("sinlab-knowledge");
    expect(url.searchParams.get("utm_campaign")).toBe("header");
  });

  test("keeps existing query parameters", () => {
    const url = new URL(buildJoinUrl("https://example.com/join/?ref=x", "lesson-end"));
    expect(url.searchParams.get("ref")).toBe("x");
    expect(url.searchParams.get("utm_campaign")).toBe("lesson-end");
  });
});
