import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Check, Shield, Truck, RefreshCw } from "lucide-react";
import { useState } from "react";
import { getProduct, products } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { ProductCard } from "@/components/site/ProductCard";
import { toast } from "sonner";

export const Route = createFileRoute("/product/$id")({
  component: ProductPage,
  loader: ({ params }) => {
    const product = getProduct(params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }: { loaderData?: { product: { name: string; description: string } } }) => ({
    meta: [
      { title: `${loaderData?.product?.name ?? "Piece"} · Lumière` },
      { name: "description", content: loaderData?.product?.description ?? "" },
    ],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-6 py-32 text-center">
      <h1 className="font-display text-4xl">Piece not found</h1>
      <Link to="/shop" className="mt-6 inline-block underline">Back to shop</Link>
    </div>
  ),
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { add, setOpen } = useCart();
  const [qty, setQty] = useState(1);
  const related = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <Link to="/shop" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
        <ArrowLeft className="h-4 w-4" /> Back to shop
      </Link>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="relative rounded-3xl overflow-hidden bg-secondary aspect-square animate-fade-in">
          <img src={product.image} alt={product.name} className="h-full w-full object-cover animate-zoom-in" />
        </div>

        <div className="flex flex-col gap-6 animate-fade-up">
          <div>
            <span className="text-xs tracking-[0.4em] uppercase text-accent">{product.category}</span>
            <h1 className="font-display text-4xl md:text-5xl mt-2">{product.name}</h1>
            <p className="font-display text-3xl text-foreground mt-3">${product.price.toLocaleString()}</p>
          </div>
          <p className="text-muted-foreground leading-relaxed">{product.description}</p>

          <ul className="space-y-2">
            {product.details.map((d: string) => (
              <li key={d} className="flex items-center gap-2 text-sm">
                <Check className="h-4 w-4 text-accent" /> {d}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4 pt-2">
            <div className="inline-flex items-center border rounded-full">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="h-11 w-11 hover:bg-secondary rounded-l-full">−</button>
              <span className="w-10 text-center">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="h-11 w-11 hover:bg-secondary rounded-r-full">+</button>
            </div>
            <button
              onClick={() => {
                add(product.id, qty);
                toast.success(`${product.name} added to bag`);
                setOpen(true);
              }}
              className="flex-1 h-12 rounded-full bg-gold-gradient text-ink font-medium tracking-wide hover:shadow-gold transition"
            >
              Add to bag · ${(product.price * qty).toLocaleString()}
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-4 border-t">
            {[
              { I: Truck, t: "Free shipping" },
              { I: RefreshCw, t: "30-day returns" },
              { I: Shield, t: "Lifetime warranty" },
            ].map(({ I, t }) => (
              <div key={t} className="text-center">
                <I className="h-5 w-5 mx-auto text-accent" />
                <p className="text-xs mt-2 text-muted-foreground">{t}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24">
          <h2 className="font-display text-3xl md:text-4xl mb-10">You may also love</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </section>
      )}
    </div>
  );
}
