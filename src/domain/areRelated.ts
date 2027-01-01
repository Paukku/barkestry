import { Dog } from './dog';

export function areRelated(dogA: Dog, dogB: Dog): boolean {
  const { motherId: m1, fatherId: f1, id: id1 } = dogA;
  const { motherId: m2, fatherId: f2, id: id2 } = dogB;

  // Check if one is the parent of the other\n  // A is parent of B
  if (id1 !== null && id1 !== 0 && (m2 === id1 || f2 === id1)) {
    return true;
  }
  // B is parent of A
  if (id2 !== null && id2 !== 0 && (m1 === id2 || f1 === id2)) {
    return true;
  }

  // Check if they share a common parent
  // Shared mother
  if (m1 !== null && m1 !== 0 && m1 === m2) {
    return true;
  }
  // Shared father
  if (f1 !== null && f1 !== 0 && f1 === f2) {
    return true;
  }

  return false;
}

