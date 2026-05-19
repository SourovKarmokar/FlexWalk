import { Link } from "@tanstack/react-router";
import { Search, User, Heart, ShoppingBag, Menu, MapPin, ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";
import { cn } from "@/lib/utils";
import { MobileDrawer } from "./MobileDrawer";
import { SearchDialog } from "./SearchDialog";

const NAV = [
  {
    label: "Fresh & Trendy",
    href: "/shop?sort=new",
    caret: true,
    children: [
      { label: "Just Dropped", href: "/shop?sort=new" },
      { label: "This Week's Picks", href: "/shop?sort=new&range=week" },
      { label: "Editor's Choice", href: "/shop?tag=editor" },
      { label: "Trending Now", href: "/shop?sort=trending" },
    ],
  },
  {
    label: "Men",
    href: "/category/men",
    caret: true,
    children: [
      { label: "Men's Slipper", href: "/category/men?type=slipper" },
      { label: "Men's Summer Sandal", href: "/category/men?type=summer-sandal" },
      { label: "Men's Slide Sandal", href: "/category/men?type=slide-sandal" },
      { label: "Men's Casual Shoes", href: "/category/men?type=casual" },
      { label: "Men's Dress Shoes", href: "/category/men?type=dress" },
      { label: "Men's Half Shoes", href: "/category/men?type=half" },
      { label: "Men's Sport's Shoes", href: "/category/men?type=sports" },
    ],
  },
  {
    label: "Women",
    href: "/category/ladies",
    caret: true,
    children: [
      { label: "Women's Slipper", href: "/category/ladies?type=slipper" },
      { label: "Women's Summer Sandal", href: "/category/ladies?type=summer-sandal" },
      { label: "Women's Heels", href: "/category/ladies?type=heels" },
      { label: "Women's Flats", href: "/category/ladies?type=flats" },
      { label: "Women's Casual Shoes", href: "/category/ladies?type=casual" },
      { label: "Women's Sport's Shoes", href: "/category/ladies?type=sports" },
    ],
  },
  {
    label: "Kids",
    href: "/category/kids",
    caret: true,
    children: [
      { label: "Boy's Sandal", href: "/category/kids?type=boys-sandal" },
      { label: "Boy's Shoes", href: "/category/kids?type=boys-shoes" },
      { label: "Girl's Sandal", href: "/category/kids?type=girls-sandal" },
      { label: "Girl's Shoes", href: "/category/kids?type=girls-shoes" },
      { label: "School Shoes", href: "/category/kids?type=school" },
    ],
  },
  {
    label: "PCSsole",
    href: "/shop?type=pcssole",
    caret: true,
    children: [
      { label: "Performance Insoles", href: "/shop?type=pcssole&cat=performance" },
      { label: "Comfort Insoles", href: "/shop?type=pcssole&cat=comfort" },
      { label: "Orthopedic", href: "/shop?type=pcssole&cat=ortho" },
      { label: "Kids Insoles", href: "/shop?type=pcssole&cat=kids" },
    ],
  },
  {
    label: "Accessories",
    href: "/category/accessories",
    caret: true,
    children: [
      { label: "Belts", href: "/category/accessories?type=belts" },
      { label: "Wallets", href: "/category/accessories?type=wallets" },
      { label: "Socks", href: "/category/accessories?type=socks" },
      { label: "Shoe Care", href: "/category/accessories?type=care" },
      { label: "Bags", href: "/category/accessories?type=bags" },
    ],
  },
  {
    label: "Exclusive Deals",
    href: "/shop?sort=sale",
    caret: true,
    children: [
      { label: "Up to 50% Off", href: "/shop?sort=sale&off=50" },
      { label: "Buy 1 Get 1", href: "/shop?promo=bogo" },
      { label: "Clearance", href: "/shop?promo=clearance" },
      { label: "Bundle Offers", href: "/shop?promo=bundle" },
    ],
  },
  {
    label: "Franchise",
    href: "/contact",
    caret: true,
    children: [
      { label: "Become a Partner", href: "/contact?topic=franchise" },
      { label: "Investment Plans", href: "/contact?topic=invest" },
      { label: "Existing Stores", href: "/contact?topic=stores" },
    ],
  },
  {
    label: "About",
    href: "/about",
    caret: true,
    children: [
      { label: "Our Story", href: "/about" },
      { label: "Craftsmanship", href: "/about#craft" },
      { label: "Sustainability", href: "/about#sustainability" },
      { label: "Careers", href: "/about#careers" },
    ],
  },
  {
    label: "Gallery",
    href: "/blog",
    caret: true,
    children: [
      { label: "Lookbook", href: "/blog?cat=lookbook" },
      { label: "Campaigns", href: "/blog?cat=campaigns" },
      { label: "Stores", href: "/blog?cat=stores" },
      { label: "Events", href: "/blog?cat=events" },
    ],
  },
  {
    label: "Contact",
    href: "/contact",
    caret: true,
    children: [
      { label: "Customer Support", href: "/contact?topic=support" },
      { label: "Wholesale Inquiry", href: "/contact?topic=wholesale" },
      { label: "Press & Media", href: "/contact?topic=press" },
      { label: "Find a Store", href: "/contact?topic=store" },
    ],
  },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const cartCount = useCart((s) => s.items.reduce((a, b) => a + b.qty, 0));
  const wishCount = useWishlist((s) => s.ids.length);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 bg-white transition-shadow",
        scrolled && "shadow-soft",
      )}
    >
      <div className="container-px mx-auto max-w-[1440px] flex h-16 lg:h-20 items-center gap-2 lg:gap-4 min-w-0">
        <button
          aria-label="Menu"
          onClick={() => setOpen(true)}
          className="xl:hidden p-2 -ml-2 rounded-md hover:bg-secondary shrink-0"
        >
          <Menu className="h-5 w-5" />
        </button>

        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2 shrink-0"
        >
          <div className="h-8 w-8 lg:h-9 lg:w-9 rounded-full bg-brand text-white grid place-items-center font-display text-base lg:text-lg font-bold">F</div>
          <span className="font-display text-lg lg:text-2xl font-bold tracking-tight">FlexWalk</span>
        </Link>

        <nav className="hidden 2xl:flex items-center gap-2 2xl:gap-4 text-[12px] 2xl:text-[13px] font-semibold text-foreground/85 flex-1 justify-center min-w-0">
          {NAV.map((n) => (
            <div key={n.label} className="relative group/navitem">
              <Link
                to={n.href}
                className="hover:text-brand transition-colors py-2 inline-flex items-center gap-1 whitespace-nowrap"
              >
                {n.label}
                {n.caret && <ChevronDown className="h-3 w-3" />}
              </Link>
              {n.children && (
                <div className="absolute left-0 top-full pt-1 opacity-0 invisible group-hover/navitem:opacity-100 group-hover/navitem:visible transition-all duration-150 z-50">
                  <div className="min-w-[220px] bg-white shadow-lg border border-border/60 rounded-md py-2">
                    {n.children.map((c) => (
                      <Link
                        key={c.label}
                        to={c.href}
                        className="block px-4 py-2 text-[13px] font-medium text-foreground/85 hover:bg-secondary hover:text-brand transition-colors whitespace-nowrap"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-0.5 sm:gap-1 ml-auto shrink-0">
          <Link to="/login" aria-label="Account" className="p-2 sm:p-2.5 rounded-full hover:bg-secondary hidden sm:block">
            <User className="h-5 w-5" />
          </Link>
          <button aria-label="Store locator" className="p-2 sm:p-2.5 rounded-full hover:bg-secondary hidden md:block">
            <MapPin className="h-5 w-5" />
          </button>
          <button
            aria-label="Search"
            onClick={() => setSearchOpen(true)}
            className="p-2 sm:p-2.5 rounded-full hover:bg-secondary"
          >
            <Search className="h-5 w-5" />
          </button>
          <Link to="/wishlist" aria-label="Wishlist" className="p-2 sm:p-2.5 rounded-full hover:bg-secondary relative hidden sm:block">
            <Heart className="h-5 w-5" />
            {wishCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 rounded-full bg-brand text-white text-[10px] font-bold grid place-items-center">
                {wishCount}
              </span>
            )}
          </Link>
          <Link to="/cart" aria-label="Cart" className="p-2 sm:p-2.5 rounded-full hover:bg-secondary relative">
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 rounded-full bg-brand text-white text-[10px] font-bold grid place-items-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      <MobileDrawer open={open} onClose={() => setOpen(false)} nav={NAV} />
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}