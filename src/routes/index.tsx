import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/home/Hero";
import { ShopByCategory } from "@/components/home/ShopByCategory";
import { ProductTabs } from "@/components/home/ProductTabs";
import { NewArrivals } from "@/components/home/NewArrivals";
import { CampaignBanner } from "@/components/home/CampaignBanner";
import { SpecialCategories } from "@/components/home/SpecialCategories";
import { StyleCampaign } from "@/components/home/StyleCampaign";
import { Gallery } from "@/components/home/Gallery";
import { NewsInsights } from "@/components/home/NewsInsights";
import { FeaturesStrip } from "@/components/home/FeaturesStrip";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <ShopByCategory />
      <ProductTabs />
      <CampaignBanner />
      <NewArrivals />
      <SpecialCategories />
      <StyleCampaign />
      <Gallery />
      <NewsInsights />
      <FeaturesStrip />
    </>
  );
}
