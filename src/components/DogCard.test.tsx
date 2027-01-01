import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Dog } from '../domain/dog';
import { DogCard } from './DogCard';
import { makeTestDog } from '../domain/makeTestDog';

const dog: Dog = makeTestDog({ name: 'Luna', breed: 'Husky', energy: 50, hunger: 50, sex: 'female', id: 1, ageInMonths: 27 });

/** Shows the card, clicks a button and returns the dogs given to onChange. */
function clickButton(shownDog: Dog, name: string): Dog[] {
  const changes: Dog[] = [];
  render(<DogCard dog={shownDog} onChange={(changed) => changes.push(changed)} ageingPoints={4} onAge={() => {}} />);
  fireEvent.click(screen.getByRole('button', { name }));
  return changes;
}

describe('DogCard', () => {
  it('should show the name and the facts of the dog', () => {
    render(<DogCard dog={dog} onChange={() => {}} ageingPoints={4} onAge={() => {}} />);

    expect(screen.getByRole('heading', { name: 'Luna' })).toBeInTheDocument();
    expect(screen.getByText('Husky, female, 2 y 3 mo')).toBeInTheDocument();
  });

  it('should play with the dog', () => {
    expect(clickButton(dog, 'Play')).toEqual([{ ...dog, energy: 40, hunger: 60 }]);
  });

  it('should feed the dog', () => {
    expect(clickButton(dog, 'Feed')).toEqual([{ ...dog, hunger: 20 }]);
  });

  it('should let the dog rest', () => {
    expect(clickButton(dog, 'Rest')).toEqual([{ ...dog, energy: 70 }]);
  });

  it('should tell why a tired dog cannot play', () => {
    const changes = clickButton({ ...dog, energy: 10 }, 'Play');

    expect(changes).toEqual([]);
    expect(screen.getByText('Dog is too tired to play')).toBeInTheDocument();
  });

  it('should remove the message after an allowed action', () => {
    clickButton({ ...dog, energy: 10 }, 'Play');
    fireEvent.click(screen.getByRole('button', { name: 'Rest' }));

    expect(screen.queryByText('Dog is too tired to play')).not.toBeInTheDocument();
  });

  it('should display correct age for 24 months', () => {
    render(<DogCard dog={{ ...dog, ageInMonths: 24 }} onChange={() => {}} ageingPoints={4} onAge={() => {}} />);
    expect(screen.getByText('Husky, female, 2 y')).toBeInTheDocument();
  });

  it('should display correct age for 3 months', () => {
    render(<DogCard dog={{ ...dog, ageInMonths: 3 }} onChange={() => {}} ageingPoints={4} onAge={() => {}} />);
    expect(screen.getByText('Husky, female, 3 mo')).toBeInTheDocument();
  });

  it('should display correct age for 0 months', () => {
    render(<DogCard dog={{ ...dog, ageInMonths: 0 }} onChange={() => {}} ageingPoints={4} onAge={() => {}} />);
    expect(screen.getByText('Husky, female, 0 mo')).toBeInTheDocument();
  });

  it('should show the birth date if bornOn is provided', () => {
    render(<DogCard dog={{ ...dog, bornOn: '2027-01-05' }} onChange={() => {}} ageingPoints={4} onAge={() => {}} />);
    expect(screen.getByText('Born 2027-01-05')).toBeInTheDocument();
  });

  it('should not show birth date if bornOn is null', () => {
    render(<DogCard dog={{ ...dog, bornOn: null }} onChange={() => {}} ageingPoints={4} onAge={() => {}} />);
    expect(screen.queryByText(/Born/)).not.toBeInTheDocument();
  });

  it('should show Pregnant if the dog has unborn puppies', () => {
    render(<DogCard dog={{ ...dog, unbornPuppies: [makeTestDog()] }} onChange={() => {}} ageingPoints={4} onAge={() => {}} />);
    expect(screen.getByText('Pregnant')).toBeInTheDocument();
  });

  it('should show Choose a puppy first and hide buttons if the dog has newborn puppies', () => {
    render(<DogCard dog={{ ...dog, newbornPuppies: [makeTestDog()] }} onChange={() => {}} ageingPoints={4} onAge={() => {}} />);
    
    expect(screen.getByText('Choose a puppy first')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Play' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Feed' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Rest' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Age 3 months' })).not.toBeInTheDocument();
  });

  it('should show Age 3 months button and call onAge', () => {
    const onAge = vi.fn();
    render(<DogCard dog={dog} onChange={() => {}} ageingPoints={4} onAge={onAge} />);
    
    const button = screen.getByRole('button', { name: 'Age 3 months' });
    expect(button).toBeEnabled();
    fireEvent.click(button);
    expect(onAge).toHaveBeenCalledTimes(1);
  });

  it('should disable Age 3 months button when ageingPoints is 0', () => {
    render(<DogCard dog={dog} onChange={() => {}} ageingPoints={0} onAge={() => {}} />);
    
    const button = screen.getByRole('button', { name: 'Age 3 months' });
    expect(button).toBeDisabled();
  });
});