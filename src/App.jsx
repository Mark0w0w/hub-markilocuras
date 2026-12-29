import { Button } from "@/components/ui/button";
import { Hero } from "@/components/Hero";
import { InfoCard } from "@/components/InfoCard";
import { LeagueGrid } from "@/components/LeagueGrid";
import { Section } from "@/components/Section";
import { SocialLinks } from "@/components/SocialLinks";
import { ThemeToggle } from "@/components/ThemeToggle";

const REASONS = [
  { title: "10k joyas", description: "Cada semana en las ligas consolidadas." },
  { title: "CAMPEON FC", description: "El nivel de liga que jugamos en la primera y segunda división." },
  { title: "Nivel 100", description: "La meta al final de cada temporada." },
];

const STEPS = [
  { title: "1. Elige", description: "Escoge la liga que va con tu GRL." },
  { title: "2. Completa", description: "Escribe tu nombre de FC, UID y GRL." },
  { title: "3. Envía", description: "El mensaje se arma solo y lo mandas por WhatsApp." },
];

function Cards({ items }) {
  return (
    <div className="grid gap-3 md:grid-cols-3 md:gap-6">
      {items.map((item) => (
        <InfoCard key={item.title} {...item} />
      ))}
    </div>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="flex items-center justify-between px-5 py-4">
        <span className="font-display text-2xl font-bold">MARKILOCURAS</span>
        <ThemeToggle />
      </header>

      <main>
        <Hero />
        <Section title="Por qué unirte" alternate>
          <Cards items={REASONS} />
        </Section>
        <LeagueGrid />
        <Section title="Cómo postular" alternate>
          <Cards items={STEPS} />
        </Section>
      </main>

      {/* Cierre con los colores invertidos; el padding extra deja sitio a la barra fija */}
      <footer className="flex flex-col items-center gap-5 bg-foreground px-5 pb-32 pt-16 text-center text-background sm:pb-16">
        <h2 className="font-display text-3xl font-bold md:text-5xl">¿Listo para competir?</h2>
        <Button size="lg" asChild className="w-full sm:w-auto">
          <a href="#ligas">Quiero entrar a la liga</a>
        </Button>
        <SocialLinks />
        <p className="text-sm opacity-70">© {new Date().getFullYear()} MARKILOCURAS</p>
      </footer>

      {/* Barra fija solo en celular */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:hidden">
        <Button size="lg" asChild className="w-full">
          <a href="#ligas">Quiero entrar a la liga</a>
        </Button>
      </div>
    </div>
  );
}

export default App;
