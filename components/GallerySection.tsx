"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useMemo, useState } from "react";
import {
  galleryImages,
  type GalleryCategory,
} from "@/data/menu";

const filterLabels: (GalleryCategory | "All")[] = [
  "All",
  "Food",
  "Drinks",
  "Interior",
  "Exterior",
  "Customer Favorites",
];

export function GallerySection() {
  const [active, setActive] = useState<GalleryCategory | "All">("All");
  const filtered = useMemo(() => {
    if (active === "All") return galleryImages;
    return galleryImages.filter((g) => g.category === active);
  }, [active]);

  return (
    <section id="gallery" className="border-b border-[#9b1c1c]/10 bg-[#f0ebe3] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#9b1c1c]">
            Gallery
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold text-[#1e1a18] sm:text-4xl">
            The Mi Casa table
          </h2>
          <p className="mt-3 text-lg text-[#4a4039]">
            Placeholder photography — drop in your real food, bar, and dining room shots.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Gallery categories">
          {filterLabels.map((f) => {
            const selected = f === active;
            return (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(f)}
                className={`rounded-full px-3 py-1.5 text-sm font-semibold transition ${
                  selected
                    ? "bg-[#1e1a18] text-[#faf6ef]"
                    : "border border-[#9b1c1c]/15 bg-white/70 text-[#1e1a18] hover:border-[#c45c26]/45"
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3"
          >
            {filtered.map((img, i) => (
              <motion.figure
                key={`${active}-${img.src}`}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8%" }}
                transition={{ duration: 0.4, delay: i * 0.03 }}
                className={`group relative mb-4 break-inside-avoid overflow-hidden rounded-2xl border border-white/80 bg-white/50 shadow-[0_18px_50px_rgb(30_24_20_/_0.08)] ${
                  img.aspect === "tall"
                    ? "min-h-[380px]"
                    : img.aspect === "wide"
                      ? "min-h-[240px]"
                      : "min-h-[280px]"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  loading="lazy"
                  className="object-cover transition duration-500 group-hover:scale-[1.05]"
                  sizes="(max-width:768px) 100vw, 33vw"
                />
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1e1a18]/75 to-transparent p-4 text-sm font-medium text-white opacity-0 transition group-hover:opacity-100">
                  {img.alt}
                  <span className="mt-1 block text-xs font-normal text-[#faf6ef]/85">
                    {img.category}
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
