"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, ShoppingBag } from "lucide-react";
import { PRODUCTS, type Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { buttonVariants } from "@/components/ui/button-variants";
import { ProductIllustration } from "@/components/ProductIllustration";

const CATEGORIES: Array<"All" | Product["category"]> = [
  "All",
  "Device",
  "Bundle",
  "Accessory",
];

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<"All" | Product["category"]>("All");
  const { addItem } = useCart();

  const filtered =
    selectedCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-soft)] pb-6 md:flex-row md:items-end">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
            Devices &amp; Creative Rituals
          </h1>
          <p className="mt-2 text-sm text-[var(--ink-muted)]">
            Free US &amp; Canada shipping · 30-day home trial · Open-source firmware
          </p>
        </div>

        {/* Category Filter — text tabs with thin blue underline */}
        <div
          className="flex flex-wrap gap-6"
          role="tablist"
          aria-label="Filter catalogue by category"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-none border-b-2 pb-2 text-sm transition ${
                  active
                    ? "border-[var(--brand-primary)] font-semibold text-[var(--brand-primary)]"
                    : "border-transparent font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Grid */}
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <article
            key={product.id}
            className="flex flex-col justify-between rounded-none border border-[var(--border-soft)] bg-white p-6"
          >
            <div>
              {/* Simplified top labels — plain text only */}
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-medium text-[var(--ink-muted)]">
                  {product.category}
                </span>
                {product.badge && (
                  <span className="font-semibold text-[var(--brand-primary)]">
                    {product.badge}
                  </span>
                )}
              </div>

              {/* Larger, distinctive product illustration */}
              <div className="mt-4 flex h-52 items-center justify-center rounded-none bg-[var(--bg-porcelain)]">
                <ProductIllustration productId={product.id} />
              </div>

              <div className="mt-5 flex items-baseline justify-between gap-3">
                <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--ink-primary)]">
                  {product.name}
                </h2>
                <span className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--ink-primary)]">
                  ${product.price}
                </span>
              </div>

              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                {product.tagline}
              </p>

              <ul className="mt-4 space-y-1.5 border-t border-[var(--border-soft)] pt-4">
                {product.highlights.slice(0, 3).map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2 text-xs text-[var(--ink-muted)]"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--brand-primary)]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <Button
                type="button"
                onClick={() => addItem(product)}
                size="sm"
                className="w-full rounded-sm"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                Add to Bag
              </Button>
            </div>
          </article>
        ))}
      </div>

      {/* Secondary Specs Area */}
      <section className="mt-16 border-t border-[var(--border-soft)] pt-10">
        <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--ink-primary)]">
          Technical Specifications
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[var(--border-soft)] text-[var(--ink-muted)]">
                <th className="py-2.5 pr-4 font-semibold">Product</th>
                <th className="py-2.5 pr-4 font-semibold">Finish</th>
                <th className="py-2.5 pr-4 font-semibold">Battery</th>
                <th className="py-2.5 pr-4 font-semibold">Connectivity</th>
                <th className="py-2.5 font-semibold">License</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-soft)] text-[var(--ink-primary)]">
              {filtered.map((product) => (
                <tr key={product.id}>
                  <td className="py-3 pr-4 font-semibold">{product.name}</td>
                  <td className="py-3 pr-4 text-[var(--ink-muted)]">{product.finish}</td>
                  <td className="py-3 pr-4 text-[var(--ink-muted)]">{product.specs.battery}</td>
                  <td className="py-3 pr-4 text-[var(--ink-muted)]">{product.specs.connectivity}</td>
                  <td className="py-3 text-[var(--ink-muted)]">{product.specs.license}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Bottom Help CTA — simple full-width section separated by thin rules, no bg or radius */}
      <section className="mt-14 flex flex-col items-start justify-between gap-4 rounded-none border-y border-[var(--border-soft)] bg-transparent py-8 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--ink-primary)]">
            Ordering for a Montessori classroom, library, or parent co-op?
          </h2>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">
            We offer educator pricing and custom open-source prompt packs for
            groups of 5 or more.
          </p>
        </div>
        <Link
          href="/contact"
          className={buttonVariants({
            variant: "outline",
            size: "sm",
            className: "shrink-0 rounded-sm",
          })}
        >
          Contact Our Team
        </Link>
      </section>
    </div>
  );
}
