"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useCallback, useState } from "react";
import { businessInfo, directionsUrl, hoursRows, mapsEmbedUrl } from "@/data/business";

export function LocationSection() {
  const [shareMsg, setShareMsg] = useState<string | null>(null);

  const shareLocation = useCallback(async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: businessInfo.name,
          text: directionsUrl,
          url: directionsUrl,
        });
        setShareMsg(null);
        return;
      }
      await navigator.clipboard.writeText(directionsUrl);
      setShareMsg("Directions link copied.");
      setTimeout(() => setShareMsg(null), 2200);
    } catch {
      setShareMsg("Unable to share — try copying from Google Maps.");
      setTimeout(() => setShareMsg(null), 2800);
    }
  }, []);

  return (
    <section id="location" className="border-b border-[#9b1c1c]/10 bg-[#faf6ef] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#9b1c1c]">
            Visit
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold text-[#1e1a18] sm:text-4xl">
            Find Mi Casa in Bloomingdale
          </h2>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.12fr]">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.45 }}
            className="rounded-3xl border border-white/80 bg-white/85 p-6 shadow-[0_24px_60px_rgb(30_24_20_/_0.08)] backdrop-blur-xl sm:p-8"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#6b5d52]">
              {businessInfo.name}
            </p>
            <p className="mt-3 font-[family-name:var(--font-display)] text-2xl text-[#1e1a18]">
              {businessInfo.address}
            </p>
            <p className="mt-4 inline-flex flex-wrap gap-2">
              <span className="rounded-full bg-[#e8f5ef] px-3 py-1 text-xs font-semibold text-[#1e4d3a]">
                {businessInfo.status} · {businessInfo.closingTime}
              </span>
              <span className="rounded-full bg-[#fff4d6] px-3 py-1 text-xs font-semibold text-[#7a5a12]">
                {businessInfo.priceRange}
              </span>
            </p>

            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.28em] text-[#6b5d52]">
              Phone
            </p>
            <Link
              href={`tel:${businessInfo.phoneE164}`}
              className="mt-2 inline-block text-lg font-semibold text-[#9b1c1c] hover:underline"
            >
              {businessInfo.phone}
            </Link>

            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.28em] text-[#6b5d52]">
              Hours
            </p>
            <ul className="mt-3 space-y-2 text-[#4a4039]">
              {hoursRows.map((h) => (
                <li key={h.label} className="flex justify-between gap-4 text-sm">
                  <span className="font-medium text-[#1e1a18]">{h.label}</span>
                  <span>{h.value}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded-full bg-[#9b1c1c] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_12px_30px_rgb(155_28_28_/_0.28)] transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f] focus-visible:ring-offset-2"
              >
                Get directions
              </Link>
              <Link
                href={`tel:${businessInfo.phoneE164}`}
                className="inline-flex rounded-full border border-[#9b1c1c]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#1e1a18] transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f] focus-visible:ring-offset-2"
              >
                Call now
              </Link>
              <button
                type="button"
                onClick={shareLocation}
                className="inline-flex rounded-full border border-[#9b1c1c]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#1e1a18] transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f] focus-visible:ring-offset-2"
              >
                Share location
              </button>
              <Link
                href={businessInfo.menuUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded-full border border-[#2d6a4f]/35 bg-[#e8f5ef] px-5 py-2.5 text-sm font-semibold text-[#1e4d3a] transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f] focus-visible:ring-offset-2"
              >
                View menu
              </Link>
            </div>
            {shareMsg ? (
              <p className="mt-3 text-sm text-[#4a4039]" role="status">
                {shareMsg}
              </p>
            ) : null}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="overflow-hidden rounded-3xl border border-[#9b1c1c]/15 bg-[#1e1a18]/5 shadow-[0_30px_80px_rgb(30_24_20_/_0.12)]"
          >
            <iframe
              title={`Map of ${businessInfo.name}`}
              src={mapsEmbedUrl()}
              className="h-[min(52vh,460px)] w-full border-0 lg:h-full lg:min-h-[460px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
