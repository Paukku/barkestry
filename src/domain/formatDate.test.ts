import { describe, expect, it } from "vitest";
import { formatDate } from "./formatDate";

describe("formatDate", () => {
  it("returns '2027-01-05' for new Date(2027, 0, 5)", () => {
    const date = new Date(2027, 0, 5);
    expect(formatDate(date)).toBe("2027-01-05");
  });

  it("returns '2027-12-31' for new Date(2027, 11, 31)", () => {
    const date = new Date(2027, 11, 31);
    expect(formatDate(date)).toBe("2027-12-31");
  });
});
