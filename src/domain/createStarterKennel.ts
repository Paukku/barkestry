import { addDog } from './addDog';
import { createDog } from './createDog';
import { createKennel } from './createKennel';
import { Kennel } from './kennel';

/** Returns the kennel that a new game starts with. */
export function createStarterKennel(today: string): Kennel {
  const dogs = [
    createDog('Luna', 'Husky', 'female', today),
    createDog('Apollo', 'Long-haired Collie', 'male', today),
    createDog('Nova', 'White Shepherd', 'female', today),
    createDog('Rocky', 'Husky', 'male', today)
  ];
  return dogs.reduce(addDog, createKennel());
}
