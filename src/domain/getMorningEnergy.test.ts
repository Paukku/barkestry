import { describe, expect, it } from "vitest";
import { getMorningEnergy } from "./getMorningEnergy";

describe("getMorningEnergy", () => {
  it("should return 100 for energy of 20", () => {
    expect(getMorningEnergy(20)).toBe(100);
  });

  it("should return 100 for energy of 90", () => {
    expect(getMorningEnergy(90)).toBe(100);
  });

  it("should return 100 for energy above 20 (e.g., 50)", () => {
    expect(getMorningEnergy(50)).toBe(100);
  });

  it("should return 50 for energy of 0", () => {
    expect(getMorningEnergy(0)).toBe(50);
  });

  it("should return 75 for energy of 10", () => {
    expect(getMorningEnergy(10)).toBe(75);
  });

  it("should return 98 for energy of 19", () => {
    expect(getMorningEnergy(19)).toBe(98);
  });

  it("should return a value clear of the limit for energy just below 20 (e.g., 18)", () => {
    // 50 + 2.5 * 18 = 50 + 45 = 95
    expect(getMorningEnergy(18)).toBe(95);
  });
});
