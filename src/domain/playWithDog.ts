import { Dog } from './dog';

export function playWithDog(dog: Dog): Dog {
  if (dog.energy < 20) {
    throw new Error('Dog is too tired to play');
  }

  if (dog.hunger > 90) {
    throw new Error('Dog is too hungry to play');
  }

  const newEnergy = Math.max(dog.energy - 10, 0);
  const newHunger = Math.min(dog.hunger + 10, 100);
  return { ...dog, energy: newEnergy, hunger: newHunger };
}