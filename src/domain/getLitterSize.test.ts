import { describe, expect, it } from 'vitest';
import { getLitterSize } from './getLitterSize';

describe('getLitterSize', () => {
  it('should return 1 for values in the first third [0, 1/3)', () => {
    // Example from requirement: 0 gives 1 puppy
    expect(getLitterSize(0)).toBe(1);
    // Test a value clearly within the first third
    expect(getLitterSize(0.2)).toBe(1);
    // Test the boundary just below 1/3
    expect(getLitterSize(0.332)).toBe(1);
  });

  it('should return 2 for values in the middle third [1/3, 2/3)', () => {
    // Test the boundary at 1/3
    expect(getLitterSize(1/3)).toBe(2);
    // Test a value clearly within the middle third
    expect(getLitterSize(0.5)).toBe(2);
    // Test the boundary just below 2/3
    expect(getLitterSize(0.665)).toBe(2);
  });

  it('should return 3 for values in the last third [2/3, 1)', () => {
    // Test the boundary at 2/3
    expect(getLitterSize(2/3)).toBe(3);
    // Test a value clearly within the last third
    expect(getLitterSize(0.8)).toBe(3);
    // Example from requirement: 0.99 gives 3 puppies
    expect(getLitterSize(0.99)).toBe(3);
  });
});