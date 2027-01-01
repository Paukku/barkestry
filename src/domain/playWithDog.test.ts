import { describe, expect, it } from 'vitest';
import { playWithDog } from './playWithDog';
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

  it('should throw an error if energy is below 20', () => {
    const dogWithLowEnergy: Dog = { ...validDog, energy: 19, hunger: 0 };
    expect(() => playWithDog(dogWithLowEnergy)).toThrow('Dog is too tired to play');
  });

  it('should throw an error if hunger is above 90', () => {
    const dogWithHighHunger: Dog = { ...validDog, energy: 100, hunger: 91 };
    expect(() => playWithDog(dogWithHighHunger)).toThrow('Dog is too hungry to play');
  });

  it('should result in energy 10 when energy is exactly 20', () => {
    const dogWithExactEnergy: Dog = { ...validDog, energy: 20, hunger: 0 };
    const updatedDog = playWithDog(dogWithExactEnergy);
    expect(updatedDog.energy).toBe(10);
  });

  it('should result in hunger 100 when hunger is exactly 90', () => {
    const dogWithExactHunger: Dog = { ...validDog, energy: 100, hunger: 90 };
    const updatedDog = playWithDog(dogWithExactHunger);
    expect(updatedDog.hunger).toBe(100);
  });
});