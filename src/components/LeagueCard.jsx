import { ApplicationModal } from "@/components/ApplicationModal";

export function LeagueCard({ league }) {
  return (
    <article
      id={league.id}
      className="flex scroll-mt-4 flex-col rounded-xl border border-border bg-card p-6"
    >
      <h3 className="font-display text-2xl font-bold">{league.name}</h3>
      <p className="mt-3 text-sm font-semibold">GRL mínimo {league.grl}</p>
      <p className="mb-4 mt-3 flex-1 text-sm text-muted-foreground">{league.summary}</p>
      <ApplicationModal league={league} />
    </article>
  );
}
