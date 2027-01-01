import { useState } from 'react';
import { DogCard } from './components/DogCard';
import { createStarterKennel } from './domain/createStarterKennel';
import { Dog } from './domain/dog';
import { updateDog } from './domain/updateDog';

export function App() {
  const [kennel, setKennel] = useState(createStarterKennel);

  function changeDog(dog: Dog) {
    setKennel((current) => updateDog(current, dog));
  }

  return (
    <main>
      <header>
        <h1
          >Barkestry
        </h1>
        <p>{kennel.dogs.length} dogs in your kennel</p>
      </header>
      <ul className="yard">
        {kennel.dogs.map((dog) => (
          <DogCard key={dog.id} dog={dog} onChange={changeDog} />
        ))}
      </ul>
    </main>
  );
}