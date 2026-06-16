import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { products } from "@/lib/products";

export const Route = createFileRoute("/collections")({
  component: Collections,
  head: () => ({ meta: [{ title: "Collections · Lumière" }, { name: "description", content: "Discover the seasonal collections of Lumière fine jewellery." }] }),
});

const collections = [
  {
    title: "Aurora",
    tag: "Bridal · 2026",
    blurb: "A capsule of solitaires and eternity bands built around our signature halo setting.",
    img: 0,
  },
  {
    title: "Soleil",
    tag: "Everyday Gold",
    blurb: "Featherlight chains, demi-fine earrings and stacking rings made to never come off.",
    img: 2,
  },
  {
    title: "Empress",
    tag: "Statement",
    blurb: "Bold coloured stones, sculpted gold cuffs, and one-of-a-kind cocktail rings.",
    img: 1,
  },
  {
    title: "Muse",
    tag: "Pearl Series",
    blurb: "South Sea pearls reframed in modern silhouettes for the next generation.",
    img: 4,
  },
];

function Collections() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <header className="text-center mb-16 animate-fade-up">
        <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground">Le Catalogue</span>
        <h1 className="font-display text-5xl md:text-6xl mt-2">Collections</h1>
        <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
          Four worlds, one obsession with craft. Each capsule is sketched, sculpted, and signed in our Florentine atelier.
        </p>
      </header>

      <div className="space-y-24">
        {collections.map((c, i) => {
          const product = products[c.img];
          const reverse = i % 2 === 1;
          return (
            <article
              key={c.title}
              className={`grid md:grid-cols-2 gap-10 items-center animate-fade-up ${reverse ? "md:[&>*:first-child]:order-2" : ""}`}
            >
              <div className="relative overflow-hidden rounded-3xl group aspect-[4/5]">
                <img src={product.image} alt={c.title} className="h-full w-full object-cover transition-transform duration-[1500ms] group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-tr from-black/30 to-transparent" />
                <span className="absolute top-5 left-5 text-xs tracking-[0.3em] uppercase text-cream bg-black/30 backdrop-blur px-3 py-1.5 rounded-full">{c.tag}</span>
              </div>
              <div className="space-y-5">
                <span className="text-xs tracking-[0.4em] uppercase text-accent">Chapter 0{i + 1}</span>
                <h2 className="font-display text-5xl md:text-6xl">{c.title}</h2>
                <p className="text-muted-foreground leading-relaxed max-w-md">{c.blurb}</p>
                <Link to="/shop" className="inline-flex items-center gap-2 text-sm border-b border-foreground pb-1 hover:gap-3 transition-all">
                  Discover collection <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
