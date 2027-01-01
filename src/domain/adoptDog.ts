import { Dog } from './dog';
import { Kennel } from './kennel';
import { createDog } from './createDog';
import { addDog } from './addDog';

export function adoptDog(kennel: Kennel, name: string, breed: string, sex: 'male' | 'female', today: string): Kennel {
  if (kennel.lastAdoptionDay !== null && (kennel.day - kennel.lastAdoptionDay) < 4) {
    throw new Error('You can adopt one dog every 4 days');
  }

  const newDog = createDog(name, breed, sex, today);
  const kennelWithDog = addDog(kennel, newDog);

  return {
    ...kennelWithDog,
    lastAdoptionDay: kennel.day
  };
}
