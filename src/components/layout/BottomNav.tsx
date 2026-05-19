import { Link } from "@tanstack/react-router";
import { Home, ShoppingBag, Heart, User, LayoutGrid } from "lucide-react";
import { useCart } from "@/store/cart";

export function BottomNav() {
  const count = useCart((s) => s.items.reduce((a, b) => a + b.qty, 0));
  const items = [
    { label: "Home", icon: Home, href: "/" },
    { label: "Shop", icon: LayoutGrid, href: "/shop" },
    { label: "Wishlist", icon: Heart, href: "/wishlist" },
    { label: "Cart", icon: ShoppingBag, href: "/cart", badge: count },
    { label: "Account", icon: User, href: "/login" },
  ];
  return (
    <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 glass border-t border-border h-16 grid grid-cols-5">
      {items.map((i) => (
        <Link
          key={i.label}
          to={i.href}
          className="flex flex-col items-center justify-center gap-1 text-[10px] font-medium text-muted-foreground hover:text-brand transition-colors relative"
        >
          <i.icon className="h-5 w-5" />
          {i.badge ? (
            <span className="absolute top-2 right-[34%] h-4 min-w-4 px-1 rounded-full bg-brand text-white text-[10px] font-bold grid place-items-center">
              {i.badge}
            </span>
          ) : null}
          {i.label}
        </Link>
      ))}
    </nav>
  );
}