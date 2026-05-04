"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { businessInfo, directionsUrl } from "@/data/business";

export function FloatingMobileCTA() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[65] flex justify-center pb-4 md:hidden">
      <motion.div
        initial={{ y: 90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 26, delay: 0.35 }}
        className="pointer-events-auto flex w-[min(94vw,440px)] gap-2 rounded-2xl border border-[#9b1c1c]/15 bg-[#faf6ef]/95 p-2 shadow-[0_20px_60px_rgb(30_24_20_/_0.18)] backdrop-blur-xl"
      >
        <Link
          href={`tel:${businessInfo.phoneE164}`}
          className="flex flex-1 items-center justify-center rounded-xl bg-[#9b1c1c] py-3 text-sm font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f] focus-visible:ring-offset-2"
        >
          Call
        </Link>
        <Link
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center rounded-xl border border-[#9b1c1c]/20 bg-white py-3 text-sm font-semibold text-[#1e1a18] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f] focus-visible:ring-offset-2"
        >
          Directions
        </Link>
        <Link
          href={businessInfo.menuUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center rounded-xl border border-[#2d6a4f]/40 bg-[#e8f5ef] py-3 text-sm font-semibold text-[#1e4d3a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f] focus-visible:ring-offset-2"
        >
          Menu
        </Link>
      </motion.div>
    </div>
  );
}
