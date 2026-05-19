import { createFileRoute, Link } from "@tanstack/react-router";
import { posts } from "@/data/blog";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/blog")({ component: BlogIndex });

function BlogIndex() {
  return (
    <div className="container-px mx-auto max-w-[1280px] py-12 lg:py-20">
      <header className="text-center max-w-2xl mx-auto mb-14">
        <p className="text-xs uppercase tracking-[0.3em] text-brand font-semibold mb-3">Journal</p>
        <h1 className="font-display text-4xl lg:text-5xl font-bold">The FlexWalk Edit</h1>
        <p className="mt-3 text-muted-foreground">Stories on craft, style and the makers behind every pair.</p>
      </header>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((p) => (
          <article key={p.slug} className="group">
            <Link to="/blog/$slug" params={{ slug: p.slug }} className="block">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-5">
                <img src={p.image} alt={p.title} loading="lazy" className="w-full h-full object-cover img-zoom" />
              </div>
              <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
                <span className="text-brand font-semibold uppercase tracking-widest text-[10px]">{p.category}</span>
                <span>•</span>
                <span>{p.date}</span>
              </div>
              <h2 className="font-display text-xl font-bold leading-snug group-hover:text-brand transition-colors">{p.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{p.excerpt}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand">
                Read more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}