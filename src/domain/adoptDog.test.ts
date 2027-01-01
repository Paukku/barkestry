import { describe, expect, it } from "vitest";
import { adoptDog } from "./adoptDog";
import { createKennel } from "./createKennel";
import { Kennel } from "./kennel";

const today = "2027-01-05";

const baseKennel: Kennel = {
  ...createKennel(),
  day: 5,
  lastAdoptionDay: 1
};

describe("adoptDog", () => {
  it("should successfully adopt a dog and update lastAdoptionDay", () => {
    const kennel = {
      ...baseKennel,
      day: 5,
      lastAdoptionDay: 1
    };

    const newKennel = adoptDog(kennel, "Buddy", "Husky", "male", today);

    expect(newKennel.dogs).toHaveLength(1);
    expect(newKennel.dogs[0]).toEqual({
      name: "Buddy",
      breed: "Husky",
      sex: "male",
      energy: 100,
      hunger: 0,
      ageInMonths: 24,
      bornOn: today,
      id: 1,
      motherId: null,
      fatherId: null,
      unbornPuppies: [],
      newbornPuppies: [],
      lastBirthAge: null
    });
    expect(newKennel.lastAdoptionDay).toBe(5);
  });

  it("should throw an error if adopted too soon (less than 4 days)", () => {
    const kennel = {
      ...baseKennel,
      day: 4,
      lastAdoptionDay: 1
    };

    expect(() => adoptDog(kennel, "Buddy", "Husky", "male", today)).toThrow("You can adopt one dog every 4 days");
  });

  it("should allow adoption if lastAdoptionDay is null", () => {
    const kennel = {
      ...baseKennel,
      day: 5,
      lastAdoptionDay: null
    };

    const newKennel = adoptDog(kennel, "Buddy", "Husky", "male", today);

    expect(newKennel.dogs).toHaveLength(1);
    expect(newKennel.lastAdoptionDay).toBe(5);
  });

  it("should throw createDog error for empty name", () => {
    const kennel = {
      ...baseKennel,
      day: 5,
      lastAdoptionDay: null
    };

    expect(() => adoptDog(kennel, "", "Husky", "male", today)).toThrow("Name cannot be empty");
  });

  it("should throw createDog error for invalid breed", () => {
    const kennel = {
      ...baseKennel,
      day: 5,
      lastAdoptionDay: null
    };

    expect(() => adoptDog(kennel, "Buddy", "Unknown Breed", "male", today)).toThrow("Invalid breed");
  });

  it("should not mutate the original kennel", () => {
    const kennel = {
      ...baseKennel,
      day: 5,
      lastAdoptionDay: 1
    };
    const originalDogs = [...kennel.dogs];

    adoptDog(kennel, "Buddy", "Husky", "male", today);

    expect(kennel.dogs).toEqual(originalDogs);
    expect(kennel.lastAdoptionDay).toBe(1);
  });
});
