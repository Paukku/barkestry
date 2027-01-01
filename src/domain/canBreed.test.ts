import { describe, expect, it } from 'vitest';
import { canBreed } from './canBreed';
import { Dog } from './dog';
import { areRelated } from './areRelated';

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

  it('should return false if the mother and her son try to breed', () => {
    const mother: Dog = {
      ...validMother,
      id: 10,
      motherId: null,
      fatherId: null
    };
    const son: Dog = {
      ...validFather,
      sex: 'male',
      age: 3,
      breed: 'Husky',
      id: 11,
      motherId: 10,
      fatherId: null
    };
    // son is male, mother is female, both age 3, same breed
    // but they are related
    const result = canBreed(mother, son);
    expect(result).toBe(false);
  });

  it('should return false if a father and his daughter try to breed', () => {
    const father: Dog = {
      ...validFather,
      id: 20,
      motherId: null,
      fatherId: null
    };
    const daughter: Dog = {
      ...validMother,
      sex: 'female',
      age: 3,
      breed: 'Husky',
      id: 21,
      motherId: null,
      fatherId: 20
    };
    // daughter is female, father is male, both age 3, same breed
    // but they are related
    const result = canBreed(daughter, father);
    expect(result).toBe(false);
  });

  it('should return false if a brother and a sister try to breed', () => {
    const brother: Dog = {
      ...validFather,
      sex: 'male',
      age: 3,
      breed: 'Husky',
      id: 30,
      motherId: 100,
      fatherId: 200
    };
    const sister: Dog = {
      ...validMother,
      sex: 'female',
      age: 3,
      breed: 'Husky',
      id: 31,
      motherId: 100,
      fatherId: 200
    };
    // brother is male, sister is female, both age 3, same breed
    // but they share parents (siblings)
    const result = canBreed(sister, brother);
    expect(result).toBe(false);
  });
});