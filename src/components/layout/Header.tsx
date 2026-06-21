"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import Logo from "./Logo";
import { nav, site } from "@/lib/site";
import { Cart, Close, Leaf, Menu, Phone } from "@/components/ui/Icons";

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [promoOpen, setPromoOpen] = useState(true);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const lenis = (window as unknown as { lenis?: { stop: () => void; start: () => void } }).lenis;
    if (menuOpen) lenis?.stop();
    else lenis?.start();
  }, [menuOpen]);

  const solid = scrolled || !isHome;

  const handleAnchor = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    setMenuOpen(false);
    if (href.startsWith("/#") && isHome) {
      e.preventDefault();
      const lenis = (window as unknown as { lenis?: { scrollTo: (t: string, o?: object) => void } }).lenis;
      const target = href.replace("/", "");
      if (lenis) lenis.scrollTo(target, { offset: -90 });
      else document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Promo bar */}
      <AnimatePresence>
        {promoOpen && (
          <motion.div
            initial={{ height: 40, opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden bg-abyss"
          >
            <div className="wrap flex h-10 items-center justify-center gap-3 text-center">
              <Leaf className="h-3.5 w-3.5 shrink-0 text-brass" />
              <p className="truncate text-[0.72rem] tracking-wide text-haze sm:text-xs">
                {site.promo}
              </p>
              <button
                aria-label="Dismiss announcement"
                onClick={() => setPromoOpen(false)}
                className="absolute right-4 text-muteddark transition hover:text-haze sm:right-8"
              >
                <Close className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Nav */}
      <div
        className={`transition-all duration-500 ${
          solid
            ? "border-b border-white/5 bg-pine/85 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <div className="wrap flex h-[72px] items-center justify-between">
          <Logo tone="light" />

          <nav className="hidden items-center gap-9 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={(e) => handleAnchor(e, item.href)}
                className="text-[0.92rem] text-haze/90 transition-colors duration-300 hover:text-brass"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-4">
            <Link
              href="/shop"
              className="hidden text-[0.92rem] text-haze/80 transition hover:text-brass md:inline"
            >
              Log in
            </Link>
            <Link
              href="/#consult"
              onClick={(e) => handleAnchor(e, "/#consult")}
              className="btn btn-brass hidden !px-5 !py-2.5 !text-[0.85rem] sm:inline-flex"
            >
              <Phone className="h-4 w-4" />
              Book free consult
            </Link>
            <Link
              href="/shop"
              aria-label="Cart"
              className="text-haze/90 transition hover:text-brass"
            >
              <Cart className="h-[1.35rem] w-[1.35rem]" />
            </Link>
            <button
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              className="text-haze lg:hidden"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[60] flex flex-col bg-abyss px-6 py-6 lg:hidden"
          >
            <div className="flex items-center justify-between">
              <Logo tone="light" />
              <button
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
                className="text-haze"
              >
                <Close className="h-6 w-6" />
              </button>
            </div>
            <nav className="mt-14 flex flex-col gap-2">
              {nav.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.07 }}
                >
                  <Link
                    href={item.href}
                    onClick={(e) => handleAnchor(e, item.href)}
                    className="block border-b border-white/8 py-4 font-display text-3xl text-ivorytext"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mt-auto flex flex-col gap-3">
              <Link
                href="/#consult"
                onClick={(e) => handleAnchor(e, "/#consult")}
                className="btn btn-brass w-full"
              >
                Book your free consult
              </Link>
              <Link href="/shop" onClick={() => setMenuOpen(false)} className="btn btn-ghost w-full text-haze">
                Explore protocols
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
