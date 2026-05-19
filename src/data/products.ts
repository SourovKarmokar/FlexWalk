import p1 from "@/assets/product-1.jpg";
import p2 from "@/assets/product-2.jpg";
import p3 from "@/assets/product-3.jpg";
import p4 from "@/assets/product-4.jpg";
import p5 from "@/assets/product-5.jpg";
import p6 from "@/assets/product-6.jpg";
import p7 from "@/assets/product-7.jpg";
import p8 from "@/assets/product-8.jpg";
import pTrolley from "@/assets/product-trolley.jpg";
import pOnyx from "@/assets/product-new-onyx.jpg";

export type Product = {
  id: string;
  slug: string;
  name: string;
  sku: string;
  category: "men" | "ladies" | "kids" | "accessories" | "trolley";
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  inStock: boolean;
  colors: string[];
  sizes: number[];
  image: string;
  altImage: string;
  tag?: "new" | "best" | "sale";
  description: string;
};

const IMG = [p1, p2, p3, p4, p5, p6, p7, p8];

const base = (i: number) => IMG[i % IMG.length];
const alt = (i: number) => IMG[(i + 3) % IMG.length];

const make = (
  id: number,
  name: string,
  category: Product["category"],
  price: number,
  oldPrice: number | undefined,
  tag: Product["tag"] | undefined,
  imgIdx: number,
): Product => ({
  id: `LRV-${1000 + id}`,
  slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  name,
  sku: `LRV-${1000 + id}`,
  category,
  price,
  oldPrice,
  rating: 4 + ((id % 10) / 10),
  reviews: 24 + id * 7,
  inStock: true,
  colors: ["#111111", "#8b5e3c", "#f5f5f5"],
  sizes: [38, 39, 40, 41, 42, 43, 44],
  image: base(imgIdx),
  altImage: alt(imgIdx),
  tag,
  description:
    "Hand-finished in Dhaka with premium full-grain leather. Cushioned footbed for all-day comfort. Built on a stitched flexible sole that breaks in beautifully and lasts for years.",
});

export const products: Product[] = [
  make(1, "Milano Cognac Loafer", "men", 4490, 5290, "new", 0),
  make(2, "Roma Tan Loafer", "men", 4290, undefined, "best", 1),
  make(3, "Zucca Court Sneaker", "men", 3890, 4490, "sale", 2),
  make(4, "Kennedy Pro Slip-On", "ladies", 2190, undefined, undefined, 3),
  make(5, "Aspen Ivory Court", "men", 4890, 5790, "new", 4),
  make(6, "Charlton Runner", "men", 4990, undefined, "best", 5),
  make(7, "Marsell Oxford", "men", 5990, 6790, "sale", 6),
  make(8, "Bergo Cobalt Runner", "kids", 2290, 2790, "new", 7),
  make(9, "Aurora Beige Slip", "ladies", 2390, 2890, undefined, 3),
  make(10, "Mirage Court White", "ladies", 3490, undefined, "best", 2),
  { ...make(11, "Vermillion Brogue Oxford", "men", 6490, 7490, "new", 0), image: pOnyx, altImage: pOnyx },
  { ...make(12, "Halcyon Trolley 24\"", "trolley", 8990, 10490, "sale", 0), image: pTrolley, altImage: pTrolley },
  make(13, "Nova Runner Navy", "men", 4290, undefined, undefined, 5),
  make(14, "Atelier Derby", "men", 5290, 6290, "best", 6),
  make(15, "Cleo Flat Sandal", "ladies", 1990, undefined, "new", 3),
  make(16, "Bolt Kids Sport", "kids", 1690, 1990, "sale", 7),
];

export const productBySlug = (slug: string) =>
  products.find((p) => p.slug === slug);

export const productsByCategory = (c: Product["category"]) =>
  products.filter((p) => p.category === c);