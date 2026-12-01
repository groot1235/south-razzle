import React from "react";

export function ProductIllustration({ productId }: { productId: string }) {
  switch (productId) {
    case "razzle-pebble-core":
      return (
        <div className="relative flex h-36 w-36 items-center justify-center">
          <div className="relative flex h-32 w-32 items-center justify-center rounded-2xl border border-blue-200 bg-gradient-to-br from-[#3b82f6] to-[#1d4ed8] shadow-lg shadow-blue-900/15">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border-[3px] border-white/90 bg-white/10">
              <div className="grid grid-cols-3 gap-1" aria-hidden="true">
                {Array.from({ length: 9 }).map((_, i) => (
                  <span key={i} className="h-1 w-1 rounded-full bg-white/80" />
                ))}
              </div>
            </div>
            <span className="absolute -right-1.5 top-1/2 h-8 w-1.5 -translate-y-1/2 rounded-r-sm bg-slate-200" />
          </div>
        </div>
      );

    case "razzle-pebble-duo":
      return (
        <div className="relative flex items-center justify-center gap-4">
          <div className="relative flex h-24 w-24 items-center justify-center rounded-xl border border-blue-200 bg-gradient-to-br from-[#2563eb] to-[#1e40af] shadow-md">
            <span className="h-11 w-11 rounded-full border-2 border-white/90 bg-white/10" />
            <span className="absolute -right-1 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-sm bg-slate-200" />
          </div>
          <div className="h-px w-5 border-t-2 border-dashed border-blue-300" aria-hidden="true" />
          <div className="relative flex h-24 w-24 items-center justify-center rounded-xl border border-blue-200 bg-gradient-to-br from-[#93c5fd] to-[#60a5fa] shadow-md">
            <span className="h-11 w-11 rounded-full border-2 border-white/95 bg-white/20" />
            <span className="absolute -right-1 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-sm bg-white/80" />
          </div>
        </div>
      );

    case "razzle-studio-edition":
      return (
        <div className="relative flex h-36 w-36 items-center justify-center">
          <div className="relative flex h-32 w-32 flex-col items-center justify-center gap-2 rounded-2xl border border-slate-700 bg-gradient-to-br from-[#1e293b] to-[#0f172a] shadow-lg">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border-[3px] border-blue-400 bg-blue-500/10">
              <span className="h-3 w-3 rounded-full bg-blue-400" />
            </div>
            <div className="flex gap-1" aria-hidden="true">
              <span className="h-1 w-4 rounded-full bg-slate-500" />
              <span className="h-1 w-4 rounded-full bg-blue-400" />
            </div>
            <span className="absolute -right-1.5 top-1/2 h-9 w-1.5 -translate-y-1/2 rounded-r-sm bg-blue-400" />
          </div>
        </div>
      );

    case "creative-rituals-deck":
      return (
        <div className="relative flex items-center justify-center">
          <div className="flex -space-x-4">
            <div className="flex h-24 w-20 -rotate-6 flex-col items-center justify-center rounded-md border border-amber-200 bg-[#fdf6ec] shadow-sm">
              <span className="h-5 w-5 rounded-full border-2 border-amber-600/70" />
              <span className="mt-2 h-1 w-8 rounded-full bg-amber-600/30" />
            </div>
            <div className="z-10 flex h-24 w-20 flex-col items-center justify-center rounded-md border border-blue-200 bg-[#eff6ff] shadow-md">
              <span className="h-5 w-5 rotate-45 border-2 border-[var(--brand-primary)]" />
              <span className="mt-2 h-1 w-8 rounded-full bg-[var(--brand-primary)]/40" />
            </div>
            <div className="flex h-24 w-20 rotate-6 flex-col items-center justify-center rounded-md border border-slate-200 bg-white shadow-sm">
              <span className="h-5 w-5 rounded-sm border-2 border-slate-400" />
              <span className="mt-2 h-1 w-8 rounded-full bg-slate-300" />
            </div>
          </div>
        </div>
      );

    case "charging-cradle":
      return (
        <div className="relative flex flex-col items-center justify-center">
          <div className="z-10 -mb-3 flex h-20 w-20 items-center justify-center rounded-xl border border-blue-200 bg-gradient-to-br from-[#2563eb] to-[#1d4ed8] shadow-md">
            <span className="h-9 w-9 rounded-full border-2 border-white/90" />
          </div>
          <div className="flex h-10 w-32 items-center justify-center rounded-b-xl rounded-t-sm border border-slate-300 bg-gradient-to-b from-slate-100 to-slate-200 shadow-sm">
            <span className="h-1 w-14 rounded-full bg-amber-400/90" />
          </div>
        </div>
      );

    default:
      // Merino Felt Field Sleeve
      return (
        <div className="relative flex flex-col items-center justify-center">
          <span className="mb-[-4px] h-5 w-6 rounded-t-full border-2 border-slate-400" />
          <div className="flex h-28 w-24 flex-col items-center justify-between rounded-md border border-dashed border-blue-300/60 bg-gradient-to-b from-[#334155] to-[#1e293b] p-3 shadow-md">
            <span className="h-1 w-12 rounded-full bg-slate-400/50" />
            <span className="h-6 w-6 rounded-full border border-blue-300/60" />
            <span className="h-1 w-10 rounded-full bg-slate-500/40" />
          </div>
        </div>
      );
  }
}
