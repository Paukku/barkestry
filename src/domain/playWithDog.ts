import { Dog } from './dog';

export function playWithDog(dog: Dog): Dog {
  const newEnergy = Math.max(dog.energy - 10, 0);
  return { ...dog, energy: newEnergy };
}
