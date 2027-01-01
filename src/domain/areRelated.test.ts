import { describe, expect, it } from 'vitest';
import { areRelated } from './areRelated';
import { Dog } from './dog';

const dog: Dog = {
  name: 'Luna',
  breed: 'Husky',
  energy: 100,
  hunger: 0,
  sex: 'female',
  age: 2,
  id: 1,
  motherId: null,
  fatherId: null
};

describe('areRelated', () => {
  it('should return true for a mother and her child in either order', () => {
    const mother: Dog = { ...dog, id: 10 };
    const child: Dog = { ...dog, id: 11, motherId: 10, fatherId: 20 };
    expect(areRelated(mother, child)).toBe(true);
    expect(areRelated(child, mother)).toBe(true);
  });

  it('should return true for a father and his child in either order', () => {
    const father: Dog = { ...dog, id: 20, sex: 'male' };
    const child: Dog = { ...dog, id: 11, motherId: 10, fatherId: 20 };
    expect(areRelated(father, child)).toBe(true);
    expect(areRelated(child, father)).toBe(true);
  });

  it('should return true if only the mother is the same', () => {
    const dogA: Dog = { ...dog, id: 11, motherId: 10, fatherId: 20 };
    const dogB: Dog = { ...dog, id: 12, motherId: 10, fatherId: 30 };
    expect(areRelated(dogA, dogB)).toBe(true);
  });

  it('should return true if only the father is the same', () => {
    const dogA: Dog = { ...dog, id: 11, motherId: 10, fatherId: 20 };
    const dogB: Dog = { ...dog, id: 12, motherId: 40, fatherId: 20 };
    expect(areRelated(dogA, dogB)).toBe(true);
  });

  it('should return false if the parents of both dogs are unknown', () => {
    const dogA: Dog = { ...dog, id: 11 };
    const dogB: Dog = { ...dog, id: 12 };
    expect(areRelated(dogA, dogB)).toBe(false);
  });

  it('should return false if the parents of both dogs have id 0', () => {
    const dogA: Dog = { ...dog, id: 11, motherId: 0, fatherId: 0 };
    const dogB: Dog = { ...dog, id: 12, motherId: 0, fatherId: 0 };
    expect(areRelated(dogA, dogB)).toBe(false);
  });

  it('should not treat a dog with id 0 as a parent in either order', () => {
    const dogWithoutKennel: Dog = { ...dog, id: 0 };
    const child: Dog = { ...dog, id: 11, motherId: 0, fatherId: 0 };
    expect(areRelated(dogWithoutKennel, child)).toBe(false);
    expect(areRelated(child, dogWithoutKennel)).toBe(false);
  });

  it('should return false if all parents are different', () => {
    const dogA: Dog = { ...dog, id: 11, motherId: 10, fatherId: 20 };
    const dogB: Dog = { ...dog, id: 12, motherId: 40, fatherId: 50 };
    expect(areRelated(dogA, dogB)).toBe(false);
  });
});
