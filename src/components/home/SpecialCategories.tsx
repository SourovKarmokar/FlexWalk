import { motion } from "framer-motion";
import { specialCategories } from "@/data/categories";
import { SectionHeader } from "@/components/SectionHeader";

export function SpecialCategories() {
  return (
    <section className="container-px mx-auto max-w-[1440px] py-8 lg:py-12">
      <SectionHeader title="Special Categories" eyebrow="Spotlight" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {specialCategories.map((c, i) => (
          <motion.a
            href="/shop"
            key={c.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="group relative aspect-square rounded-2xl overflow-hidden block shadow-soft"
          >
            <img src={c.image} alt={c.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover img-zoom" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <p className="text-[10px] uppercase tracking-widest font-semibold text-white/80">{c.subtitle}</p>
              <h3 className="font-display text-lg lg:text-xl font-bold">{c.title}</h3>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}