import { ReactNode } from 'react';

interface DayBarProps {
  day: number;
  ageingPoints: number;
  onNextDay: () => void;
}

export function DayBar({ day, ageingPoints, onNextDay }: DayBarProps) {
  return (
    <div className="day">
      <span>Day {day}</span>
      <span>Ageing points: {ageingPoints}</span>
      <button onClick={onNextDay}>Next day</button>
    </div>
  );
}
