import { addDog } from './addDog';
import { createDog } from './createDog';
import { createKennel } from './createKennel';
import { Kennel } from './kennel';

/** Returns the kennel that a new game starts with. */
export function createStarterKennel(): Kennel {
  const dogs = [
    createDog('Luna', 'Husky', 'female'),
    createDog('Apollo', 'Long-haired Collie', 'male'),
    createDog('Nova', 'White Shepherd', 'female'),
    createDog('Rocky', 'Husky', 'male')
  ];
  return dogs.reduce(addDog, createKennel());
}
