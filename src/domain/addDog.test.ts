import { describe, expect, it } from "vitest";
import { addDog } from "./addDog";
import { Dog } from "./dog";
import { Kennel } from "./kennel";

const initialDog: Dog = {
  name: "Buddy",
  breed: "Long-haired Collie",
  energy: 100,
  hunger: 0,
  sex: "male",
  age: 2,
  id: 0,
  motherId: null,
  fatherId: null
};

const initialKennel: Kennel = {
  dogs: [],
  nextId: 1
};

const kennelWithDogs: Kennel = {
  dogs: [
    {
      name: "Dog 1",
      breed: "Husky",
      energy: 100,
      hunger: 0,
      sex: "female",
      age: 2,
      id: 1,
      motherId: null,
      fatherId: null
    }
  ],
  nextId: 2
};

describe("addDog", () => {
  it("should return a new kennel with the added dog as the last element", () => {
    const newKennel = addDog(initialKennel, initialDog);
    
    expect(newKennel).toBeDefined();
    expect(newKennel.dogs).toHaveLength(1);
    expect(newKennel.dogs[0]).toEqual({
      name: "Buddy",
      breed: "Long-haired Collie",
      energy: 100,
      hunger: 0,
      sex: "male",
      age: 2,
      id: 1,
      motherId: null,
      fatherId: null
    });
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
      dogs: [],
      nextId: 5
    };
    const newKennelHighId = addDog(kennelWithHighId, initialDog);
    expect(newKennelHighId.nextId).toBe(6);
  });

  it("should keep all other fields of the dog identical", () => {
    const complexDog: Dog = {
      name: "Luna",
      breed: "White Shepherd",
      energy: 80,
      hunger: 40,
      sex: "female",
      age: 3,
      id: 99,
      motherId: 10,
      fatherId: 20
    };
    
    const newKennel = addDog(initialKennel, complexDog);
    const addedDog = newKennel.dogs[0];

    expect(addedDog.name).toBe(complexDog.name);
    expect(addedDog.breed).toBe(complexDog.breed);
    expect(addedDog.energy).toBe(complexDog.energy);
    expect(addedDog.hunger).toBe(complexDog.hunger);
    expect(addedDog.sex).toBe(complexDog.sex);
    expect(addedDog.age).toBe(complexDog.age);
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
});