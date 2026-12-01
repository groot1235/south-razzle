"use client";

import React from "react";
import { BorderBeam } from "border-beam";

export function SeriesABadge() {
  return (
    <div className="mb-5 inline-flex justify-center">
      <BorderBeam size="line" colorVariant="ocean" strength={0.85} theme="dark">
        <div className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-[#0a1329]/80 px-3.5 py-1.5 text-xs text-slate-200 backdrop-blur-xs">
          <span>We raised $20M in Series A</span>
          <span aria-hidden="true" className="text-white/30">
            ·
          </span>
          <a
            href="#techniques"
            className="inline-flex items-center gap-0.5 font-semibold text-white underline underline-offset-2 transition hover:text-blue-200"
          >
            Read blog
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="none"
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5"
              aria-hidden="true"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 18a30.6 30.6 0 0 0 5.817-5.49.8.8 0 0 0 0-1.02A30.6 30.6 0 0 0 9 6"
                fill="none"
              />
            </svg>
          </a>
        </div>
      </BorderBeam>
    </div>
  );
}
