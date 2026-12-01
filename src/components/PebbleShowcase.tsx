"use client";

import React, { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Mic,
  Sparkles,
  SunMedium,
  Terminal,
  Volume2,
} from "lucide-react";

interface Slide {
  id: string;
  label: string;
  location: string;
  ringColor: string;
  glowColor: string;
  promptTitle: string;
  promptBody: string;
  waveform: number[];
  icon: React.ComponentType<{ className?: string }>;
}

const SLIDES: Slide[] = [
  {
    id: "postcard",
    label: "Voice Postcard",
    location: "In the carpool lane · 8:15 AM",
    ringColor: "#2563EB",
    glowColor: "rgba(37, 99, 235, 0.28)",
    promptTitle: "Warm 20s Morning Note",
    promptBody:
      "“Hey Leo, I tucked your dinosaur drawing in your folder. Tap the ring when you’re ready for our after-school walk!”",
    waveform: [30, 55, 85, 65, 95, 70, 45, 80, 60, 40, 75, 50],
    icon: Mic,
  },
  {
    id: "story",
    label: "Story Seed",
    location: "Park bench or bedtime · 7:40 PM",
    ringColor: "#3B82F6",
    glowColor: "rgba(59, 130, 246, 0.28)",
    promptTitle: "Co-Create Prompt #14",
    promptBody:
      "“A tiny blue lighthouse just blinked from inside your backpack. Who is steering the boat tonight—and what did they bring to eat?”",
    waveform: [40, 70, 50, 90, 60, 85, 75, 45, 95, 65, 50, 35],
    icon: Sparkles,
  },
  {
    id: "pulse",
    label: "Quiet Pulse",
    location: "Kitchen table · Screen-free focus",
    ringColor: "#60A5FA",
    glowColor: "rgba(96, 165, 250, 0.3)",
    promptTitle: "Gentle Check-In Glow",
    promptBody:
      "One soft squeeze sends a 5-second sky-blue pulse to your partner’s or child’s Pebble—saying “thinking of you” with zero notifications.",
    waveform: [25, 35, 50, 60, 55, 40, 35, 50, 60, 45, 30, 25],
    icon: SunMedium,
  },
  {
    id: "opensource",
    label: "Open-Source SDK",
    location: "Local Wi-Fi · Zero cloud lock-in",
    ringColor: "#1D4ED8",
    glowColor: "rgba(29, 78, 216, 0.28)",
    promptTitle: "MIT Firmware · v2.4",
    promptBody:
      "Write custom family rituals in 12 lines of Python or JSON, inspect every network packet, or run 100% offline on your home router.",
    waveform: [60, 45, 75, 90, 50, 85, 65, 70, 40, 80, 55, 65],
    icon: Terminal,
  },
];

export function PebbleShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prevSlide = () =>
    setActiveIndex((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  const nextSlide = () =>
    setActiveIndex((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));

  return (
    <div className="relative">
      {/* Carousel Header Controls */}
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            Mode {activeIndex + 1} of {SLIDES.length}
          </span>
          <span className="text-xs font-semibold text-[var(--brand-primary)]">
            · {SLIDES[activeIndex].label}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous mode slide"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-soft)] bg-white text-[var(--ink-primary)] transition hover:border-[var(--brand-primary)]/40 hover:bg-[var(--bg-mist)]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next mode slide"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-soft)] bg-white text-[var(--ink-primary)] transition hover:border-[var(--brand-primary)]/40 hover:bg-[var(--bg-mist)]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Carousel Viewport */}
      <div
        className="overflow-hidden rounded-md border border-[var(--border-soft)] bg-white shadow-lg shadow-blue-950/5"
        role="region"
        aria-roledescription="carousel"
        aria-label="Razzle Pebble Creative Modes"
      >
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {SLIDES.map((slide) => {
            const Icon = slide.icon;
            return (
              <div
                key={slide.id}
                className="w-full shrink-0 p-5 sm:p-7"
                aria-hidden={SLIDES[activeIndex].id !== slide.id}
              >
                {/* Slide Top Bar */}
                <div className="flex items-center justify-between border-b border-[var(--border-soft)] pb-3.5">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-sm"
                      style={{ backgroundColor: slide.ringColor }}
                    />
                    <span className="font-[family-name:var(--font-mono)] text-xs font-medium text-[var(--ink-muted)]">
                      {slide.location}
                    </span>
                  </div>
                  <span className="rounded-sm bg-[var(--brand-soft)] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[11px] font-medium text-[var(--brand-primary)]">
                    {slide.label}
                  </span>
                </div>

                {/* Slide Body */}
                <div className="mt-5 grid items-center gap-6 sm:grid-cols-12">
                  {/* Hardware visual */}
                  <div className="flex items-center justify-center rounded-md bg-gradient-to-b from-[var(--bg-mist)] to-[var(--bg-porcelain)] py-7 sm:col-span-5">
                    <div className="relative flex h-36 w-36 items-center justify-center">
                      <div
                        className="animate-gentle-pulse absolute inset-0 rounded-full blur-xl"
                        style={{ backgroundColor: slide.glowColor }}
                      />
                      <div className="relative flex h-32 w-32 items-center justify-center rounded-md border border-blue-200 bg-gradient-to-br from-white via-[#F1F6FF] to-[#DBEAFE] shadow-[0_14px_30px_-10px_rgba(29,78,216,0.25)]">
                        <div
                          className="flex h-22 w-22 items-center justify-center rounded-full border-4 bg-white/90 shadow-inner"
                          style={{ borderColor: slide.ringColor }}
                        >
                          <div className="flex flex-col items-center gap-1">
                            <Icon className="h-5 w-5 text-[var(--brand-primary)]" />
                            <div className="flex h-4 items-end gap-0.5" aria-hidden="true">
                              {slide.waveform.slice(0, 6).map((h, idx) => (
                                <span
                                  key={idx}
                                  className="w-1 rounded-sm"
                                  style={{
                                    height: `${Math.max(20, h * 0.2)}%`,
                                    backgroundColor: slide.ringColor,
                                    opacity: 0.75 + (idx % 3) * 0.08,
                                  }}
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                        <span
                          className="absolute -right-1.5 top-1/2 h-8 w-1.5 -translate-y-1/2 rounded-r-sm bg-[var(--brand-primary)]/85"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Prompt details */}
                  <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-porcelain)] p-5 text-left sm:col-span-7">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-[var(--brand-primary)]">
                        {slide.promptTitle}
                      </span>
                      <Volume2 className="h-4 w-4 text-[var(--ink-muted)]" />
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-primary)]">
                      {slide.promptBody}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Slide Indicator Dots */}
      <div className="mt-4 flex items-center justify-center gap-2">
        {SLIDES.map((slide, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to ${slide.label} slide`}
              className={`h-2 rounded-sm transition-all ${
                isCurrent
                  ? "w-7 bg-[var(--brand-primary)]"
                  : "w-2.5 bg-[var(--border-soft)] hover:bg-[var(--brand-primary)]/50"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
