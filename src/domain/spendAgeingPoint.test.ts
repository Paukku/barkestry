import { describe, expect, it } from "vitest";
import { spendAgeingPoint } from "./spendAgeingPoint";
import { makeTestDog } from "./makeTestDog";
import { createKennel } from "./createKennel";
import { Kennel } from "./kennel";

const initialKennel: Kennel = {
  ...createKennel(),
  dogs: [
    makeTestDog({ name: "Buddy", id: 1 }),
    makeTestDog({ name: "Luna", id: 2 })
  ]
};

describe("spendAgeingPoint", () => {
  it("should age a dog and decrement ageingPoints", () => {
    const today = "2027-01-05";
    const newKennel = spendAgeingPoint(initialKennel, 1, today);

    // Check ageingPoints decrement
    expect(newKennel.ageingPoints).toBe(initialKennel.ageingPoints - 1);
    
    // Check dog was aged (24 months -> 27 months)
    const updatedDog = newKennel.dogs.find(d => d.id === 1);
    expect(updatedDog?.ageInMonths).toBe(27);
    
    // Check other dog remains same
    const otherDog = newKennel.dogs.find(d => d.id === 2);
    expect(otherDog).toEqual(initialKennel.dogs[1]);
    
    // Check day remains same
    expect(newKennel.day).toBe(initialKennel.day);
  });

  it("should work when ageingPoints is 1 and becomes 0", () => {
    const kennelWithOnePoint = {
      ...initialKennel,
      ageingPoints: 1
    };
    const newKennel = spendAgeingPoint(kennelWithOnePoint, 1, "2027-01-05");
    
    expect(newKennel.ageingPoints).toBe(0);
    expect(newKennel.dogs[0].ageInMonths).toBe(27);
  });

  it("should throw 'No ageing points left' when ageingPoints is 0", () => {
    const kennelNoPoints = {
      ...initialKennel,
      ageingPoints: 0
    };

    expect(() => spendAgeingPoint(kennelNoPoints, 1, "2027-01-05")).toThrow("No ageing points left");
  });

  it("should throw 'Dog not found' when the dog ID does not exist", () => {
    expect(() => spendAgeingPoint(initialKennel, 99, "2027-01-05")).toThrow("Dog not found");
  });

  it("should not mutate the original kennel", () => {
    const today = "2027-01-05";
    spendAgeingPoint(initialKennel, 1, today);

    expect(initialKennel.ageingPoints).toBe(4);
    expect(initialKennel.dogs[0].ageInMonths).toBe(24);
  });
});