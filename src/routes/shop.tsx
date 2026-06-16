import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";

export const Route = createFileRoute("/shop")({
  component: Shop,
  head: () => ({ meta: [{ title: "Shop · Lumière" }, { name: "description", content: "Browse the full Lumière collection of rings, necklaces, earrings, and bracelets." }] }),
});

const cats = ["All", "Rings", "Necklaces", "Earrings", "Bracelets"] as const;
const sorts = ["Featured", "Price: Low → High", "Price: High → Low"] as const;

function Shop() {
  const [cat, setCat] = useState<(typeof cats)[number]>("All");
  const [sort, setSort] = useState<(typeof sorts)[number]>("Featured");

  const list = useMemo(() => {
    let l = cat === "All" ? products : products.filter((p) => p.category === cat);
    if (sort === "Price: Low → High") l = [...l].sort((a, b) => a.price - b.price);
    if (sort === "Price: High → Low") l = [...l].sort((a, b) => b.price - a.price);
    return l;
  }, [cat, sort]);

  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <header className="text-center mb-12 animate-fade-up">
        <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground">The Collection</span>
        <h1 className="font-display text-5xl md:text-6xl mt-2">Shop all pieces</h1>
        <p className="mt-3 text-muted-foreground max-w-xl mx-auto">Every piece is hand-finished in Florence and signed by its maker.</p>
      </header>

      <div className="flex items-center justify-between flex-wrap gap-4 mb-10 border-y py-4">
        <div className="flex flex-wrap gap-2">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-4 py-2 rounded-full text-sm tracking-wide transition ${
                cat === c ? "bg-foreground text-background" : "bg-secondary hover:bg-secondary/70"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as (typeof sorts)[number])}
          className="bg-transparent border border-border rounded-full px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-accent"
        >
          {sorts.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
        {list.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
      </div>
      {list.length === 0 && <p className="text-center text-muted-foreground py-20">No pieces match this filter.</p>}
    </div>
  );
}
