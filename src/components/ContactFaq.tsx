"use client";

import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";

const FAQS = [
  {
    q: "What ages is Razzle Pebble designed for?",
    a: "Parents use Razzle Pebble with kids as young as 3 (for bedtime story seeds and voice postcards) all the way through pre-teens who want screen-free check-ins without carrying a phone.",
  },
  {
    q: "Do I need to know how to code to use the open-source features?",
    a: "Not at all. Out of the box, Razzle Pebble works in 60 seconds with a simple tactile dial. Our open-source SDK is there for parents and educators who want to tinker or verify privacy.",
  },
  {
    q: "Can we use it without Wi-Fi on trips?",
    a: "Yes. Story Seeds, local voice recording, and NFC Creative Rituals work 100% offline—perfect for flights, camping, and road trips.",
  },
];

export function ContactFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mt-6 divide-y divide-[var(--border-soft)] border-y border-[var(--border-soft)]">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q} className="py-5">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 text-left"
            >
              <span className="font-[family-name:var(--font-display)] text-base font-bold text-[var(--ink-primary)]">
                {item.q}
              </span>
              <span className="shrink-0 text-[var(--ink-muted)]">
                {isOpen ? (
                  <Minus className="h-4 w-4" />
                ) : (
                  <Plus className="h-4 w-4" />
                )}
              </span>
            </button>
            {isOpen && (
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)]">
                {item.a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
