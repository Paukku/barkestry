import { describe, expect, it } from 'vitest';
import { addDog } from './addDog';
import { breedDogs } from './breedDogs';
import { canBreed } from './canBreed';
import { createDog } from './createDog';
import { createKennel } from './createKennel';
import { keepPuppy } from './keepPuppy';
import { updateDog } from './updateDog';

// Plays through the game to check that the functions work together.
describe('a kennel from the first dogs to grown puppies', () => {
  it('should not let a grown puppy breed with its relatives', () => {
    let kennel = createKennel();
    kennel = addDog(kennel, createDog('Luna', 'Husky', 'female', '2027-01-05'));
    kennel = addDog(kennel, createDog('Apollo', 'Husky', 'male', '2027-01-05'));
    kennel = addDog(kennel, createDog('Nova', 'Husky', 'female', '2027-01-05'));
    const [luna, apollo, nova] = kennel.dogs;

    const daughters = breedDogs(luna, apollo, () => 0);
    const sons = breedDogs(luna, apollo, () => 0.99);
    kennel = addDog(kennel, keepPuppy(daughters, 0, 'Bella'));
    kennel = addDog(kennel, keepPuppy(sons, 1, 'Max'));
    for (const puppy of kennel.dogs.slice(3)) {
      kennel = updateDog(kennel, { ...puppy, ageInMonths: 24 });
    }

    const [bella, max] = kennel.dogs.slice(3);
    expect(kennel.dogs.map((dog) => dog.id)).toEqual([1, 2, 3, 4, 5]);
    expect(bella.ageInMonths).toBe(24);
    expect(canBreed(bella, max)).toBe(false);
    expect(canBreed(luna, max)).toBe(false);
    expect(canBreed(bella, apollo)).toBe(false);
    expect(canBreed(nova, max)).toBe(true);
  });
});
