import { fireEvent, render, screen, within } from '@testing-library/react';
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

  it('should make the mother pregnant and keep the kennel count the same when breeding Luna and Rocky', () => {
    render(<App />);

    const breedButton = screen.getByRole('button', { name: 'Breed' });
    fireEvent.click(breedButton);

    // The count should still be 4
    const countText = screen.getByText(/dogs in your kennel/);
    const count = parseInt(countText.textContent?.replace(/\D/g, '') || '0', 10);
    expect(count).toBe(4);

    // Luna should now show 'Pregnant'
    expect(screen.getByText('Pregnant')).toBeInTheDocument();

    // Luna should no longer be in the Mother select
    expect(screen.queryByRole('option', { name: 'Luna' })).not.toBeInTheDocument();

    // The form should now show 'No dogs can breed now'
    // Since there might be multiple status roles, we check for the specific text content
    const statusMessages = screen.getAllByRole('status');
    expect(statusMessages.some(el => el.textContent === 'No dogs can breed now')).toBe(true);
  });

  it('should start the next day for every dog', () => {
    render(<App />);
    expect(screen.getByText('Day 1')).toBeInTheDocument();
    expect(screen.getByText('Ageing points: 4')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Next day' }));

    expect(screen.getByText('Day 2')).toBeInTheDocument();
    expect(screen.getByText('Ageing points: 5')).toBeInTheDocument();
    expect(screen.getByText('Husky, female, 2 y 3 mo')).toBeInTheDocument();
  });

  it('should decrement ageing points and age the dog when clicking Age 3 months', () => {
    render(<App />);

    // The first dog is Luna.
    // We find the button for the first dog card.
    const ageButtons = screen.getAllByRole('button', { name: 'Age 3 months' });
    expect(ageButtons).toHaveLength(4);

    fireEvent.click(ageButtons[0]);

    // Check that ageing points decreased from 4 to 3
    expect(screen.getByText('Ageing points: 3')).toBeInTheDocument();

    // Check that Luna's age increased from 2y to 2y 3mo
    expect(screen.getByText('Husky, female, 2 y 3 mo')).toBeInTheDocument();
  });

  it('should let the player choose and name one puppy', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Breed' }));
    fireEvent.click(screen.getByRole('button', { name: 'Next day' }));

    const heading = screen.getByRole('heading', { name: 'Puppies of Luna' });
    const litter = within(heading.closest('form')!);
    fireEvent.click(litter.getByRole('button', { name: 'Keep this puppy' }));
    expect(litter.getByText('Name cannot be empty')).toBeInTheDocument();

    fireEvent.change(litter.getByLabelText('Name'), { target: { value: 'Bella' } });
    fireEvent.click(litter.getByRole('button', { name: 'Keep this puppy' }));

    expect(screen.getByRole('heading', { name: 'Bella' })).toBeInTheDocument();
    expect(screen.getByText('5 dogs in your kennel')).toBeInTheDocument();
    expect(heading).not.toBeInTheDocument();
  });

  it('should let the player adopt one dog at a time', () => {
    render(<App />);
    const adopt = (name: string) => {
      fireEvent.change(screen.getByLabelText('Name'), { target: { value: name } });
      fireEvent.click(screen.getByRole('button', { name: 'Adopt' }));
    };

    adopt('Max');
    expect(screen.getByRole('heading', { name: 'Max' })).toBeInTheDocument();
    expect(screen.getByText('5 dogs in your kennel')).toBeInTheDocument();

    adopt('Rex');
    expect(screen.getByText('You can adopt one dog every 4 days')).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Rex' })).not.toBeInTheDocument();
  });
});
