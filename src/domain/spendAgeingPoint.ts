import { Dog } from './dog';
import { Kennel } from './kennel';
import { ageDog } from './ageDog';
import { updateDog } from './updateDog';

export function spendAgeingPoint(kennel: Kennel, dogId: number, today: string): Kennel {
  if (kennel.ageingPoints === 0) {
    throw new Error('No ageing points left');
  }

  const dog = kennel.dogs.find((d) => d.id === dogId);
  if (!dog) {
    throw new Error('Dog not found');
  }

  const updatedDog = ageDog(dog, today);
  const kennelWithUpdatedDog = updateDog(kennel, updatedDog);

  return {
    ...kennelWithUpdatedDog,
    ageingPoints: kennelWithUpdatedDog.ageingPoints - 1
  };
}
