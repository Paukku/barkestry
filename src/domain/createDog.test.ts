import { describe, expect, it } from 'vitest';
import { createDog } from './createDog';

const validBreed = 'Long-haired Collie';
const invalidBreed = 'Unknown Breed';
const validName = 'Buddy';
const invalidName = '';
const validSex = 'male';
const invalidSex = 'robot';

describe('createDog', () => {
  it('should return a dog object with the provided name, breed, sex, and initial energy, hunger, and age', () => {
    const dog = createDog(validName, validBreed, validSex);
    expect(dog).toEqual({
      name: validName,
      breed: validBreed,
      sex: validSex,
      energy: 100,
      hunger: 0,
      age: 2,
      id: 0,
      motherId: null,
      fatherId: null
    });
  });

  it('should validate that the name is not empty', () => {
    expect(() => createDog(invalidName, validBreed, validSex)).toThrow('Name cannot be empty');
  });

  it('should validate that the breed is one of the predefined breeds', () => {
    expect(() => createDog(validName, invalidBreed, validSex)).toThrow('Invalid breed');
  });

  it('should not allow invalid inputs', () => {
    expect(() => createDog(invalidName, invalidBreed, validSex)).toThrow('Name cannot be empty');
    expect(() => createDog(validName, invalidBreed, validSex)).toThrow('Invalid breed');
  });

  it('should initialize hunger to 0', () => {
    const dog = createDog(validName, validBreed, validSex);
    expect(dog.hunger).toBe(0);
  });

  it('should initialize age to 2', () => {
    const dog = createDog(validName, validBreed, validSex);
    expect(dog.age).toBe(2);
  });
});