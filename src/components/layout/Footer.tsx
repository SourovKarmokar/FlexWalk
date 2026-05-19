import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Youtube, Twitter, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-footer text-white/80 pt-12 lg:pt-16 pb-6 mt-6 lg:mt-10">
      <div className="container-px mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-full bg-brand grid place-items-center font-display text-lg font-bold text-white">F</div>
              <span className="font-display text-2xl font-bold text-white">FlexWalk</span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm">
              A luxury Bangladeshi fashion house crafting heirloom-quality clothing for the
              modern wardrobe. Hand-finished in Dhaka.
            </p>
            <div className="space-y-2 text-sm">
              <a href="tel:+8801337018777" className="flex items-center gap-2 hover:text-white">
                <Phone className="h-4 w-4 text-brand" /><span>+8801337018777</span>
              </a>
              <a href="mailto:hello@digitalwebars.com" className="flex items-center gap-2 hover:text-white">
                <Mail className="h-4 w-4 text-brand" /><span>hello@digitalwebars.com</span>
              </a>
            </div>
            <div className="flex gap-3 pt-2">
              {[Facebook, Instagram, Twitter, Youtube].map((Ic, i) => (
                <a key={i} href="#" aria-label="social" className="h-9 w-9 rounded-full border border-white/15 grid place-items-center hover:bg-brand hover:border-brand transition-colors">
                  <Ic className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-white font-semibold text-sm tracking-wide uppercase">Top Services</h4>
            <ul className="space-y-2.5 text-sm">
              {["E-Commerce Website", "Business Website", "Server Side Tracking", "Facebook Ads", "Google Ads"].map((x) => (
                <li key={x}><a href="#" className="hover:text-white transition-colors">{x}</a></li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-white font-semibold text-sm tracking-wide uppercase">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/about" className="hover:text-white">About Us</Link></li>
              <li><Link to="/about" className="hover:text-white">Team</Link></li>
              <li><Link to="/blog" className="hover:text-white">Blog</Link></li>
              <li><Link to="/contact" className="hover:text-white">Contact Us</Link></li>
              <li><a href="#" className="hover:text-white">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-5">
            <h4 className="text-white font-semibold text-sm tracking-wide uppercase">Locations</h4>
            <div className="space-y-4 text-sm">
              <div>
                <p className="text-white font-medium mb-1 flex items-center gap-2"><MapPin className="h-4 w-4 text-brand" />Texas Office</p>
                <p>3400 Silverstone Dr # 110, Plano, TX 75023</p>
              </div>
              <div>
                <p className="text-white font-medium mb-1 flex items-center gap-2"><MapPin className="h-4 w-4 text-brand" />New York Office</p>
                <p>2530 Morgan Avenue, Bronx, NY 10469</p>
              </div>
              <div>
                <p className="text-white font-medium mb-1 flex items-center gap-2"><MapPin className="h-4 w-4 text-brand" />Bangladesh Office</p>
                <p>40/5 Abdul Hadi Lane, Bangshal, Dhaka 1100</p>
              </div>
            </div>

            <form onSubmit={(e) => e.preventDefault()} className="flex w-full max-w-md rounded-full overflow-hidden border border-white/15 bg-white/5">
              <input type="email" placeholder="Your email address" className="flex-1 bg-transparent px-4 py-2.5 text-sm placeholder:text-white/40 outline-none" />
              <button className="bg-brand text-white px-5 text-sm font-medium hover:opacity-90">Subscribe</button>
            </form>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>© 2026 FlexWalk. All rights reserved.</p>
          <p>
            Designed and Developed by{" "}
            <a href="https://digitalwebars.com/" className="text-white hover:text-brand transition-colors">
              Digital Webars
            </a>
          </p>
          <div className="flex gap-2 opacity-70">
            {["VISA", "MC", "AMEX", "bKash", "Nagad"].map((p) => (
              <span key={p} className="px-2 py-1 rounded-md bg-white/10 text-[10px] font-semibold tracking-wide">{p}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}