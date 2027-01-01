import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { makeTestDog } from '../domain/makeTestDog';
import { BreedingForm } from './BreedingForm';

const luna = makeTestDog({ id: 1, name: 'Luna' });
const nova = makeTestDog({ id: 2, name: 'Nova', breed: 'White Shepherd' });
const bella = makeTestDog({ id: 3, name: 'Bella' });
const rocky = makeTestDog({ id: 4, name: 'Rocky', sex: 'male' });
const max = makeTestDog({ id: 5, name: 'Max', sex: 'male', motherId: 1 });
const rex = makeTestDog({ id: 6, name: 'Rex', sex: 'male' });
const dogs = [luna, nova, bella, rocky, max, rex];

function getNames(label: string) {
  const select = screen.getByLabelText<HTMLSelectElement>(label);
  return [...select.options].map((option) => option.text);
}

describe('BreedingForm', () => {
  it('should list only mothers that have a suitable father', () => {
    render(<BreedingForm dogs={dogs} onBreed={vi.fn()} />);

    expect(getNames('Mother')).toEqual(['Luna', 'Bella']);
    expect(screen.getByLabelText('Mother')).toHaveDisplayValue('Luna');
  });

  it('should list only fathers that suit the selected mother', () => {
    render(<BreedingForm dogs={dogs} onBreed={vi.fn()} />);
    expect(getNames('Father')).toEqual(['Rocky', 'Rex']);

    fireEvent.change(screen.getByLabelText('Mother'), { target: { value: '3' } });

    expect(getNames('Father')).toEqual(['Rocky', 'Max', 'Rex']);
  });

  it('should call onBreed with the selected dogs', () => {
    const onBreed = vi.fn();
    render(<BreedingForm dogs={dogs} onBreed={onBreed} />);

    fireEvent.change(screen.getByLabelText('Mother'), { target: { value: '3' } });
    fireEvent.change(screen.getByLabelText('Father'), { target: { value: '5' } });
    fireEvent.click(screen.getByRole('button', { name: 'Breed' }));

    expect(onBreed).toHaveBeenCalledTimes(1);
    expect(onBreed).toHaveBeenCalledWith(bella, max);
  });

  it('should select the first father when the chosen one does not suit a new mother', () => {
    render(<BreedingForm dogs={dogs} onBreed={vi.fn()} />);
    fireEvent.change(screen.getByLabelText('Mother'), { target: { value: '3' } });
    fireEvent.change(screen.getByLabelText('Father'), { target: { value: '5' } });

    fireEvent.change(screen.getByLabelText('Mother'), { target: { value: '1' } });

    expect(screen.getByLabelText('Father')).toHaveDisplayValue('Rocky');
  });

  it('should select the next mother when the chosen one can no longer breed', () => {
    const { rerender } = render(<BreedingForm dogs={dogs} onBreed={vi.fn()} />);
    const pregnantLuna = { ...luna, unbornPuppies: [makeTestDog()] };

    rerender(<BreedingForm dogs={[pregnantLuna, ...dogs.slice(1)]} onBreed={vi.fn()} />);

    expect(getNames('Mother')).toEqual(['Bella']);
  });

  it('should only tell that no dogs can breed if there is no pair', () => {
    render(<BreedingForm dogs={[luna, nova]} onBreed={vi.fn()} />);

    expect(screen.getByRole('status')).toHaveTextContent('No dogs can breed now');
    expect(screen.queryByRole('combobox')).not.toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});
