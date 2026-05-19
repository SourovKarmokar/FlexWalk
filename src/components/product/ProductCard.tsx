import { Link, useNavigate } from "@tanstack/react-router";
import { Heart, ShoppingBag, Eye, Star } from "lucide-react";
import { motion } from "framer-motion";
import type { Product } from "@/data/products";
import { useWishlist } from "@/store/wishlist";
import { taka } from "@/lib/format";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const wish = useWishlist();
  const liked = wish.ids.includes(product.id);
  const navigate = useNavigate();

  const onBuyNow = () => {
    navigate({ to: "/product/$slug", params: { slug: product.slug } });
  };

  const tagStyle =
    product.tag === "new"
      ? "bg-emerald-600"
      : product.tag === "sale"
        ? "bg-brand"
        : product.tag === "best"
          ? "bg-amber-600"
          : "";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.06 }}
      className="group product-card-hover bg-white rounded-2xl overflow-hidden border border-border/60"
    >
      <div className="relative aspect-square overflow-hidden bg-secondary/40">
        <Link to="/product/$slug" params={{ slug: product.slug }}>
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            width={800}
            height={800}
            className="absolute inset-0 h-full w-full object-cover img-zoom"
          />
        </Link>

        {product.tag && (
          <span
            className={`absolute top-3 left-3 ${tagStyle} text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full`}
          >
            {product.tag === "sale" && product.oldPrice
              ? `-${Math.round(100 - (product.price / product.oldPrice) * 100)}%`
              : product.tag}
          </span>
        )}

        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-100 translate-x-0 transition-all duration-300">
          <button
            aria-label="Wishlist"
            onClick={() => wish.toggle(product.id)}
            className={`h-9 w-9 rounded-full bg-white shadow-soft grid place-items-center hover:bg-brand hover:text-white transition-colors ${liked ? "bg-brand text-white" : ""}`}
          >
            <Heart className={`h-4 w-4 ${liked ? "fill-current" : ""}`} />
          </button>
          <Link
            to="/product/$slug"
            params={{ slug: product.slug }}
            aria-label="Quick view"
            className="h-9 w-9 rounded-full bg-white shadow-soft grid place-items-center hover:bg-brand hover:text-white transition-colors"
          >
            <Eye className="h-4 w-4" />
          </Link>
        </div>

        <button
          onClick={onBuyNow}
          className="absolute inset-x-3 bottom-3 translate-y-0 transition-colors duration-300 bg-brand text-white py-2.5 rounded-full text-sm font-medium flex items-center justify-center gap-2 hover:brightness-110"
        >
          <ShoppingBag className="h-4 w-4" />
          Buy Now
        </button>
      </div>

      <div className="p-4 space-y-1.5">
        <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">
          {product.sku}
        </p>
        <Link to="/product/$slug" params={{ slug: product.slug }} className="block">
          <h3 className="font-medium text-foreground line-clamp-1 hover:text-brand transition-colors">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          <span className="font-medium text-foreground">{product.rating.toFixed(1)}</span>
          <span>({product.reviews})</span>
        </div>
        <div className="flex items-baseline gap-2 pt-1">
          <span className="font-semibold text-foreground">{taka(product.price)}</span>
          {product.oldPrice && (
            <span className="text-xs text-muted-foreground line-through">
              {taka(product.oldPrice)}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
