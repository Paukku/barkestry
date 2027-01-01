import { Dog } from './dog';

export function canBreed(mother: Dog, father: Dog): boolean {
  const isMotherFemale = mother.sex === 'female';
  const isFatherMale = father.sex === 'male';
  const isMotherOldEnough = mother.age >= 2;
  const isFatherOldEnough = father.age >= 2;
  const sameBreed = mother.breed === father.breed;

  return isMotherFemale && isFatherMale && isMotherOldEnough && isFatherOldEnough && sameBreed;
}