import { useState } from 'react';
import { BreedingForm } from './components/BreedingForm';
import { DayBar } from './components/DayBar';
import { DogCard } from './components/DogCard';
import { createStarterKennel } from './domain/createStarterKennel';
import { Dog } from './domain/dog';
import { formatDate } from './domain/formatDate';
import { mateDogs } from './domain/mateDogs';
import { startNextDay } from './domain/startNextDay';
import { updateDog } from './domain/updateDog';
import { spendAgeingPoint } from './domain/spendAgeingPoint';

export function App() {
  const [kennel, setKennel] = useState(() => createStarterKennel(formatDate(new Date())));

  function changeDog(dog: Dog) {
    setKennel((current) => updateDog(current, dog));
  }

  function handleBreed(mother: Dog, father: Dog) {
    const pregnantMother = mateDogs(mother, father, Math.random);
    setKennel((current) => updateDog(current, pregnantMother));
  }

  function handleNextDay() {
    setKennel((current) => startNextDay(current, formatDate(new Date())));
  }

  function handleAge(dogId: number) {
    setKennel((current) => spendAgeingPoint(current, dogId, formatDate(new Date())));
  }

  return (
    <main>
      <header>
        <h1>Barkestry</h1>
        <p>{kennel.dogs.length} dogs in your kennel</p>
      </header>
      <DayBar day={kennel.day} ageingPoints={kennel.ageingPoints} onNextDay={handleNextDay} />
      <BreedingForm dogs={kennel.dogs} onBreed={handleBreed} />
      <ul className="yard">
        {kennel.dogs.map((dog) => (
          <DogCard 
            key={dog.id} 
            dog={dog} 
            onChange={changeDog} 
            ageingPoints={kennel.ageingPoints} 
            onAge={() => handleAge(dog.id)} 
          />
        ))}
      </ul>
    </main>
  );
}
