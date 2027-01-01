import { Kennel } from './kennel';

export function createKennel(): Kennel {
  return {
    dogs: [],
    nextId: 1,
    day: 1,
    ageingPoints: 4,
    lastAdoptionDay: null
  };
}
