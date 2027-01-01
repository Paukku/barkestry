import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StatMeter } from './StatMeter';

describe('StatMeter', () => {
  it('should show its label and value', () => {
    render(<StatMeter label="Energy" value={70} />);

    expect(screen.getByText('70')).toBeInTheDocument();
    expect(screen.getByRole('meter', { name: 'Energy' })).toHaveAttribute('aria-valuenow', '70');
  });
});
