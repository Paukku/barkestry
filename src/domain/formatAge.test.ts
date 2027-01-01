import { describe, expect, it } from "vitest";
import { formatAge } from "./formatAge";

describe("formatAge", () => {
  it("returns '2 y 3 mo' for 27 months", () => {
    expect(formatAge(27)).toBe("2 y 3 mo");
  });

  it("returns '2 y' for 24 months", () => {
    expect(formatAge(24)).toBe("2 y");
  });

  it("returns '3 mo' for 3 months", () => {
    expect(formatAge(3)).toBe("3 mo");
  });

  it("returns '0 mo' for 0 months", () => {
    expect(formatAge(0)).toBe("0 mo");
  });
});
