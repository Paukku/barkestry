import { Dog } from './dog';
import { getMorningEnergy } from './getMorningEnergy';

export function ageDog(dog: Dog, today: string): Dog {
  if (dog.newbornPuppies.length > 0) {
    throw new Error('Choose a puppy first');
  }

  const newAge = dog.ageInMonths + 3;
  const newEnergy = getMorningEnergy(dog.energy);

  let newUnbornPuppies: Dog[] = [];
  let newNewbornPuppies: Dog[] = [];
  let newLastBirthAge = dog.lastBirthAge;

  if (dog.unbornPuppies.length > 0) {
    newNewbornPuppies = dog.unbornPuppies.map((puppy) => ({
      ...puppy,
      bornOn: today
    }));
    newLastBirthAge = newAge;
  }

  return {
    ...dog,
    ageInMonths: newAge,
    energy: newEnergy,
    unbornPuppies: newUnbornPuppies,
    newbornPuppies: newNewbornPuppies,
    lastBirthAge: newLastBirthAge
  };
}
