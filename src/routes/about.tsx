import { createFileRoute } from "@tanstack/react-router";
import campaign from "@/assets/campaign.jpg";

export const Route = createFileRoute("/about")({ component: AboutPage });

function AboutPage() {
  return (
    <div>
      <section className="relative h-[40vh] min-h-[300px] overflow-hidden">
        <img src={campaign} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative h-full container-px mx-auto max-w-[1440px] flex flex-col justify-center text-white">
          <p className="text-xs uppercase tracking-[0.3em] mb-3 text-white/80">About FlexWalk</p>
          <h1 className="font-display text-4xl lg:text-6xl font-bold max-w-3xl">Heirloom-quality footwear, hand-finished in Dhaka.</h1>
        </div>
      </section>
      <div className="container-px mx-auto max-w-3xl py-16 lg:py-24 space-y-6 text-lg leading-relaxed text-muted-foreground">
        <p className="text-foreground">FlexWalk is a luxury Bangladeshi fashion house founded with a single belief — that the everyday deserves heirloom-quality craft.</p>
        <p>Each silhouette is patterned, cut and finished by hand at our atelier in Bangshal, Dhaka. We work exclusively with full-grain leathers and natural rubber soles, building footwear designed to outlast a season — or a decade.</p>
        <p>From our flagship in Dhaka, FlexWalk now ships to customers across Bangladesh and around the world, with offices in Texas and New York.</p>
      </div>
    </div>
  );
}