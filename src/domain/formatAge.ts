export function formatAge(ageInMonths: number): string {
  if (ageInMonths === 0) {
    return '0 mo';
  }

  const years = Math.floor(ageInMonths / 12);
  const months = ageInMonths % 12;

  if (months === 0) {
    return `${years} y`;
  }

  if (years === 0) {
    return `${months} mo`;
  }

  return `${years} y ${months} mo`;
}
