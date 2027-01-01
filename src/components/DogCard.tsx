import { useState } from 'react';
import { Dog } from '../domain/dog';
import { feedDog } from '../domain/feedDog';
import { playWithDog } from '../domain/playWithDog';
import { restDog } from '../domain/restDog';
import { formatAge } from '../domain/formatAge';
import { DogPicture } from './DogPicture';
import { StatMeter } from './StatMeter';

interface DogCardProps {
  dog: Dog;
  onChange: (dog: Dog) => void;
  ageingPoints: number;
  onAge: () => void;
}

export function DogCard({ dog, onChange, ageingPoints, onAge }: DogCardProps) {
  const [message, setMessage] = useState('');

  // The rules of the game throw an error when something is not allowed.
  function act(action: (dog: Dog) => Dog) {
    try {
      onChange(action(dog));
      setMessage('');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Something went wrong');
    }
  }

  const hasNewbornPuppies = dog.newbornPuppies.length > 0;

  return (
    <li className="dog">
      <DogPicture dog={dog} />
      <div className="sign">
        <h2>{dog.name}</h2>
        <p>
          {dog.breed}, {dog.sex}, {formatAge(dog.ageInMonths)}
        </p>
        {dog.bornOn !== null && <p>Born {dog.bornOn}</p>}
        {dog.unbornPuppies.length > 0 && <p>Pregnant</p>}
        {hasNewbornPuppies && <p>Choose a puppy first</p>}
        <StatMeter label="Energy" value={dog.energy} />
        <StatMeter label="Hunger" value={dog.hunger} />
        {!hasNewbornPuppies && (
          <div className="actions">
            <button onClick={() => act(playWithDog)}>Play</button>
            <button onClick={() => act(feedDog)}>Feed</button>
            <button onClick={() => act(restDog)}>Rest</button>
            <button 
              onClick={onAge}
              disabled={ageingPoints === 0}
            >
              Age 3 months
            </button>
          </div>
        )}
        <p className="message" role="status">
          {message}
        </p>
      </div>
    </li>
  );
}
