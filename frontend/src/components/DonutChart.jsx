const COLORS = [
  { swatch: "bg-chart-legs", token: "var(--color-chart-legs)" },
  { swatch: "bg-chart-chest", token: "var(--color-chart-chest)" },
  { swatch: "bg-chart-back", token: "var(--color-chart-back)" },
  { swatch: "bg-chart-cardio", token: "var(--color-chart-cardio)" },
  { swatch: "bg-chart-core", token: "var(--color-chart-core)" },
  { swatch: "bg-chart-shoulders", token: "var(--color-chart-shoulders)" },
  { swatch: "bg-chart-arms", token: "var(--color-chart-arms)" },
];

export default function DonutChart({ slices }) {
  let running = 0;
  const stops = slices.map((slice, index) => {
    const start = running;
    running += slice.percent;
    return `${COLORS[index].token} ${start}% ${running}%`;
  });
  const background = slices.length > 0 ? `conic-gradient(${stops.join(", ")})` : "var(--color-surface-muted)";

  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row">
      <div className="relative size-40 shrink-0 rounded-full" style={{ background }} aria-hidden="true">
        <div className="absolute inset-1/5 rounded-full bg-surface" />
      </div>
      {slices.length === 0 ? (
        <p className="text-ink-muted">Log a workout to see your muscle groups.</p>
      ) : (
        <ul className="flex w-full flex-col gap-3">
          {slices.map((slice, index) => (
            <li key={slice.label} className="flex items-center gap-3">
              <span className={`size-3 shrink-0 rounded-sm ${COLORS[index].swatch}`} />
              <span className="flex-1">{slice.label}</span>
              <span className="text-sm font-medium tabular-nums">{slice.percent}%</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
