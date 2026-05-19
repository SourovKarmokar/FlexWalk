import { createFileRoute, Link } from "@tanstack/react-router";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { ChevronRight } from "lucide-react";

export const Route = createFileRoute("/category/$slug")({ component: CategoryPage });

function CategoryPage() {
  const { slug } = Route.useParams();
  const list = products.filter((p) => p.category === slug);
  const title = slug.charAt(0).toUpperCase() + slug.slice(1);

  return (
    <div className="container-px mx-auto max-w-[1440px] py-10 lg:py-16">
      <nav className="flex items-center gap-1 text-xs text-muted-foreground mb-6">
        <Link to="/" className="hover:text-brand">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <Link to="/shop" className="hover:text-brand">Shop</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground capitalize">{slug}</span>
      </nav>
      <h1 className="font-display text-4xl lg:text-5xl font-bold mb-2">{title} Collection</h1>
      <p className="text-muted-foreground mb-10">{list.length} products • hand-finished in Dhaka</p>
      {list.length === 0 ? (
        <div className="py-20 text-center text-muted-foreground">
          <p>No products yet in this collection. Check back soon.</p>
          <Link to="/shop" className="mt-6 inline-block bg-brand text-white px-6 py-2.5 rounded-full text-sm">Browse all</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {list.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      )}
    </div>
  );
}