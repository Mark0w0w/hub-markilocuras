export function InfoCard({ title, description }) {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <h3 className="font-display text-2xl font-bold">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
