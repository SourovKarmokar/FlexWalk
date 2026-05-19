import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { productBySlug, products } from "@/data/products";
import { taka } from "@/lib/format";
import { useCart } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";
import { ProductCard } from "@/components/product/ProductCard";
import { ChevronRight, Heart, ShoppingBag, Star, Truck, Shield, RefreshCcw } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/product/$slug")({
  component: ProductPage,
  loader: ({ params }) => {
    const p = productBySlug(params.slug);
    if (!p) throw notFound();
    return p;
  },
});

function ProductPage() {
  const product = Route.useLoaderData();
  const [size, setSize] = useState<number>(product.sizes[2]);
  const [color, setColor] = useState<string>(product.colors[0]);
  const [qty, setQty] = useState(1);
  const add = useCart((s) => s.add);
  const wish = useWishlist();
  const liked = wish.ids.includes(product.id);
  const navigate = useNavigate();

  const addToCart = () => {
    add({ id: product.id, name: product.name, price: product.price, image: product.image, size, color, qty });
  };
  const orderNow = () => {
    addToCart();
    navigate({ to: "/checkout" });
  };

  const related = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4);
  const fillRelated = related.length ? related : products.slice(0, 4);

  return (
    <div className="container-px mx-auto max-w-[1440px] py-10 lg:py-16">
      <nav className="flex items-center gap-1 text-xs text-muted-foreground mb-6">
        <Link to="/" className="hover:text-brand">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <Link to="/shop" className="hover:text-brand">Shop</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground line-clamp-1">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
        <div className="grid grid-cols-5 gap-3">
          <div className="hidden lg:flex col-span-1 flex-col gap-3">
            {[product.image, product.altImage, product.image, product.altImage].map((src, i) => (
              <div key={i} className="aspect-square rounded-xl overflow-hidden bg-secondary cursor-pointer hover:ring-2 hover:ring-brand">
                <img src={src} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
          <div className="col-span-5 lg:col-span-4 aspect-square rounded-2xl overflow-hidden bg-secondary">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <p className="text-xs uppercase tracking-widest text-brand font-semibold">FlexWalk · {product.sku}</p>
            <h1 className="font-display text-3xl lg:text-4xl font-bold mt-2">{product.name}</h1>
            <div className="flex items-center gap-3 mt-3">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < Math.round(product.rating) ? "fill-amber-400 text-amber-400" : "text-muted-foreground/30"}`} />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">{product.rating.toFixed(1)} ({product.reviews} reviews)</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-medium">In stock</span>
            </div>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="font-display text-3xl font-bold">{taka(product.price)}</span>
            {product.oldPrice && (
              <>
                <span className="text-muted-foreground line-through">{taka(product.oldPrice)}</span>
                <span className="text-brand text-sm font-semibold">Save {taka(product.oldPrice - product.price)}</span>
              </>
            )}
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>

          <div>
            <p className="text-sm font-medium mb-2">Color</p>
            <div className="flex gap-2">
              {product.colors.map((c: string) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  style={{ background: c }}
                  className={`h-8 w-8 rounded-full border-2 ${color === c ? "ring-2 ring-offset-2 ring-foreground" : "border-border"}`}
                />
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium">Size</p>
              <button className="text-xs text-brand hover:underline">Size guide</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s: number) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`h-11 w-11 rounded-lg border text-sm font-medium ${size === s ? "bg-foreground text-background border-foreground" : "hover:border-foreground"}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <button
              onClick={orderNow}
              className="w-full bg-brand hover:opacity-90 text-white py-4 rounded-full font-semibold text-base flex items-center justify-center gap-2 transition-opacity shadow-soft"
            >
              <ShoppingBag className="h-5 w-5" /> Order Now
            </button>
            <div className="flex items-center gap-3">
              <div className="flex items-center border rounded-full">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="h-11 w-11 hover:bg-secondary rounded-l-full">−</button>
                <span className="w-10 text-center font-medium">{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} className="h-11 w-11 hover:bg-secondary rounded-r-full">+</button>
              </div>
              <button
                onClick={() => {
                  addToCart();
                  toast.success(`${product.name} added to cart`);
                }}
                className="flex-1 border-2 border-foreground hover:bg-foreground hover:text-background py-2.5 rounded-full font-medium text-sm transition-colors"
              >
                Add to Cart
              </button>
              <button
                onClick={() => wish.toggle(product.id)}
                className={`h-12 w-12 rounded-full border grid place-items-center hover:border-brand hover:text-brand transition-colors ${liked ? "bg-brand text-white border-brand" : ""}`}
              >
                <Heart className={`h-5 w-5 ${liked ? "fill-current" : ""}`} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-4 border-t">
            {[
              { icon: Truck, label: "Free shipping over ৳5,000" },
              { icon: RefreshCcw, label: "30-day easy returns" },
              { icon: Shield, label: "2-year craft warranty" },
            ].map((i) => (
              <div key={i.label} className="flex items-start gap-2 text-xs text-muted-foreground">
                <i.icon className="h-4 w-4 mt-0.5 text-brand shrink-0" />
                <span>{i.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="mt-24">
        <h2 className="font-display text-2xl lg:text-3xl font-bold mb-8">You may also like</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {fillRelated.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      </section>
    </div>
  );
}