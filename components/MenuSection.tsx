"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { menuCategories } from "@/data/menu";
import { MenuCard } from "@/components/MenuCard";

export function MenuSection() {
  const [active, setActive] = useState(menuCategories[0]?.id ?? "tacos");
  const activeCat = useMemo(
    () => menuCategories.find((c) => c.id === active) ?? menuCategories[0],
    [active],
  );

  return (
    <section id="menu" className="border-b border-[#9b1c1c]/10 bg-[#f0ebe3] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#9b1c1c]">
            Menu
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold text-[#1e1a18] sm:text-4xl">
            Explore our flavors
          </h2>
          <p className="mt-3 text-lg text-[#4a4039]">
            Sample menu for layout — swap items/prices with your official Mi Casa menu files any
            time.
          </p>
        </div>

        <div
          className="mt-8 flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="tablist"
          aria-label="Menu categories"
        >
          {menuCategories.map((cat) => {
            const selected = cat.id === active;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(cat.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
                  selected
                    ? "bg-[#9b1c1c] text-white shadow-[0_10px_28px_rgb(155_28_28_/_0.28)]"
                    : "border border-[#9b1c1c]/15 bg-white/80 text-[#1e1a18] hover:border-[#c45c26]/45"
                }`}
              >
                {cat.category}
              </button>
            );
          })}
        </div>

        <motion.div
          key={activeCat.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {activeCat.items.map((item, i) => (
            <MenuCard key={item.id} item={item} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
