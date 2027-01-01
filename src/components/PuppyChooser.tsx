import { useState } from 'react';
import { Dog } from '../domain/dog';

interface PuppyChooserProps {
  mother: Dog;
  onChoose: (index: number, name: string) => void;
}

export function PuppyChooser({ mother, onChoose }: PuppyChooserProps) {
  const [selectedPuppyIndex, setSelectedPuppyIndex] = useState(0);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  function act() {
    try {
      onChoose(selectedPuppyIndex, name);
      setMessage('');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Something went wrong');
    }
  }

  return (
    <div className="litter">
      <h2>Puppies of {mother.name}</h2>
      <form onSubmit={(e) => {
        e.preventDefault();
        act();
      }}>
        {mother.newbornPuppies.map((puppy, index) => (
          <div key={puppy.id}>
            <input
              type="radio"
              id={`puppy-${index}`}
              name="puppy-selection"
              value={index}
              checked={selectedPuppyIndex === index}
              onChange={(e) => setSelectedPuppyIndex(Number(e.target.value))}
            />
            <label htmlFor={`puppy-${index}`}>
              {puppy.name}, {puppy.sex}
            </label>
          </div>
        ))}
        <label htmlFor="puppy-name">Name</label>
        <input
          type="text"
          id="puppy-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="button" onClick={act}>Keep this puppy</button>
      </form>
      <p className="message" role="status">
        {message}
      </p>
    </div>
  );
}