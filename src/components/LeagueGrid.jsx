import { LEAGUES } from "@/data/leagues";
import { LeagueCard } from "@/components/LeagueCard";
import { Section } from "@/components/Section";

export function LeagueGrid() {
  return (
    <Section id="ligas" title="Elige tu liga">
      <div className="grid gap-3 md:grid-cols-2 md:gap-6">
        {LEAGUES.map((league) => (
          <LeagueCard key={league.id} league={league} />
        ))}
      </div>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        Para todas: WhatsApp, disponibilidad diaria y hacer puntos de liga.
      </p>
    </Section>
  );
}
