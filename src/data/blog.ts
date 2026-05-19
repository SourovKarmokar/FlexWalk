import g1 from "@/assets/gallery-1.jpg";
import g3 from "@/assets/gallery-3.jpg";
import campaign from "@/assets/campaign.jpg";

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
  body: string;
};

export const posts: Post[] = [
  {
    slug: "summer-style-guide",
    title: "The 2026 Summer Style Guide",
    excerpt:
      "From classic slides to modern loafers — the seven pairs every wardrobe deserves this season.",
    date: "May 12, 2026",
    category: "Style",
    image: g1,
    body:
      "A complete breakdown of the silhouettes, colours and materials defining summer 2026, with on-foot styling notes from our atelier in Dhaka.",
  },
  {
    slug: "craft-in-dhaka",
    title: "Inside the Atelier: Craft in Dhaka",
    excerpt:
      "A walk through the workshop where every FlexWalk pair is hand-finished from cut to last.",
    date: "April 28, 2026",
    category: "Craft",
    image: g3,
    body:
      "Meet the master cordwainers and pattern cutters behind FlexWalk's heirloom-quality footwear.",
  },
  {
    slug: "eid-edit-2026",
    title: "The Eid Edit 2026",
    excerpt:
      "Festive footwear, finished by hand — discover the silhouettes built for celebration.",
    date: "April 10, 2026",
    category: "Campaign",
    image: campaign,
    body:
      "Our Eid Edit brings together embroidered slides, formal derbies and elegant ladies' sandals in a single collection.",
  },
];