"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useCallback, useState } from "react";
import {
  businessInfo,
  directionsUrl,
  mapsSearchUrl,
  waitTimeUrl,
} from "@/data/business";

function IconClock(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
      <path d="M12 7v6l4 2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}
function IconPin(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path
        d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Z"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <circle cx="12" cy="10" r="2.3" fill="currentColor" />
    </svg>
  );
}
function IconBookmark(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path
        d="M6 4h12v16l-6-4-6 4V4Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function IconShare(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path
        d="M12 4v10M8 7l4-3 4 3M6 15v3h12v-3"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function IconPhone(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path
        d="M8 3h3l2 5-2 1a12 12 0 0 0 6 6l1-2 5 2v3a2 2 0 0 1-2 2A17 17 0 0 1 8 3Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function IconMenu(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path d="M5 7h14M5 12h14M5 17h14" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function QuickActionBar() {
  const [msg, setMsg] = useState<string | null>(null);

  const share = useCallback(async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: businessInfo.name,
          text: "Get directions & menu",
          url: mapsSearchUrl,
        });
        setMsg(null);
        return;
      }
      await navigator.clipboard.writeText(mapsSearchUrl);
      setMsg("Link copied.");
      setTimeout(() => setMsg(null), 2000);
    } catch {
      setMsg("Unable to share on this device.");
      setTimeout(() => setMsg(null), 2500);
    }
  }, []);

  const actions = [
    {
      label: "Wait time",
      href: waitTimeUrl,
      external: true,
      icon: IconClock,
    },
    {
      label: "Directions",
      href: directionsUrl,
      external: true,
      icon: IconPin,
    },
    {
      label: "Save",
      href: mapsSearchUrl,
      external: true,
      icon: IconBookmark,
    },
    {
      label: "Share",
      onClick: share,
      icon: IconShare,
    },
    {
      label: "Call",
      href: `tel:${businessInfo.phoneE164}`,
      icon: IconPhone,
    },
    {
      label: "Menu",
      href: businessInfo.menuUrl,
      external: true,
      icon: IconMenu,
    },
  ] as const;

  return (
    <section
      aria-label="Quick actions"
      className="border-b border-[#9b1c1c]/10 bg-gradient-to-b from-[#fff9f0] to-[#faf6ef] py-6"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.22em] text-[#6b5d52]">
          Like Google · quick actions
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-3 sm:gap-4">
          {actions.map((a, i) => {
            const Icon = a.icon;
            const inner = (
              <>
                <Icon className="h-5 w-5 text-[#9b1c1c]" />
                <span className="mt-1 block text-center text-[11px] font-semibold leading-tight text-[#1e1a18]">
                  {a.label}
                </span>
              </>
            );
            return (
              <motion.div
                key={a.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {"onClick" in a && a.onClick ? (
                  <button
                    type="button"
                    onClick={a.onClick}
                    className="flex w-[92px] flex-col items-center rounded-2xl border border-white/80 bg-white/90 px-3 py-3 shadow-[0_14px_34px_rgb(30_24_20_/_0.08)] backdrop-blur focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f] sm:w-[104px]"
                  >
                    {inner}
                  </button>
                ) : "href" in a ? (
                  <Link
                    href={a.href}
                    {...("external" in a && a.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="flex w-[92px] flex-col items-center rounded-2xl border border-white/80 bg-white/90 px-3 py-3 shadow-[0_14px_34px_rgb(30_24_20_/_0.08)] backdrop-blur focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f] sm:w-[104px]"
                  >
                    {inner}
                  </Link>
                ) : null}
              </motion.div>
            );
          })}
        </div>
        {msg ? (
          <p className="mt-3 text-center text-sm text-[#4a4039]" role="status">
            {msg}
          </p>
        ) : null}
        <p className="mt-3 text-center text-xs text-[#6b5d52]">
          Menu hosted on <span className="font-semibold">{businessInfo.menuSource}</span> — link
          opens in a new tab.
        </p>
      </div>
    </section>
  );
}
