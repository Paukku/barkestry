import { Dog } from './dog';

export function playWithDog(dog: Dog): Dog {
  const newEnergy = Math.max(dog.energy - 10, 0);
  const newHunger = Math.min(dog.hunger + 10, 100);
  return { ...dog, energy: newEnergy, hunger: newHunger };
}