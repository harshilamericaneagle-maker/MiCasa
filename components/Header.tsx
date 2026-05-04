"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { businessInfo, directionsUrl } from "@/data/business";

const links = [
  { href: "#home", label: "Home" },
  { href: "#menu", label: "Menu" },
  { href: "#about", label: "About" },
  { href: "#favorites", label: "Favorites" },
  { href: "#reviews", label: "Reviews" },
  { href: "#gallery", label: "Gallery" },
  { href: "#location", label: "Location" },
  { href: "#contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-[70] transition-[background,box-shadow] duration-300 ${
        scrolled
          ? "border-b border-[#9b1c1c]/15 bg-[#faf6ef]/92 shadow-[0_12px_40px_rgb(30_24_20_/_0.08)] backdrop-blur-xl"
          : "border-b border-transparent bg-[#faf6ef]/85 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="#home"
          className="group flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf6ef]"
        >
          <span className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight text-[#1e1a18] sm:text-xl">
            {businessInfo.name}
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#6b5d52]">
            {businessInfo.type}
          </span>
        </Link>

        <nav className="hidden items-center gap-6 xl:flex" aria-label="Primary">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-[#4a4039] transition-colors hover:text-[#9b1c1c]"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href={`tel:${businessInfo.phoneE164}`}
            className="hidden rounded-full bg-[#9b1c1c] px-4 py-2 text-sm font-semibold text-white shadow-[0_8px_24px_rgb(155_28_28_/_0.3)] transition-transform hover:-translate-y-0.5 sm:inline-flex"
          >
            Call now
          </Link>
          <Link
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full border border-[#9b1c1c]/25 bg-white/80 px-4 py-2 text-sm font-semibold text-[#1e1a18] shadow-sm transition-transform hover:-translate-y-0.5 md:inline-flex"
          >
            Directions
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#9b1c1c]/15 bg-white/80 text-[#1e1a18] shadow-sm backdrop-blur xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Open menu</span>
            <span className="flex flex-col gap-1.5">
              <span
                className={`block h-0.5 w-6 rounded bg-current transition ${open ? "translate-y-2 rotate-45" : ""}`}
              />
              <span
                className={`block h-0.5 w-6 rounded bg-current ${open ? "opacity-0" : ""}`}
              />
              <span
                className={`block h-0.5 w-6 rounded bg-current transition ${open ? "-translate-y-2 -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-[#9b1c1c]/10 bg-[#faf6ef]/98 backdrop-blur-xl xl:hidden"
            id="mobile-nav"
          >
            <nav className="flex max-h-[min(70vh,calc(100dvh-5rem))] flex-col gap-1 overflow-y-auto px-4 py-4" aria-label="Mobile">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-3 text-base font-medium text-[#1e1a18] hover:bg-white/80"
                >
                  {l.label}
                </Link>
              ))}
              <div className="mt-2 grid grid-cols-2 gap-2">
                <Link
                  href={`tel:${businessInfo.phoneE164}`}
                  onClick={() => setOpen(false)}
                  className="rounded-xl bg-[#9b1c1c] py-3 text-center text-sm font-semibold text-white"
                >
                  Call now
                </Link>
                <Link
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="rounded-xl border border-[#9b1c1c]/25 bg-white py-3 text-center text-sm font-semibold"
                >
                  Directions
                </Link>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
