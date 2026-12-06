export default function BarChart({ data }) {
  const max = Math.max(...data.map((item) => item.value), 1);

  return (
    <div className="grid grid-cols-7 gap-2 pt-6 md:gap-4" aria-hidden="true">
      {data.map((item) => (
        <div key={item.key} className="flex flex-col items-center gap-2">
          <div className="flex h-35 w-full flex-col items-center justify-end gap-2 md:h-50">
            <span className="text-xs font-medium text-ink-muted">{item.value}</span>
            {item.value > 0 ? (
              <span
                className="w-5 shrink-0 rounded-t-md bg-primary md:w-10"
                style={{ height: `${Math.max(8, (item.value / max) * 75)}%` }}
              />
            ) : (
              <span className="h-0.5 w-5 shrink-0 bg-line-strong md:w-10" />
            )}
          </div>
          <span className="text-sm font-medium text-ink-muted">{item.label}</span>
        </div>
      ))}
    </div>
  );
}
