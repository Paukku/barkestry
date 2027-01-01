import { describe, expect, it } from "vitest";
import { addDog } from "./addDog";
import { Dog } from "./dog";
import { createKennel } from "./createKennel";
import { Kennel } from "./kennel";
import { makeTestDog } from "./makeTestDog";

const initialDog: Dog = makeTestDog({ name: "Buddy", breed: "Long-haired Collie", sex: "male" });

const initialKennel: Kennel = {
  ...createKennel(),
  dogs: [],
  nextId: 1
};

const kennelWithDogs: Kennel = {
  ...createKennel(),
  dogs: [
    makeTestDog({ name: "Dog 1", breed: "Husky", sex: "female", id: 1 })
  ],
  nextId: 2
};

describe("addDog", () => {
  it("should return a new kennel with the added dog as the last element", () => {
    const newKennel = addDog(initialKennel, initialDog);
    
    expect(newKennel).toBeDefined();
    expect(newKennel.dogs).toHaveLength(1);
    expect(newKennel.dogs[0]).toEqual(makeTestDog({ name: "Buddy", breed: "Long-haired Collie", sex: "male", id: 1 }));
  });

  it("should assign the new dog the id of the old nextId", () => {
    const newKennel = addDog(kennelWithDogs, initialDog);
    
    // The nextId was 2, so the new dog should have id 2
    expect(newKennel.dogs[1].id).toBe(2);
  });

  it("should increment the nextId by 1", () => {
    const newKennel = addDog(initialKennel, initialDog);
    expect(newKennel.nextId).toBe(2);

    const kennelWithHighId: Kennel = {
      ...createKennel(),
      dogs: [],
      nextId: 5
    };
    const newKennelHighId = addDog(kennelWithHighId, initialDog);
    expect(newKennelHighId.nextId).toBe(6);
  });

  it("should keep all other fields of the dog identical", () => {
    const complexDog: Dog = makeTestDog({ name: "Luna", breed: "White Shepherd", energy: 80, hunger: 40, sex: "female", ageInMonths: 36, id: 99, motherId: 10, fatherId: 20 });
    
    const newKennel = addDog(initialKennel, complexDog);
    const addedDog = newKennel.dogs[0];

    expect(addedDog.name).toBe(complexDog.name);
    expect(addedDog.breed).toBe(complexDog.breed);
    expect(addedDog.energy).toBe(complexDog.energy);
    expect(addedDog.hunger).toBe(complexDog.hunger);
    expect(addedDog.sex).toBe(complexDog.sex);
    expect(addedDog.ageInMonths).toBe(complexDog.ageInMonths);
    expect(addedDog.motherId).toBe(complexDog.motherId);
    expect(addedDog.fatherId).toBe(complexDog.fatherId);
  });

  it("should not mutate the original kennel or dog objects", () => {
    const originalKennelDogs = [...initialKennel.dogs];
    const originalDog = { ...initialDog };

    addDog(initialKennel, initialDog);

    expect(initialKennel.dogs).toEqual(originalKennelDogs);
    expect(initialKennel.nextId).toBe(1);
    expect(initialDog).toEqual(originalDog);
  });

  it("should preserve the day, ageingPoints, and lastAdoptionDay values", () => {
    const customKennel: Kennel = {
      ...createKennel(),
      day: 10,
      ageingPoints: 50,
      lastAdoptionDay: 5
    };

    const newKennel = addDog(customKennel, initialDog);

    expect(newKennel.day).toBe(10);
    expect(newKennel.ageingPoints).toBe(50);
    expect(newKennel.lastAdoptionDay).toBe(5);
  });
});