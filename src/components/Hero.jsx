import { Button } from "@/components/ui/button";

const GRL_OPTIONS = [
  { label: "126 o más", href: "#liga-1" },
  { label: "120 a 125", href: "#liga-3" },
];

export function Hero() {
  return (
    <section className="px-5 py-16 text-center md:py-28">
      <div className="mx-auto flex max-w-5xl flex-col items-center">
        <p className="text-sm font-semibold text-muted-foreground">LIGAS DE FC MOBILE</p>
        <h1 className="mt-5 font-display text-[2.75rem] font-bold leading-[1.05] md:text-7xl">
          Gana 10k joyas cada semana
        </h1>
        <p className="mt-5 max-w-2xl text-base text-muted-foreground md:text-lg">
          Entra a Los Exitosos, primera y segunda división. Elige tu liga según tu GRL.
        </p>
        <Button size="lg" asChild className="mt-5 w-full sm:w-auto">
          <a href="#ligas">Quiero entrar a la liga</a>
        </Button>

        <p className="mt-6 text-sm font-semibold">¿Qué GRL tienes? (mínimo 120)</p>
        <div className="mt-3 flex w-full max-w-sm gap-2">
          {GRL_OPTIONS.map((option) => (
            <a
              key={option.href}
              href={option.href}
              className="flex-1 rounded-full border border-border px-4 py-3 text-sm font-semibold transition-colors hover:bg-accent"
            >
              {option.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
