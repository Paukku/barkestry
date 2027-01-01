import { describe, expect, it } from 'vitest';
import { restDog } from './restDog';
import { Dog } from './dog';

const validDog: Dog = {
  name: 'Buddy',
  breed: 'Long-haired Collie',
  energy: 80,
  hunger: 0,
  sex: 'male',
  age: 2,
  id: 0,
  motherId: null,
  fatherId: null
};

describe('restDog', () => {
  it('should return a new dog object with 20 more energy', () => {
    const updatedDog = restDog(validDog);
    expect(updatedDog.energy).toBe(100);
  });

  it('should add exactly 20 energy when the limit is not reached', () => {
    const updatedDog = restDog({ ...validDog, energy: 50 });
    expect(updatedDog.energy).toBe(70);
  });

  it('should not modify the original dog object', () => {
    const originalDog = { ...validDog };
    restDog(originalDog);
    expect(originalDog).toEqual(validDog);
  });

  it('should cap energy at 100', () => {
    const dogWithHighEnergy: Dog = { ...validDog, energy: 90 };
    const updatedDog = restDog(dogWithHighEnergy);
    expect(updatedDog.energy).toBe(100);
  });

  it('should handle edge cases where energy is already at 100 or above', () => {
    const dogWithMaxEnergy: Dog = { ...validDog, energy: 100 };
    const updatedDog = restDog(dogWithMaxEnergy);
    expect(updatedDog.energy).toBe(100);

    const dogWithEnergyAboveMax: Dog = { ...validDog, energy: 110 };
    const updatedDogAboveMax = restDog(dogWithEnergyAboveMax);
    expect(updatedDogAboveMax.energy).toBe(100);
  });
});