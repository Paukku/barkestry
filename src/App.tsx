import { useState } from 'react';
import { DogCard } from './components/DogCard';
import { BreedingForm } from './components/BreedingForm';
import { createStarterKennel } from './domain/createStarterKennel';
import { Dog } from './domain/dog';
import { formatDate } from './domain/formatDate';
import { updateDog } from './domain/updateDog';
import { breedDogs } from './domain/breedDogs';
import { addDog } from './domain/addDog';

export function App() {
  const [kennel, setKennel] = useState(() => createStarterKennel(formatDate(new Date())));

  function changeDog(dog: Dog) {
    setKennel((current) => updateDog(current, dog));
  }

  function handleBreed(mother: Dog, father: Dog) {
    // React may call the function given to setKennel twice, so the puppies are
    // drawn outside of it.
    const puppies = breedDogs(mother, father, Math.random);
    setKennel((current) => puppies.reduce(addDog, current));
  }

  return (
    <main>
      <header>
        <h1>Barkestry</h1>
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
