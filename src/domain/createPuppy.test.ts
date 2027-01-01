import { describe, expect, it } from 'vitest';
import { createPuppy } from './createPuppy';

describe('createPuppy', () => {
  it('should return a puppy with age 0, energy 100, and hunger 0', () => {
    const puppy = createPuppy('Luna', 'Husky', 0.1);
    expect(puppy).toEqual({
      name: 'Luna',
      breed: 'Husky',
      sex: 'female',
      energy: 100,
      hunger: 0,
      ageInMonths: 0,
      bornOn: null,
      id: 0,
      motherId: null,
      fatherId: null,
      unbornPuppies: [],
      newbornPuppies: [],
      lastBirthAge: null
    });
  });

  it('should return a female puppy if the random number is below 0.5 (e.g., 0.49)', () => {
    const puppy = createPuppy('Luna', 'Husky', 0.49);
    expect(puppy.sex).toBe('female');
  });

  it('should return a male puppy if the random number is 0.5 or greater (e.g., 0.5)', () => {
    const puppy = createPuppy('Apollo', 'Husky', 0.5);
    expect(puppy.sex).toBe('male');
  });

  it('should not perform name or breed validation', () => {
    const puppy = createPuppy('', 'Unknown', 0.5);
    expect(puppy.name).toBe('');
    expect(puppy.breed).toBe('Unknown');
  });

  it('should initialize new fields correctly', () => {
    const puppy = createPuppy('Luna', 'Husky', 0.1);
    expect(puppy.unbornPuppies).toEqual([]);
    expect(puppy.newbornPuppies).toEqual([]);
    expect(puppy.lastBirthAge).toBeNull();
  });
});
