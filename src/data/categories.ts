import catMens from "@/assets/cat-mens-collection.jpg";
import catLadies from "@/assets/cat-ladies-collection.jpg";
import catUpcoming from "@/assets/cat-upcoming.jpg";
import catAccessories from "@/assets/cat-accessories.jpg";
import catTravelBags from "@/assets/cat-travel-bags.jpg";
import catSports from "@/assets/cat-sports.jpg";
import catExclusive from "@/assets/cat-exclusive-deals.jpg";
import catFresh from "@/assets/cat-fresh-trendy.jpg";
import catBest from "@/assets/cat-bestsellers.jpg";
import catMostSearched from "@/assets/cat-most-searched.jpg";

export const shopCategories = [
  { title: "Men's Collection", href: "/category/men", image: catMens },
  { title: "Ladies Collection", href: "/category/ladies", image: catLadies },
  { title: "Upcoming Collection", href: "/shop", image: catUpcoming, badge: "Coming Soon" },
  { title: "Accessories", href: "/category/accessories", image: catAccessories },
  { title: "Travel Bags", href: "/category/trolley", image: catTravelBags },
  { title: "Sports Collection", href: "/shop?tag=sports", image: catSports },
];

export const specialCategories = [
  { title: "Exclusive Deals", subtitle: "Limited drops", image: catExclusive },
  { title: "Fresh & Trendy", subtitle: "New for the season", image: catFresh },
  { title: "Bestsellers", subtitle: "Customer favourites", image: catBest },
  { title: "Most Searched", subtitle: "Trending now", image: catMostSearched },
];