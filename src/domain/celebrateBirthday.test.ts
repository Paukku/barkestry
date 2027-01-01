import { describe, expect, it } from 'vitest';
import { celebrateBirthday } from './celebrateBirthday';
import { Dog } from './dog';

const validDog: Dog = {
  name: 'Buddy',
  breed: 'Long-haired Collie',
  energy: 100,
  hunger: 0,
  sex: 'male',
  age: 2,
  id: 0,
  motherId: null,
  fatherId: null
};

describe('celebrateBirthday', () => {
  it('should return a new dog object with age incremented by 1 (from 0 to 1)', () => {
    const dogWithAge0: Dog = { ...validDog, age: 0 };
    const updatedDog = celebrateBirthday(dogWithAge0);
    expect(updatedDog.age).toBe(1);
  });

  it('should return a new dog object with age incremented by 1 (from 2 to 3)', () => {
    const updatedDog = celebrateBirthday(validDog);
    expect(updatedDog.age).toBe(3);
  });

  it('should return a new dog object with age incremented by 1 (from 15 to 16)', () => {
    const dogWithAge15: Dog = { ...validDog, age: 15 };
    const updatedDog = celebrateBirthday(dogWithAge15);
    expect(updatedDog.age).toBe(16);
  });

  it('should not modify the original dog object', () => {
    const originalDog = { ...validDog };
    celebrateBirthday(originalDog);
    expect(originalDog).toEqual(validDog);
    expect(originalDog.age).toBe(2);
  });

  it('should return a new dog object with all other properties unchanged', () => {
    const updatedDog = celebrateBirthday(validDog);
    expect(updatedDog.name).toBe(validDog.name);
    expect(updatedDog.breed).toBe(validDog.breed);
    expect(updatedDog.energy).toBe(validDog.energy);
    expect(updatedDog.hunger).toBe(validDog.hunger);
    expect(updatedDog.sex).toBe(validDog.sex);
    expect(updatedDog.id).toBe(validDog.id);
    expect(updatedDog.motherId).toBe(validDog.motherId);
    expect(updatedDog.fatherId).toBe(validDog.fatherId);
  });
});