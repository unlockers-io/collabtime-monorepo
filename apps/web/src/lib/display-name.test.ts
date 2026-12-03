import { describe, expect, it } from "vitest";

import { initial, normalizeTeamName } from "./display-name";

describe("initial", () => {
  it("uppercases the first letter", () => {
    expect(initial("dana")).toBe("D");
  });

  it("keeps an emoji whole", () => {
    expect(initial("🦊 Fox")).toBe("🦊");
    expect(initial("👩🏽‍💻 Priya")).toBe("👩🏽‍💻");
  });

  it("skips leading spaces", () => {
    expect(initial("  Sam   Lee ")).toBe("S");
  });
});

describe("normalizeTeamName", () => {
  it("trims the stored name", () => {
    expect(normalizeTeamName("  My Team  ")).toBe("My Team");
  });

  it("returns null for a blank name", () => {
    expect(normalizeTeamName("   ")).toBeNull();
  });

  it("returns null when the team has no stored summary", () => {
    expect(normalizeTeamName(undefined)).toBeNull();
  });
});
