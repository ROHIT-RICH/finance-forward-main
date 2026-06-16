import { Link } from "@tanstack/react-router";
import type { Product } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { Plus } from "lucide-react";
import { toast } from "sonner";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { add, setOpen } = useCart();
  return (
    <div
      className="group relative animate-fade-up"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <Link to="/product/$id" params={{ id: product.id }} className="block overflow-hidden rounded-2xl bg-secondary aspect-square relative">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <button
          onClick={(e) => {
            e.preventDefault();
            add(product.id);
            toast.success(`${product.name} added`, { description: "Open your bag to checkout." });
            setOpen(true);
          }}
          className="absolute bottom-4 right-4 h-11 w-11 rounded-full bg-background text-foreground shadow-soft flex items-center justify-center translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 hover:bg-gold-gradient hover:text-ink"
          aria-label="Add to bag"
        >
          <Plus className="h-4 w-4" />
        </button>
      </Link>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <Link to="/product/$id" params={{ id: product.id }} className="font-display text-lg leading-tight hover:text-accent transition">
            {product.name}
          </Link>
          <p className="text-xs text-muted-foreground mt-0.5 uppercase tracking-wider">{product.category}</p>
        </div>
        <p className="font-medium whitespace-nowrap">${product.price.toLocaleString()}</p>
      </div>
    </div>
  );
}
