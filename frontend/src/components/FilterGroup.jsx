import Icon from "./Icon";

export default function FilterGroup({ title, options, selected, onToggle, defaultOpen = false }) {
  return (
    <details className="group border-b border-line last:border-0" open={defaultOpen}>
      <summary className="flex min-h-11 items-center justify-between gap-2 font-semibold">
        {title}
        <Icon name="chevron-down" className="size-5 text-ink-muted group-open:rotate-180" />
      </summary>
      <fieldset className="pb-2">
        <legend className="sr-only">{title}</legend>
        {options.map((option) => (
          <label key={option} className="option">
            <input
              type="checkbox"
              className="check"
              checked={selected.includes(option)}
              onChange={() => onToggle(option)}
            />
            {option}
          </label>
        ))}
      </fieldset>
    </details>
  );
}
