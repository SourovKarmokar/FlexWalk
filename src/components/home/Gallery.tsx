import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/SectionHeader";

const items = [g1, g2, g3, g4, g3, g1, g4, g2];

export function Gallery() {
  return (
    <section className="container-px mx-auto max-w-[1440px] py-8 lg:py-12">
      <SectionHeader title="Our Gallery" eyebrow="Editorial" subtitle="A look inside the FlexWalk world — campaigns, craft and on-foot styling." />
      <div className="columns-2 md:columns-3 lg:columns-4 gap-4 lg:gap-5 [column-fill:_balance]">
        {items.map((src, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: (i % 4) * 0.05 }}
            className="mb-4 lg:mb-5 break-inside-avoid group relative rounded-2xl overflow-hidden aspect-square"
          >
            <img src={src} alt="FlexWalk shoe editorial" loading="lazy" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}