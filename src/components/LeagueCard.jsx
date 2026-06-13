import { Check, Shield, Gauge } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ApplicationModal } from "@/components/ApplicationModal";

export function LeagueCard({ league }) {
  return (
    <Card className="group relative flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-xl">
      {/* Glow superior con el color de la liga */}
      <div
        className="absolute inset-x-0 top-0 h-1"
        style={{ backgroundColor: league.accent }}
      />
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-20 blur-3xl transition-opacity group-hover:opacity-40"
        style={{ backgroundColor: league.accent }}
      />

      <CardHeader>
        <div className="flex items-center justify-between">
          <span
            className="rounded-full px-3 py-1 text-xs font-semibold"
            style={{
              color: league.accent,
              backgroundColor: `${league.accent}1a`,
            }}
          >
            {league.tier}
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <Gauge className="h-3.5 w-3.5" />
            GRL mín. <span className="font-bold text-foreground">{league.grl}</span>
          </span>
        </div>
        <CardTitle className="mt-3 text-2xl font-black uppercase tracking-tight">
          {league.name}
        </CardTitle>
        <CardDescription>{league.description}</CardDescription>
      </CardHeader>

      <CardContent className="flex-1 space-y-5">
        {/* Beneficios */}
        <div>
          <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Beneficios
          </h4>
          <ul className="space-y-2">
            {league.benefits.map((b) => (
              <li key={b} className="flex items-start gap-2 text-sm">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: league.accent }}
                />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Requisitos */}
        <div>
          <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Requisitos
          </h4>
          <ul className="space-y-2">
            {league.requirements.map((r) => (
              <li
                key={r}
                className="flex items-start gap-2 text-sm text-muted-foreground"
              >
                <Shield className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>

      <CardFooter>
        <ApplicationModal league={league} />
      </CardFooter>
    </Card>
  );
}
