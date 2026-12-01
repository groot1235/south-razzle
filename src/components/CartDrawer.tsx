"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { buttonVariants } from "@/components/ui/button-variants";

export function CartDrawer() {
  const { items, isOpen, setIsOpen, updateQuantity, removeItem, clearCart, subtotal } =
    useCart();
  const [checkedOut, setCheckedOut] = useState(false);

  const handleClose = () => {
    setCheckedOut(false);
    setIsOpen(false);
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setCheckedOut(false);
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, setIsOpen]);

  const handleCheckout = () => {
    setCheckedOut(true);
    clearCart();
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex justify-end transition-opacity duration-300 ease-out motion-reduce:transition-none ${
        isOpen
          ? "pointer-events-auto bg-[#0f172a]/45 opacity-100 backdrop-blur-xs"
          : "pointer-events-none bg-[#0f172a]/0 opacity-0"
      }`}
      role="dialog"
      aria-modal="true"
      aria-hidden={!isOpen}
      aria-label="Shopping Bag"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        className={`flex h-full w-full max-w-md flex-col bg-[var(--bg-porcelain)] shadow-2xl transition-transform duration-300 ease-out motion-reduce:transition-none ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-[var(--border-soft)] px-6 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-[var(--brand-primary)]" />
            <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--ink-primary)]">
              Your Family Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close bag"
            className="rounded-md p-1.5 text-[var(--ink-muted)] transition hover:bg-[var(--bg-mist)] hover:text-[var(--ink-primary)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {checkedOut ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-md bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-bold text-[var(--ink-primary)]">
                Reservation Received
              </h3>
              <p className="mt-2 max-w-xs text-sm text-[var(--ink-muted)]">
                Thank you for choosing South Razzle Inc. This is a preview
                storefront—no payment was charged. Reach out via Contact Us for
                bulk or school orders.
              </p>
              <Button
                type="button"
                onClick={handleClose}
                className="mt-6"
              >
                Continue Exploring
              </Button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-md bg-[var(--bg-mist)] text-[var(--brand-primary)]">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--ink-primary)]">
                Your bag is empty
              </h3>
              <p className="mt-1.5 max-w-xs text-sm text-[var(--ink-muted)]">
                Explore the Razzle Pebble and our open-source creative ritual
                accessories in the catalogue.
              </p>
              <Link
                href="/shop"
                onClick={() => setIsOpen(false)}
                className={buttonVariants({ variant: "default", size: "default", className: "mt-6" })}
              >
                Browse Catalogue
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="flex items-start justify-between gap-4 rounded-md border border-[var(--border-soft)] bg-white p-4"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className="mt-1 h-10 w-10 shrink-0 rounded-md shadow-inner"
                      style={{ backgroundColor: product.accentHex }}
                    />
                    <div>
                      <p className="font-[family-name:var(--font-display)] text-sm font-bold text-[var(--ink-primary)]">
                        {product.name}
                      </p>
                      <p className="text-xs text-[var(--ink-muted)]">
                        {product.finish}
                      </p>
                      <div className="mt-3 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, -1)}
                          aria-label={`Decrease ${product.name} quantity`}
                          className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-soft)] text-[var(--ink-primary)] hover:bg-[var(--bg-mist)]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-5 text-center text-xs font-semibold">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, 1)}
                          aria-label={`Increase ${product.name} quantity`}
                          className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-soft)] text-[var(--ink-primary)] hover:bg-[var(--bg-mist)]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end justify-between gap-3">
                    <span className="text-sm font-bold text-[var(--ink-primary)]">
                      ${product.price * quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeItem(product.id)}
                      aria-label={`Remove ${product.name}`}
                      className="text-[var(--ink-muted)] transition hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && !checkedOut && (
          <div className="border-t border-[var(--border-soft)] bg-white px-6 py-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[var(--ink-muted)]">Shipping</span>
              <span className="font-medium text-emerald-700">Free Family Shipping</span>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span className="font-[family-name:var(--font-display)] text-base font-bold text-[var(--ink-primary)]">
                Estimated Total
              </span>
              <span className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--brand-primary)]">
                ${subtotal}
              </span>
            </div>
            <Button
              type="button"
              onClick={handleCheckout}
              size="lg"
              className="mt-4 w-full"
            >
              Complete Preview Order
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
