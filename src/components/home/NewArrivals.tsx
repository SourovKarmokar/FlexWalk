import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { ArrowRight } from "lucide-react";

export function NewArrivals() {
  const items = products.filter((p) => p.tag === "new").slice(0, 4);
  const display = items.length ? items : products.slice(0, 4);

  return (
    <section className="container-px mx-auto max-w-[1440px] pt-4 pb-12 lg:pt-6 lg:pb-20">
      <div className="flex items-end justify-between gap-4 flex-wrap mb-8 lg:mb-12">
        <div>
          <p className="text-[11px] uppercase tracking-[0.25em] text-brand font-semibold mb-3">
            ✦ Just In
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
            New Arrivals
          </h2>
          <p className="mt-3 text-muted-foreground max-w-xl text-sm lg:text-base">
            Fresh silhouettes hand-finished this week — shop them before they're gone.
          </p>
        </div>
        <Link
          to="/shop"
          className="hidden lg:inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-brand transition-colors group pb-2"
        >
          View all
          <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6"
      >
        {display.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </motion.div>
      <div className="mt-8 text-center lg:hidden">
        <Link
          to="/shop"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-brand"
        >
          View all <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
