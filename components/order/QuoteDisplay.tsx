"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { GeneratedQuote } from "@/types";

interface QuoteDisplayProps {
  quote: GeneratedQuote;
  onReset: () => void;
}

export default function QuoteDisplay({ quote, onReset }: QuoteDisplayProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 120, damping: 18 }}
      className="relative overflow-hidden rounded-2xl border border-accent/30 bg-gradient-to-br from-accent/10 to-transparent p-6 sm:p-8"
    >
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-accent/10 blur-2xl" />
      <div className="relative">
        <div className="mb-4 flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/20">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 text-accent" aria-hidden="true">
              <path fillRule="evenodd" d="M5.625 1.5H9a3.75 3.75 0 013.75 3.75v1.875c0 1.036.84 1.875 1.875 1.875H16.5a3.75 3.75 0 013.75 3.75v7.875c0 1.035-.84 1.875-1.875 1.875H5.625a1.875 1.875 0 01-1.875-1.875V3.375c0-1.036.84-1.875 1.875-1.875zm5.29 9.122a.75.75 0 10-1.5 0v1.816a.75.75 0 001.5 0v-1.816zM9.75 12.75a.75.75 0 00-1.5 0v2.568a.75.75 0 001.5 0v-2.568zM12 12.75a.75.75 0 10-1.5 0v3.682a.75.75 0 001.5 0v-3.682zM14.25 12.75a.75.75 0 00-1.5 0v2.568a.75.75 0 001.5 0v-2.568z" clipRule="evenodd" />
            </svg>
          </span>
          <span className="text-xs font-semibold uppercase tracking-wider text-accent">
            Your Estimate
          </span>
        </div>

        <h3 className="font-display text-2xl font-bold">{quote.projectType}</h3>
        <p className="mt-2 text-sm text-muted">{quote.summary}</p>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl glass p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Estimated Range
            </p>
            <p className="mt-1 font-display text-xl font-bold text-accent">
              {quote.estimatedRange}
            </p>
          </div>
          <div className="rounded-xl glass p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Timeline
            </p>
            <p className="mt-1 text-sm font-medium">{quote.timeline}</p>
          </div>
          <div className="rounded-xl glass p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Recommended Tier
            </p>
            <p className="mt-1 text-sm font-medium">{quote.recommendedTier}</p>
          </div>
        </div>

        <div className="mt-6">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
            Included Features
          </p>
          <div className="flex flex-wrap gap-2">
            {quote.features.map((feature) => (
              <span
                key={feature}
                className="rounded-lg border border-glass-border bg-glass-bg px-3 py-1 text-xs font-medium"
              >
                {feature}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/order"
            onClick={onReset}
            className={cn(
              "inline-flex h-11 flex-1 items-center justify-center rounded-xl",
              "bg-accent text-sm font-semibold text-white hover:bg-accent-glow",
            )}
          >
            Proceed to Order
          </Link>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex h-11 flex-1 items-center justify-center rounded-xl glass text-sm font-semibold transition-colors hover:bg-accent/10"
          >
            Start Over
          </button>
        </div>

        <p className="mt-4 text-center text-xs text-muted">
          This is an AI-generated estimate. Final pricing confirmed after consultation.
        </p>
      </div>
    </motion.div>
  );
}
