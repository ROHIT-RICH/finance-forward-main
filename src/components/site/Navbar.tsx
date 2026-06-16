import { Link } from "@tanstack/react-router";
import { ShoppingBag, Menu, X, Search } from "lucide-react";
import * as React from "react";
import { useCart } from "@/lib/cart";

const links = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/collections", label: "Collections" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const { count, setOpen } = useCart();
  const [scrolled, setScrolled] = React.useState(false);
  const [mobile, setMobile] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-background/85 backdrop-blur-xl border-b border-border/60 py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 flex items-center justify-between gap-6">
        <Link to="/" className="group flex items-center gap-2">
          <span className="h-9 w-9 rounded-full bg-gold-gradient flex items-center justify-center text-ink font-display text-lg shadow-gold transition-transform group-hover:rotate-12">L</span>
          <span className="font-display text-2xl tracking-wide">Lumière</span>
        </Link>

        <nav className="hidden md:flex items-center gap-9">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm tracking-wide text-foreground/80 hover:text-foreground relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-accent after:transition-all hover:after:w-full"
              activeProps={{ className: "text-foreground after:w-full" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-secondary transition" aria-label="Search">
            <Search className="h-4 w-4" />
          </button>
          <button
            onClick={() => setOpen(true)}
            className="relative h-10 w-10 inline-flex items-center justify-center rounded-full hover:bg-secondary transition"
            aria-label="Open cart"
          >
            <ShoppingBag className="h-4 w-4" />
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 h-5 min-w-5 px-1 rounded-full bg-gold-gradient text-ink text-[10px] font-medium flex items-center justify-center shadow-gold animate-fade-in">
                {count}
              </span>
            )}
          </button>
          <button
            onClick={() => setMobile((m) => !m)}
            className="md:hidden h-10 w-10 inline-flex items-center justify-center rounded-full hover:bg-secondary"
            aria-label="Menu"
          >
            {mobile ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobile && (
        <div className="md:hidden mx-6 mt-3 rounded-2xl border border-border bg-card/95 backdrop-blur p-4 animate-fade-up shadow-soft">
          <nav className="flex flex-col gap-2">
            {links.map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setMobile(false)} className="px-3 py-2 rounded-lg text-sm hover:bg-secondary">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
