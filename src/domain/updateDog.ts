import { Dog } from './dog';
import { Kennel } from './kennel';

export function updateDog(kennel: Kennel, dog: Dog): Kennel {
  const index = kennel.dogs.findIndex((d) => d.id === dog.id);

  if (index === -1) {
    throw new Error('Dog not found');
  }

  const newDogs = [...kennel.dogs];
  newDogs[index] = dog;

  return {
    ...kennel,
    dogs: newDogs
  };
}