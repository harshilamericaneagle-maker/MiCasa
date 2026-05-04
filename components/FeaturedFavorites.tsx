"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { featuredFavorites } from "@/data/menu";

const badgeStyles: Record<(typeof featuredFavorites)[number]["badge"], string> = {
  "Customer Favorite": "bg-[#9b1c1c] text-white",
  "Fresh Flavor": "bg-[#2d6a4f] text-white",
  "Local Favorite": "bg-[#c45c26] text-white",
  "Must Try": "bg-[#1e1a18] text-[#faf6ef]",
  "Great Value": "bg-[#e8c547] text-[#1e1a18]",
};

export function FeaturedFavorites() {
  return (
    <section id="favorites" className="border-b border-[#9b1c1c]/10 bg-[#faf6ef] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#9b1c1c]">
              Customer favorites
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold text-[#1e1a18] sm:text-4xl">
              What Bloomingdale keeps ordering
            </h2>
            <p className="mt-3 max-w-xl text-[#4a4039]">
              Highlights styled for demo imagery — align naming with your POS menu when ready.
            </p>
          </div>
          <Link
            href="#menu"
            className="inline-flex w-fit items-center rounded-full border border-[#9b1c1c]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[#1e1a18] shadow-sm transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f] focus-visible:ring-offset-2"
          >
            See full menu
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredFavorites.map((dish, i) => (
            <motion.article
              key={dish.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="group overflow-hidden rounded-3xl border border-white/80 bg-white/80 shadow-[0_24px_60px_rgb(30_24_20_/_0.1)] backdrop-blur-xl"
            >
              <div className="relative aspect-[16/11] w-full overflow-hidden">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-[1.04]"
                  sizes="(max-width:768px) 100vw, 33vw"
                />
                <span
                  className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold ${badgeStyles[dish.badge]}`}
                >
                  {dish.badge}
                </span>
                {dish.isSample ? (
                  <span className="absolute right-4 top-4 rounded-full border border-white/60 bg-white/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[#1e1a18]">
                    Sample
                  </span>
                ) : null}
              </div>
              <div className="p-5">
                <h3 className="font-[family-name:var(--font-display)] text-xl text-[#1e1a18]">
                  {dish.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4a4039]">{dish.description}</p>
                <p className="mt-3 font-[family-name:var(--font-display)] text-2xl text-[#9b1c1c]">
                  {dish.price}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
