import { Dog } from './dog';
import { Kennel } from './kennel';

export function addDog(kennel: Kennel, dog: Dog): Kennel {
  const newDog: Dog = { ...dog, id: kennel.nextId };
  return {
    ...kennel,
    dogs: [...kennel.dogs, newDog],
    nextId: kennel.nextId + 1
  };
}
