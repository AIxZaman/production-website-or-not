import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and conditions for ${SITE_NAME}.`,
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <header className="mb-12">
        <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-widest text-accent">
          Legal
        </span>
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Terms &amp; Conditions
        </h1>
        <p className="mt-4 text-muted">
          Last updated: June 13, 2026
        </p>
      </header>

      <div className="prose prose-invert max-w-none space-y-8 text-foreground/90 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground [&_p]:leading-relaxed [&_p]:text-muted">
        <section>
          <h2>1. Introduction</h2>
          <p>
            Welcome to {SITE_NAME}. By accessing or using our website and
            services, you agree to be bound by these Terms and Conditions. Please
            read them carefully before placing an order or using our platform.
          </p>
        </section>

        <section>
          <h2>2. Services</h2>
          <p>
            We provide custom development services including websites, mobile
            applications, web applications, and templates. We do not offer game
            development services. All project scopes, timelines, and deliverables
            are defined in individual statements of work or proposals agreed upon
            before work begins.
          </p>
        </section>

        <section>
          <h2>3. Orders &amp; Payments</h2>
          <p>
            Orders may be placed through our consultation booking system, email
            order form, or AI agent interface. Pricing displayed on our website
            is indicative and subject to change. Final pricing is confirmed in
            writing before any work commences. Payment terms will be specified in
            your project agreement.
          </p>
        </section>

        <section>
          <h2>4. Intellectual Property</h2>
          <p>
            Upon full payment, clients receive ownership of custom deliverables
            created specifically for their project, unless otherwise stated in
            the project agreement. We retain the right to use anonymized project
            descriptions for portfolio and marketing purposes unless you opt out
            in writing.
          </p>
        </section>

        <section>
          <h2>5. Revisions &amp; Support</h2>
          <p>
            Each service tier includes a defined number of revision rounds and
            support period as outlined on our Services page. Additional revisions
            or extended support may be billed separately at our standard hourly
            rate.
          </p>
        </section>

        <section>
          <h2>6. Limitation of Liability</h2>
          <p>
            {SITE_NAME} shall not be liable for any indirect, incidental, or
            consequential damages arising from the use of our services. Our total
            liability for any claim shall not exceed the amount paid by the
            client for the specific project giving rise to the claim.
          </p>
        </section>

        <section>
          <h2>7. Changes to These Terms</h2>
          <p>
            We reserve the right to update these Terms and Conditions at any
            time. Changes will be posted on this page with an updated revision
            date. Continued use of our services after changes constitutes
            acceptance of the revised terms.
          </p>
        </section>

        <section>
          <h2>8. Contact</h2>
          <p>
            If you have questions about these Terms and Conditions, please
            contact us through our Order page or email us at
            legal@aitherstack.com (placeholder address — update before launch).
          </p>
        </section>
      </div>
    </article>
  );
}
