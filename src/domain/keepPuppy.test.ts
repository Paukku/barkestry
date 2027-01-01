import { describe, expect, it } from 'vitest';
import { keepPuppy } from './keepPuppy';
import { Dog } from './dog';
import { makeTestDog } from './makeTestDog';

const puppies: Dog[] = [
  makeTestDog({ name: 'Puppy 1', breed: 'Husky', sex: 'female', ageInMonths: 0 }),
  makeTestDog({ name: 'Puppy 2', breed: 'Husky', sex: 'male', ageInMonths: 0 })
];

describe('keepPuppy', () => {
  it('should return a new dog object with the updated name at a valid index', () => {
    const newName = 'Luna';
    const result = keepPuppy(puppies, 0, newName);
    
    expect(result).toEqual({ ...puppies[0], name: newName });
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
