import { describe, expect, it } from 'vitest';
import { mateDogs } from './mateDogs';
import { Dog } from './dog';
import { makeTestDog } from './makeTestDog';

const validMother: Dog = makeTestDog({ name: 'Luna', breed: 'Husky', sex: 'female', ageInMonths: 36, id: 7 });
const validFather: Dog = makeTestDog({ name: 'Apollo', breed: 'Husky', sex: 'male', ageInMonths: 36, id: 8 });

describe('mateDogs', () => {
  it('should return a new mother with puppies in her unbornPuppies array', () => {
    let callCount = 0;
    const randomFn = () => {
      callCount++;
      return 0;
    };
    
    const newMother = mateDogs(validMother, validFather, randomFn);

    expect(newMother.unbornPuppies).toHaveLength(1);
    expect(newMother.unbornPuppies[0].name).toBe('Puppy 1');
    expect(newMother.unbornPuppies[0].motherId).toBe(7);
    expect(newMother.unbornPuppies[0].fatherId).toBe(8);
    
    // Verify other fields remain the same
    expect(newMother.name).toBe(validMother.name);
    expect(newMother.breed).toBe(validMother.breed);
    expect(newMother.sex).toBe(validMother.sex);
    expect(newMother.ageInMonths).toBe(validMother.ageInMonths);
    expect(newMother.id).toBe(validMother.id);
  });

  it('should throw an error if the dogs cannot breed', () => {
    const invalidFather: Dog = { ...validFather, breed: 'White Shepherd' };
    
    expect(() => mateDogs(validMother, invalidFather, () => 0.5)).toThrow('Dogs cannot breed');
  });

  it('should not mutate the original mother or father', () => {
    const randomFn = () => 0.5;
    const motherCopy = { ...validMother };
    const fatherCopy = { ...validFather };
    
    mateDogs(validMother, validFather, randomFn);
    
    expect(validMother).toEqual(motherCopy);
    expect(validFather).toEqual(fatherCopy);
  });
});