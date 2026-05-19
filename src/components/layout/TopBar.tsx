import { Phone, MapPin, Truck, Globe } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function TopBar() {
  return (
    <div className="bg-brand text-white text-xs">
      <div className="container-px mx-auto max-w-[1440px] flex h-9 items-center justify-between gap-4">
        <p className="hidden sm:block font-medium tracking-wide">
          24-hour delivery available within Dhaka!
        </p>
        <p className="sm:hidden font-medium">Free delivery in Dhaka</p>
        <div className="flex items-center gap-5">
          <a href="tel:+8801904446104" className="flex items-center gap-1.5 hover:opacity-90">
            <Phone className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">+8801904-446104</span>
          </a>
          <Link to="/" className="hidden md:flex items-center gap-1.5 hover:opacity-90">
            <Truck className="h-3.5 w-3.5" /> Track Order
          </Link>
          <Link to="/" className="hidden md:flex items-center gap-1.5 hover:opacity-90">
            <MapPin className="h-3.5 w-3.5" /> Stores
          </Link>
          <button className="hidden md:flex items-center gap-1.5 hover:opacity-90">
            <Globe className="h-3.5 w-3.5" /> EN
          </button>
        </div>
      </div>
    </div>
  );
}