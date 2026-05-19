import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import campaign from "@/assets/campaign.jpg";

export function CampaignBanner() {
  return (
    <section className="container-px mx-auto max-w-[1440px] py-10 lg:py-16">
      <div className="relative overflow-hidden rounded-3xl">
        <img src={campaign} alt="Eid Campaign" loading="lazy" className="w-full h-[300px] lg:h-[440px] object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-transparent" />
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="absolute inset-y-0 left-0 flex items-center px-6 lg:px-16 max-w-xl"
        >
          <div className="text-white">
            <p className="text-xs uppercase tracking-[0.3em] mb-3 text-white/80">The Eid Edit</p>
            <h3 className="font-display text-3xl lg:text-5xl font-bold leading-tight">
              Festive Footwear,<br /> Crafted by Hand
            </h3>
            <p className="mt-4 text-white/85 max-w-md text-sm lg:text-base">
              Embroidered slides, polished derbies and elegant sandals — built for the moments that matter.
            </p>
            <Link to="/shop" className="mt-6 inline-block bg-brand text-white px-7 py-3 rounded-full text-sm font-medium hover:bg-white hover:text-foreground transition-colors shadow-lift">
              Shop the Edit
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}