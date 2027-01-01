import { Dog } from './dog';

/** Returns an adult dog for a test. Give only the fields that matter in the test. */
export function makeTestDog(changes: Partial<Dog> = {}): Dog {
  return {
    name: 'Buddy',
    breed: 'Husky',
    sex: 'female',
    ageInMonths: 24,
    bornOn: null,
    energy: 100,
    hunger: 0,
    id: 0,
    motherId: null,
    fatherId: null,
    unbornPuppies: [],
    newbornPuppies: [],
    lastBirthAge: null,
    ...changes
  };
}
