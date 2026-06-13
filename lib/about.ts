import type { TeamMember, TimelineEvent } from "@/types";

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    year: "2021",
    title: "Founded",
    description:
      "Aither Stack Technologies launched with a mission to democratize custom software through no-code and AI-powered development.",
  },
  {
    year: "2022",
    title: "First 50 Projects",
    description:
      "Delivered websites and web apps for startups and SMBs across fintech, health, and e-commerce verticals.",
  },
  {
    year: "2023",
    title: "Mobile & AI Expansion",
    description:
      "Added React Native mobile development and integrated AI agent workflows into our delivery pipeline.",
  },
  {
    year: "2024",
    title: "Template Marketplace",
    description:
      "Launched production-ready template bundles, enabling clients to launch products in days instead of months.",
  },
  {
    year: "2025",
    title: "Global Client Base",
    description:
      "Scaled to 200+ completed projects with clients across North America, Europe, and Asia-Pacific.",
  },
  {
    year: "2026",
    title: "Platform Launch",
    description:
      "Released our self-service ordering platform with AI-powered quoting, booking, and project intake.",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "leader",
    name: "Muhammad Zaman",
    role: "Team Leader & Founder",
    bio: "Leads Aither Stack with a vision for no-code and AI-powered delivery. Drives strategy, client partnerships, and product direction.",
    initials: "MZ",
    gradient: "from-indigo-500/30 to-blue-500/30",
  },
  {
    id: "waseem",
    name: "Waseem",
    role: "Lead Developer",
    bio: "Architects scalable web and mobile solutions. Expert in Next.js, React, and full-stack implementation.",
    initials: "W",
    gradient: "from-violet-500/30 to-purple-500/30",
  },
  {
    id: "ahmed",
    name: "Ahmed",
    role: "Full-Stack Developer",
    bio: "Builds robust backends and seamless frontends. Focused on performance, APIs, and production-ready code.",
    initials: "A",
    gradient: "from-fuchsia-500/30 to-pink-500/30",
  },
  {
    id: "hurerah",
    name: "Hurerah",
    role: "UI/UX Designer",
    bio: "Crafts modern, conversion-focused interfaces with glassmorphism, motion design, and accessible layouts.",
    initials: "H",
    gradient: "from-cyan-500/30 to-teal-500/30",
  },
  {
    id: "usha",
    name: "Usha",
    role: "Project Manager",
    bio: "Keeps every project on track — timelines, client communication, and smooth delivery from kickoff to launch.",
    initials: "U",
    gradient: "from-amber-500/30 to-orange-500/30",
  },
  {
    id: "ammad",
    name: "Ammad",
    role: "AI & Automation Lead",
    bio: "Designs AI agent workflows, automation pipelines, and intelligent tools that accelerate development.",
    initials: "AM",
    gradient: "from-emerald-500/30 to-green-500/30",
  },
];

export const ABOUT_VALUES = [
  {
    title: "Speed Without Compromise",
    description: "AI-accelerated workflows that cut delivery time without sacrificing quality.",
  },
  {
    title: "Transparent Pricing",
    description: "Clear tiers and timelines so you always know what to expect.",
  },
  {
    title: "Production-Ready",
    description: "Every deliverable is built to launch — not just prototype.",
  },
] as const;
