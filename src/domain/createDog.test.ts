import { describe, expect, it } from 'vitest';
import { createDog } from './createDog';

const validBreed = 'Long-haired Collie';
const invalidBreed = 'Unknown Breed';
const validName = 'Buddy';
const invalidName = '';
const validSex = 'male';

describe('createDog', () => {
  it('should return a dog object with the provided name, breed, sex, and initial energy, hunger, and age', () => {
    const dog = createDog(validName, validBreed, validSex, '2027-01-05');
    expect(dog).toEqual({
      name: validName,
      breed: validBreed,
      sex: validSex,
      energy: 100,
      hunger: 0,
      ageInMonths: 24,
      bornOn: '2027-01-05',
      id: 0,
      motherId: null,
      fatherId: null,
      unbornPuppies: [],
      newbornPuppies: [],
      lastBirthAge: null
    });
  });

  it('should validate that the name is not empty', () => {
    expect(() => createDog(invalidName, validBreed, validSex, '2027-01-05')).toThrow('Name cannot be empty');
  });

  it('should validate that the breed is one of the predefined breeds', () => {
    expect(() => createDog(validName, invalidBreed, validSex, '2027-01-05')).toThrow('Invalid breed');
  });

  it('should not allow invalid inputs', () => {
    expect(() => createDog(invalidName, invalidBreed, validSex, '2027-01-05')).toThrow('Name cannot be empty');
    expect(() => createDog(validName, invalidBreed, validSex, '2027-01-05')).toThrow('Invalid breed');
  });

  it('should initialize hunger to 0', () => {
    const dog = createDog(validName, validBreed, validSex, '2027-01-05');
    expect(dog.hunger).toBe(0);
  });

  it('should initialize age to 24 months', () => {
    const dog = createDog(validName, validBreed, validSex, '2027-01-05');
    expect(dog.ageInMonths).toBe(24);
  });

  it('should initialize new fields correctly', () => {
    const dog = createDog(validName, validBreed, validSex, '2027-01-05');
    expect(dog.unbornPuppies).toEqual([]);
    expect(dog.newbornPuppies).toEqual([]);
    expect(dog.lastBirthAge).toBeNull();
  });
});
