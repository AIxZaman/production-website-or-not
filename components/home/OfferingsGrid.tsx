"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import OfferingIcon from "@/components/home/OfferingIcon";
import { CORE_OFFERINGS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 120, damping: 18 },
  },
};

export default function OfferingsGrid() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8" id="offerings">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            What We <span className="gradient-text">Build</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted">
            Four core offerings to bring your digital vision to life — no game
            development, just production-ready products.
          </p>
        </div>

        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {CORE_OFFERINGS.map((offering) => (
            <motion.div key={offering.id} variants={cardVariants}>
              <Link
                href={offering.href}
                className={cn(
                  "group relative flex h-full flex-col overflow-hidden rounded-2xl",
                  "glass transition-all duration-300",
                  "hover:border-accent/30 hover:shadow-xl hover:shadow-accent/5",
                )}
              >
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-300 group-hover:opacity-100",
                    offering.gradient,
                  )}
                />
                <div className="relative flex flex-1 flex-col p-6 sm:p-8">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-accent-glow transition-colors group-hover:bg-accent/25">
                    <OfferingIcon icon={offering.icon} />
                  </div>
                  <h3 className="font-display text-xl font-semibold">{offering.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {offering.description}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-accent transition-colors group-hover:text-accent-glow">
                    Learn more
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
