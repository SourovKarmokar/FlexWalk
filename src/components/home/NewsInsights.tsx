import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { posts } from "@/data/blog";
import { SectionHeader } from "@/components/SectionHeader";

export function NewsInsights() {
  return (
    <section className="container-px mx-auto max-w-[1440px] py-8 lg:py-12">
      <SectionHeader title="News & Insights" eyebrow="Journal" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {posts.map((p, i) => (
          <motion.article
            key={p.slug}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="group"
          >
            <Link to="/blog/$slug" params={{ slug: p.slug }} className="block">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-5">
                <img src={p.image} alt={p.title} loading="lazy" className="w-full h-full object-cover img-zoom" />
              </div>
              <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
                <span className="text-brand font-semibold uppercase tracking-widest text-[10px]">{p.category}</span>
                <span>•</span>
                <span>{p.date}</span>
              </div>
              <h3 className="font-display text-xl font-bold leading-snug group-hover:text-brand transition-colors">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{p.excerpt}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand">
                Read more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </motion.article>
        ))}
      </div>
    </section>
  );
}