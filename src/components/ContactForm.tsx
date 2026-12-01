"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const TOPICS = [
  "Product Question",
  "Family & Age Fit",
  "Open-Source & SDK",
  "Schools & Bulk Orders",
];

export function ContactForm({ compact = false }: { compact?: boolean }) {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-sm border border-[var(--border-soft)] bg-white p-8 text-center">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-sm bg-[var(--brand-soft)] text-[var(--brand-primary)]">
          <CheckCircle2 className="h-5 w-5" />
        </div>
        <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-bold text-[var(--ink-primary)]">
          Message Sent to South Razzle
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-[var(--ink-muted)]">
          Thanks, {name}. A real human on our parent-support team will reply to{" "}
          <span className="font-medium text-[var(--ink-primary)]">{email}</span>{" "}
          within one business day.
        </p>
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            setSubmitted(false);
            setMessage("");
          }}
          className="mt-6"
        >
          Send Another Note
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-sm border border-[var(--border-soft)] bg-white ${
        compact ? "flex h-full flex-col justify-between p-6 sm:p-7" : "p-6 sm:p-7"
      }`}
    >
      <div>
        <div className="mb-5">
          <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            What can we help with?
          </span>
          <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-2 border-b border-[var(--border-soft)]">
            {TOPICS.map((item) => {
              const isSelected = topic === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setTopic(item)}
                  className={`rounded-none border-b-2 pb-2 text-xs transition ${
                    isSelected
                      ? "border-[var(--brand-primary)] font-semibold text-[var(--brand-primary)]"
                      : "border-transparent font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor={compact ? "home-name" : "contact-name"}
              className="block text-xs font-semibold text-[var(--ink-primary)]"
            >
              Your Name
            </label>
            <Input
              id={compact ? "home-name" : "contact-name"}
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Maya Lin"
              className="mt-1.5"
            />
          </div>
          <div>
            <label
              htmlFor={compact ? "home-email" : "contact-email"}
              className="block text-xs font-semibold text-[var(--ink-primary)]"
            >
              Email Address
            </label>
            <Input
              id={compact ? "home-email" : "contact-email"}
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="maya@family.org"
              className="mt-1.5"
            />
          </div>
        </div>

        <div className="mt-4">
          <label
            htmlFor={compact ? "home-message" : "contact-message"}
            className="block text-xs font-semibold text-[var(--ink-primary)]"
          >
            Message
          </label>
          <Textarea
            id={compact ? "home-message" : "contact-message"}
            required
            rows={compact ? 3 : 4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us about your family, questions about Razzle Pebble, or how we can help..."
            className="mt-1.5 resize-none"
          />
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-[var(--ink-muted)]">
          We never share or sell parent contact details.
        </p>
        <Button type="submit">
          Send Message
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </form>
  );
}
