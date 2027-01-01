import { useState } from 'react';
import { DogCard } from './components/DogCard';
import { BreedingForm } from './components/BreedingForm';
import { createStarterKennel } from './domain/createStarterKennel';
import { Dog } from './domain/dog';
import { formatDate } from './domain/formatDate';
import { updateDog } from './domain/updateDog';
import { mateDogs } from './domain/mateDogs';

export function App() {
  const [kennel, setKennel] = useState(() => createStarterKennel(formatDate(new Date())));

  function changeDog(dog: Dog) {
    setKennel((current) => updateDog(current, dog));
  }

  function handleBreed(mother: Dog, father: Dog) {
    const pregnantMother = mateDogs(mother, father, Math.random);
    setKennel((current) => updateDog(current, pregnantMother));
  }

  return (
    <main>
      <header>
        <h1
          >Barkestry</h1
        >
        <p>{kennel.dogs.length} dogs in your kennel</p>
      </header>
      <BreedingForm dogs={kennel.dogs} onBreed={handleBreed} />
      <ul className="yard">
        {kennel.dogs.map((dog) => (
          <DogCard key={dog.id} dog={dog} onChange={changeDog} />
        ))}
      </ul>
    </main>
  );
}
