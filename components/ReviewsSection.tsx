"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { reviewSummaries } from "@/data/menu";
import { businessInfo, reviewUrl } from "@/data/business";

function Stars({ n }: { n: number }) {
  return (
    <span className="text-[#e8c547]" aria-label={`${n} out of 5 stars`}>
      {"★".repeat(n)}
      <span className="text-[#1e1a18]/12">{"★".repeat(5 - n)}</span>
    </span>
  );
}

export function ReviewsSection() {
  return (
    <section id="reviews" className="border-b border-[#9b1c1c]/10 bg-[#faf6ef] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#9b1c1c]">
              Reviews
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold text-[#1e1a18] sm:text-4xl">
              Loved by locals
            </h2>
            <p className="mt-3 text-lg text-[#4a4039]">
              <span className="font-semibold text-[#1e1a18]">{businessInfo.rating} stars</span>{" "}
              from{" "}
              <span className="font-semibold text-[#1e1a18]">{businessInfo.reviews} Google reviews</span>{" "}
              — sample cards reflect typical guest sentiment (not verbatim quotes).
            </p>
          </div>
          <div className="rounded-2xl border border-[#9b1c1c]/15 bg-white/80 px-5 py-4 text-center shadow-sm backdrop-blur">
            <p className="text-3xl font-bold text-[#1e1a18]">{businessInfo.rating}</p>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#6b5d52]">
              Google rating
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {reviewSummaries.map((r, i) => (
            <motion.article
              key={r.quote}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.42, delay: i * 0.04 }}
              className="rounded-2xl border border-white/80 bg-white/85 p-5 shadow-[0_18px_44px_rgb(30_24_20_/_0.08)] backdrop-blur-lg"
            >
              <Stars n={r.rating} />
              <p className="mt-3 text-sm leading-relaxed text-[#4a4039]">&ldquo;{r.quote}&rdquo;</p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-[#6b5d52]">
                — {r.attribution}
              </p>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#2d6a4f]/20 bg-[#e8f5ef] p-6">
          <p className="text-[#1e4d3a]">
            <span className="font-semibold">Enjoyed your visit?</span> Leave a Google review and
            tell Bloomingdale what you loved.
          </p>
          <Link
            href={reviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-full bg-[#9b1c1c] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_12px_30px_rgb(155_28_28_/_0.32)] transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f] focus-visible:ring-offset-2"
          >
            Leave a Google review
          </Link>
        </div>
      </div>
    </section>
  );
}
