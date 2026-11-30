// components/Navbar.tsx
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { Menu, X, ArrowUp } from "lucide-react";
import { SALON_CONFIG } from "@/lib/salon-config";
import { EDITORIAL_EASE } from "./MotionPrimitives";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const mobile = () =>{
      setMobileOpen(false);
    }
    mobile();
  }, [pathname]);

  const isHomeHero = pathname === "/" && !scrolled;

  return (
    <>
      <motion.div
        style={{ scaleX: scrollYProgress, transformOrigin: "0%" }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gold z-50 pointer-events-none"
      />
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          isHomeHero
            ? "bg-transparent text-surface py-5"
            : "bg-ivory/95 backdrop-blur-md text-espresso border-b border-champagne py-3.5 shadow-xs"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          <Link
            href="/"
            className="font-serif text-2xl sm:text-3xl text-gold tracking-wide font-semibold"
          >
            {SALON_CONFIG.brand.name}
          </Link>

          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative text-xs uppercase tracking-[0.2em] py-1 transition-colors ${
                    active
                      ? isHomeHero
                        ? "text-gold-light font-medium"
                        : "text-gold-ink font-medium"
                      : isHomeHero
                        ? "text-surface/90 hover:text-surface"
                        : "text-espresso/80 hover:text-espresso"
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="activeNavUnderline"
                      transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-gold"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/book"
              className="px-5 py-2.5 text-xs uppercase tracking-[0.2em] font-medium bg-gold text-espresso hover:bg-champagne transition-colors"
            >
              Book Now
            </Link>
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-xs focus:outline-none focus:ring-2 focus:ring-gold"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              className="md:hidden bg-ivory text-espresso border-b border-champagne overflow-hidden"
            >
              <div className="px-6 py-6 flex flex-col gap-4">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="font-serif text-2xl border-b border-champagne/60 pb-2"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href="/book"
                  className="mt-2 text-center py-3 bg-espresso text-surface text-xs uppercase tracking-[0.2em]"
                >
                  Book an Appointment
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <ScrollToTopButton />
    </>
  );
}

export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="Scroll to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.96 }}
          className="fixed bottom-6 right-6 z-40 w-11 h-11 bg-espresso text-surface border border-gold/40 flex items-center justify-center shadow-lg cursor-pointer"
        >
          <ArrowUp className="w-4 h-4 text-gold-light" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}