export interface Dog {
  name: string;
  breed: string;
  energy: number;
  hunger: number;
  sex: 'male' | 'female';
  age: number;
  id: number;
  motherId: number | null;
  fatherId: number | null;
}