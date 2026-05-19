import { createFileRoute, Link } from "@tanstack/react-router";
import { useCart } from "@/store/cart";
import { taka } from "@/lib/format";
import { Trash2, ShoppingBag, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/cart")({ component: CartPage });

function CartPage() {
  const { items, remove, setQty, subtotal } = useCart();
  const sub = subtotal();
  const shipping = sub > 5000 || sub === 0 ? 0 : 120;
  const total = sub + shipping;

  return (
    <div className="container-px mx-auto max-w-[1440px] py-12 lg:py-20">
      <h1 className="font-display text-4xl lg:text-5xl font-bold mb-10">Shopping Cart</h1>
      {items.length === 0 ? (
        <div className="py-20 text-center">
          <ShoppingBag className="h-12 w-12 mx-auto text-muted-foreground/50" />
          <p className="mt-4 text-muted-foreground">Your cart is empty.</p>
          <Link to="/shop" className="mt-6 inline-block bg-brand text-white px-6 py-2.5 rounded-full text-sm">Start shopping</Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-4">
            {items.map((it) => (
              <div key={it.id + (it.size ?? "")} className="flex gap-4 p-4 rounded-2xl border bg-white">
                <img src={it.image} alt={it.name} className="h-24 w-24 rounded-xl object-cover bg-secondary" />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-medium truncate">{it.name}</h3>
                      <p className="text-xs text-muted-foreground mt-1">Size {it.size}</p>
                    </div>
                    <button onClick={() => remove(it.id, it.size)} className="text-muted-foreground hover:text-brand">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center border rounded-full text-sm">
                      <button onClick={() => setQty(it.id, it.qty - 1, it.size)} className="h-8 w-8">−</button>
                      <span className="w-8 text-center">{it.qty}</span>
                      <button onClick={() => setQty(it.id, it.qty + 1, it.size)} className="h-8 w-8">+</button>
                    </div>
                    <p className="font-semibold">{taka(it.price * it.qty)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="lg:col-span-1">
            <div className="rounded-2xl border bg-secondary/30 p-6 sticky top-28 space-y-4">
              <h3 className="font-display text-xl font-bold">Order Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span>Subtotal</span><span className="font-medium">{taka(sub)}</span></div>
                <div className="flex justify-between"><span>Shipping</span><span className="font-medium">{shipping === 0 ? "Free" : taka(shipping)}</span></div>
                <div className="border-t pt-3 mt-3 flex justify-between text-base"><span className="font-medium">Total</span><span className="font-display font-bold">{taka(total)}</span></div>
              </div>
              <Link to="/checkout" className="w-full bg-foreground hover:bg-brand text-background py-3 rounded-full font-medium flex items-center justify-center gap-2 transition-colors">
                Checkout <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/shop" className="block text-center text-sm text-muted-foreground hover:text-brand">Continue shopping</Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}