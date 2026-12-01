import type { Metadata } from "next";
import Link from "next/link";
import { Lock, ShieldCheck, EyeOff, Trash2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy — South Razzle Inc.",
  description:
    "How South Razzle Inc. protects your family’s privacy with open-source transparency, zero ad tracking, and local-first audio.",
};

const PILLARS = [
  {
    icon: EyeOff,
    title: "Zero Ad Tracking",
    text: "We never sell, rent, or share parent or child data with advertisers or data brokers.",
  },
  {
    icon: Lock,
    title: "Local-First Audio",
    text: "Voice postcards and story recordings stay encrypted on your devices or your chosen home relay.",
  },
  {
    icon: ShieldCheck,
    title: "Auditable Open Source",
    text: "Our firmware and companion tools are open source so parents can verify every byte.",
  },
  {
    icon: Trash2,
    title: "One-Click Deletion",
    text: "Delete your family account or wipe local device storage anytime with zero friction.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="border-b border-[var(--border-soft)] pb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-[var(--brand-primary)]">
          Privacy Policy
        </span>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
          Family privacy is not a feature—it’s our foundation.
        </h1>
        <p className="mt-3 text-sm text-[var(--ink-muted)]">
          Effective Date: December 1, 2026 · South Razzle Inc.
        </p>
      </div>

      {/* Plain-English Summary */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {PILLARS.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.title}
              className="rounded-md border border-[var(--border-soft)] bg-white p-5"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[var(--brand-soft)] text-[var(--brand-primary)]">
                  <Icon className="h-4 w-4" />
                </span>
                <h2 className="font-[family-name:var(--font-display)] text-base font-bold text-[var(--ink-primary)]">
                  {pillar.title}
                </h2>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                {pillar.text}
              </p>
            </div>
          );
        })}
      </div>

      {/* Detailed Policy Sections */}
      <div className="mt-10 space-y-8 rounded-md border border-[var(--border-soft)] bg-white p-6 sm:p-10">
        <section>
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--ink-primary)]">
            1. Information We Collect
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
            When you browse South Razzle Inc.’s website, place an order, or
            contact our support team, we collect only the information needed to
            deliver your order or answer your question—such as your name, email
            address, and shipping details. We do not use invasive third-party
            advertising pixels or cross-site trackers.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--ink-primary)]">
            2. Device Audio &amp; Family Communications
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
            Razzle Pebble is designed to work locally over your home Wi-Fi or
            direct peer-to-peer pairing. Voice postcards are end-to-end
            encrypted between paired family devices. South Razzle Inc. never
            listens to, transcribes for ad targeting, or trains AI models on
            your family’s voice notes or stories.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--ink-primary)]">
            3. Children’s Privacy (COPPA Commitment)
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
            While children may enjoy Razzle Pebble alongside their parents, our
            accounts and purchases are intended exclusively for adults and legal
            guardians. We do not knowingly collect personal information directly
            from children under 13. Parents have full control over paired
            devices and can erase all stored audio at any time.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--ink-primary)]">
            4. Open-Source Transparency
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
            Because our device firmware is open source under the MIT license,
            anyone—including parents and independent security researchers—can
            audit exactly how Razzle Pebble handles network requests, encryption
            keys, and local storage.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--ink-primary)]">
            5. Your Rights &amp; Contact
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
            You may request a copy of any contact or order records we hold, or
            ask us to delete them permanently, by emailing{" "}
            <span className="font-medium text-[var(--ink-primary)]">
              privacy@southrazzle.com
            </span>{" "}
            or visiting our{" "}
            <Link
              href="/contact"
              className="font-semibold text-[var(--brand-primary)] hover:underline"
            >
              Contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
