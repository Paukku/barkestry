import { Dog } from './dog';
import { Kennel } from './kennel';
import { keepPuppy } from './keepPuppy';
import { addDog } from './addDog';
import { updateDog } from './updateDog';

export function choosePuppy(kennel: Kennel, motherId: number, puppyIndex: number, newName: string): Kennel {
  const mother = kennel.dogs.find((d) => d.id === motherId);

  if (!mother) {
    throw new Error('Dog not found');
  }

  const puppy = keepPuppy(mother.newbornPuppies, puppyIndex, newName);

  const kennelWithPuppy = addDog(kennel, puppy);

  const updatedMother: Dog = {
    ...mother,
    newbornPuppies: []
  };

  return updateDog(kennelWithPuppy, updatedMother);
}
