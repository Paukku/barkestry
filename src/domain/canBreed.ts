import { Dog } from './dog';
import { areRelated } from './areRelated';

export function canBreed(mother: Dog, father: Dog): boolean {
  const isMotherFemale = mother.sex === 'female';
  const isFatherMale = father.sex === 'male';
  const isMotherOldEnough = mother.age >= 2;
  const isFatherOldEnough = father.age >= 2;
  const sameBreed = mother.breed === father.breed;

  if (areRelated(mother, father)) {
    return false;
  }

  return isMotherFemale && isFatherMale && isMotherOldEnough && isFatherOldEnough && sameBreed;
}