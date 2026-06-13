import type { Metadata } from "next";
import ServiceDetailCard from "@/components/services/ServiceDetailCard";
import ServicesHero from "@/components/services/ServicesHero";
import { SERVICES } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore our website, mobile app, web app, and template services with transparent timelines and tier pricing.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <div className="mx-auto max-w-7xl space-y-12 px-4 pb-24 sm:px-6 lg:space-y-16 lg:px-8">
        {SERVICES.map((service, index) => (
          <ServiceDetailCard
            key={service.id}
            service={service}
            index={index}
          />
        ))}
      </div>
    </>
  );
}
