"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X, ArrowUpRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { buttonVariants } from "@/components/ui/button-variants";
import { BrandLogo } from "@/components/BrandLogo";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { totalCount, setIsOpen } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="relative z-40 bg-transparent">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="group flex items-center gap-2 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
        >
          <BrandLogo
            className="h-7 w-auto transition-transform duration-200 group-hover:scale-105"
            color={isHome ? "#ffffff" : "#2563eb"}
          />
          <div className="flex flex-col leading-none">
            <span
              className={cn(
                "font-[family-name:var(--font-display)] text-base font-bold tracking-tight",
                isHome ? "text-white" : "text-[var(--ink-primary)]"
              )}
            >
              South Razzle
            </span>
          </div>
        </Link>

        {/* Desktop Nav — no border/box for selected text, just highlight */}
        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm transition-colors ${
                  active
                    ? isHome
                      ? "font-semibold text-blue-300"
                      : "font-semibold text-[var(--brand-primary)]"
                    : isHome
                      ? "font-medium text-slate-300 hover:text-white"
                      : "font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label={`Open shopping bag (${totalCount} items)`}
            className="relative inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--border-soft)] bg-white/85 px-3 text-xs font-medium text-[var(--ink-primary)] transition hover:border-[var(--brand-primary)]/40 hover:bg-[var(--bg-mist)]"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-[var(--brand-primary)]" />
            <span className="hidden sm:inline">Bag</span>
            {totalCount > 0 && (
              <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-sm bg-[var(--brand-primary)] px-1 text-[10px] font-semibold text-white">
                {totalCount}
              </span>
            )}
          </button>

          <Link
            href="/shop"
            className={cn(
              buttonVariants({ variant: "default", size: "sm" }),
              "hidden sm:inline-flex"
            )}
          >
            View Catalogue
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-soft)] bg-white/85 text-[var(--ink-primary)] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="mx-4 rounded-md border border-[var(--border-soft)] bg-[var(--bg-porcelain)]/95 p-4 shadow-lg backdrop-blur-md md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-2 py-1.5 text-sm transition ${
                    active
                      ? "font-semibold text-[var(--brand-primary)]"
                      : "font-medium text-[var(--ink-primary)] hover:text-[var(--brand-primary)]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/shop"
              onClick={() => setMobileOpen(false)}
              className={cn(
                buttonVariants({ variant: "default", size: "sm" }),
                "mt-2 w-full"
              )}
            >
              View Catalogue
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
