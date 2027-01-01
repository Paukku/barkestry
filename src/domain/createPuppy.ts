import { Dog } from './dog';

export function createPuppy(name: string, breed: string, random: number): Dog {
  const sex = random < 0.5 ? 'female' : 'male';
  return {
    name,
    breed,
    sex,
    energy: 100,
    hunger: 0,
    ageInMonths: 0,
    bornOn: null,
    id: 0,
    motherId: null,
    fatherId: null,
    unbornPuppies: [],
    newbornPuppies: [],
    lastBirthAge: null
  };
}
