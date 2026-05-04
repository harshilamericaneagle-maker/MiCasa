"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  businessInfo,
  directionsUrl,
  heroCopy,
  waitTimeUrl,
} from "@/data/business";

const ThreeDFoodShowcase = dynamic(
  () =>
    import("@/components/three/ThreeDFoodShowcase").then((m) => ({
      default: m.ThreeDFoodShowcase,
    })),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[min(52vh,460px)] w-full max-w-xl items-center justify-center rounded-[2rem] border border-white/60 bg-white/40 md:h-[480px]">
        <span className="text-sm font-medium text-[#6b5d52]">Loading flavors…</span>
      </div>
    ),
  },
);

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden border-b border-[#9b1c1c]/10 bg-[#faf6ef]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-28 top-0 h-80 w-80 rounded-full bg-[#ffd8c2]/55 blur-3xl" />
        <div className="absolute right-[-25%] top-10 h-[26rem] w-[26rem] rounded-full bg-[#c8edd8]/45 blur-3xl" />
        <div className="absolute bottom-[-35%] left-1/4 h-96 w-96 rounded-full bg-[#9b1c1c]/10 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#9b1c1c]/15 bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#6b5d52] backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#2d6a4f]" aria-hidden />
            {businessInfo.status} · {businessInfo.closingTime}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="mt-5 font-[family-name:var(--font-display)] text-4xl font-semibold leading-[1.1] tracking-tight text-[#1e1a18] sm:text-5xl lg:text-[3.1rem]"
          >
            {heroCopy.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 max-w-xl text-lg leading-relaxed text-[#4a4039]"
          >
            {heroCopy.subheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-6 flex flex-wrap gap-2"
          >
            <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-[#1e1a18] shadow-sm backdrop-blur">
              {businessInfo.rating} Google ★
            </span>
            <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-[#1e1a18] shadow-sm backdrop-blur">
              {businessInfo.reviews} reviews
            </span>
            <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-[#1e1a18] shadow-sm backdrop-blur">
              {businessInfo.priceRange}
            </span>
            <span className="rounded-full border border-[#2d6a4f]/25 bg-[#e8f5ef] px-3 py-1 text-xs font-semibold text-[#1e4d3a]">
              {businessInfo.status} · {businessInfo.closingTime}
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link
              href={businessInfo.menuUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-[#9b1c1c] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_34px_rgb(155_28_28_/_0.32)] transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f] focus-visible:ring-offset-2"
            >
              View menu
            </Link>
            <Link
              href={`tel:${businessInfo.phoneE164}`}
              className="inline-flex items-center justify-center rounded-full border border-[#9b1c1c]/20 bg-white/80 px-6 py-3 text-sm font-semibold text-[#1e1a18] backdrop-blur transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f] focus-visible:ring-offset-2"
            >
              Call {businessInfo.phone}
            </Link>
            <Link
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-[#1e1a18]/10 bg-[#1e1a18] px-6 py-3 text-sm font-semibold text-[#faf6ef] shadow-[0_14px_34px_rgb(30_24_20_/_0.25)] transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e8c547] focus-visible:ring-offset-2"
            >
              Get directions
            </Link>
            <Link
              href={waitTimeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-[#2d6a4f]/35 bg-[#e8f5ef] px-6 py-3 text-sm font-semibold text-[#1e4d3a] transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f] focus-visible:ring-offset-2"
            >
              Check wait time
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-xl">
            <div className="absolute -inset-8 rounded-[2.5rem] bg-[radial-gradient(circle_at_25%_15%,rgb(255_255_255_/_0.95),transparent_55%)] opacity-90 blur-2xl" />
            <div className="relative rounded-[2rem] border border-white/70 bg-white/45 p-4 shadow-[0_30px_80px_rgb(30_24_20_/_0.12)] backdrop-blur-2xl">
              <ThreeDFoodShowcase />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
