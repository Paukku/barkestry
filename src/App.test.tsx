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
});