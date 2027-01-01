import { Dog } from './dog';
import { areRelated } from './areRelated';

export function canBreed(mother: Dog, father: Dog): boolean {
  const isMotherFemale = mother.sex === 'female';
  const isFatherMale = father.sex === 'male';
  const isMotherOldEnough = mother.ageInMonths >= 24;
  const isFatherOldEnough = father.ageInMonths >= 24;
  const sameBreed = mother.breed === father.breed;

  if (areRelated(mother, father)) {
    return false;
  }

  const hasUnbornPuppies = mother.unbornPuppies.length > 0;
  const hasNewbornPuppies = mother.newbornPuppies.length > 0;
  const isTooOld = mother.ageInMonths >= 96;
  
  let isNotRecovered = false;
  if (mother.lastBirthAge !== null) {
    isNotRecovered = (mother.ageInMonths - mother.lastBirthAge) < 12;
  }

  if (hasUnbornPuppies || hasNewbornPuppies || isTooOld || isNotRecovered) {
    return false;
  }

  return isMotherFemale && isFatherMale && isMotherOldEnough && isFatherOldEnough && sameBreed;
}
