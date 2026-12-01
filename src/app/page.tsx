import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Compass,
  Lock,
  Sparkles,
  Star,
} from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { SeriesABadge } from "@/components/SeriesABadge";
import { buttonVariants } from "@/components/ui/button-variants";
import { Avatar, AvatarGroup, AvatarImage } from "@/components/ui/avatar";

const TECHNIQUES = [
  {
    icon: Compass,
    title: "Built to Go Everywhere",
    description:
      "Tuck Razzle Pebble into a stroller pocket, kitchen apron, or backpack. With 7-day battery life and offline mode, meaningful connection happens at the park, on road trips, or at bedtime.",
  },
  {
    icon: Sparkles,
    title: "Creative Ritual Prompts",
    description:
      "Turn ordinary waiting room or carpool minutes into imaginative play. One turn of the tactile dial offers gentle, age-aware storytelling cues and reflective questions.",
  },
  {
    icon: Code2,
    title: "Open-Source by Design",
    description:
      "Every line of firmware and enclosure CAD is open source. Parents can inspect how data flows, customize family rituals, or run completely local without cloud subscriptions.",
  },
  {
    icon: Lock,
    title: "Calm & Screen-Free",
    description:
      "No feeds, no algorithms, no blue-light notifications. Just warm voice postcards and a soft blue light ring that respects your family’s attention.",
  },
];

const TESTIMONIALS = [
  {
    avatar: "/avatars/parent-1.jpg",
    quote:
      "My seven-year-old leaves me a voice postcard before school—like passing a handwritten note, without handing over a phone.",
    author: "Elena & Sam R.",
    role: "Parents of two · Seattle, WA",
  },
  {
    avatar: "/avatars/parent-2.jpg",
    quote:
      "Open-source firmware gave me instant peace of mind as an engineer, and the story prompts saved our four-hour drive.",
    author: "Marcus T.",
    role: "Father & Engineer · Austin, TX",
  },
  {
    avatar: "/avatars/parent-3.jpg",
    quote:
      "It looks like studio ceramics on our entryway table, not a plastic toy. Even grandma figured out the dial in ten seconds.",
    author: "Priya N.",
    role: "Mom of three · Chicago, IL",
  },
];

