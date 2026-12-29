import { describe, expect, it } from 'vitest';
import { createDog } from './createDog';

const validBreed = 'Long-haired Collie';
const invalidBreed = 'Unknown Breed';
const validName = 'Buddy';
const invalidName = '';

describe('createDog', () => {
  it('should return a dog object with the provided name, breed, energy, and hunger', () => {
    const dog = createDog(validName, validBreed);
    expect(dog).toEqual({ name: validName, breed: validBreed, energy: 100, hunger: 0 });
  });

  it('should validate that the name is not empty', () => {
    expect(() => createDog(invalidName, validBreed)).toThrow('Name cannot be empty');
  });

  it('should validate that the breed is one of the predefined breeds', () => {
    expect(() => createDog(validName, invalidBreed)).toThrow('Invalid breed');
  });

  it('should not allow invalid inputs', () => {
    expect(() => createDog(invalidName, invalidBreed)).toThrow('Name cannot be empty');
    expect(() => createDog(validName, invalidBreed)).toThrow('Invalid breed');
  });

  it('should initialize hunger to 0', () => {
    const dog = createDog(validName, validBreed);
    expect(dog.hunger).toBe(0);
  });
});