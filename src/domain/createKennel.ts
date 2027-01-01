import { Kennel } from './kennel';

export function createKennel(): Kennel {
  return {
    dogs: [],
    nextId: 1
  };
}