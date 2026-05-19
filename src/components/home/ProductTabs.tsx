import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { SectionHeader } from "@/components/SectionHeader";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

const cats = [
  { id: "men", label: "Men" },
  { id: "ladies", label: "Ladies" },
  { id: "kids", label: "Kids" },
  { id: "accessories", label: "Accessories" },
  { id: "trolley", label: "Trolley" },
] as const;

export function ProductTabs() {
  return (
    <section className="container-px mx-auto max-w-[1440px] py-12 lg:py-20">
      <SectionHeader title="Curated for You" eyebrow="Bestsellers" subtitle="Browse our most-loved silhouettes across every category." />
      <Tabs defaultValue="men" className="w-full">
        <TabsList className="mx-auto mb-10 h-auto p-1 bg-secondary rounded-full flex flex-wrap justify-center">
          {cats.map((c) => (
            <TabsTrigger
              key={c.id}
              value={c.id}
              className="rounded-full px-5 py-2 text-sm data-[state=active]:bg-foreground data-[state=active]:text-background"
            >
              {c.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {cats.map((c) => {
          const items = products.filter((p) => p.category === c.id).slice(0, 4);
          const display = items.length ? items : products.slice(0, 4);
          return (
            <TabsContent key={c.id} value={c.id} className="mt-0">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                {display.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </div>
              <div className="mt-10 flex justify-center">
                <Link
                  to="/category/$slug"
                  params={{ slug: c.id }}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-foreground/15 text-sm font-medium text-foreground hover:bg-foreground hover:text-background transition-colors group"
                >
                  View More
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </TabsContent>
          );
        })}
      </Tabs>
    </section>
  );
}