import Link from "next/link";
import { cn } from "@/lib/utils";

export default function AboutHero() {
  return (
    <section className="px-4 pb-12 pt-16 sm:px-6 sm:pt-24 lg:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-widest text-accent">
          About Us
        </span>
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          The Team Behind{" "}
          <span className="gradient-text">Aither Stack</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">
          We&apos;re a no-code and AI-powered development agency helping
          businesses launch websites, mobile apps, web apps, and templates —
          faster and smarter.
        </p>
        <Link
          href="/order"
          className={cn(
            "mt-8 inline-flex h-12 items-center justify-center rounded-xl",
            "bg-accent px-6 text-sm font-semibold text-white",
            "transition-all hover:bg-accent-glow hover:shadow-lg hover:shadow-accent/25",
          )}
        >
          Work With Us
        </Link>
      </div>
    </section>
  );
}
