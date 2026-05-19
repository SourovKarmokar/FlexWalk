import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, MapPin } from "lucide-react";

export const Route = createFileRoute("/contact")({ component: ContactPage });

function ContactPage() {
  return (
    <div className="container-px mx-auto max-w-[1280px] py-12 lg:py-20">
      <header className="text-center max-w-2xl mx-auto mb-14">
        <p className="text-xs uppercase tracking-[0.3em] text-brand font-semibold mb-3">Contact</p>
        <h1 className="font-display text-4xl lg:text-5xl font-bold">Let's talk</h1>
        <p className="mt-3 text-muted-foreground">Questions about a product, an order, or wholesale enquiries — we're here.</p>
      </header>
      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
        <form onSubmit={(e) => e.preventDefault()} className="space-y-4 rounded-2xl border p-6 lg:p-10 bg-white">
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-xs font-medium text-muted-foreground">Name</span>
              <input className="mt-1 w-full h-11 px-4 rounded-lg border" />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-muted-foreground">Email</span>
              <input type="email" className="mt-1 w-full h-11 px-4 rounded-lg border" />
            </label>
          </div>
          <label className="block">
            <span className="text-xs font-medium text-muted-foreground">Subject</span>
            <input className="mt-1 w-full h-11 px-4 rounded-lg border" />
          </label>
          <label className="block">
            <span className="text-xs font-medium text-muted-foreground">Message</span>
            <textarea rows={6} className="mt-1 w-full px-4 py-3 rounded-lg border resize-none" />
          </label>
          <button className="bg-foreground hover:bg-brand text-background px-7 py-3 rounded-full font-medium transition-colors">Send message</button>
        </form>
        <div className="space-y-6">
          {[
            { icon: Phone, title: "Hotline", body: "+8801337018777" },
            { icon: Mail, title: "Email", body: "hello@digitalwebars.com" },
            { icon: MapPin, title: "Atelier", body: "40/5 Abdul Hadi Lane, Bangshal, Dhaka 1100" },
          ].map((c) => (
            <div key={c.title} className="flex gap-4 p-5 rounded-2xl border bg-white">
              <div className="h-11 w-11 rounded-full bg-brand/10 text-brand grid place-items-center">
                <c.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold">{c.title}</p>
                <p className="text-sm text-muted-foreground mt-1">{c.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}