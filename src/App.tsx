import { useState } from 'react';
import { AdoptionForm } from './components/AdoptionForm';
import { BreedingForm } from './components/BreedingForm';
import { DayBar } from './components/DayBar';
import { DogCard } from './components/DogCard';
import { PuppyChooser } from './components/PuppyChooser';
import { adoptDog } from './domain/adoptDog';
import { choosePuppy } from './domain/choosePuppy';
import { createStarterKennel } from './domain/createStarterKennel';
import { Dog } from './domain/dog';
import { formatDate } from './domain/formatDate';
import { mateDogs } from './domain/mateDogs';
import { spendAgeingPoint } from './domain/spendAgeingPoint';
import { startNextDay } from './domain/startNextDay';
import { updateDog } from './domain/updateDog';

function getToday() {
  return formatDate(new Date());
}

export function App() {
  const [kennel, setKennel] = useState(() => createStarterKennel(getToday()));
  const mothersWithPuppies = kennel.dogs.filter((dog) => dog.newbornPuppies.length > 0);

  function changeDog(dog: Dog) {
    setKennel((current) => updateDog(current, dog));
  }

  // The new kennel is made before setKennel is called. So the puppies are drawn only
  // once, and an error goes to the component that shows it.
  return (
    <main>
      <header>
        <h1>Barkestry</h1>
        <p>{kennel.dogs.length} dogs in your kennel</p>
      </header>
      <DayBar
        day={kennel.day}
        ageingPoints={kennel.ageingPoints}
        onNextDay={() => setKennel(startNextDay(kennel, getToday()))}
      />
      <BreedingForm
        dogs={kennel.dogs}
        onBreed={(mother, father) => changeDog(mateDogs(mother, father, Math.random))}
      />
      {mothersWithPuppies.map((mother) => (
        <PuppyChooser
          key={mother.id}
          mother={mother}
          onChoose={(index, name) => setKennel(choosePuppy(kennel, mother.id, index, name))}
        />
      ))}
      <ul className="yard">
        {kennel.dogs.map((dog) => (
          <DogCard
            key={dog.id}
            dog={dog}
            onChange={changeDog}
            ageingPoints={kennel.ageingPoints}
            onAge={() => setKennel(spendAgeingPoint(kennel, dog.id, getToday()))}
          />
        ))}
      </ul>
      <AdoptionForm
        onAdopt={(name, breed, sex) => setKennel(adoptDog(kennel, name, breed, sex, getToday()))}
      />
    </main>
  );
}
