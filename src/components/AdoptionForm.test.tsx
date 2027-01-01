import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AdoptionForm } from './AdoptionForm';

function typeName(name: string) {
  fireEvent.change(screen.getByLabelText('Name'), { target: { value: name } });
}

describe('AdoptionForm', () => {
  it('should adopt a female Husky if nothing else is chosen', () => {
    const onAdopt = vi.fn();
    render(<AdoptionForm onAdopt={onAdopt} />);

    typeName('Max');
    fireEvent.click(screen.getByRole('button', { name: 'Adopt' }));

    expect(onAdopt).toHaveBeenCalledWith('Max', 'Husky', 'female');
    expect(screen.getByLabelText('Name')).toHaveValue('');
  });

  it('should adopt the chosen breed and sex', () => {
    const onAdopt = vi.fn();
    render(<AdoptionForm onAdopt={onAdopt} />);

    typeName('Max');
    fireEvent.change(screen.getByLabelText('Breed'), { target: { value: 'White Shepherd' } });
    fireEvent.change(screen.getByLabelText('Sex'), { target: { value: 'male' } });
    fireEvent.click(screen.getByRole('button', { name: 'Adopt' }));

    expect(onAdopt).toHaveBeenCalledWith('Max', 'White Shepherd', 'male');
  });

  it('should show why a dog cannot be adopted and keep the name', () => {
    const onAdopt = vi.fn(() => {
      throw new Error('Not today');
    });
    render(<AdoptionForm onAdopt={onAdopt} />);

    typeName('Max');
    fireEvent.click(screen.getByRole('button', { name: 'Adopt' }));

    expect(screen.getByRole('status')).toHaveTextContent('Not today');
    expect(screen.getByLabelText('Name')).toHaveValue('Max');
  });
});
