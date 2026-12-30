import { describe, expect, it } from "vitest";
import { getInitials, getReviewSourceLabel } from "@/lib/reviews";

describe("getInitials", () => {
  it.each([
    ["Yevgen G.", "YG"],
    ["anna kowalski", "AK"],
    ["Mary Jane Watson", "MJ"],
    ["Cher", "C"],
    ["Anna  Kowalski", "AK"],
    [" Anna", "A"],
    ["", ""],
  ])("%s gives %s", (name, expected) => {
    expect(getInitials(name)).toBe(expected);
  });

  it("skips a word that is only a dot", () => {
    expect(getInitials("J . Smith")).toBe("JS");
  });
});

describe("getReviewSourceLabel", () => {
  it("names Instagram for an Instagram review", () => {
    expect(getReviewSourceLabel("instagram")).toBe("Instagram");
  });

  it("names Google for a Google review", () => {
    expect(getReviewSourceLabel("google")).toBe("Google review");
  });

  it("gives no label when the source is not recorded", () => {
    expect(getReviewSourceLabel(undefined)).toBeNull();
  });
});
