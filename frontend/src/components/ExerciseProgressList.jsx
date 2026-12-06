import Icon from "./Icon";

export default function ExerciseProgressList({ items, current, onSelect }) {
  return (
    <ol className="flex flex-col gap-1">
      {items.map((item, index) => {
        const done = item.sets.filter(Boolean).length;
        const total = item.sets.length;
        const finished = total > 0 && done === total;
        const active = index === current;
        const status = finished ? ", done" : active ? ", current exercise" : done > 0 ? ", in progress" : ", not started";

        return (
          <li key={item.key}>
            <button
              type="button"
              onClick={() => onSelect(index)}
              aria-current={active ? "step" : undefined}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left ${
                active ? "bg-primary-soft text-primary" : "hover:bg-surface-muted"
              }`}
            >
              {finished ? (
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-success text-on-primary">
                  <Icon name="check" className="size-3.5" />
                </span>
              ) : (
                <span className={`size-6 shrink-0 rounded-full ${active ? "bg-primary" : "border border-line-strong bg-surface-muted"}`} />
              )}
              <span className={`flex-1 ${active ? "font-medium" : ""}`}>
                {item.name}
                <span className="sr-only">{status}</span>
              </span>
              <span className={`text-sm font-medium ${active ? "" : "text-ink-muted"}`}>
                {done} of {total}
                <span className="sr-only"> sets</span>
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
