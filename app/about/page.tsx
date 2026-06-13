import type { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import AboutValues from "@/components/about/AboutValues";
import CompanyTimeline from "@/components/about/CompanyTimeline";
import TeamGrid from "@/components/about/TeamGrid";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Aither Stack Technologies — our story, values, and the team behind our no-code and AI development agency.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutValues />
      <CompanyTimeline />
      <TeamGrid />
    </>
  );
}
