export function getMorningEnergy(energy: number): number {
  if (energy >= 20) {
    return 100;
  }
  return Math.round(50 + 2.5 * energy);
}
