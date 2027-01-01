import { Dog } from './dog';

export function createDog(name: string, breed: string, sex: 'male' | 'female', bornOn: string): Dog {
  if (name.trim() === '') {
    throw new Error('Name cannot be empty');
  }

  const validBreeds = ['Long-haired Collie', 'Husky', 'White Shepherd'];
  if (!validBreeds.includes(breed)) {
    throw new Error('Invalid breed');
  }

  return {
    name, 
    breed, 
    sex, 
    energy: 100, 
    hunger: 0, 
    ageInMonths: 24, 
    bornOn, 
    id: 0, 
    motherId: null, 
    fatherId: null, 
    unbornPuppies: [], 
    newbornPuppies: [], 
    lastBirthAge: null
  };
}