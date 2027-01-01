import { describe, expect, it } from "vitest";
import { choosePuppy } from "./choosePuppy";
import { makeTestDog } from "./makeTestDog";
import { createKennel } from "./createKennel";
import { Kennel } from "./kennel";

const initialKennel: Kennel = {
  ...createKennel(),
  dogs: [
    makeTestDog({
      name: "Mother",
      breed: "Husky",
      sex: "female",
      id: 1,
      newbornPuppies: [
        makeTestDog({ name: "Puppy 1", motherId: 1, fatherId: 5 }),
        makeTestDog({ name: "Puppy 2", motherId: 1, fatherId: 5 })
      ]
    })
  ],
  nextId: 2
};

describe("choosePuppy", () => {
  it("should successfully choose a puppy, rename it, add it to kennel, and clear mother's newborns", () => {
    const newKennel = choosePuppy(initialKennel, 1, 0, "NewName");

    // Check if puppy was added to kennel
    expect(newKennel.dogs).toHaveLength(2);
    const addedPuppy = newKennel.dogs[1];
    expect(addedPuppy.name).toBe("NewName");
    expect(addedPuppy.id).toBe(2);
    expect(addedPuppy.motherId).toBe(1);
    expect(addedPuppy.fatherId).toBe(5);

    // Check if mother's newborns are cleared
    const mother = newKennel.dogs[0];
    expect(mother.newbornPuppies).toHaveLength(0);
    expect(mother.name).toBe("Mother");
  });

  it("should throw 'Dog not found' if the mother ID does not exist", () => {
    expect(() => choosePuppy(initialKennel, 99, 0, "Name")).toThrow("Dog not found");
  });

  it("should throw 'Index out of bounds' if the puppy index is negative", () => {
    expect(() => choosePuppy(initialKennel, 1, -1, "Name")).toThrow("Index out of bounds");
  });

  it("should throw 'Index out of bounds' if the puppy index is too large", () => {
    expect(() => choosePuppy(initialKennel, 1, 2, "Name")).toThrow("Index out of bounds");
  });

  it("should throw 'Name cannot be empty' if the name is empty", () => {
    expect(() => choosePuppy(initialKennel, 1, 0, "")).toThrow("Name cannot be empty");
  });

  it("should throw 'Name cannot be empty' if the name is only whitespace", () => {
    expect(() => choosePuppy(initialKennel, 1, 0, "   ")).toThrow("Name cannot be empty");
  });

  it("should not mutate the original kennel", () => {
    const originalDogs = [...initialKennel.dogs];
    choosePuppy(initialKennel, 1, 0, "NewName");

    expect(initialKennel.dogs).toEqual(originalDogs);
    expect(initialKennel.nextId).toBe(2);
  });
});
