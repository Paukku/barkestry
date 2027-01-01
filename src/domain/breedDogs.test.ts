import { describe, expect, it } from 'vitest';
import { breedDogs } from './breedDogs';
import { Dog } from './dog';
import { makeTestDog } from './makeTestDog';

const validMother: Dog = makeTestDog({ name: 'Luna', breed: 'Husky', sex: 'female', ageInMonths: 36, id: 7 });

const validFather: Dog = makeTestDog({ name: 'Apollo', breed: 'Husky', sex: 'male', ageInMonths: 36, id: 8 });

describe('breedDogs', () => {
  it('should throw an error if the dogs cannot breed', () => {
    const invalidFather: Dog = { ...validFather, breed: 'White Shepherd' };
    expect(() => breedDogs(validMother, invalidFather, () => 0.5)).toThrow();
  });

  it('should return 1 female puppy when random always returns 0', () => {
    let callCount = 0;
    const randomFn = () => {
      callCount++;
      return 0;
    };
    
    const puppies = breedDogs(validMother, validFather, randomFn);

    expect(puppies).toHaveLength(1);
    expect(puppies[0]).toEqual(makeTestDog({ name: 'Puppy 1', breed: 'Husky', sex: 'female', ageInMonths: 0, motherId: 7, fatherId: 8 }));
    expect(callCount).toBe(2);
  });

  it('should return 3 male puppies when random always returns 0.99', () => {
    let callCount = 0;
    const randomFn = () => {
      callCount++;
      return 0.99;
    };
    
    const puppies = breedDogs(validMother, validFather, randomFn);

    expect(puppies).toHaveLength(3);
    expect(puppies[0]).toEqual(makeTestDog({ name: 'Puppy 1', breed: 'Husky', sex: 'male', ageInMonths: 0, motherId: 7, fatherId: 8 }));
    expect(puppies[1]).toEqual(makeTestDog({ name: 'Puppy 2', breed: 'Husky', sex: 'male', ageInMonths: 0, motherId: 7, fatherId: 8 }));
    expect(puppies[2]).toEqual(makeTestDog({ name: 'Puppy 3', breed: 'Husky', sex: 'male', ageInMonths: 0, motherId: 7, fatherId: 8 }));
    expect(callCount).toBe(4);
  });

  it('should not mutate the parents', () => {
    const randomFn = () => 0.5;
    const motherCopy = { ...validMother };
    const fatherCopy = { ...validFather };
    
    breedDogs(validMother, validFather, randomFn);
    
    expect(validMother).toEqual(motherCopy);
    expect(validFather).toEqual(fatherCopy);
  });

  it('should return puppies with the mother breed', () => {
    const randomFn = () => 0.5;
    const puppies = breedDogs(validMother, validFather, randomFn);
    
    puppies.forEach(puppy => {
      expect(puppy.breed).toBe(validMother.breed);
    });
  });
});
