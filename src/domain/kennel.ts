import { Dog } from './dog';

export interface Kennel {
  dogs: Dog[];
  nextId: number;
  day: number;
  ageingPoints: number;
  lastAdoptionDay: number | null;
}
