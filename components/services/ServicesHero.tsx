import Link from "next/link";
import { cn } from "@/lib/utils";

export default function ServicesHero() {
  return (
    <section className="px-4 pb-12 pt-16 sm:px-6 sm:pt-24 lg:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-widest text-accent">
          Our Services
        </span>
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Build Smarter with{" "}
          <span className="gradient-text">Expert Craft</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">
          Detailed offerings with transparent timelines and tier pricing. Every
          project is scoped to your goals — websites, mobile apps, web apps, and
          templates.
        </p>
        <Link
          href="/order"
          className={cn(
            "mt-8 inline-flex h-12 items-center justify-center rounded-xl",
            "bg-accent px-6 text-sm font-semibold text-white",
            "transition-all hover:bg-accent-glow hover:shadow-lg hover:shadow-accent/25",
          )}
        >
          Get a Quote
        </Link>
      </div>
    </section>
  );
}
