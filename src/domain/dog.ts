export interface Dog {
  name: string;
  breed: string;
  energy: number;
  hunger: number;
  sex: 'male' | 'female';
  ageInMonths: number;
  id: number;
  motherId: number | null;
  fatherId: number | null;
}
