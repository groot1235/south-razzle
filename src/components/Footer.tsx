import React from "react";
import Link from "next/link";
import { Code2, HeartHandshake, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

export function Footer() {
  return (
    <footer
      className="mt-auto text-blue-100"
      style={{
        background:
          "linear-gradient(180deg, #0b1836 0%, #070e20 45%, #03060f 80%, #000000 100%)",
      }}
    >
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <BrandLogo className="h-8 w-auto" color="#60a5fa" />
              <span className="font-[family-name:var(--font-display)] text-xl font-bold text-white">
                South Razzle Inc.
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-blue-100/80">
              Inspiring calmer, more creative ways for parents and families to
              communicate—wherever the day takes you—by pairing open-source
              software with thoughtful, tactile hardware.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5 text-xs text-blue-100/90">
              <span className="inline-flex items-center gap-1.5 rounded-sm border border-blue-400/25 bg-white/5 px-3 py-1.5">
                <Code2 className="h-3.5 w-3.5 text-blue-300" />
                MIT &amp; CERN-OHL Open Source
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-sm border border-blue-400/25 bg-white/5 px-3 py-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-blue-300" />
                Zero Ad Tracking
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-sm border border-blue-400/25 bg-white/5 px-3 py-1.5">
                <HeartHandshake className="h-3.5 w-3.5 text-blue-300" />
                Built for Parents
              </span>
            </div>
          </div>

          <div>
            <h3 className="font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-wider text-blue-300">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-blue-100/80">
              <li>
                <Link href="/" className="transition hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/shop" className="transition hover:text-white">
                  Shop Catalogue
                </Link>
              </li>
              <li>
                <Link href="/#techniques" className="transition hover:text-white">
                  Creative Techniques
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-wider text-blue-300">
              Trust &amp; Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-blue-100/80">
              <li>
                <Link href="/privacy" className="transition hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Family Support
                </Link>
              </li>
              <li>
                <span className="text-blue-200/60">
                  hello@southrazzle.com
                </span>
              </li>
              <li>
                <span className="text-blue-200/60">
                  Portland, OR · Open Hardware Lab
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-blue-200/60 sm:flex-row sm:items-center">
          <p>&copy; 2026 South Razzle Inc. All rights reserved.</p>
          <p>Crafted with open-source transparency for modern families.</p>
        </div>
      </div>
    </footer>
  );
}
