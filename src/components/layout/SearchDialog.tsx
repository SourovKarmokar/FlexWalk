import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Search, X, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { products } from "@/data/products";
import { taka } from "@/lib/format";

const POPULAR = ["Sandal", "Loafer", "Sneaker", "Oxford", "Slide", "Kids", "Trolley"];

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      setQ("");
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return [];
    return products
      .filter((p) =>
        p.name.toLowerCase().includes(t) ||
        p.category.toLowerCase().includes(t) ||
        p.sku.toLowerCase().includes(t),
      )
      .slice(0, 8);
  }, [q]);

  const suggestions = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return [];
    const set = new Set<string>();
    products.forEach((p) => {
      const words = p.name.split(/\s+/);
      words.forEach((w) => { if (w.toLowerCase().startsWith(t)) set.add(w); });
      if (p.category.startsWith(t)) set.add(p.category);
    });
    return Array.from(set).slice(0, 5);
  }, [q]);

  const submit = (term?: string) => {
    const v = (term ?? q).trim();
    if (!v) return;
    navigate({ to: "/shop", search: { q: v } as any });
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-[60]"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18 }}
            className="fixed left-0 right-0 top-0 z-[61] px-3 sm:px-6 pt-3 sm:pt-6"
          >
            <div className="mx-auto max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden">
              <form
                onSubmit={(e) => { e.preventDefault(); submit(); }}
                className="flex items-center gap-2 px-3 sm:px-4 h-14 border-b"
              >
                <Search className="h-5 w-5 text-muted-foreground shrink-0" />
                <input
                  ref={inputRef}
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search shoes, sandals, brands..."
                  className="flex-1 h-full bg-transparent outline-none text-base placeholder:text-muted-foreground min-w-0"
                />
                <button type="button" onClick={onClose} aria-label="Close" className="p-1.5 rounded-full hover:bg-secondary shrink-0">
                  <X className="h-5 w-5" />
                </button>
              </form>

              <div className="max-h-[70vh] overflow-y-auto">
                {!q.trim() && (
                  <div className="p-4 sm:p-5">
                    <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3 font-semibold">Popular searches</p>
                    <div className="flex flex-wrap gap-2">
                      {POPULAR.map((p) => (
                        <button
                          key={p}
                          onClick={() => { setQ(p); }}
                          className="px-3 py-1.5 rounded-full bg-secondary hover:bg-brand hover:text-white text-sm font-medium transition-colors"
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {q.trim() && suggestions.length > 0 && (
                  <div className="px-2 py-2 border-b">
                    {suggestions.map((s) => (
                      <button
                        key={s}
                        onClick={() => submit(s)}
                        className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-secondary text-left text-sm"
                      >
                        <Search className="h-4 w-4 text-muted-foreground" />
                        <span className="capitalize">{s}</span>
                        <ArrowRight className="h-4 w-4 ml-auto text-muted-foreground" />
                      </button>
                    ))}
                  </div>
                )}

                {q.trim() && results.length > 0 && (
                  <div className="p-2">
                    <p className="px-3 pt-2 pb-1 text-xs uppercase tracking-wider text-muted-foreground font-semibold">Products</p>
                    {results.map((p) => (
                      <Link
                        key={p.id}
                        to="/product/$slug"
                        params={{ slug: p.slug }}
                        onClick={onClose}
                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-secondary"
                      >
                        <img src={p.image} alt={p.name} className="h-12 w-12 rounded-md object-cover bg-secondary shrink-0" />
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium truncate">{p.name}</p>
                          <p className="text-xs text-muted-foreground capitalize">{p.category}</p>
                        </div>
                        <span className="text-sm font-semibold shrink-0">{taka(p.price)}</span>
                      </Link>
                    ))}
                  </div>
                )}

                {q.trim() && results.length === 0 && suggestions.length === 0 && (
                  <div className="p-8 text-center text-sm text-muted-foreground">
                    No results for "{q}". Try a different keyword.
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
