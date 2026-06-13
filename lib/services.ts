import type { ServiceDetail } from "@/types";

export const SERVICES: ServiceDetail[] = [
  {
    id: "websites",
    title: "Websites",
    description:
      "Stunning, high-performance marketing sites and landing pages built for conversion.",
    longDescription:
      "From single-page landing sites to multi-page corporate websites, we deliver pixel-perfect designs optimized for speed, SEO, and lead generation.",
    icon: "globe",
    gradient: "from-indigo-500/20 to-blue-500/20",
    features: [
      "Responsive, mobile-first design",
      "SEO & performance optimization",
      "CMS integration (Sanity, Contentful)",
      "Analytics & conversion tracking",
      "Contact forms & lead capture",
    ],
    techStack: ["Next.js", "React", "Tailwind CSS", "Framer Motion", "Vercel"],
    timeline: "2–4 weeks",
    pricingTiers: [
      {
        name: "Starter",
        price: "$1,499",
        description: "Perfect for solo founders and small businesses.",
        features: [
          "Up to 5 pages",
          "Mobile responsive",
          "Basic SEO setup",
          "Contact form",
        ],
      },
      {
        name: "Professional",
        price: "$3,999",
        description: "Ideal for growing brands that need more.",
        features: [
          "Up to 15 pages",
          "CMS integration",
          "Advanced SEO & analytics",
          "Custom animations",
          "30-day support",
        ],
        highlighted: true,
      },
      {
        name: "Enterprise",
        price: "Custom",
        description: "Tailored solutions for large organizations.",
        features: [
          "Unlimited pages",
          "Multi-language support",
          "Custom integrations",
          "Dedicated project manager",
          "Priority support",
        ],
      },
    ],
  },
  {
    id: "mobile-apps",
    title: "Mobile Apps",
    description:
      "Native-feel iOS and Android apps with seamless UX and modern architecture.",
    longDescription:
      "Cross-platform mobile applications that feel native on every device. We handle design, development, app store submission, and post-launch support.",
    icon: "mobile",
    gradient: "from-violet-500/20 to-purple-500/20",
    features: [
      "iOS & Android from one codebase",
      "Push notifications",
      "Offline-first architecture",
      "App Store & Play Store deployment",
      "In-app purchases & subscriptions",
    ],
    techStack: ["React Native", "Expo", "TypeScript", "Firebase", "RevenueCat"],
    timeline: "6–10 weeks",
    pricingTiers: [
      {
        name: "Starter",
        price: "$4,999",
        description: "MVP-ready mobile app for early validation.",
        features: [
          "Single platform (iOS or Android)",
          "Up to 8 screens",
          "Basic auth",
          "App store submission",
        ],
      },
      {
        name: "Professional",
        price: "$9,999",
        description: "Full-featured app for both platforms.",
        features: [
          "iOS & Android",
          "Up to 20 screens",
          "Push notifications",
          "Backend integration",
          "60-day support",
        ],
        highlighted: true,
      },
      {
        name: "Enterprise",
        price: "Custom",
        description: "Complex apps with advanced requirements.",
        features: [
          "Unlimited screens",
          "Custom native modules",
          "Real-time features",
          "Admin dashboard",
          "Ongoing maintenance",
        ],
      },
    ],
  },
  {
    id: "web-apps",
    title: "Web Apps",
    description:
      "Full-stack SaaS platforms, dashboards, and internal tools powered by AI.",
    longDescription:
      "Scalable web applications with authentication, databases, APIs, and AI-powered features. Built for startups and enterprises launching SaaS products.",
    icon: "code",
    gradient: "from-fuchsia-500/20 to-pink-500/20",
    features: [
      "User auth & role-based access",
      "REST & GraphQL APIs",
      "Real-time data sync",
      "AI agent integrations",
      "Admin dashboards & analytics",
    ],
    techStack: ["Next.js", "Node.js", "PostgreSQL", "Prisma", "OpenAI", "Stripe"],
    timeline: "8–14 weeks",
    pricingTiers: [
      {
        name: "Starter",
        price: "$7,999",
        description: "Core SaaS MVP with essential features.",
        features: [
          "User authentication",
          "Up to 10 features",
          "Basic dashboard",
          "Stripe payments",
        ],
      },
      {
        name: "Professional",
        price: "$15,999",
        description: "Production-ready platform with AI.",
        features: [
          "Full auth & RBAC",
          "AI agent integration",
          "Advanced analytics",
          "API access",
          "90-day support",
        ],
        highlighted: true,
      },
      {
        name: "Enterprise",
        price: "Custom",
        description: "Mission-critical platforms at scale.",
        features: [
          "Multi-tenant architecture",
          "Custom AI workflows",
          "SLA & uptime guarantees",
          "Dedicated DevOps",
          "24/7 support",
        ],
      },
    ],
  },
  {
    id: "templates",
    title: "Templates",
    description:
      "Production-ready starter kits and design systems you can launch in days.",
    longDescription:
      "Pre-built, fully customizable templates for websites, dashboards, and landing pages. Skip months of setup and launch your product faster.",
    icon: "template",
    gradient: "from-cyan-500/20 to-teal-500/20",
    features: [
      "Fully documented codebase",
      "Dark & light theme included",
      "Component library included",
      "One-click deploy ready",
      "Lifetime updates (Pro tier)",
    ],
    techStack: ["Next.js", "Tailwind CSS", "shadcn/ui", "TypeScript", "Figma"],
    timeline: "1–3 days setup",
    pricingTiers: [
      {
        name: "Starter",
        price: "$99",
        description: "Single template, personal use license.",
        features: [
          "1 template of choice",
          "Basic documentation",
          "Community support",
          "Personal projects only",
        ],
      },
      {
        name: "Professional",
        price: "$299",
        description: "Full bundle with commercial license.",
        features: [
          "All templates included",
          "Figma design files",
          "Commercial license",
          "Lifetime updates",
          "Priority support",
        ],
        highlighted: true,
      },
      {
        name: "Enterprise",
        price: "Custom",
        description: "White-label templates for agencies.",
        features: [
          "White-label rights",
          "Custom branding",
          "Dedicated onboarding",
          "Bulk licensing",
          "Custom template requests",
        ],
      },
    ],
  },
];
