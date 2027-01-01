import { describe, expect, it } from 'vitest';
import { canBreed } from './canBreed';
import { Dog } from './dog';
import { makeTestDog } from './makeTestDog';

const validMother: Dog = makeTestDog({ name: 'Luna', breed: 'Husky', sex: 'female', ageInMonths: 36 });

const validFather: Dog = makeTestDog({ name: 'Apollo', breed: 'Husky', sex: 'male', ageInMonths: 36 });

describe('canBreed', () => {
  it('should return true if all conditions are met', () => {
    const result = canBreed(validMother, validFather);
    expect(result).toBe(true);
  });

  it('should return true if both dogs are exactly 2 years', () => {
    const motherAge2: Dog = { ...validMother, ageInMonths: 24 };
    const fatherAge2: Dog = { ...validFather, ageInMonths: 24 };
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

  it('should return false if the mother is under 2 years', () => {
    const youngMother: Dog = { ...validMother, ageInMonths: 12 };
    const result = canBreed(youngMother, validFather);
    expect(result).toBe(false);
  });

  it('should return false if the father is under 2 years', () => {
    const youngFather: Dog = { ...validFather, ageInMonths: 12 };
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
      ageInMonths: 36,
      breed: 'Husky',
      id: 11,
      motherId: 10,
      fatherId: null
    };
    // son is male, mother is female, both 3 years old, same breed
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
      ageInMonths: 36,
      breed: 'Husky',
      id: 21,
      motherId: null,
      fatherId: 20
    };
    // daughter is female, father is male, both 3 years old, same breed
    // but they are related
    const result = canBreed(daughter, father);
    expect(result).toBe(false);
  });

  it('should return false if a brother and a sister try to breed', () => {
    const brother: Dog = {
      ...validFather,
      sex: 'male',
      ageInMonths: 36,
      breed: 'Husky',
      id: 30,
      motherId: 100,
      fatherId: 200
    };
    const sister: Dog = {
      ...validMother,
      sex: 'female',
      ageInMonths: 36,
      breed: 'Husky',
      id: 31,
      motherId: 100,
      fatherId: 200
    };
    // brother is male, sister is female, both 3 years old, same breed
    // but they share parents (siblings)
    const result = canBreed(sister, brother);
    expect(result).toBe(false);
  });

  it('should return false if mother has unborn puppies', () => {
    const motherWithUnborn: Dog = {
      ...validMother,
      unbornPuppies: [makeTestDog()]
    };
    const result = canBreed(motherWithUnborn, validFather);
    expect(result).toBe(false);
  });

  it('should return false if mother has newborn puppies', () => {
    const motherWithNewborn: Dog = {
      ...validMother,
      newbornPuppies: [makeTestDog()]
    };
    const result = canBreed(motherWithNewborn, validFather);
    expect(result).toBe(false);
  });

  it('should return false if mother is less than 12 months older than her last birth age', () => {
    // lastBirthAge 27, age 38 (diff 11 < 12) -> false
    const motherTooYoung: Dog = {
      ...validMother,
      ageInMonths: 38,
      lastBirthAge: 27
    };
    const result = canBreed(motherTooYoung, validFather);
    expect(result).toBe(false);
  });

  it('should return true if mother is exactly 12 months older than her last birth age', () => {
    // lastBirthAge 27, age 39 (diff 12 >= 12) -> true
    const motherOldEnough: Dog = {
      ...validMother,
      ageInMonths: 39,
      lastBirthAge: 27
    };
    const result = canBreed(motherOldEnough, validFather);
    expect(result).toBe(true);
  });

  it('should return false if mother is 96 months or older', () => {
    const oldMother: Dog = {
      ...validMother,
      ageInMonths: 96
    };
    const result = canBreed(oldMother, validFather);
    expect(result).toBe(false);
  });

  it('should return true if mother is 95 months old', () => {
    const mother95: Dog = {
      ...validMother,
      ageInMonths: 95
    };
    const result = canBreed(mother95, validFather);
    expect(result).toBe(true);
  });

  it('should return true if father is 120 months old', () => {
    const oldFather: Dog = {
      ...validFather,
      ageInMonths: 120
    };
    const result = canBreed(validMother, oldFather);
    expect(result).toBe(true);
  });
});
