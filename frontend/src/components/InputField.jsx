import Icon from "./Icon";

export default function InputField({ id, label, as: Tag = "input", error, hint, className = "", children, ...props }) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  const shared = {
    id,
    name: props.name ?? id,
    className: `field ${className}`.trim(),
    "aria-invalid": error ? "true" : undefined,
    "aria-describedby": describedBy,
    ...props,
  };

  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      {Tag === "input" ? <Tag {...shared} /> : <Tag {...shared}>{children}</Tag>}
      {hint && (
        <p id={hintId} className="field-hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="field-error" role="alert">
          <Icon name="triangle-alert" className="size-5" />
          {error}
        </p>
      )}
    </div>
  );
}
