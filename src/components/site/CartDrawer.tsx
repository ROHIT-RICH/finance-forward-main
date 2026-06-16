import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";
import { Link } from "@tanstack/react-router";

export function CartDrawer() {
  const { open, setOpen, detailed, setQty, remove, subtotal, clear } = useCart();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent className="w-full sm:max-w-md flex flex-col gap-0 p-0">
        <SheetHeader className="px-6 py-5 border-b">
          <SheetTitle className="font-display text-2xl">Your Bag</SheetTitle>
        </SheetHeader>

        {detailed.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center px-8 gap-4">
            <div className="h-16 w-16 rounded-full bg-secondary flex items-center justify-center">
              <ShoppingBag className="h-6 w-6 text-muted-foreground" />
            </div>
            <div>
              <p className="font-display text-xl">Your bag is empty</p>
              <p className="text-sm text-muted-foreground mt-1">Add a piece to begin your story.</p>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="mt-2 px-6 py-3 rounded-full bg-foreground text-background text-sm tracking-wide hover:opacity-90"
            >
              Continue shopping
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {detailed.map(({ product, qty }) => (
                <div key={product.id} className="flex gap-4 group animate-fade-up">
                  <Link to="/product/$id" params={{ id: product.id }} onClick={() => setOpen(false)} className="shrink-0">
                    <img src={product.image} alt={product.name} className="h-24 w-24 object-cover rounded-lg" />
                  </Link>
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-display text-base leading-tight">{product.name}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{product.category}</p>
                      </div>
                      <button onClick={() => remove(product.id)} className="text-muted-foreground hover:text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="inline-flex items-center border rounded-full">
                        <button onClick={() => setQty(product.id, qty - 1)} className="h-7 w-7 inline-flex items-center justify-center hover:bg-secondary rounded-l-full">
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center text-sm">{qty}</span>
                        <button onClick={() => setQty(product.id, qty + 1)} className="h-7 w-7 inline-flex items-center justify-center hover:bg-secondary rounded-r-full">
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <p className="text-sm font-medium">${(product.price * qty).toLocaleString()}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t px-6 py-5 space-y-4 bg-secondary/40">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Subtotal</span>
                <span className="font-display text-2xl">${subtotal.toLocaleString()}</span>
              </div>
              <p className="text-xs text-muted-foreground">Shipping and taxes calculated at checkout.</p>
              <button className="w-full py-3.5 rounded-full bg-gold-gradient text-ink font-medium tracking-wide hover:shadow-gold transition">
                Checkout · ${subtotal.toLocaleString()}
              </button>
              <button onClick={clear} className="w-full text-xs text-muted-foreground hover:text-foreground">
                Clear bag
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
