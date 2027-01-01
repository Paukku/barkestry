import { Dog } from './dog';
import { Kennel } from './kennel';
import { ageDog } from './ageDog';

export function startNextDay(kennel: Kennel, today: string): Kennel {
  const newDogs = kennel.dogs.map((dog) => {
    if (dog.newbornPuppies.length > 0) {
      return dog;
    }
    return ageDog(dog, today);
  });

  return {
    ...kennel,
    day: kennel.day + 1,
    ageingPoints: kennel.ageingPoints + 1,
    dogs: newDogs
  };
}
