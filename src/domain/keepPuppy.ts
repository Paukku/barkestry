import { Dog } from './dog';

export function keepPuppy(puppies: Dog[], index: number, newName: string): Dog {
  if (index < 0 || index >= puppies.length) {
    throw new Error('Index out of bounds');
  }

  if (newName.trim() === '') {
    throw new Error('Name cannot be empty');
  }

  const puppy = puppies[index];
  return { ...puppy, name: newName };
}