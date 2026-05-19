# LuxReve — Premium Footwear eCommerce Build Plan

A pixel-polished, production-grade footwear storefront inspired by STEP Footwear's structure and ORION Footwear's polish, branded as **LuxReve** (Bangladeshi luxury fashion house) with the Digital Webars footer credit.

## Scope (Phase 1 — Storefront)

Given the size of the spec, I'll deliver the **public storefront + cart/checkout/auth flow** first as one cohesive, pixel-perfect build. Admin dashboard and full user dashboard are scoped as Phase 2 (called out below) so Phase 1 stays tight and high quality.

### Pages in Phase 1
- Home (full STEP-style composition)
- Shop (filters + grid)
- Product Details
- Category landing
- Wishlist
- Cart
- Checkout (multi-step: shipping → payment → review → success)
- Login / Register
- Blog (list) + Blog Post
- About, Contact
- 404

### Phase 2 (separate follow-up)
- User Dashboard (orders, addresses, reviews, settings)
- Order Tracking page
- Admin Dashboard (analytics, products CRUD, orders, customers, coupons)
- Real auth + persistence via Lovable Cloud

## Design System

**Colors**
- Primary Red `#D60000`, Black `#111111`, Soft Gray `#F5F5F5`, Text Gray `#666666`, White `#FFFFFF`
- Footer: deep near-black `#0B0B0F`

**Typography**
- Headings: Playfair Display / Bold sans hybrid — large, tight tracking
- Body: Inter — soft, readable, 1.6 line height

**Tokens**
- 8px spacing scale, radius `lg=12px / xl=20px`, premium shadow ramp, glass utility for overlays
- All colors as HSL semantic tokens in `index.css` + `tailwind.config.ts` (no hard-coded colors in components)

**Motion**
- Framer Motion: fade-up, stagger, hover-lift, image zoom, page transitions

## Composition (Home — matches STEP rhythm)

1. **Top utility bar** — red, Bangla promo text + hotline `+8801904-446104`, track order, store locator, language
2. **Main navbar** — centered LuxReve logo, left mega-menu (Men/Women/Kids/Accessories/Sports/Sandals/Sneakers/New Arrival), right icons (search, account, wishlist, cart w/ badge), sticky w/ shadow on scroll
3. **Hero slider** (Swiper) — cinematic full-width, "Elevate Your Summer Look" style, auto-play, fade, pagination, animated CTA
4. **Shop by Category** — 6 large rounded cards w/ hover zoom (Men, Ladies, Upcoming, Accessories, Travel Bags, Sports)
5. **Product Showcase tabs** — Men / Ladies / Kids / Accessories / Trolley → 4-col ORION-style product grid (image swap on hover, floating wishlist/quick-view/add-to-cart)
6. **Campaign banner** — Eid/Ramadan luxury full-width
7. **Trending Collections** — circular floating cards w/ pastel backgrounds
8. **Special Categories** — 4 horizontal feature cards
9. **Editorial Gallery** — masonry w/ hover dark overlay
10. **News & Insights** — 3 blog cards
11. **Features strip** — Secure Payment / Fast Delivery / 24/7 Support / Premium Quality
12. **Footer** — LuxReve copy + Top Services + Quick Links + 3 office locations + social + payment methods + newsletter, "Designed and Developed by Digital Webars" credit

## State

- Zustand stores: `cartStore`, `wishlistStore`, `uiStore` (mega menu, mobile drawer), persisted to localStorage
- Mock product catalog in `src/data/products.ts` (~32 items, realistic SKUs/prices/variants)

## Responsiveness

- Breakpoints: mobile / tablet / laptop / desktop / 2xl
- Mobile: slide-in drawer menu, bottom nav (Home/Shop/Wishlist/Cart/Account), swipeable sliders, full-width cards

## Architecture

```
src/
  components/
    layout/ (TopBar, Navbar, MegaMenu, MobileDrawer, BottomNav, Footer)
    home/ (Hero, ShopByCategory, ProductTabs, CampaignBanner, Trending, SpecialCategories, Gallery, NewsInsights, FeaturesStrip)
    product/ (ProductCard, ProductGrid, QuickView, Gallery, VariantPicker)
    cart/ (CartDrawer, CartItem, CheckoutSteps)
    ui/ (shadcn primitives — reused)
  pages/ (Home, Shop, Product, Category, Wishlist, Cart, Checkout, Login, Register, Blog, BlogPost, About, Contact, NotFound)
  store/ (cart, wishlist, ui)
  data/ (products, categories, blog)
  hooks/, lib/
```

## Images

All product/hero/gallery imagery generated via `imagegen` (fast tier) into `src/assets/` — realistic footwear photography style (sandals, sneakers, loafers, kids shoes, bags, lifestyle models).

## Out of scope for Phase 1

- Real payments (Stripe) — checkout is UI-only success flow
- Lovable Cloud backend (auth, orders persistence) — Phase 2
- Admin panel — Phase 2

Approve and I'll build Phase 1 end-to-end in one pass, then we'll line up Phase 2 (dashboards + backend).
