export default function FeatureCard({ icon, title, description }) {
  return (
    <div className="card p-6">
      <div className="text-primary text-3xl mb-4">
        {icon}
      </div>

      <h3 className="font-display text-xl font-bold mb-2">
        {title}
      </h3>

      <p className="text-ink-muted">
        {description}
      </p>
    </div>
  );
}
