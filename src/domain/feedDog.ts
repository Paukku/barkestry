import { Dog } from './dog';

export function feedDog(dog: Dog): Dog {
  const newHunger = Math.max(dog.hunger - 30, 0);
  return { ...dog, hunger: newHunger };
}