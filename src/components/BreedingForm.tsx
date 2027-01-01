import { useState } from 'react';
import { canBreed } from '../domain/canBreed';
import { Dog } from '../domain/dog';

interface BreedingFormProps {
  dogs: Dog[];
  onBreed: (mother: Dog, father: Dog) => void;
}

export function BreedingForm({ dogs, onBreed }: BreedingFormProps) {
  const [motherId, setMotherId] = useState<number | null>(null);
  const [fatherId, setFatherId] = useState<number | null>(null);

  // The first dog of a list is selected until the player chooses another one, and
  // again when the chosen dog can no longer breed.
  const mothers = dogs.filter((mother) => dogs.some((father) => canBreed(mother, father)));
  const mother = mothers.find((dog) => dog.id === motherId) ?? mothers[0];
  if (!mother) {
    return (
      <div className="breeding">
        <p role="status">No dogs can breed now</p>
      </div>
    );
  }
  const fathers = dogs.filter((father) => canBreed(mother, father));
  const father = fathers.find((dog) => dog.id === fatherId) ?? fathers[0];

  return (
    <div className="breeding">
      <DogSelect label="Mother" dogs={mothers} value={mother.id} onChange={setMotherId} />
      <DogSelect label="Father" dogs={fathers} value={father.id} onChange={setFatherId} />
      <button onClick={() => onBreed(mother, father)}>Breed</button>
    </div>
  );
}

interface DogSelectProps {
  label: string;
  dogs: Dog[];
  value: number;
  onChange: (id: number) => void;
}

function DogSelect({ label, dogs, value, onChange }: DogSelectProps) {
  return (
    <label>
      {label}
      <select value={value} onChange={(event) => onChange(Number(event.target.value))}>
        {dogs.map((dog) => (
          <option key={dog.id} value={dog.id}>
            {dog.name}
          </option>
        ))}
      </select>
    </label>
  );
}
