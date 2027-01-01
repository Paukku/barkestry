interface StatMeterProps {
  label: string;
  value: number;
}

export function StatMeter({ label, value }: StatMeterProps) {
  return (
    <div className={`stat ${label.toLowerCase()}`}>
      <span>{label}</span>
      <div
        className="bar"
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
      >
        <div style={{ width: `${value}%` }} />
      </div>
      <span>{value}</span>
    </div>
  );
}
