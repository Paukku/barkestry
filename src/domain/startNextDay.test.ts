import { describe, expect, it } from "vitest";
import { startNextDay } from "./startNextDay";
import { makeTestDog } from "./makeTestDog";
import { createKennel } from "./createKennel";
import { Kennel } from "./kennel";
import { Dog } from "./dog";
import { ageDog } from "./ageDog";

const initialKennel: Kennel = {
  ...createKennel(),
  dogs: [
    makeTestDog({ name: "Luna", id: 1 }),
    makeTestDog({ name: "Apollo", id: 2 }),
    makeTestDog({ name: "Nova", id: 3 }),
    makeTestDog({ name: "Rocky", id: 4 })
  ],
  nextId: 5
};

describe("startNextDay", () => {
  it("should increment day and ageingPoints by 1", () => {
    const newKennel = startNextDay(initialKennel, "2027-01-05");
    
    expect(newKennel.day).toBe(initialKennel.day + 1);
    expect(newKennel.ageingPoints).toBe(initialKennel.ageingPoints + 1);
  });

  it("should age dogs without newborn puppies", () => {
    const newKennel = startNextDay(initialKennel, "2027-01-05");
    
    // Every dog in initialKennel has 0 newborn puppies
    newKennel.dogs.forEach((dog, index) => {
      const expectedDog = ageDog(initialKennel.dogs[index], "2027-01-05");
      expect(dog).toEqual(expectedDog);
    });
  });

  it("should not age dogs that have newborn puppies", () => {
    const dogWithNewborns: Dog = {
      ...makeTestDog({ id: 1, name: "Mother" }),
      newbornPuppies: [
        {
          name: "Puppy 1",
          breed: "Husky",
          sex: "female",
          energy: 100,
          hunger: 0,
          ageInMonths: 0,
          bornOn: null,
          id: 10,
          motherId: null,
          fatherId: null,
          unbornPuppies: [],
          newbornPuppies: [],
          lastBirthAge: null,
        }
      ]
    };

    const kennelWithNewborns: Kennel = {
      ...initialKennel,
      dogs: [dogWithNewborns, initialKennel.dogs[1]]
    };

    const newKennel = startNextDay(kennelWithNewborns, "2027-01-05");

    // The dog with newborns should remain exactly the same
    expect(newKennel.dogs[0]).toEqual(dogWithNewborns);
    // The other dog should be aged
    expect(newKennel.dogs[1]).toEqual(ageDog(initialKennel.dogs[1], "2027-01-05"));
  });

  it("should preserve the order of dogs", () => {
    const newKennel = startNextDay(initialKennel, "2027-01-05");
    
    expect(newKennel.dogs[0].id).toBe(initialKennel.dogs[0].id);
    expect(newKennel.dogs[1].id).toBe(initialKennel.dogs[1].id);
    expect(newKennel.dogs[2].id).toBe(initialKennel.dogs[2].id);
    expect(newKennel.dogs[3].id).toBe(initialKennel.dogs[3].id);
  });

  it("should not mutate the original kennel", () => {
    const newKennel = startNextDay(initialKennel, "2027-01-05");
    
    expect(newKennel).not.toBe(initialKennel);
    expect(initialKennel.day).toBe(initialKennel.day);
    expect(initialKennel.ageingPoints).toBe(initialKennel.ageingPoints);
    expect(initialKennel.dogs[0]).toEqual(initialKennel.dogs[0]);
  });
});