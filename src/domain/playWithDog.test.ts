import { describe, expect, it } from 'vitest';
import { playWithDog } from './playWithDog';
import { Dog } from './dog';

const validDog: Dog = { name: 'Buddy', breed: 'Long-haired Collie', energy: 100, hunger: 0 };

describe('playWithDog', () => {
  it('should return a new dog object with 10 less energy', () => {
    const updatedDog = playWithDog(validDog);
    expect(updatedDog.energy).toBe(90);
  });

  it('should return a new dog object with 10 more hunger', () => {
    const dogWithHunger: Dog = { ...validDog, energy: 100, hunger: 50 };
    const updatedDog = playWithDog(dogWithHunger);
    expect(updatedDog.hunger).toBe(60);
  });

  it('should not modify the original dog object', () => {
    const originalDog = { ...validDog };
    playWithDog(originalDog);
    expect(originalDog).toEqual(validDog);
  });

  it('should set energy to 0 if it goes below 0', () => {
    const dogWithLowEnergy: Dog = { ...validDog, energy: 5 };
    const updatedDog = playWithDog(dogWithLowEnergy);
    expect(updatedDog.energy).toBe(0);
  });

  it('should handle edge cases where energy is already 0 or less than 10', () => {
    const dogWithZeroEnergy: Dog = { ...validDog, energy: 0 };
    const updatedDog = playWithDog(dogWithZeroEnergy);
    expect(updatedDog.energy).toBe(0);

    const dogWithNegativeEnergy: Dog = { ...validDog, energy: -5 };
    const updatedDogNegativeEnergy = playWithDog(dogWithNegativeEnergy);
    expect(updatedDogNegativeEnergy.energy).toBe(0);
  });

  it('should cap hunger at 100', () => {
    const dogWithHighHunger: Dog = { ...validDog, energy: 100, hunger: 95 };
    const updatedDog = playWithDog(dogWithHighHunger);
    expect(updatedDog.hunger).toBe(100);
  });

  it('should handle edge cases where hunger is already at or above 100', () => {
    const dogWithMaxHunger: Dog = { ...validDog, energy: 100, hunger: 100 };
    const updatedDog = playWithDog(dogWithMaxHunger);
    expect(updatedDog.hunger).toBe(100);

    const dogWithHungerAboveMax: Dog = { ...validDog, energy: 100, hunger: 110 };
    const updatedDogAboveMax = playWithDog(dogWithHungerAboveMax);
    expect(updatedDogAboveMax.hunger).toBe(100);
  });
});