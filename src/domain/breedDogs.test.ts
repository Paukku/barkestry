import { describe, expect, it } from 'vitest';
import { breedDogs } from './breedDogs';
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

describe('breedDogs', () => {
  it('should throw an error if the dogs cannot breed', () => {
    const invalidFather: Dog = { ...validFather, breed: 'White Shepherd' };
    expect(() => breedDogs(validMother, invalidFather, () => 0.5)).toThrow();
  });

  it('should return 1 female puppy when random always returns 0', () => {
    // We use a manual counter to verify the number of calls since toHaveBeenCalledTimes is not allowed
    let callCount = 0;
    const randomFn = () => {
      callCount++;
      return 0;
    };
    
    const puppies = breedDogs(validMother, validFather, randomFn);

    expect(puppies).toHaveLength(1);
    expect(puppies[0]).toEqual({
      name: 'Puppy 1',
      breed: 'Husky',
      sex: 'female',
      energy: 100,
      hunger: 0,
      age: 0,
      id: 0,
      motherId: null,
      fatherId: null
    });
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
    expect(puppies[0]).toEqual({
      name: 'Puppy 1',
      breed: 'Husky',
      sex: 'male',
      energy: 100,
      hunger: 0,
      age: 0,
      id: 0,
      motherId: null,
      fatherId: null
    });
    expect(puppies[1]).toEqual({
      name: 'Puppy 2',
      breed: 'Husky',
      sex: 'male',
      energy: 100,
      hunger: 0,
      age: 0,
      id: 0,
      motherId: null,
      fatherId: null
    });
    expect(puppies[2]).toEqual({
      name: 'Puppy 3',
      breed: 'Husky',
      sex: 'male',
      energy: 100,
      hunger: 0,
      age: 0,
      id: 0,
      motherId: null,
      fatherId: null
    });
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