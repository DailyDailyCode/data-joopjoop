export function ProgressBar({ day, label = true }: { day: number; label?: boolean }) {
  const percent = Math.round((day / 30) * 100);
  return (
    <div className="progress-wrap" aria-label={`첫 달 진행률 ${percent}%`}>
      {label && <div className="progress-label"><span>Day {day} / 30</span><span>{percent}%</span></div>}
      <div className="progress-track"><span style={{ width: `${percent}%` }} /></div>
    </div>
  );
}
