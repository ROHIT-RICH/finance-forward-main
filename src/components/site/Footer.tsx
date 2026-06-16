import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-ink-gradient text-primary-foreground mt-24">
      <div className="mx-auto max-w-7xl px-6 py-20 grid gap-12 md:grid-cols-4">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="h-9 w-9 rounded-full bg-gold-gradient flex items-center justify-center text-ink font-display">L</span>
            <span className="font-display text-2xl">Lumière</span>
          </div>
          <p className="text-sm text-primary-foreground/60 leading-relaxed">
            Heirloom jewellery, hand-finished in our Florentine atelier since 1968.
          </p>
          <div className="flex gap-3 pt-2">
            {[Instagram, Facebook, Twitter].map((I, i) => (
              <a key={i} href="#" className="h-9 w-9 rounded-full border border-white/15 inline-flex items-center justify-center hover:bg-white/10 transition">
                <I className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {[
          { title: "Shop", items: [["All", "/shop"], ["Rings", "/shop"], ["Necklaces", "/shop"], ["Earrings", "/shop"]] },
          { title: "Maison", items: [["About", "/about"], ["Atelier", "/about"], ["Journal", "/collections"], ["Sustainability", "/about"]] },
          { title: "Care", items: [["Contact", "/contact"], ["Shipping", "/contact"], ["Returns", "/contact"], ["Warranty", "/contact"]] },
        ].map((col) => (
          <div key={col.title}>
            <h4 className="font-display text-lg mb-4 text-accent">{col.title}</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              {col.items.map(([label, to]) => (
                <li key={label}>
                  <Link to={to} className="hover:text-accent transition">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-primary-foreground/50">
          <p>© {new Date().getFullYear()} Lumière Maison. All rights reserved.</p>
          <p>Crafted with love · Florence · Paris · New York</p>
        </div>
      </div>
    </footer>
  );
}
