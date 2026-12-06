export default function Switch({ name, label, checked, onChange }) {
  return (
    <label className="option justify-between">
      {label}
      <input type="checkbox" role="switch" name={name} className="peer sr-only" checked={checked} onChange={onChange} />
      <span className="switch" aria-hidden="true" />
    </label>
  );
}
