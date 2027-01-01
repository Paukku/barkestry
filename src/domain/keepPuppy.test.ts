import { describe, expect, it } from 'vitest';
import { keepPuppy } from './keepPuppy';
import { Dog } from './dog';

const puppies: Dog[] = [
  {
    name: 'Puppy 1',
    breed: 'Husky',
    energy: 100,
    hunger: 0,
    sex: 'female',
    age: 0,
    id: 0,
    motherId: null,
    fatherId: null
  },
  {
    name: 'Puppy 2',
    breed: 'Husky',
    energy: 100,
    hunger: 0,
    sex: 'male',
    age: 0,
    id: 0,
    motherId: null,
    fatherId: null
  }
];

describe('keepPuppy', () => {
  it('should return a new dog object with the updated name at a valid index', () => {
    const newName = 'Luna';
    const result = keepPuppy(puppies, 0, newName);
    
    expect(result).toEqual({
      name: newName,
      breed: puppies[0].breed,
      energy: puppies[0].energy,
      hunger: puppies[0].hunger,
      sex: puppies[0].sex,
      age: puppies[0].age,
      id: puppies[0].id,
      motherId: puppies[0].motherId,
      fatherId: puppies[0].fatherId
    });
  });

  it('should return the second puppy for index 1', () => {
    expect(keepPuppy(puppies, 1, 'Max')).toEqual({ ...puppies[1], name: 'Max' });
  });

  it('should throw an error if the index is out of bounds (negative)', () => {
    expect(() => keepPuppy(puppies, -1, 'Luna')).toThrow();
  });

  it('should throw an error if the index is out of bounds (too large)', () => {
    expect(() => keepPuppy(puppies, 2, 'Luna')).toThrow();
  });

  it('should throw an error if the name is empty', () => {
    expect(() => keepPuppy(puppies, 0, '')).toThrow();
  });

  it('should throw an error if the name is only whitespace', () => {
    expect(() => keepPuppy(puppies, 0, '   ')).toThrow();
  });

  it('should not mutate the original array', () => {
    const puppiesCopy = [...puppies];
    keepPuppy(puppies, 0, 'Luna');
    expect(puppies).toEqual(puppiesCopy);
  });

  it('should not mutate the original puppy objects', () => {
    const originalPuppy = { ...puppies[0] };
    keepPuppy(puppies, 0, 'Luna');
    expect(puppies[0]).toEqual(originalPuppy);
  });
});