"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import OfferingIcon from "@/components/home/OfferingIcon";
import PricingTierCard from "@/components/services/PricingTierCard";
import { cn } from "@/lib/utils";
import type { ServiceDetail } from "@/types";

interface ServiceDetailCardProps {
  service: ServiceDetail;
  index: number;
}

export default function ServiceDetailCard({
  service,
  index,
}: ServiceDetailCardProps) {
  return (
    <motion.section
      id={service.id}
      className="scroll-mt-24"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        type: "spring",
        stiffness: 100,
        damping: 20,
        delay: index * 0.05,
      }}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl glass",
          "transition-all hover:border-accent/20",
        )}
      >
        <div
          className={cn(
            "absolute inset-0 bg-gradient-to-br opacity-30",
            service.gradient,
          )}
        />

        <div className="relative p-6 sm:p-8 lg:p-10">
          {/* Header */}
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex-1">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-accent/15 text-accent-glow">
                <OfferingIcon icon={service.icon} className="h-7 w-7" />
              </div>
              <h2 className="font-display text-2xl font-bold sm:text-3xl">
                {service.title}
              </h2>
              <p className="mt-3 max-w-2xl text-muted">{service.longDescription}</p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
              <div className="glass rounded-xl px-5 py-3 text-center">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Timeline
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-accent">
                  {service.timeline}
                </p>
              </div>
              <Link
                href="/order"
                className={cn(
                  "inline-flex h-11 items-center justify-center rounded-xl px-5",
                  "bg-accent text-sm font-semibold text-white",
                  "transition-all hover:bg-accent-glow",
                )}
              >
                Order Now
              </Link>
            </div>
          </div>

          {/* Features & Tech Stack */}
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
                What&apos;s Included
              </h3>
              <ul className="space-y-3">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 text-sm text-foreground/80"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-accent/15">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className="h-3.5 w-3.5 text-accent"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
                Technology Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {service.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-glass-border bg-glass-bg px-3 py-1.5 text-sm font-medium text-foreground/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Pricing Tiers */}
          <div className="mt-10">
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-foreground">
              Pricing Tiers
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {service.pricingTiers.map((tier) => (
                <PricingTierCard key={tier.name} tier={tier} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
