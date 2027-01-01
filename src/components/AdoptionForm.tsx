import { FormEvent, useState } from 'react';
import { BREEDS } from '../domain/breeds';
import { Dog } from '../domain/dog';

interface AdoptionFormProps {
  onAdopt: (name: string, breed: string, sex: Dog['sex']) => void;
}

export function AdoptionForm({ onAdopt }: AdoptionFormProps) {
  const [name, setName] = useState('');
  const [breed, setBreed] = useState(BREEDS[0]);
  const [sex, setSex] = useState<Dog['sex']>('female');
  const [message, setMessage] = useState('');

  function adopt(event: FormEvent) {
    event.preventDefault();
    try {
      onAdopt(name, breed, sex);
      setName('');
      setMessage('');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Something went wrong');
    }
  }

  return (
    <form className="adoption" onSubmit={adopt}>
      <h2>Adopt a dog from another kennel</h2>
      <label>
        Name
        <input value={name} onChange={(event) => setName(event.target.value)} />
      </label>
      <label>
        Breed
        <select value={breed} onChange={(event) => setBreed(event.target.value)}>
          {BREEDS.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </label>
      <label>
        Sex
        <select value={sex} onChange={(event) => setSex(event.target.value as Dog['sex'])}>
          <option>female</option>
          <option>male</option>
        </select>
      </label>
      <button type="submit">Adopt</button>
      <p className="message" role="status">
        {message}
      </p>
    </form>
  );
}
