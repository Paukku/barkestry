import { Dog } from './dog';

export function createDog(name: string, breed: string): Dog {
  if (name.trim() === '') {
    throw new Error('Name cannot be empty');
  }

  const validBreeds = ['Long-haired Collie', 'Husky', 'White Shepherd'];
  if (!validBreeds.includes(breed)) {
    throw new Error('Invalid breed');
  }

  return { name, breed, energy: 100, hunger: 0 };
}
