import { describe, expect, it } from 'vitest';
import { areRelated } from './areRelated';
import { Dog } from './dog';

const dogA: Dog = {
  name: 'Dog A',
  breed: 'Husky',
  energy: 100,
  hunger: 0,
  sex: 'male',
  age: 2,
  id: 1,
  motherId: 10,
  fatherId: 20
};

const dogB: Dog = {
  name: 'Dog B',
  breed: 'Husky',
  energy: 100,
  hunger: 0,
  sex: 'female',
  age: 2,
  id: 2,
  motherId: 10,
  fatherId: 30
};

const dogC: Dog = {
  name: 'Dog C',
  breed: 'Husky',
  energy: 100,
  hunger: 0,
  sex: 'male',
  age: 2,
  id: 3,
  motherId: 40,
  fatherId: 50
};

const mother: Dog = {
  ...dogA,
  id: 10,
  motherId: null,
  fatherId: null
};

const child: Dog = {
  ...dogA,
  id: 11,
  motherId: 10,
  fatherId: 20
};

const dogWithNullParent: Dog = {
  ...dogA,
  id: 12,
  motherId: null,
  fatherId: 20
};

const dogWithZeroParent: Dog = {
  ...dogA,
  id: 13,
  motherId: 0,
  fatherId: 20
};

const dogWithZeroId: Dog = {
  ...dogA,
  id: 0,
  motherId: 10,
  fatherId: 20
};

describe('areRelated', () => {
  it('should return true if they share the same mother', () => {
    expect(areRelated(dogA, dogB)).toBe(true);
  });

  it('should return true if they share the same father', () => {
    const dogD: Dog = { ...dogA, id: 4, motherId: 60, fatherId: 20 };
    expect(areRelated(dogA, dogD)).toBe(true);
  });

  it('should return true if dogA is the mother of dogB', () => {
    expect(areRelated(mother, child)).toBe(true);
  });

  it('should return true if dogB is the mother of dogA', () => {
    expect(areRelated(child, mother)).toBe(true);
  });

  it('should return true if dogA is the father of dogB', () => {
    const father: Dog = { ...dogA, id: 20, motherId: null, fatherId: null };
    const child2: Dog = { ...dogA, id: 21, motherId: 30, fatherId: 20 };
    expect(areRelated(father, child2)).toBe(true);
  });

  it('should return false if the shared parent ID is null', () => {
    const dogE: Dog = { ...dogA, id: 14, motherId: null, fatherId: 30 };
    const dogF: Dog = { ...dogA, id: 15, motherId: null, fatherId: 30 };
    // They share fatherId 30, but let's check a case where they share null
    const dogG: Dog = { ...dogA, id: 16, motherId: null, fatherId: 40 };
    const dogH: Dog = { ...dogA, id: 17, motherId: null, fatherId: 40 };
    
    // The requirement says: "An unknown parent (null) and id 0 never make dogs related"
    // This means if the only commonality is a null value, it's false.
    const dogI: Dog = { ...dogA, id: 18, motherId: null, fatherId: 50 };
    const dogJ: Dog = { ...dogA, id: 19, motherId: null, fatherId: 50 };
    
    // Actually, the requirement says "two dogs with motherId null are not related".
    // Let's test that specifically.
    const dogK: Dog = { ...dogA, id: 20, motherId: null, fatherId: 100 };
    const dogL: Dog = { ...dogA, id: 21, motherId: null, fatherId: 100 };
    // Wait, if they share fatherId 100, they ARE related. 
    // The rule is: "two dogs with motherId null are not related" (if that's the only link).
    
    const dogM: Dog = { ...dogA, id: 22, motherId: null, fatherId: null };
    const dogN: Dog = { ...dogA, id: 23, motherId: null, fatherId: null };
    expect(areRelated(dogM, dogN)).toBe(false);
  });

  it('should return false if the shared parent ID is 0', () => {
    const dogO: Dog = { ...dogA, id: 24, motherId: 0, fatherId: 100 };
    const dogP: Dog = { ...dogA, id: 25, motherId: 0, fatherId: 100 };
    // They share fatherId 100, so they are related.
    
    const dogQ: Dog = { ...dogA, id: 26, motherId: 0, fatherId: 0 };
    const dogR: Dog = { ...dogA, id: 27, motherId: 0, fatherId: 0 };
    expect(areRelated(dogQ, dogR)).toBe(false);
  });

  it('should return false if a dog with id 0 is the parent of a dog with motherId 0', () => {
    const parent0: Dog = { ...dogA, id: 0, motherId: null, fatherId: null };
    const child0: Dog = { ...dogA, id: 28, motherId: 0, fatherId: 0 };
    expect(areRelated(parent0, child0)).toBe(false);
  });

  it('should return false for unrelated dogs', () => {
    expect(areRelated(dogA, dogC)).toBe(false);
  });

  it('should not mutate the input dog objects', () => {
    const dogACopy = { ...dogA };
    const dogBCopy = { ...dogB };
    areRelated(dogA, dogB);
    expect(dogA).toEqual(dogACopy);
    expect(dogB).toEqual(dogBCopy);
  });
});