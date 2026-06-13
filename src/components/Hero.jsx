import { Trophy, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Fondo decorativo */}
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="absolute -top-40 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />

      <div className="relative mx-auto flex max-w-5xl flex-col items-center px-6 py-24 text-center sm:py-32">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-4 py-1.5 text-xs font-medium text-muted-foreground">
          <Trophy className="h-3.5 w-3.5 text-primary" />
          Liga de Markilocuras · FC Mobile
        </span>

        <h1 className="mt-6 text-4xl font-black uppercase tracking-tight sm:text-6xl lg:text-7xl">
          Reclutamiento{" "}
          <span className="bg-gradient-to-r from-primary to-emerald-300 bg-clip-text text-transparent">
            de Liga
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg">
          Únete al competitivo más exigente de FC Mobile. Demuestra tu nivel,
          escala posiciones y conviértete en parte de la comunidad
          <span className="font-semibold text-foreground"> MARKILOCURAS</span>.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <Button size="lg" asChild>
            <a href="#ligas">
              Ver ligas disponibles
              <ChevronDown className="h-4 w-4" />
            </a>
          </Button>
          <span className="text-sm text-muted-foreground">
            3 ligas · cupos limitados
          </span>
        </div>
      </div>
    </section>
  );
}
