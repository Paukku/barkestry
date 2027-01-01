export function getLitterSize(random: number): number {
  if (random < 1 / 3) {
    return 1;
  }
  if (random < 2 / 3) {
    return 2;
  }
  return 3;
}