"use client";

import { motion } from "framer-motion";
import { TEAM_MEMBERS } from "@/lib/about";
import { cn } from "@/lib/utils";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 120, damping: 18 },
  },
};

export default function TeamGrid() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Meet the <span className="gradient-text">Team</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-muted">
            The people building the future of no-code and AI-powered
            development.
          </p>
        </div>

        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {TEAM_MEMBERS.map((member) => (
            <motion.div
              key={member.id}
              variants={cardVariants}
              className="group"
            >
              <div
                className={cn(
                  "glass relative h-full overflow-hidden rounded-2xl p-6",
                  "transition-all duration-300 hover:border-accent/30 hover:shadow-xl hover:shadow-accent/5",
                )}
              >
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-300 group-hover:opacity-100",
                    member.gradient,
                  )}
                />

                <div className="relative">
                  <div
                    className={cn(
                      "mb-4 flex h-16 w-16 items-center justify-center rounded-2xl",
                      "bg-gradient-to-br font-display text-xl font-bold text-white",
                      member.gradient.replace("/30", "/60"),
                    )}
                  >
                    {member.initials}
                  </div>
                  <h3 className="font-display text-lg font-semibold">
                    {member.name}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-accent">
                    {member.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {member.bio}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
