import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { posts } from "@/data/blog";
import { ChevronRight } from "lucide-react";

export const Route = createFileRoute("/blog/$slug")({
  component: BlogPost,
  loader: ({ params }) => {
    const post = posts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return post;
  },
});

function BlogPost() {
  const post = Route.useLoaderData();
  return (
    <article className="container-px mx-auto max-w-3xl py-12 lg:py-20">
      <nav className="flex items-center gap-1 text-xs text-muted-foreground mb-6">
        <Link to="/" className="hover:text-brand">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <Link to="/blog" className="hover:text-brand">Journal</Link>
      </nav>
      <p className="text-xs uppercase tracking-[0.3em] text-brand font-semibold">{post.category} · {post.date}</p>
      <h1 className="font-display text-3xl lg:text-5xl font-bold mt-3 leading-tight">{post.title}</h1>
      <div className="aspect-[16/9] rounded-2xl overflow-hidden my-10">
        <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
      </div>
      <p className="text-lg leading-relaxed text-muted-foreground">{post.excerpt}</p>
      <div className="prose prose-neutral mt-6 text-foreground leading-relaxed space-y-5">
        <p>{post.body}</p>
        <p>Every pair we ship begins as a single cut of full-grain leather, finished by hand at our atelier in Bangshal, Dhaka. The result is footwear designed to outlast trends — and grow more beautiful with wear.</p>
        <p>Discover the rest of the season's edit in our latest collection, with new arrivals released every Thursday.</p>
      </div>
    </article>
  );
}