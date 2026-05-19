import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";
import hero4 from "@/assets/hero-4.jpg";

const slides = [
  {
    image: hero1,
    eyebrow: "Mens Collection",
    title: "Relaxed Fit, Modern Look",
    body: "Hand-finished leather sandals and slides crafted in Dhaka for the modern wardrobe.",
    cta: "Shop the Collection",
    href: "/shop",
    align: "left",
  },
  {
    image: hero2,
    eyebrow: "Walk Light",
    title: "Live Bold",
    body: "All-weather sport sandals built to follow you anywhere — from city streets to monsoon trails.",
    cta: "Discover Now",
    href: "/category/men",
    align: "right",
  },
  {
    image: hero3,
    eyebrow: "Summer 2026",
    title: "Bloom in Every Step",
    body: "Light, airy silhouettes for women, made for sun-soaked afternoons.",
    cta: "Shop Women",
    href: "/category/ladies",
    align: "left",
  },
  {
    image: hero4,
    eyebrow: "Family Favourites",
    title: "One Home, Every Step",
    body: "Comfort for the whole family — sandals, slides and flip-flops for everyone.",
    cta: "Shop Family",
    href: "/shop",
    align: "right",
  },
];

export function Hero() {
  return (
    <section className="relative">
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        effect="fade"
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop
        className="!pb-0 luxreve-hero"
      >
        {slides.map((s, i) => (
          <SwiperSlide key={i}>
            <div className="relative h-[60vh] min-h-[420px] lg:h-[78vh] lg:min-h-[600px] w-full overflow-hidden">
              <img
                src={s.image}
                alt={s.title}
                width={1920}
                height={960}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className={`absolute inset-0 bg-gradient-to-r ${s.align === "left" ? "from-black/60 via-black/20 to-transparent" : "from-transparent via-black/20 to-black/60"}`} />
              <div className="relative h-full container-px mx-auto max-w-[1440px] flex items-center">
                <motion.div
                  key={i + "-content"}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className={`max-w-xl text-white ${s.align === "right" ? "ml-auto text-right" : ""}`}
                >
                  <p className="text-xs uppercase tracking-[0.3em] text-white/80 font-semibold mb-4">{s.eyebrow}</p>
                  <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
                    {s.title}
                  </h1>
                  <p className="mt-5 text-base lg:text-lg text-white/85 max-w-md">{s.body}</p>
                  <Link
                    to={s.href}
                    className={`mt-8 inline-flex items-center gap-2 bg-white text-foreground px-7 py-3.5 rounded-full font-medium text-sm hover:bg-brand hover:text-white transition-all shadow-lift group ${s.align === "right" ? "ml-auto" : ""}`}
                  >
                    {s.cta}
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </motion.div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <style>{`
        .luxreve-hero .swiper-pagination-bullet {
          background: rgba(255,255,255,0.5); opacity: 1; width: 28px; height: 3px; border-radius: 2px; transition: all .3s;
        }
        .luxreve-hero .swiper-pagination-bullet-active { background: white; width: 48px; }
      `}</style>
    </section>
  );
}