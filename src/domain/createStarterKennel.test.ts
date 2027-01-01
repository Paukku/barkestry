import { describe, expect, it } from 'vitest';
import { createStarterKennel } from './createStarterKennel';

describe('createStarterKennel', () => {
  it('should have four dogs with their own ids', () => {
    const { dogs, nextId } = createStarterKennel();

    expect(dogs.map((dog) => dog.id)).toEqual([1, 2, 3, 4]);
    expect(nextId).toBe(5);
    expect(dogs.map((dog) => dog.breed)).toEqual([
      'Husky', 
      'Long-haired Collie', 
      'White Shepherd', 
      'Husky'
    ]);
  });

  it('should have the dogs in the correct order', () => {
    const { dogs } = createStarterKennel();
    const names = dogs.map(d => d.name);
    expect(names).toEqual(['Luna', 'Apollo', 'Nova', 'Rocky']);
  });
});