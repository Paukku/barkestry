import { Dog } from './dog';

export function areRelated(dogA: Dog, dogB: Dog): boolean {
  return (
    isParent(dogA, dogB) ||
    isParent(dogB, dogA) ||
    isSameParent(dogA.motherId, dogB.motherId) ||
    isSameParent(dogA.fatherId, dogB.fatherId)
  );
}

// Id 0 means that the dog has not joined a kennel, so it identifies nobody.
function isParent(parent: Dog, child: Dog): boolean {
  return parent.id !== 0 && (child.motherId === parent.id || child.fatherId === parent.id);
}

function isSameParent(idA: number | null, idB: number | null): boolean {
  return idA !== null && idA !== 0 && idA === idB;
}
