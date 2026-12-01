import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { ContactFaq } from "@/components/ContactFaq";

export const metadata: Metadata = {
  title: "Contact Us — South Razzle Inc.",
  description:
    "Get in touch with South Razzle Inc. for parent support, product questions, or open-source hardware inquiries.",
};

const CONTACT_ROWS = [
  {
    label: "Parent Support",
    value: "hello@southrazzle.com",
    note: "Orders, setup help, and 30-day trial returns",
  },
  {
    label: "Open-Source Community",
    value: "opensource@southrazzle.com",
    note: "Firmware contributions, CAD files, and security reports",
  },
  {
    label: "South Razzle Inc. Studio",
    value: "412 NW Couch St, Suite 300, Portland, OR 97209",
    note: "Mon–Fri · 9:00 AM – 5:00 PM PT",
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="max-w-2xl">
        <span className="text-xs font-bold uppercase tracking-widest text-[var(--brand-primary)]">
          Get in Touch
        </span>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
          We’re real parents and engineers—ready to help.
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)]">
          Have a question about Razzle Pebble, shipping, or customizing our
          open-source firmware? Send us a note below and we’ll respond within one
          business day.
        </p>
      </div>

      <div className="mt-12 grid items-start gap-12 lg:grid-cols-12">
        {/* Compact contact rows with thin dividers */}
        <div className="lg:col-span-5">
          <div className="divide-y divide-[var(--border-soft)] border-y border-[var(--border-soft)]">
            {CONTACT_ROWS.map((row) => (
              <div key={row.label} className="py-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--brand-primary)]">
                  {row.label}
                </p>
                <p className="mt-1 text-sm font-medium text-[var(--ink-primary)]">
                  {row.value}
                </p>
                <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                  {row.note}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <p className="text-sm text-[var(--ink-muted)]">
              Exploring Razzle Pebble, Family Duo bundles, or NFC packs?{" "}
              <Link
                href="/shop"
                className="inline-flex items-center gap-1 font-semibold text-[var(--brand-primary)] hover:underline"
              >
                View the catalogue
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>

      {/* Collapsible Parent FAQ List */}
      <section className="mt-20">
        <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--ink-primary)]">
          Common Parent Questions
        </h2>
        <ContactFaq />
      </section>
    </div>
  );
}
