import { describe, expect, it } from 'vitest';
import { createStarterKennel } from './createStarterKennel';

describe('createStarterKennel', () => {
  it('should have one dog of every breed with its own id', () => {
    const { dogs, nextId } = createStarterKennel();

    expect(dogs.map((dog) => dog.id)).toEqual([1, 2, 3]);
    expect(nextId).toBe(4);
    expect(dogs.map((dog) => dog.breed)).toEqual([
      'Husky',
      'Long-haired Collie',
      'White Shepherd'
    ]);
  });
});
