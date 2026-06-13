import { Gamepad2 } from "lucide-react";
import { Hero } from "@/components/Hero";
import { LeagueGrid } from "@/components/LeagueGrid";
import { SocialLinks } from "@/components/SocialLinks";

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Gamepad2 className="h-5 w-5" />
            </span>
            <span className="text-lg font-black uppercase tracking-tight">
              Marki<span className="text-primary">locuras</span>
            </span>
          </div>
          <a
            href="#ligas"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Ligas
          </a>
        </div>
      </header>

      <main>
        <Hero />
        <LeagueGrid />
      </main>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-10">
          {/* Redes oficiales */}
          <div className="flex flex-col items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Síguenos en mis canales oficiales
            </span>
            <SocialLinks />
          </div>

          <div className="h-px w-full max-w-xs bg-border" />

          <div className="flex flex-col items-center justify-between gap-2 text-sm text-muted-foreground sm:w-full sm:flex-row">
            <span>
              © {new Date().getFullYear()} MARKILOCURAS · Liga de FC Mobile
            </span>
            <span>Construido para la comunidad competitiva.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
