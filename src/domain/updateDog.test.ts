import { describe, expect, it } from "vitest";
import { updateDog } from "./updateDog";
import { Dog } from "./dog";
import { createKennel } from "./createKennel";
import { Kennel } from "./kennel";
import { makeTestDog } from "./makeTestDog";

const initialKennel: Kennel = {
  ...createKennel(),
  dogs: [
    makeTestDog({ name: "Buddy", breed: "Long-haired Collie", sex: "male", id: 1 }),
    makeTestDog({ name: "Luna", breed: "Husky", sex: "female", ageInMonths: 36, id: 2 })
  ],
  nextId: 3
};

describe("updateDog", () => {
  it("should return a new kennel with the updated dog at the same index", () => {
    const updatedDog: Dog = makeTestDog({ name: "Buddy Updated", breed: "Long-haired Collie", energy: 90, hunger: 10, sex: "male", id: 1 });

    const newKennel = updateDog(initialKennel, updatedDog);

    expect(newKennel).toBeDefined();
    expect(newKennel.dogs).toHaveLength(2);
    expect(newKennel.dogs[0]).toEqual(updatedDog);
    expect(newKennel.dogs[1]).toEqual(initialKennel.dogs[1]);
  });

  it("should keep the nextId and other dogs unchanged", () => {
    const updatedDog: Dog = makeTestDog({ name: "Luna Updated", breed: "Husky", sex: "female", ageInMonths: 48, id: 2 });

    const newKennel = updateDog(initialKennel, updatedDog);

    expect(newKennel.nextId).toBe(initialKennel.nextId);
    expect(newKennel.dogs[0]).toEqual(initialKennel.dogs[0]);
    expect(newKennel.dogs[1]).toEqual(updatedDog);
  });

  it("should not mutate the original kennel or its dogs array", () => {
    const updatedDog: Dog = makeTestDog({ name: "Buddy Updated", breed: "Long-haired Collie", energy: 90, hunger: 10, sex: "male", id: 1 });

    updateDog(initialKennel, updatedDog);

    // A fixed name: a copy made here could already have changed in another test.
    expect(initialKennel.dogs[0].name).toBe("Buddy");
    expect(initialKennel.nextId).toBe(3);
  });

  it("should throw an error if the dog ID does not exist in the kennel", () => {
    const nonExistentDog: Dog = makeTestDog({ name: "Ghost", breed: "Husky", sex: "male", id: 99 });

    expect(() => updateDog(initialKennel, nonExistentDog)).toThrow("Dog not found");
  });
});
