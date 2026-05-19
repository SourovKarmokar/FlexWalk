import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/SectionHeader";
import campaign1 from "@/assets/campaign-style-1.jpg";
import campaign2 from "@/assets/campaign-style-2.jpg";
import life1 from "@/assets/lifestyle-1.jpg";
import life2 from "@/assets/lifestyle-2.jpg";
import life3 from "@/assets/lifestyle-3.jpg";
import life4 from "@/assets/lifestyle-4.jpg";

export function StyleCampaign() {
  return (
    <section className="container-px mx-auto max-w-[1440px] pt-4 pb-16 lg:pt-6 lg:pb-24">
      <SectionHeader
        title="Never Be the Same"
        eyebrow="The FlexWalk Campaign"
        subtitle="Two stories, one philosophy — uncompromising craft for the way you move."
      />

      {/* Two big campaign cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden aspect-[4/5] lg:aspect-[5/6] shadow-lift"
        >
          <img
            src={campaign1}
            alt="FlexWalk uncompromising style — women's red leather sandal"
            loading="lazy"
            width={1024}
            height={1024}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />
          <div className="absolute inset-0 p-7 lg:p-10 flex flex-col justify-between text-white">
            <p className="text-[11px] uppercase tracking-[0.3em] font-semibold">FlexWalk · Ladies</p>
            <div>
              <h3 className="font-display text-3xl lg:text-5xl font-bold leading-tight">
                Uncompromising <span className="text-brand italic font-display">Style</span>
              </h3>
              <p className="mt-3 text-white/85 text-sm lg:text-base max-w-md">
                Hand-finished leather, statement hardware — built for the moments that matter.
              </p>
              <Link
                to="/category/ladies"
                className="mt-5 inline-block bg-brand text-white px-6 py-2.5 rounded-full text-sm font-medium hover:brightness-110 transition"
              >
                Shop Ladies
              </Link>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative rounded-3xl overflow-hidden aspect-[4/5] lg:aspect-[5/6] shadow-lift bg-secondary"
        >
          <img
            src={campaign2}
            alt="FlexWalk step up your style — men's leather formal shoes"
            loading="lazy"
            width={1024}
            height={1024}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white/85 via-white/10 to-transparent" />
          <div className="absolute inset-0 p-7 lg:p-10 flex flex-col justify-between">
            <p className="text-[11px] uppercase tracking-[0.3em] font-semibold text-foreground/70">FlexWalk · Men</p>
            <div>
              <h3 className="font-display text-3xl lg:text-5xl font-bold leading-tight text-foreground">
                Step <span className="text-brand">Up</span> Your <span className="italic">Style</span>
              </h3>
              <p className="mt-3 text-foreground/70 text-sm lg:text-base max-w-md">
                Loafers, oxfords and slip-ons — easy shopping, premium finish.
              </p>
              <Link
                to="/category/men"
                className="mt-5 inline-block bg-brand text-white px-6 py-2.5 rounded-full text-sm font-medium hover:brightness-110 transition"
              >
                Shop Men
              </Link>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Lifestyle editorial grid */}
      <div className="mt-6 lg:mt-8 grid grid-cols-2 md:grid-cols-4 gap-3 lg:gap-5">
        {[life1, life2, life3, life4].map((src, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-secondary"
          >
            <img
              src={src}
              alt="FlexWalk lifestyle look"
              loading="lazy"
              width={800}
              height={800}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}