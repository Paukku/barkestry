import { describe, expect, it } from 'vitest';
import { feedDog } from './feedDog';
import { Dog } from './dog';

const validDog: Dog = {
  name: 'Buddy',
  breed: 'Long-haired Collie',
  energy: 100,
  hunger: 50,
  sex: 'male',
  age: 2,
  id: 0,
  motherId: null,
  fatherId: null
};

describe('feedDog', () => {
  it('should return a new dog object with 30 less hunger', () => {
    const updatedDog = feedDog(validDog);
    expect(updatedDog.hunger).toBe(20);
  });

  it('should not modify the original dog object', () => {
    const originalDog = { ...validDog };
    feedDog(originalDog);
    expect(originalDog).toEqual(validDog);
  });

  it('should set hunger to 0 if it goes below 0', () => {
    const dogWithLowHunger: Dog = { ...validDog, hunger: 10 };
    const updatedDog = feedDog(dogWithLowHunger);
    expect(updatedDog.hunger).toBe(0);
  });

  it('should handle edge cases where hunger is already 0 or less than 30', () => {
    const dogWithZeroHunger: Dog = { ...validDog, hunger: 0 };
    const updatedDog = feedDog(dogWithZeroHunger);
    expect(updatedDog.hunger).toBe(0);

    const dogWithNegativeHunger: Dog = { ...validDog, hunger: -10 };
    const updatedDogNegativeHunger = feedDog(dogWithNegativeHunger);
    expect(updatedDogNegativeHunger.hunger).toBe(0);
  });
});