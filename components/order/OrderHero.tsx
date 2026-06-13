export default function OrderHero() {
  return (
    <section className="px-4 pb-8 pt-16 sm:px-6 sm:pt-24 lg:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-widest text-accent">
          Get Started
        </span>
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Place Your <span className="gradient-text">Order</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">
          Book a consultation, send us your project details, or chat with our AI
          agent for an instant estimate.
        </p>
      </div>
    </section>
  );
}
