"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { aboutCopy } from "@/data/business";

export function AboutSection() {
  return (
    <section id="about" className="border-b border-[#9b1c1c]/10 bg-[#f0ebe3] py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#9b1c1c]">
            Our story
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold text-[#1e1a18] sm:text-4xl">
            {aboutCopy.headline}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-[#4a4039]">{aboutCopy.body}</p>
        </div>

        <div className="grid grid-cols-2 gap-4 [perspective:1200px]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.5 }}
            className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/80 bg-white/50 shadow-[0_24px_60px_rgb(30_24_20_/_0.12)]"
          >
            <Image
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80&auto=format&fit=crop"
              alt="Food preparation in the kitchen"
              fill
              className="object-cover"
              sizes="(max-width:1024px) 50vw, 25vw"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1e1a18]/40 to-transparent" />
          </motion.div>
          <div className="mt-10 flex flex-col gap-4">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/80 bg-white/50 shadow-[0_24px_60px_rgb(30_24_20_/_0.1)]"
            >
              <Image
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80&auto=format&fit=crop"
                alt="Warm restaurant dining room"
                fill
                className="object-cover"
                sizes="(max-width:1024px) 50vw, 25vw"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/80 bg-white/50 shadow-[0_24px_60px_rgb(30_24_20_/_0.1)]"
            >
              <Image
                src="https://images.unsplash.com/photo-1528605248644-14dd01022da5?w=800&q=80&auto=format&fit=crop"
                alt="Family and community dining together"
                fill
                className="object-cover"
                sizes="(max-width:1024px) 50vw, 25vw"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
