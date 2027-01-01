import { describe, expect, it } from 'vitest';
import { canBreed } from './canBreed';
import { Dog } from './dog';

const validMother: Dog = {
  name: 'Luna',
  breed: 'Husky',
  energy: 100,
  hunger: 0,
  sex: 'female',
  age: 3,
  id: 0,
  motherId: null,
  fatherId: null
};

const validFather: Dog = {
  name: 'Apollo',
  breed: 'Husky',
  energy: 100,
  hunger: 0,
  sex: 'male',
  age: 3,
  id: 0,
  motherId: null,
  fatherId: null
};

describe('canBreed', () => {
  it('should return true if all conditions are met', () => {
    const result = canBreed(validMother, validFather);
    expect(result).toBe(true);
  });

  it('should return true if both dogs are exactly age 2', () => {
    const motherAge2: Dog = { ...validMother, age: 2 };
    const fatherAge2: Dog = { ...validFather, age: 2 };
    const result = canBreed(motherAge2, fatherAge2);
    expect(result).toBe(true);
  });

  it('should return false if the mother is male', () => {
    const maleMother: Dog = { ...validMother, sex: 'male' };
    const result = canBreed(maleMother, validFather);
    expect(result).toBe(false);
  });

  it('should return false if the father is female', () => {
    const femaleFather: Dog = { ...validFather, sex: 'female' };
    const result = canBreed(validMother, femaleFather);
    expect(result).toBe(false);
  });

  it('should return false if the mother is under age 2', () => {
    const youngMother: Dog = { ...validMother, age: 1 };
    const result = canBreed(youngMother, validFather);
    expect(result).toBe(false);
  });

  it('should return false if the father is under age 2', () => {
    const youngFather: Dog = { ...validFather, age: 1 };
    const result = canBreed(validMother, youngFather);
    expect(result).toBe(false);
  });

  it('should return false if the breeds do not match', () => {
    const differentBreedFather: Dog = { ...validFather, breed: 'White Shepherd' };
    const result = canBreed(validMother, differentBreedFather);
    expect(result).toBe(false);
  });
});