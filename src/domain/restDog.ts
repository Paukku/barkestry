import { Dog } from './dog';

export function restDog(dog: Dog): Dog {
  const newEnergy = Math.min(dog.energy + 20, 100);
  return { ...dog, energy: newEnergy };
}