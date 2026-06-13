"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { BUDGET_OPTIONS, PROJECT_TYPES } from "@/lib/order";
import { cn } from "@/lib/utils";
import type { EmailOrderFormData } from "@/types";

const INITIAL_FORM: EmailOrderFormData = {
  name: "",
  projectType: "",
  description: "",
  budget: "",
};

export default function EmailOrderForm() {
  const [form, setForm] = useState<EmailOrderFormData>(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const update = (field: keyof EmailOrderFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setIsSubmitting(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass rounded-2xl p-8 text-center"
      >
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent/20">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8 text-accent" aria-hidden="true">
            <path d="M3.478 2.404a.75.75 0 00-.926.941l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.404z" />
          </svg>
        </div>
        <h3 className="font-display text-xl font-semibold">Order Submitted!</h3>
        <p className="mt-2 text-muted">
          Thanks, {form.name}. We&apos;ll review your {form.projectType} project
          and respond within 24 hours.
        </p>
        <p className="mt-4 text-sm text-muted">
          (Mock submission — ready to connect to your email API.)
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setForm(INITIAL_FORM);
          }}
          className="mt-6 text-sm font-medium text-accent hover:text-accent-glow"
        >
          Submit another order
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 sm:p-8">
      <h3 className="font-display text-lg font-semibold">Email Your Project Details</h3>
      <p className="mt-1 text-sm text-muted">
        Fill out the form and our team will get back to you with a custom proposal.
      </p>

      <div className="mt-6 space-y-5">
        <div>
          <label htmlFor="order-name" className="mb-1.5 block text-sm font-medium">
            Name
          </label>
          <input
            id="order-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-xl border border-glass-border bg-glass-bg px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent/50 focus:ring-2 focus:ring-accent/20"
          />
        </div>

        <div>
          <label htmlFor="order-type" className="mb-1.5 block text-sm font-medium">
            Project Type
          </label>
          <select
            id="order-type"
            required
            value={form.projectType}
            onChange={(e) => update("projectType", e.target.value)}
            className="w-full rounded-xl border border-glass-border bg-glass-bg px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent/50 focus:ring-2 focus:ring-accent/20"
          >
            <option value="">Select a project type</option>
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="order-desc" className="mb-1.5 block text-sm font-medium">
            Description
          </label>
          <textarea
            id="order-desc"
            required
            rows={4}
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
            placeholder="Describe your project goals, features, and any reference links..."
            className="w-full resize-none rounded-xl border border-glass-border bg-glass-bg px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent/50 focus:ring-2 focus:ring-accent/20"
          />
        </div>

        <div>
          <label htmlFor="order-budget" className="mb-1.5 block text-sm font-medium">
            Budget
          </label>
          <select
            id="order-budget"
            required
            value={form.budget}
            onChange={(e) => update("budget", e.target.value)}
            className="w-full rounded-xl border border-glass-border bg-glass-bg px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent/50 focus:ring-2 focus:ring-accent/20"
          >
            <option value="">Select a budget range</option>
            {BUDGET_OPTIONS.map((budget) => (
              <option key={budget} value={budget}>
                {budget}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className={cn(
          "mt-6 w-full rounded-xl py-3 text-sm font-semibold transition-all",
          isSubmitting
            ? "cursor-wait bg-accent/60 text-white"
            : "bg-accent text-white hover:bg-accent-glow",
        )}
      >
        {isSubmitting ? "Sending..." : "Submit Order"}
      </button>
    </form>
  );
}
