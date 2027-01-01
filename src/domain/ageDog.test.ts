import { describe, expect, it } from "vitest";
import { ageDog } from "./ageDog";
import { makeTestDog } from "./makeTestDog";
import { Dog } from "./dog";

describe("ageDog", () => {
  it("should increment age by 3 months and update energy correctly", () => {
    const dog1 = makeTestDog({ ageInMonths: 24, energy: 50 });
    const agedDog1 = ageDog(dog1, "2027-01-05");
    expect(agedDog1.ageInMonths).toBe(27);
    expect(agedDog1.energy).toBe(100);

    const dog2 = makeTestDog({ ageInMonths: 30, energy: 10 });
    const agedDog2 = ageDog(dog2, "2027-01-05");
    expect(agedDog2.ageInMonths).toBe(33);
    expect(agedDog2.energy).toBe(75);
  });

  it("should move unborn puppies to newborn puppies and update lastBirthAge", () => {
    const puppy: Dog = {
      name: "Puppy 1",
      breed: "Husky",
      sex: "female",
      energy: 100,
      hunger: 0,
      ageInMonths: 0,
      bornOn: null,
      id: 1,
      motherId: null,
      fatherId: null,
      unbornPuppies: [],
      newbornPuppies: [],
      lastBirthAge: null,
    };

    const dog = makeTestDog({
      ageInMonths: 24,
      unbornPuppies: [puppy],
      lastBirthAge: 21,
    }) as Dog;

    const agedDog = ageDog(dog, "2027-01-05");

    expect(agedDog.unbornPuppies).toHaveLength(0);
    expect(agedDog.newbornPuppies).toHaveLength(1);
    expect(agedDog.newbornPuppies[0].bornOn).toBe("2027-01-05");
    expect(agedDog.lastBirthAge).toBe(27);
    // Ensure original dog is not mutated
    expect(dog.unbornPuppies).toHaveLength(1);
  });

  it("should keep lastBirthAge if there are no unborn puppies", () => {
    const dog = makeTestDog({
      ageInMonths: 24,
      unbornPuppies: [],
      lastBirthAge: 21,
    });

    const agedDog = ageDog(dog, "2027-01-05");

    expect(agedDog.lastBirthAge).toBe(21);
  });

  it("should throw an error if the dog already has newborn puppies", () => {
    const dog = makeTestDog({
      newbornPuppies: [
        {
          name: "Puppy 1",
          breed: "Husky",
          sex: "female",
          energy: 100,
          hunger: 0,
          ageInMonths: 0,
          bornOn: null,
          id: 1,
          motherId: null,
          fatherId: null,
          unbornPuppies: [],
          newbornPuppies: [],
          lastBirthAge: null,
        },
      ],
    });

    expect(() => ageDog(dog, "2027-01-05")).toThrow("Choose a puppy first");
  });

  it("should return a new dog object and not mutate the original", () => {
    const dog = makeTestDog({ ageInMonths: 24 });
    const agedDog = ageDog(dog, "2027-01-05");

    expect(agedDog).not.toBe(dog);
    expect(agedDog.ageInMonths).toBe(27);
    expect(dog.ageInMonths).toBe(24);
  });
});
