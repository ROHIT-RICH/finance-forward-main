import { createFileRoute } from "@tanstack/react-router";
import editorial from "@/assets/editorial.jpg";
import hero from "@/assets/hero.jpg";

export const Route = createFileRoute("/about")({
  component: About,
  head: () => ({ meta: [{ title: "About · Lumière" }, { name: "description", content: "The story behind Lumière — three generations of Florentine goldsmiths." }] }),
});

function About() {
  return (
    <div>
      <section className="relative h-[60vh] min-h-[420px] -mt-20 overflow-hidden">
        <img src={hero} alt="" className="absolute inset-0 h-full w-full object-cover animate-zoom-in" />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
          <span className="text-xs tracking-[0.4em] uppercase text-accent animate-fade-down">Maison Lumière · Since 1968</span>
          <h1 className="font-display text-5xl md:text-7xl text-cream mt-4 max-w-3xl animate-fade-up">A family of goldsmiths.</h1>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-24 space-y-8 text-lg leading-relaxed text-foreground/85">
        <p className="font-display text-3xl md:text-4xl leading-snug text-foreground">
          We believe a piece of jewellery should outlive the moment it was made for — and the person who first wore it.
        </p>
        <p>
          Lumière began in 1968 when Giancarlo Bellini opened a one-bench atelier on Via dei Servi in Florence.
          Three generations later, every Lumière piece is still cast, set, and polished by hand in that same workshop,
          now run by his granddaughter Elena.
        </p>
        <p>
          We work exclusively with recycled 18k gold and traceable, conflict-free stones. We design slowly,
          produce in small batches, and sign every piece. Nothing leaves our workshop without Elena's final inspection.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24 grid md:grid-cols-3 gap-6">
        {[
          { n: "57", l: "Years of craft" },
          { n: "3", l: "Generations of goldsmiths" },
          { n: "100%", l: "Recycled gold" },
        ].map((s) => (
          <div key={s.l} className="rounded-3xl bg-secondary/70 p-10 text-center hover-lift">
            <p className="font-display text-6xl text-gold">{s.n}</p>
            <p className="mt-3 text-sm tracking-[0.3em] uppercase text-muted-foreground">{s.l}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24 grid md:grid-cols-2 gap-12 items-center">
        <img src={editorial} alt="Atelier" className="rounded-3xl w-full h-[560px] object-cover" />
        <div className="space-y-6">
          <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground">The Atelier</span>
          <h2 className="font-display text-4xl md:text-5xl">Slow, by design.</h2>
          <p className="text-muted-foreground leading-relaxed">
            A single ring passes through seven pairs of hands before it reaches you. We don't rush — because the best
            jewellery isn't manufactured, it's made.
          </p>
        </div>
      </section>
    </div>
  );
}
