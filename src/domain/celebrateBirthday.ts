import { Dog } from './dog';

export function celebrateBirthday(dog: Dog): Dog {
  return { ...dog, age: dog.age + 1 };
}
