import { FormEvent, useId, useState } from 'react';
import { Dog } from '../domain/dog';

interface PuppyChooserProps {
  mother: Dog;
  onChoose: (index: number, name: string) => void;
}

export function PuppyChooser({ mother, onChoose }: PuppyChooserProps) {
  // Two mothers can have puppies at the same time, so each form needs its own group.
  const groupName = useId();
  const [chosenIndex, setChosenIndex] = useState(0);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  function choose(event: FormEvent) {
    event.preventDefault();
    try {
      onChoose(chosenIndex, name);
      setMessage('');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Something went wrong');
    }
  }

  return (
    <form className="litter" onSubmit={choose}>
      <h2>Puppies of {mother.name}</h2>
      <div className="puppies">
        {mother.newbornPuppies.map((puppy, index) => (
          <label key={index}>
            <input
              type="radio"
              name={groupName}
              checked={chosenIndex === index}
              onChange={() => setChosenIndex(index)}
            />
            {puppy.name}, {puppy.sex}
          </label>
        ))}
      </div>
      <label>
        Name
        <input value={name} onChange={(event) => setName(event.target.value)} />
      </label>
      <button type="submit">Keep this puppy</button>
      <p className="message" role="status">
        {message}
      </p>
    </form>
  );
}
