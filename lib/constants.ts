export const SITE_NAME = "Aither Stack Technologies";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/order", label: "Order" },
  { href: "/about", label: "About Us" },
] as const;

export const SEARCH_SUGGESTIONS = [
  {
    category: "Services",
    items: ["Websites", "Mobile Apps", "Web Apps", "Templates"],
  },
  {
    category: "Pages",
    items: ["Order", "About Us", "Terms & Conditions"],
  },
  {
    category: "Technologies",
    items: ["React", "Next.js", "React Native", "Tailwind CSS"],
  },
] as const;

export const SEARCH_HREF_MAP: Record<string, string> = {
  Websites: "/services",
  "Mobile Apps": "/services",
  "Web Apps": "/services",
  Templates: "/services",
  Order: "/order",
  "About Us": "/about",
  "Terms & Conditions": "/terms",
  React: "/services",
  "Next.js": "/services",
  "React Native": "/services",
  "Tailwind CSS": "/services",
};

export const MOBILE_DRAWER_SECTIONS = [
  {
    title: "Navigation",
    links: NAV_LINKS,
  },
  {
    title: "Quick Links",
    links: [{ href: "/terms", label: "Terms & Conditions" }],
  },
] as const;

export const CORE_OFFERINGS = [
  {
    id: "websites",
    title: "Websites",
    description:
      "Stunning, high-performance marketing sites and landing pages built for conversion.",
    icon: "globe",
    href: "/services#websites",
    gradient: "from-indigo-500/20 to-blue-500/20",
  },
  {
    id: "mobile-apps",
    title: "Mobile Apps",
    description:
      "Native-feel iOS and Android apps with seamless UX and modern architecture.",
    icon: "mobile",
    href: "/services#mobile-apps",
    gradient: "from-violet-500/20 to-purple-500/20",
  },
  {
    id: "web-apps",
    title: "Web Apps",
    description:
      "Full-stack SaaS platforms, dashboards, and internal tools powered by AI.",
    icon: "code",
    href: "/services#web-apps",
    gradient: "from-fuchsia-500/20 to-pink-500/20",
  },
  {
    id: "templates",
    title: "Templates",
    description:
      "Production-ready starter kits and design systems you can launch in days.",
    icon: "template",
    href: "/services#templates",
    gradient: "from-cyan-500/20 to-teal-500/20",
  },
] as const;

export const FOOTER_LINKS = {
  company: [
    { href: "/about", label: "About Us" },
    { href: "/services", label: "Services" },
    { href: "/order", label: "Place an Order" },
  ],
  services: [
    { href: "/services#websites", label: "Websites" },
    { href: "/services#mobile-apps", label: "Mobile Apps" },
    { href: "/services#web-apps", label: "Web Apps" },
    { href: "/services#templates", label: "Templates" },
  ],
  legal: [{ href: "/terms", label: "Terms & Conditions" }],
} as const;

export const HERO_FLOATING_CARDS = [
  {
    id: "card-1",
    label: "React",
    sublabel: "Frontend",
    x: -120,
    y: -80,
    rotateX: 12,
    rotateY: -18,
    delay: 0,
  },
  {
    id: "card-2",
    label: "Next.js",
    sublabel: "Full Stack",
    x: 100,
    y: -100,
    rotateX: -8,
    rotateY: 22,
    delay: 0.15,
  },
  {
    id: "card-3",
    label: "AI Agent",
    sublabel: "Automation",
    x: -90,
    y: 90,
    rotateX: 18,
    rotateY: 10,
    delay: 0.3,
  },
  {
    id: "card-4",
    label: "Deploy",
    sublabel: "Production",
    x: 110,
    y: 70,
    rotateX: -14,
    rotateY: -12,
    delay: 0.45,
  },
] as const;
