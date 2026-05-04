"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { businessInfo, contactCopy, directionsUrl, waitTimeUrl } from "@/data/business";

export function ContactCTA() {
  return (
    <section id="contact" className="bg-[#f0ebe3] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-gradient-to-br from-[#9b1c1c] via-[#7f1515] to-[#1e1a18] p-8 text-[#faf6ef] shadow-[0_40px_100px_rgb(30_24_20_/_0.35)] sm:p-12"
        >
          <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-[#e8c547]/20 blur-3xl" />
          <div className="pointer-events-none absolute -left-16 bottom-0 h-60 w-60 rounded-full bg-[#2d6a4f]/25 blur-3xl" />

          <div className="relative max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#ffd8c2]">
              Mi Casa
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold sm:text-4xl">
              {contactCopy.headline}
            </h2>
            <p className="mt-4 max-w-xl text-lg text-[#f3e3df]">{contactCopy.subheadline}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={businessInfo.menuUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded-full bg-[#faf6ef] px-6 py-3 text-sm font-semibold text-[#9b1c1c] shadow-[0_14px_34px_rgb(0_0_0_/_0.2)] transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e8c547] focus-visible:ring-offset-2 focus-visible:ring-offset-[#7f1515]"
              >
                View menu
              </Link>
              <Link
                href={`tel:${businessInfo.phoneE164}`}
                className="inline-flex rounded-full border border-white/35 bg-white/10 px-6 py-3 text-sm font-semibold backdrop-blur transition hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e8c547] focus-visible:ring-offset-2 focus-visible:ring-offset-[#7f1515]"
              >
                Call {businessInfo.phone}
              </Link>
              <Link
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded-full border border-white/35 bg-white/10 px-6 py-3 text-sm font-semibold backdrop-blur transition hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e8c547] focus-visible:ring-offset-2 focus-visible:ring-offset-[#7f1515]"
              >
                Get directions
              </Link>
              <Link
                href={waitTimeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded-full border border-[#c8edd8]/40 bg-[#2d6a4f]/35 px-6 py-3 text-sm font-semibold text-[#e8f5ef] backdrop-blur transition hover:bg-[#2d6a4f]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e8c547] focus-visible:ring-offset-2 focus-visible:ring-offset-[#7f1515]"
              >
                Check wait time
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
