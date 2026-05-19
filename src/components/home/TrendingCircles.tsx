import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { products } from "@/data/products";

const bg = ["bg-pink-100", "bg-amber-100", "bg-emerald-100", "bg-sky-100", "bg-violet-100", "bg-rose-100"];

export function TrendingCircles() {
  const items = products.slice(0, 6);
  return (
    <section className="container-px mx-auto max-w-[1440px] py-10 lg:py-16">
      <div className="grid grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-8">
        {items.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="text-center"
          >
            <Link to="/product/$slug" params={{ slug: p.slug }} className="block group">
              <div className={`relative ${bg[i % bg.length]} aspect-square rounded-2xl overflow-hidden shadow-soft transition-transform group-hover:-translate-y-1`}>
                <img src={p.image} alt={p.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover img-zoom" />
              </div>
              <p className="mt-3 text-xs lg:text-sm font-medium text-foreground line-clamp-1">{p.name}</p>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}