import { describe, expect, it } from 'vitest';
import { makeTestDog } from './makeTestDog';
import { Dog } from './dog';

describe('makeTestDog', () => {
  it('should return a dog with default values including new fields', () => {
    const dog = makeTestDog() as Dog;
    expect(dog).toEqual({
      name: 'Buddy',
      breed: 'Husky',
      sex: 'female',
      ageInMonths: 24,
      bornOn: null,
      energy: 100,
      hunger: 0,
      id: 0,
      motherId: null,
      fatherId: null,
      unbornPuppies: [],
      newbornPuppies: [],
      lastBirthAge: null
    });
  });

  it('should allow overriding fields', () => {
    const dog = makeTestDog({ name: 'Rex', lastBirthAge: 30 }) as Dog;
    expect(dog.name).toBe('Rex');
    expect(dog.lastBirthAge).toBe(30);
    expect(dog.unbornPuppies).toEqual([]);
    expect(dog.newbornPuppies).toEqual([]);
  });
});