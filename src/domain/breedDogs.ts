import { Dog } from './dog';
import { canBreed } from './canBreed';
import { getLitterSize } from './getLitterSize';
import { createPuppy } from './createPuppy';

export function breedDogs(mother: Dog, father: Dog, random: () => number): Dog[] {
  if (!canBreed(mother, father)) {
    throw new Error('Dogs cannot breed');
  }

  const litterSize = getLitterSize(random());
  const puppies: Dog[] = [];

  for (let i = 0; i < litterSize; i++) {
    const puppy = createPuppy(`Puppy ${i + 1}`, mother.breed, random());
    puppies.push({
      ...puppy,
      motherId: mother.id,
      fatherId: father.id
    });
  }

  return puppies;
}