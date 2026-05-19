import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { shopCategories } from "@/data/categories";
import { SectionHeader } from "@/components/SectionHeader";
import { ArrowUpRight } from "lucide-react";

export function ShopByCategory() {
  return (
    <section className="container-px mx-auto max-w-[1440px] pt-12 pb-16 lg:pt-16 lg:pb-24">
      <SectionHeader title="Shop by Category" eyebrow="Explore" />
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
        {shopCategories.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
          >
            <Link
              to={c.href}
              className="group relative block aspect-[4/5] rounded-2xl overflow-hidden shadow-soft bg-secondary"
            >
              <img src={c.image} alt={c.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover img-zoom" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              {c.badge && (
                <span className="absolute top-4 left-4 text-[10px] uppercase tracking-widest font-bold px-2.5 py-1 bg-brand text-white rounded-full">
                  {c.badge}
                </span>
              )}
              <div className="absolute inset-x-0 bottom-0 p-5 lg:p-7 text-white flex items-end justify-between gap-3">
                <h3 className="font-display text-xl lg:text-2xl font-bold leading-tight">{c.title}</h3>
                <div className="h-10 w-10 shrink-0 rounded-full bg-white/15 backdrop-blur grid place-items-center border border-white/25 group-hover:bg-brand group-hover:border-brand transition-colors">
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}