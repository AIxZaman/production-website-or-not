import type { PricingTier } from "@/types";
import { cn } from "@/lib/utils";

interface PricingTierCardProps {
  tier: PricingTier;
}

export default function PricingTierCard({ tier }: PricingTierCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col rounded-xl border p-5 transition-all",
        tier.highlighted
          ? "border-accent/50 bg-accent/10 shadow-lg shadow-accent/10"
          : "border-glass-border bg-glass-bg",
      )}
    >
      {tier.highlighted && (
        <span className="mb-3 w-fit rounded-full bg-accent px-2.5 py-0.5 text-xs font-semibold text-white">
          Most Popular
        </span>
      )}
      <h4 className="font-display text-lg font-semibold">{tier.name}</h4>
      <p className="mt-1 font-display text-2xl font-bold text-accent">
        {tier.price}
      </p>
      <p className="mt-2 text-xs text-muted">{tier.description}</p>
      <ul className="mt-4 flex-1 space-y-2">
        {tier.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-sm text-foreground/80">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="mt-0.5 h-4 w-4 shrink-0 text-accent"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                clipRule="evenodd"
              />
            </svg>
            {feature}
          </li>
        ))}
      </ul>
    </div>
  );
}
