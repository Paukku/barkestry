import { useState } from 'react';
import { canBreed } from '../domain/canBreed';
import { Dog } from '../domain/dog';

interface BreedingFormProps {
  dogs: Dog[];
  onBreed: (mother: Dog, father: Dog) => void;
}

export function BreedingForm({ dogs, onBreed }: BreedingFormProps) {
  const females = dogs.filter((dog) => dog.sex === 'female');
  const males = dogs.filter((dog) => dog.sex === 'male');
  const [motherId, setMotherId] = useState(females[0]?.id);
  const [fatherId, setFatherId] = useState(males[0]?.id);

  const mother = females.find((dog) => dog.id === motherId);
  const father = males.find((dog) => dog.id === fatherId);
  const pairCanBreed = mother && father && canBreed(mother, father);

  return (
    <div className="breeding">
      <DogSelect label="Mother" dogs={females} value={motherId} onChange={setMotherId} />
      <DogSelect label="Father" dogs={males} value={fatherId} onChange={setFatherId} />
      <button disabled={!pairCanBreed} onClick={() => mother && father && onBreed(mother, father)}>
        Breed
      </button>
      <p className="message" role="status">
        {pairCanBreed ? '' : 'These dogs cannot breed'}
      </p>
    </div>
  );
}

interface DogSelectProps {
  label: string;
  dogs: Dog[];
  value: number | undefined;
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
