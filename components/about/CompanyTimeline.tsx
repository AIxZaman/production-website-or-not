"use client";

import { motion } from "framer-motion";
import { TIMELINE_EVENTS } from "@/lib/about";
import { cn } from "@/lib/utils";

export default function CompanyTimeline() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-12 text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Our <span className="gradient-text">Journey</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-muted">
            From a small studio to a full-service agency — here&apos;s how we
            got here.
          </p>
        </div>

        <div className="relative space-y-8">
          <div
            className="absolute bottom-0 left-[15px] top-0 w-px bg-gradient-to-b from-accent/50 via-accent/20 to-transparent sm:left-1/2 sm:-translate-x-px"
            aria-hidden="true"
          />

          {TIMELINE_EVENTS.map((event, index) => {
            const isLeft = index % 2 === 0;

            return (
              <motion.div
                key={event.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: index * 0.08 }}
                className={cn(
                  "relative sm:grid sm:grid-cols-2 sm:gap-8",
                )}
              >
                {/* Dot */}
                <div className="absolute left-0 top-6 z-10 sm:left-1/2 sm:-translate-x-1/2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-accent bg-background">
                    <div className="h-2.5 w-2.5 rounded-full bg-accent" />
                  </div>
                </div>

                {/* Card */}
                <div
                  className={cn(
                    "pl-12 sm:pl-0",
                    isLeft
                      ? "sm:col-start-1 sm:pr-12 sm:text-right"
                      : "sm:col-start-2 sm:pl-12 sm:text-left",
                  )}
                >
                  <div className="glass rounded-2xl p-5 sm:p-6">
                    <span className="font-display text-lg font-bold text-accent">
                      {event.year}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-semibold">
                      {event.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {event.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
