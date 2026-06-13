import { LEAGUES } from "@/data/leagues";
import { LeagueCard } from "@/components/LeagueCard";

export function LeagueGrid() {
  return (
    <section id="ligas" className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">
          Elige tu liga
        </h2>
        <p className="mt-3 text-muted-foreground">
          Cada liga tiene su nivel, sus beneficios y sus requisitos de GRL.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {LEAGUES.map((league) => (
          <LeagueCard key={league.id} league={league} />
        ))}
      </div>
    </section>
  );
}
