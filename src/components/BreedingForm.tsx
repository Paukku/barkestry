import { useState, useMemo, useEffect } from 'react';
import { Dog } from '../domain/dog';
import { canBreed } from '../domain/canBreed';

interface BreedingFormProps {
  dogs: Dog[];
  onBreed: (mother: Dog, father: Dog) => void;
}

export function BreedingForm({ dogs, onBreed }: BreedingFormProps) {
  const [motherId, setMotherId] = useState<number | null>(null);
  const [fatherId, setFatherId] = useState<number | null>(null);

  const females = useMemo(() => dogs.filter(d => d.sex === 'female'), [dogs]);
  const males = useMemo(() => dogs.filter(d => d.sex === 'male'), [dogs]);

  // Set initial values if not set
  useEffect(() => {
    if (motherId === null && females.length > 0) {
      setMotherId(females[0].id);
    }
    if (fatherId === null && males.length > 0) {
      setFatherId(males[0].id);
    }
  }, [females, males, motherId, fatherId]);

  const mother = useMemo(() => dogs.find(d => d.id === motherId), [dogs, motherId]);
  const father = useMemo(() => dogs.find(d => d.id === fatherId), [dogs, fatherId]);

  const breedable = useMemo(() => {
    if (!mother || !father) return false;
    return canBreed(mother, father);
  }, [mother, father]);

  const handleBreed = () => {
    if (mother && father) {
      onBreed(mother, father);
    }
  };

  return (
    <div className="breeding">
      <label htmlFor="mother-select">Mother</label>
      <select
        id="mother-select"
        value={motherId ?? ''}
        onChange={(e) => setMotherId(Number(e.target.value))}
      >
        {females.map(dog => (
          <option key={dog.id} value={dog.id}>
            {dog.name}
          </option>
        ))}
      </select>

      <label htmlFor="father-select">Father</label>
      <select
        id="father-select"
        value={fatherId ?? ''}
        onChange={(e) => setFatherId(Number(e.target.value))}
      >
        {males.map(dog => (
          <option key={dog.id} value={dog.id}>
            {dog.name}
          </option>
        ))}
      </select>

      <button 
        onClick={handleBreed} 
        disabled={!breedable}
      >
        Breed
      </button>

      {!breedable && mother && father && (
        <p>These dogs cannot breed</p>
      )}
    </div>
  );
}