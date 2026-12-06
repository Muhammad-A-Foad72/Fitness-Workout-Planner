import Icon from "./Icon";

export default function StatCard({ label, value, note, icon, tone = "primary" }) {
  const toneClasses = tone === "accent" ? "bg-accent-soft text-accent" : "bg-primary-soft text-primary";

  return (
    <div className="card flex flex-col gap-3">
      <dt className="flex items-center justify-between gap-3 text-sm font-medium text-ink-muted">
        {label}
        <span className={`grid size-10 place-items-center rounded-full ${toneClasses}`}>
          <Icon name={icon} className="size-5" />
        </span>
      </dt>
      <dd className="font-display text-3xl font-semibold tabular-nums dark:glow-energy">{value}</dd>
      <dd className="text-sm text-ink-muted">{note}</dd>
    </div>
  );
}
