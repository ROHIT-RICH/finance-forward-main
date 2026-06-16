import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, Gem, Award, Truck } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import editorialImg from "@/assets/editorial.jpg";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "Lumière — Heirloom Fine Jewellery" },
      { name: "description", content: "Hand-finished fine jewellery from Florence. Designed to be worn forever." },
    ],
  }),
});

function Home() {
  const featured = products.slice(0, 4);
  const marquee = ["Free worldwide shipping", "Lifetime warranty", "Ethically sourced gold", "Hand-finished in Florence"];

  return (
    <div>
      {/* HERO */}
      <section className="relative h-[92vh] min-h-[640px] -mt-20 overflow-hidden">
        <img src={heroImg} alt="Diamond necklace on model" className="absolute inset-0 h-full w-full object-cover animate-zoom-in" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/70" />
        <div className="relative h-full mx-auto max-w-7xl px-6 flex flex-col justify-end pb-24">
          <span className="inline-flex items-center gap-2 text-cream/90 text-xs tracking-[0.4em] uppercase animate-fade-down">
            <Sparkles className="h-3.5 w-3.5 text-accent" /> Winter Collection · 2026
          </span>
          <h1 className="mt-4 font-display text-5xl sm:text-7xl md:text-8xl text-cream max-w-4xl leading-[0.95] animate-fade-up">
            Worn once.
            <br />
            <span className="shimmer-text">Treasured forever.</span>
          </h1>
          <p className="mt-6 max-w-xl text-cream/80 text-lg animate-fade-up" style={{ animationDelay: "200ms" }}>
            Hand-finished fine jewellery from our Florentine atelier — ethically sourced, sculpted by hand,
            and made to outlive trends.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 animate-fade-up" style={{ animationDelay: "350ms" }}>
            <Link to="/shop" className="group inline-flex items-center gap-2 rounded-full bg-gold-gradient text-ink px-7 py-3.5 text-sm font-medium tracking-wide hover:shadow-gold transition">
              Shop Collection
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link to="/collections" className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur border border-white/30 text-cream px-7 py-3.5 text-sm tracking-wide hover:bg-white/20 transition">
              Explore the Story
            </Link>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="bg-foreground text-background py-5 overflow-hidden">
        <div className="flex gap-16 whitespace-nowrap animate-marquee">
          {[...marquee, ...marquee, ...marquee].map((m, i) => (
            <span key={i} className="inline-flex items-center gap-3 text-sm tracking-[0.3em] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-accent" /> {m}
            </span>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
          <div>
            <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground">Atelier favourites</span>
            <h2 className="font-display text-4xl md:text-5xl mt-2">Pieces of the season</h2>
          </div>
          <Link to="/shop" className="group inline-flex items-center gap-2 text-sm border-b border-foreground pb-1 hover:gap-3 transition-all">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {featured.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* EDITORIAL SPLIT */}
      <section className="mx-auto max-w-7xl px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div className="relative overflow-hidden rounded-3xl group">
          <img src={editorialImg} alt="Editorial" className="w-full h-[640px] object-cover transition-transform duration-1000 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-transparent" />
        </div>
        <div className="space-y-6">
          <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground">The Maison</span>
          <h2 className="font-display text-4xl md:text-5xl leading-tight">
            Three generations.
            <br />
            <span className="text-gold">One obsession.</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Since 1968, the Bellini family has cast every Lumière piece by hand in the same Florentine atelier.
            We work with recycled 18k gold and conflict-free stones, and we sign every piece — because a heirloom
            should know exactly where it came from.
          </p>
          <ul className="grid grid-cols-2 gap-4 pt-2">
            {[
              { I: Gem, t: "Ethical materials" },
              { I: Award, t: "Lifetime warranty" },
              { I: Truck, t: "Free shipping" },
              { I: Sparkles, t: "Free engraving" },
            ].map(({ I, t }) => (
              <li key={t} className="flex items-center gap-3 p-4 rounded-xl border bg-card hover-lift">
                <I className="h-5 w-5 text-accent" />
                <span className="text-sm">{t}</span>
              </li>
            ))}
          </ul>
          <Link to="/about" className="inline-flex items-center gap-2 text-sm border-b border-foreground pb-1 hover:gap-3 transition-all">
            Our story <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="font-display text-4xl md:text-5xl text-center mb-12">Shop by silhouette</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {(["Rings", "Necklaces", "Earrings", "Bracelets"] as const).map((cat, i) => {
            const sample = products.find((p) => p.category === cat)!;
            return (
              <Link
                key={cat}
                to="/shop"
                className="group relative aspect-[3/4] overflow-hidden rounded-2xl animate-fade-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <img src={sample.image} alt={cat} className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-display text-2xl text-cream">{cat}</p>
                  <span className="text-xs text-cream/80 tracking-[0.3em] uppercase inline-flex items-center gap-1 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    Shop <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="relative overflow-hidden rounded-3xl bg-ink-gradient p-12 md:p-20 text-center text-primary-foreground">
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gold-gradient blur-3xl opacity-30 animate-float" />
          <div className="absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-rose blur-3xl opacity-20 animate-float" style={{ animationDelay: "2s" }} />
          <span className="relative text-xs tracking-[0.4em] uppercase text-accent">Le Carnet</span>
          <h2 className="relative font-display text-4xl md:text-5xl mt-3">Be the first to see new arrivals</h2>
          <p className="relative mt-3 text-primary-foreground/70 max-w-xl mx-auto">
            Private previews, atelier stories, and 10% off your first piece.
          </p>
          <form onSubmit={(e) => e.preventDefault()} className="relative mt-8 max-w-md mx-auto flex gap-2 p-1.5 rounded-full border border-white/15 bg-white/5 backdrop-blur">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 bg-transparent px-5 text-sm outline-none placeholder:text-primary-foreground/40"
            />
            <button className="rounded-full bg-gold-gradient text-ink px-6 py-2.5 text-sm font-medium hover:shadow-gold transition">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
