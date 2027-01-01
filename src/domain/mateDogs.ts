import { Dog } from './dog';
import { breedDogs } from './breedDogs';

export function mateDogs(mother: Dog, father: Dog, random: () => number): Dog {
  const puppies = breedDogs(mother, father, random);

  return {
    ...mother,
    unbornPuppies: puppies
  };
}
