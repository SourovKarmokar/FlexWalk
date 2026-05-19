import { ShieldCheck, Truck, Headphones, Award } from "lucide-react";

const items = [
  { icon: ShieldCheck, title: "Secure Payment", desc: "100% protected checkout" },
  { icon: Truck, title: "Fast Delivery", desc: "24-hour delivery in Dhaka" },
  { icon: Headphones, title: "24/7 Support", desc: "Always here to help" },
  { icon: Award, title: "Premium Quality", desc: "Hand-finished craftsmanship" },
];

export function FeaturesStrip() {
  return (
    <section className="container-px mx-auto max-w-[1440px] pt-8 pb-4 lg:pt-10 lg:pb-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-5">
        {items.map((it) => (
          <div
            key={it.title}
            className="flex items-center gap-4 p-5 lg:p-6 rounded-2xl bg-secondary/50 hover:bg-white hover:shadow-soft transition-all group border border-transparent hover:border-border"
          >
            <div className="h-12 w-12 rounded-full bg-white grid place-items-center text-brand shadow-soft group-hover:bg-brand group-hover:text-white transition-colors">
              <it.icon className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold text-sm lg:text-base">{it.title}</p>
              <p className="text-xs text-muted-foreground">{it.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}