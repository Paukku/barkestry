import { describe, expect, it } from "vitest";
import { updateDog } from "./updateDog";
import { Dog } from "./dog";
import { Kennel } from "./kennel";

const initialKennel: Kennel = {
  dogs: [
    {
      name: "Buddy",
      breed: "Long-haired Collie",
      energy: 100,
      hunger: 0,
      sex: "male",
      age: 2,
      id: 1,
      motherId: null,
      fatherId: null
    },
    {
      name: "Luna",
      breed: "Husky",
      energy: 100,
      hunger: 0,
      sex: "female",
      age: 3,
      id: 2,
      motherId: null,
      fatherId: null
    }
  ],
  nextId: 3
};

describe("updateDog", () => {
  it("should return a new kennel with the updated dog at the same index", () => {
    const updatedDog: Dog = {
      name: "Buddy Updated",
      breed: "Long-haired Collie",
      energy: 90,
      hunger: 10,
      sex: "male",
      age: 2,
      id: 1,
      motherId: null,
      fatherId: null
    };

    const newKennel = updateDog(initialKennel, updatedDog);

    expect(newKennel).toBeDefined();
    expect(newKennel.dogs).toHaveLength(2);
    expect(newKennel.dogs[0]).toEqual(updatedDog);
    expect(newKennel.dogs[1]).toEqual(initialKennel.dogs[1]);
  });

  it("should keep the nextId and other dogs unchanged", () => {
    const updatedDog: Dog = {
      name: "Luna Updated",
      breed: "Husky",
      energy: 100,
      hunger: 0,
      sex: "female",
      age: 4,
      id: 2,
      motherId: null,
      fatherId: null
    };

    const newKennel = updateDog(initialKennel, updatedDog);

    expect(newKennel.nextId).toBe(initialKennel.nextId);
    expect(newKennel.dogs[0]).toEqual(initialKennel.dogs[0]);
    expect(newKennel.dogs[1]).toEqual(updatedDog);
  });

  it("should not mutate the original kennel or its dogs array", () => {
    const updatedDog: Dog = {
      name: "Buddy Updated",
      breed: "Long-haired Collie",
      energy: 90,
      hunger: 10,
      sex: "male",
      age: 2,
      id: 1,
      motherId: null,
      fatherId: null
    };

    updateDog(initialKennel, updatedDog);

    // A fixed name: a copy made here could already have changed in another test.
    expect(initialKennel.dogs[0].name).toBe("Buddy");
    expect(initialKennel.nextId).toBe(3);
  });

  it("should throw an error if the dog ID does not exist in the kennel", () => {
    const nonExistentDog: Dog = {
      name: "Ghost",
      breed: "Husky",
      energy: 100,
      hunger: 0,
      sex: "male",
      age: 2,
      id: 99,
      motherId: null,
      fatherId: null
    };

    expect(() => updateDog(initialKennel, nonExistentDog)).toThrow("Dog not found");
  });
});