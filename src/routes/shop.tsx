import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { ChevronRight, SlidersHorizontal } from "lucide-react";

export const Route = createFileRoute("/shop")({
  component: ShopPage,
  validateSearch: (s: Record<string, unknown>) => ({
    q: typeof s.q === "string" ? s.q : undefined,
    sort: typeof s.sort === "string" ? s.sort : undefined,
  }),
});

const CATS = ["all", "men", "ladies", "kids", "accessories", "trolley"] as const;

function ShopPage() {
  const { q } = Route.useSearch();
  const [cat, setCat] = useState<(typeof CATS)[number]>("all");
  const [sort, setSort] = useState("featured");

  const list = useMemo(() => {
    let l = cat === "all" ? products : products.filter((p) => p.category === cat);
    if (q && q.trim()) {
      const t = q.trim().toLowerCase();
      l = l.filter((p) =>
        p.name.toLowerCase().includes(t) ||
        p.category.toLowerCase().includes(t) ||
        p.sku.toLowerCase().includes(t),
      );
    }
    if (sort === "price-asc") l = [...l].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") l = [...l].sort((a, b) => b.price - a.price);
    if (sort === "rating") l = [...l].sort((a, b) => b.rating - a.rating);
    return l;
  }, [cat, sort, q]);

  return (
    <div className="container-px mx-auto max-w-[1440px] py-10 lg:py-16">
      <nav className="flex items-center gap-1 text-xs text-muted-foreground mb-6">
        <Link to="/" className="hover:text-brand">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground">Shop</span>
      </nav>
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
        <div>
          <h1 className="font-display text-4xl lg:text-5xl font-bold">
            {q ? `Results for "${q}"` : "Shop All"}
          </h1>
          <p className="text-muted-foreground mt-2">{list.length} products</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {CATS.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-4 py-2 rounded-full text-sm font-medium capitalize transition-colors ${cat === c ? "bg-foreground text-background" : "bg-secondary hover:bg-secondary/80"}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between mb-6 text-sm">
        <button className="flex items-center gap-2 px-4 py-2 rounded-full border hover:bg-secondary">
          <SlidersHorizontal className="h-4 w-4" /> Filters
        </button>
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="px-4 py-2 rounded-full border bg-white">
          <option value="featured">Featured</option>
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {list.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
      </div>
    </div>
  );
}