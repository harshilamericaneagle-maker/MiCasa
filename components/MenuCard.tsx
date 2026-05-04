"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import type { MenuItem } from "@/data/menu";
import { businessInfo } from "@/data/business";

type MenuCardProps = {
  item: MenuItem;
  index: number;
};

export function MenuCard({ item, index }: MenuCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [fav, setFav] = useState(false);

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", `${(-y * 9).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(x * 12).toFixed(2)}deg`);
  }

  function onLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12%" }}
      transition={{ duration: 0.42, delay: index * 0.04 }}
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        transform:
          "perspective(1100px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translateZ(0)",
        transition: "transform 0.1s ease-out, box-shadow 0.1s ease-out",
        boxShadow:
          "0 22px 50px rgb(30 24 20 / 0.12), 0 0 0 1px rgb(155 28 28 / 0.12), inset 0 1px 0 rgb(255 255 255 / 0.75)",
      }}
      className="group relative overflow-hidden rounded-2xl border border-white/80 bg-white/80 backdrop-blur-xl"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width:768px) 100vw, 33vw"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1e1a18]/60 via-transparent to-transparent" />
        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span className="rounded-full bg-[#9b1c1c] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-white">
            {item.categoryBadge}
          </span>
          {item.isSample ? (
            <span className="rounded-full border border-white/50 bg-white/80 px-2.5 py-0.5 text-[10px] font-semibold text-[#1e1a18]">
              Sample
            </span>
          ) : null}
        </div>
        <button
          type="button"
          onClick={() => setFav((v) => !v)}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/50 bg-white/80 text-lg shadow-sm backdrop-blur transition hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f] focus-visible:ring-offset-2"
          aria-pressed={fav}
          aria-label={fav ? "Remove from favorites" : "Add to favorites"}
        >
          {fav ? "♥" : "♡"}
        </button>
        <p className="absolute bottom-3 right-4 font-[family-name:var(--font-display)] text-2xl text-white drop-shadow">
          {item.price}
        </p>
      </div>
      <div className="p-5">
        <h3 className="font-[family-name:var(--font-display)] text-lg text-[#1e1a18]">
          {item.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#4a4039]">{item.description}</p>
        <p className="mt-1 text-xs text-[#6b5d52]">
          Illustration only — confirm details on the official menu.
        </p>
        <Link
          href={`tel:${businessInfo.phoneE164}`}
          className="mt-4 flex w-full items-center justify-center rounded-xl bg-[#9b1c1c] py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgb(155_28_28_/_0.28)] transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f] focus-visible:ring-offset-2"
        >
          Call to order
        </Link>
      </div>
    </motion.article>
  );
}
