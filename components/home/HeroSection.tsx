"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import FloatingCards from "@/components/home/FloatingCards";
import { cn } from "@/lib/utils";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden px-4 pb-24 pt-16 sm:px-6 sm:pt-24 lg:px-8 lg:pb-32">
      <FloatingCards />

      <div className="relative mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-glass-border bg-glass-bg px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-glow" />
            </span>
            No-Code &amp; AI Development Agency
          </span>
        </motion.div>

        <motion.h1
          className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Build the Future with{" "}
          <span className="gradient-text">Aither Stack</span>
        </motion.h1>

        <motion.p
          className="mx-auto mt-6 max-w-2xl text-lg text-muted sm:text-xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Custom websites, mobile apps, web apps, and templates — designed,
          developed, and delivered with cutting-edge AI workflows.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Link
            href="/services"
            className={cn(
              "inline-flex h-12 min-w-[180px] items-center justify-center rounded-xl",
              "bg-accent px-6 text-sm font-semibold text-white",
              "transition-all hover:bg-accent-glow hover:shadow-lg hover:shadow-accent/25",
            )}
          >
            Explore Services
          </Link>
          <Link
            href="/order"
            className={cn(
              "inline-flex h-12 min-w-[180px] items-center justify-center rounded-xl",
              "glass px-6 text-sm font-semibold text-foreground",
              "transition-all hover:border-accent/40 hover:bg-accent/10",
            )}
          >
            Place an Order
          </Link>
        </motion.div>

        {/* Mobile floating card preview */}
        <motion.div
          className="mt-16 grid grid-cols-2 gap-3 lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {["React", "Next.js", "AI Agent", "Deploy"].map((label, i) => (
            <motion.div
              key={label}
              className="glass rounded-xl p-4 text-left"
              animate={{ y: [0, i % 2 === 0 ? -6 : 6, 0] }}
              transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="mb-2 h-6 w-6 rounded-md bg-accent/20" />
              <p className="text-sm font-semibold">{label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
