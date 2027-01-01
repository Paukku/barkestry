import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from './App';

describe('App', () => {
  it('should show the dogs of the starter kennel', () => {
    render(<App />);

    expect(screen.getByText('4 dogs in your kennel')).toBeInTheDocument();
    for (const name of ['Luna', 'Apollo', 'Nova', 'Rocky']) {
      expect(screen.getByRole('heading', { name })).toBeInTheDocument();
    }
  });

  it('should change only the dog that is played with', () => {
    render(<App />);

    fireEvent.click(screen.getAllByRole('button', { name: 'Play' })[1]);

    const energies = screen.getAllByRole('meter', { name: 'Energy' });
    expect(energies.map((meter) => meter.getAttribute('aria-valuenow'))).toEqual(['100', '90', '100', '100']);
  });

  it('should list only the dogs that can breed', () => {
    render(<App />);

    expect(screen.getByLabelText('Mother')).toHaveDisplayValue('Luna');
    expect(screen.getByLabelText('Father')).toHaveDisplayValue('Rocky');
    expect(screen.queryByRole('option', { name: 'Nova' })).not.toBeInTheDocument();
  });

  it('should add puppies to the kennel and update count when breeding Luna and Rocky', () => {
    render(<App />);

    const breedButton = screen.getByRole('button', { name: 'Breed' });
    fireEvent.click(breedButton);

    // The count should be greater than 4
    const countText = screen.getByText(/dogs in your kennel/);
    const count = parseInt(countText.textContent?.replace(/\D/g, '') || '0', 10);
    expect(count).toBeGreaterThan(4);

    // Check if at least one puppy is shown using role to avoid ambiguity with select options
    expect(screen.getByRole('heading', { name: 'Puppy 1' })).toBeInTheDocument();
  });
});
