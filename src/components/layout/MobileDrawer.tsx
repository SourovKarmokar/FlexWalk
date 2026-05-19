import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

type NavItem = { label: string; href: string };

export function MobileDrawer({
  open,
  onClose,
  nav,
}: {
  open: boolean;
  onClose: () => void;
  nav: NavItem[];
}) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-50 xl:hidden"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed left-0 top-0 h-full w-[85%] max-w-sm bg-white z-50 xl:hidden flex flex-col"
          >
            <div className="flex items-center justify-between h-16 px-5 border-b">
              <span className="font-display text-xl font-bold">FlexWalk</span>
              <button onClick={onClose} className="p-2 -mr-2"><X className="h-5 w-5" /></button>
            </div>
            <nav className="flex-1 overflow-auto p-5 space-y-1">
              {nav.map((n) => (
                <Link
                  key={n.label}
                  to={n.href}
                  onClick={onClose}
                  className="block py-3 text-base font-medium border-b last:border-b-0"
                >
                  {n.label}
                </Link>
              ))}
            </nav>
            <div className="p-5 border-t space-y-2">
              <Link to="/login" onClick={onClose} className="block text-center py-2.5 rounded-md bg-brand text-white font-medium">
                Sign in
              </Link>
              <a href="tel:+8801904446104" className="block text-center text-sm text-muted-foreground">
                +8801904-446104
              </a>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}