function MncLogos() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 sm:flex-nowrap sm:justify-end">
      {/* Google */}
      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ink-muted)] transition hover:text-[var(--brand-primary)]">
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
        </svg>
        <span className="font-[family-name:var(--font-display)]">Google</span>
      </span>

      {/* Microsoft */}
      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ink-muted)] transition hover:text-[var(--brand-primary)]">
        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M1 1h10v10H1V1zm12 0h10v10H13V1zM1 13h10v10H1V13zm12 0h10v10H13V13z" />
        </svg>
        <span className="font-[family-name:var(--font-display)]">Microsoft</span>
      </span>

      {/* Stripe */}
      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ink-muted)] transition hover:text-[var(--brand-primary)]">
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.591-7.305z" />
        </svg>
        <span className="font-[family-name:var(--font-display)]">Stripe</span>
      </span>

      {/* Spotify */}
      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ink-muted)] transition hover:text-[var(--brand-primary)]">
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
        </svg>
        <span className="font-[family-name:var(--font-display)]">Spotify</span>
      </span>

      {/* Salesforce */}
      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ink-muted)] transition hover:text-[var(--brand-primary)]">
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M10.006 5.415a4.195 4.195 0 0 1 3.045-1.306c1.56 0 2.954.9 3.69 2.205.63-.3 1.35-.45 2.1-.45 2.85 0 5.159 2.34 5.159 5.22s-2.31 5.22-5.16 5.22c-.345 0-.69-.045-1.02-.105-.645 1.155-1.875 1.935-3.285 1.935-.585 0-1.14-.135-1.635-.375-.645 1.545-2.16 2.64-3.945 2.64-1.89 0-3.495-1.215-4.08-2.91a3.71 3.71 0 0 1-.825.09c-2.235 0-4.05-1.83-4.05-4.08 0-1.515.825-2.835 2.055-3.54a4.694 4.694 0 0 1-.27-1.575c0-2.625 2.115-4.755 4.725-4.755 1.485 0 2.805.69 3.675 1.77-.06-.015.075-.015.105-.015h-.285z" />
        </svg>
        <span className="font-[family-name:var(--font-display)]">Salesforce</span>
      </span>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* HERO SECTION — smooth multi-stop black -> blue -> white gradient blending into the page */}
      <section
        className="relative -mt-12 flex min-h-screen flex-col justify-between overflow-hidden pt-28 pb-10"
        style={{
          background:
            "linear-gradient(180deg, #040711 0%, #071026 14%, #0d1e47 28%, #16367d 42%, #1d4ed8 56%, #4b83f2 68%, #90bafc 79%, #cde1fe 89%, #eaf2ff 95%, #f8faff 100%)",
        }}
      >
        <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between px-4 sm:px-6 lg:px-8">
          {/* Centered Main Text — vertically centered in upper/middle viewport */}
          <div className="my-auto mx-auto max-w-2xl py-10 text-center">
            <SeriesABadge />

            <h1 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
              <span className="block">Closer family conversations,</span>
              <span className="block bg-gradient-to-b from-[#93C5FD] via-[#F8FAFF] to-[#93C5FD] bg-clip-text text-transparent drop-shadow-[0_2px_12px_rgba(4,7,17,0.35)]">
                wherever life takes you.
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-blue-100/90 sm:text-base">
              South Razzle Inc. pairs open-source software with tactile,
              screen-free hardware. Meet{" "}
              <strong className="font-semibold text-white">
                Razzle Pebble
              </strong>
              —sparks creative storytelling and calm check-ins for parents and
              kids.
            </p>

            {/* Primary Conversion CTA — same size as navbar button */}
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:items-center">
              <Link
                href="/shop"
                className={buttonVariants({ variant: "default", size: "sm" })}
              >
                View the Catalogue
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href="#techniques"
                className={buttonVariants({ variant: "outline", size: "sm" })}
              >
                Explore How It Works
              </a>
            </div>
          </div>

          {/* Trusted By Single-Line Strip — no top border, generous gap from buttons */}
          <div className="mx-auto mt-16 w-full max-w-4xl pt-4">
            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
              <span className="shrink-0 text-xs font-semibold uppercase tracking-widest text-[var(--ink-muted)]">
                Trusted by parents at
              </span>
              <MncLogos />
            </div>
          </div>
        </div>
      </section>

      {/* CREATIVE TECHNIQUES / WHY PARENTS LOVE IT */}
      <section id="techniques" className="mx-auto max-w-6xl overflow-hidden px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
        <div className="max-w-xl">
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
            Creative techniques for everyday parenting.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)]">
            Tactile, transparent family technology—warm in the hand and built
            for parks, car rides, and quiet evenings.
          </p>
        </div>

        {/* Architectural straight grid with zero gap, zero radius, no icons, and pixel-aligned scale lines */}
        <div className="relative mt-12">
          <div className="grid grid-cols-1 gap-0 border-l border-t border-[var(--border-soft)] bg-white sm:grid-cols-2 lg:grid-cols-4">
            {TECHNIQUES.map((item, idx) => (
              <div
                key={item.title}
                className="relative rounded-none border-b border-r border-[var(--border-soft)] p-7 transition-colors hover:bg-[var(--bg-mist)]/45"
              >
                {/* Left outer scale lines on first column */}
                {idx === 0 && (
                  <>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-px -top-7 h-7 w-px bg-[var(--border-soft)]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-7 -left-px h-7 w-px bg-[var(--border-soft)]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-8 -top-px h-px w-8 bg-[var(--border-soft)]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-px -left-8 h-px w-8 bg-[var(--border-soft)]"
                    />
                  </>
                )}

                {/* Vertical scale lines aligned directly to each cell's right border */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-px -top-6 hidden h-6 w-px bg-[var(--border-soft)] lg:block"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-6 -right-px hidden h-6 w-px bg-[var(--border-soft)] lg:block"
                />

                {/* Right outer horizontal scale lines on last column */}
                {idx === TECHNIQUES.length - 1 && (
                  <>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-8 -top-px h-px w-8 bg-[var(--border-soft)]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-px -right-8 h-px w-8 bg-[var(--border-soft)]"
                    />
                  </>
                )}

                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--ink-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OPEN-SOURCE & PARENT SOCIAL PROOF */}
      <section className="overflow-hidden bg-[var(--bg-porcelain)] py-16 sm:py-22">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--ink-primary)]">
                  “Finally, technology that feels calm in our home.”
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)]">
                  Parents choose South Razzle Inc. because we never monetize
                  your family’s attention. Our open-source software and durable
                  hardware are built to grow with your kids.
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <AvatarGroup>
                  {TESTIMONIALS.map((t) => (
                    <Avatar key={t.author} size="default">
                      <AvatarImage src={t.avatar} alt={t.author} />
                    </Avatar>
                  ))}
                </AvatarGroup>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-[family-name:var(--font-display)] text-sm font-bold text-[var(--ink-primary)]">
                    4.9/5
                  </span>
                  <span className="text-xs text-[var(--ink-muted)]">
                    from 1,400+ families
                  </span>
                </div>
              </div>
            </div>

            {/* Unified editorial quote grid with outward scale lines and no shadows/badges */}
            <div className="relative flex flex-col lg:col-span-7">
              <div className="relative grid flex-1 grid-rows-3 divide-y divide-[var(--border-soft)] rounded-none border border-[var(--border-soft)] bg-white">
                {/* Corner vertical scale lines */}
                <span aria-hidden="true" className="pointer-events-none absolute -left-px -top-7 h-7 w-px bg-[var(--border-soft)]" />
                <span aria-hidden="true" className="pointer-events-none absolute -right-px -top-7 h-7 w-px bg-[var(--border-soft)]" />
                <span aria-hidden="true" className="pointer-events-none absolute -bottom-7 -left-px h-7 w-px bg-[var(--border-soft)]" />
                <span aria-hidden="true" className="pointer-events-none absolute -bottom-7 -right-px h-7 w-px bg-[var(--border-soft)]" />
                {/* Corner horizontal scale lines */}
                <span aria-hidden="true" className="pointer-events-none absolute -left-8 -top-px h-px w-8 bg-[var(--border-soft)]" />
                <span aria-hidden="true" className="pointer-events-none absolute -right-8 -top-px h-px w-8 bg-[var(--border-soft)]" />
                <span aria-hidden="true" className="pointer-events-none absolute -bottom-px -left-8 h-px w-8 bg-[var(--border-soft)]" />
                <span aria-hidden="true" className="pointer-events-none absolute -bottom-px -right-8 h-px w-8 bg-[var(--border-soft)]" />

                {TESTIMONIALS.map((t, idx) => (
                  <figure
                    key={t.author}
                    className="relative flex flex-col justify-center px-6 py-4"
                  >
                    {/* Outward horizontal scale ticks aligned to row dividers */}
                    {idx > 0 && (
                      <>
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -left-6 -top-px h-px w-6 bg-[var(--border-soft)]"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -right-6 -top-px h-px w-6 bg-[var(--border-soft)]"
                        />
                      </>
                    )}

                    <div className="flex items-center justify-between gap-4">
                      <figcaption className="flex items-center gap-2.5">
                        <Avatar size="sm">
                          <AvatarImage src={t.avatar} alt={t.author} />
                        </Avatar>
                        <div className="flex items-baseline gap-2">
                          <span className="text-xs font-bold text-[var(--ink-primary)]">
                            {t.author}
                          </span>
                          <span className="text-[11px] text-[var(--ink-muted)]">
                            · {t.role}
                          </span>
                        </div>
                      </figcaption>
                      <div
                        className="flex shrink-0 gap-0.5 text-amber-500"
                        aria-label="5 out of 5 stars"
                      >
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className="h-3.5 w-3.5 fill-current" />
                        ))}
                      </div>
                    </div>
                    <blockquote className="mt-2 text-sm leading-relaxed text-[var(--ink-primary)]">
                      “{t.quote}”
                    </blockquote>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT US SECTION */}
      <section
        id="contact-us"
        className="bg-[var(--bg-porcelain)] py-16 sm:py-22"
      >
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-stretch lg:px-8">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
                Questions from one parent to another? Let’s talk.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)]">
                Whether you’re curious about age recommendations, open-source
                customization, or ordering for a parent group, our team is happy
                to help.
              </p>
            </div>
            <div className="mt-6 space-y-2.5 border-t border-[var(--border-soft)] pt-5 text-sm text-[var(--ink-muted)]">
              <p>
                <strong className="font-semibold text-[var(--ink-primary)]">
                  Direct Email:
                </strong>{" "}
                hello@southrazzle.com
              </p>
              <p>
                <strong className="font-semibold text-[var(--ink-primary)]">
                  Studio Hours:
                </strong>{" "}
                Mon–Fri, 9am – 5pm PT
              </p>
              <p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1 font-semibold text-[var(--brand-primary)] hover:underline"
                >
                  Visit full Contact Page
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </p>
            </div>
          </div>

          <div className="flex flex-col lg:col-span-7">
            <ContactForm compact />
          </div>
        </div>
      </section>

      {/* FINAL CONVERSION BANNER — smooth multi-stop blend from porcelain into navy/footer */}
      <section
        className="pt-36 pb-10 text-white sm:pt-44 sm:pb-12"
        style={{
          background:
            "linear-gradient(180deg, #f8faff 0%, #eff5ff 8%, #ddeafe 16%, #bed8fd 25%, #8bb8fa 35%, #5591f5 46%, #2b64e8 58%, #1a45b0 72%, #112654 87%, #0b1836 100%)",
        }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-lg text-left">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white drop-shadow-[0_1px_10px_rgba(11,24,54,0.25)] sm:text-4xl">
              Bring calm, creative communication to your family.
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-blue-100/90 sm:text-base">
              Explore our devices, family bundles, and tactile NFC prompt
              packs—backed by open-source software and a 30-day home trial.
            </p>
            <div className="mt-7">
              <Link
                href="/shop"
                className={buttonVariants({
                  variant: "default",
                  size: "default",
                  className: "rounded-sm",
                })}
              >
                View the Catalogue
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
