export interface Dog {
  name: string;
  breed: string;
  /** Like '2027-01-05', or null if the date is not known. */
  bornOn: string | null;
  energy: number;
  hunger: number;
  sex: 'male' | 'female';
  ageInMonths: number;
  id: number;
  motherId: number | null;
  fatherId: number | null;
  unbornPuppies: Dog[];
  newbornPuppies: Dog[];
  lastBirthAge: number | null;
}
