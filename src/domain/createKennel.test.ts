import { describe, expect, it } from 'vitest';
import { createKennel } from './createKennel';
import { Kennel } from './kennel';

describe('createKennel', () => {
  it('should return a kennel with an empty dogs array and nextId 1', () => {
    const kennel = createKennel();
    
    expect(kennel).toBeDefined();
    expect(kennel.dogs).toEqual([]);
    expect(kennel.dogs).toHaveLength(0);
    expect(kennel.nextId).toBe(1);
  });

  it('should return a new kennel object on every call (distinct references)', () => {
    const kennel1 = createKennel();
    const kennel2 = createKennel();
    
    expect(kennel1).not.toBe(kennel2);
  });

  it('should return a kennel where dogs is a new array instance', () => {
    const kennel1 = createKennel();
    const kennel2 = createKennel();
    
    expect(kennel1.dogs).not.toBe(kennel2.dogs);
  });
});