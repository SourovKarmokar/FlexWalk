import { createFileRoute, Link } from "@tanstack/react-router";
import { useWishlist } from "@/store/wishlist";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { Heart } from "lucide-react";

export const Route = createFileRoute("/wishlist")({ component: WishlistPage });

function WishlistPage() {
  const ids = useWishlist((s) => s.ids);
  const items = products.filter((p) => ids.includes(p.id));

  return (
    <div className="container-px mx-auto max-w-[1440px] py-12 lg:py-20">
      <h1 className="font-display text-4xl lg:text-5xl font-bold mb-3">Wishlist</h1>
      <p className="text-muted-foreground mb-10">{items.length} saved item{items.length !== 1 && "s"}</p>
      {items.length === 0 ? (
        <div className="py-20 text-center">
          <Heart className="h-12 w-12 mx-auto text-muted-foreground/50" />
          <p className="mt-4 text-muted-foreground">Your wishlist is empty.</p>
          <Link to="/shop" className="mt-6 inline-block bg-brand text-white px-6 py-2.5 rounded-full text-sm">Discover products</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {items.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      )}
    </div>
  );
}