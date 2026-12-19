export default function FeatureCard({ number, title, description }) {
  return (
    <article className="rounded-xl border border-line bg-canvas p-7">
      <div
        className="mb-5 flex size-12 items-center justify-center rounded-lg bg-primary font-display text-xl font-bold text-on-primary"
        aria-hidden="true"
      >
        {number}
      </div>
      <h3 className="mb-3 font-display text-xl font-bold">{title}</h3>
      <p className="text-ink-muted">{description}</p>
    </article>
  );
}
