import { cn } from "@/lib/utils";

export function Section({ id, title, alternate = false, children }) {
  return (
    <section id={id} className={cn("scroll-mt-4 px-5 py-16 md:py-28", alternate && "bg-alternate")}>
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-6 text-center font-display text-3xl font-bold md:text-5xl">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
