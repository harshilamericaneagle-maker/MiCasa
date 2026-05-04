import Link from "next/link";
import { businessInfo } from "@/data/business";

const footerLinks = [
  { href: "#home", label: "Home" },
  { href: "#menu", label: "Menu" },
  { href: "#about", label: "About" },
  { href: "#reviews", label: "Reviews" },
  { href: "#location", label: "Location" },
  { href: "#contact", label: "Contact" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-[#9b1c1c]/20 bg-[#1e1a18] py-12 text-[#d7cfc7]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <p className="font-[family-name:var(--font-display)] text-xl text-[#faf6ef]">
            {businessInfo.name}
          </p>
          <p className="mt-2 text-sm text-[#c8bfb6]">{businessInfo.type}</p>
          <p className="mt-4 text-sm leading-relaxed">
            {businessInfo.address}
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e8c547]">
            Contact
          </p>
          <Link href={`tel:${businessInfo.phoneE164}`} className="mt-2 block text-sm hover:text-white">
            {businessInfo.phone}
          </Link>
          <p className="mt-3 text-sm">
            <span className="font-semibold text-[#faf6ef]">{businessInfo.rating}★</span> ·{" "}
            {businessInfo.reviews} Google reviews
          </p>
          <p className="mt-2 text-sm">{businessInfo.priceRange}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e8c547]">
            Menu online
          </p>
          <a
            href={businessInfo.menuUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 block text-sm text-[#ffd8c2] hover:text-white"
          >
            {businessInfo.menuSource}
          </a>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e8c547]">
            Explore
          </p>
          <ul className="mt-2 space-y-2 text-sm">
            {footerLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-6xl border-t border-white/10 px-4 pt-8 text-center text-xs text-[#9a9088] sm:flex sm:items-center sm:justify-between sm:px-6 sm:text-left">
        <p>© {new Date().getFullYear()} {businessInfo.name}. All rights reserved.</p>
        <p className="mt-2 sm:mt-0">
          Website by <span className="font-semibold text-[#e8c547]">OpenRize</span>
        </p>
      </div>
    </footer>
  );
}
