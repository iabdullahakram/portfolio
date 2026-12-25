export const projects = [
  {
    slug: "voice-vista-ai",
    title: "Voice Vista AI",
    category: "SaaS · AI",
    shortDescription:
      "Multi-tenant AI voice receptionist SaaS platform combining real-time voice AI, webhook automation, and account management.",
    overview:
      "A full-scale, multi-tenant SaaS product providing businesses with an AI-powered voice receptionist. Built around real-time voice AI, webhook-driven event ingestion, and a dedicated admin and client configuration flow.",
    highlights: [
      "Clerk-based authentication and session management",
      "Live voice tester and real-time call logs",
      "AI training pipeline and Svix webhook ingestion",
      "Embeddable widget configuration API and Vapi AI account cloning",
    ],
    tech: ["Next.js 16", "React 19", "Supabase", "Clerk", "Vapi AI", "Svix"],
    github: "https://github.com/mabdullahchaudhary/voice-vista-ai-v2",
    live: "https://voicevistaai.tech/",
    featured: true,
  },
  {
    slug: "ai-recruitment",
    title: "AI Recruitment",
    category: "AI Automation",
    shortDescription:
      "Automated recruitment and CV screening platform that analyzes, scores, and notifies qualifying candidates without manual review.",
    overview:
      "An AI-driven recruitment automation tool where candidates upload their CV to be analyzed and scored via the OpenAI GPT API, automatically moving qualifying applicants forward with email notifications.",
    highlights: [
      "Candidate CV upload and automated GPT API parsing",
      "Automatic candidate scoring and ranking",
      "Automated email notifications with interview scheduling details",
    ],
    tech: ["Next.js", "React", "Tailwind CSS", "OpenAI GPT API"],
    github: "https://github.com/mabdullahchaudhary/ai-receptionist",
    live: "https://airecruitment.works/",
    featured: true,
  },
  {
    slug: "alsalam-united",
    title: "Alsalam United",
    category: "Corporate · Full CRUD",
    shortDescription:
      "Bilingual corporate website for a Kuwait-based company featuring full CRUD content management and Arabic translation support.",
    overview:
      "A modern corporate website built for a Kuwait-based client to establish a fast, accessible online presence in both English and Arabic, backed by full CRUD management for blogs, images, and services.",
    highlights: [
      "Full CRUD for blog posts, service listings, and image assets",
      "Built-in Arabic language translation support",
      "Responsive layout tuned for performance and clarity",
    ],
    tech: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/mabdullahchaudhary/alsalam-united",
    live: "https://alsalamunited.com/",
    featured: true,
  },
  {
    slug: "point-international",
    title: "Point International",
    category: "Corporate · Sister Build",
    shortDescription:
      "Distinct visual and UX implementation for the same Kuwait-based business requirements, featuring smooth Lenis scrolling.",
    overview:
      "Sister project to Alsalam United built with identical functional requirements—full CRUD and Arabic language support—re-imagined with a completely different design language and smooth-scroll experience.",
    highlights: [
      "Full CRUD for media, blogs, and service listings",
      "Arabic language translation support",
      "Smooth-scroll experience powered by Lenis",
    ],
    tech: ["Next.js", "React", "Tailwind CSS", "Lenis"],
    github: "https://github.com/mabdullahchaudhary/point-international",
    live: "https://pointinternationalkwt.com/",
    featured: false,
  },
  {
    slug: "genzlancer",
    title: "Genzlancer Agency",
    category: "Agency · PWA",
    shortDescription:
      "High-conversion digital agency platform engineered as a PWA with GA4 tracking and fast CDN-backed asset delivery.",
    overview:
      "A scalable digital agency hub supporting design, development, and marketing services, built with a streamlined free-quote workflow and optimized asset delivery.",
    highlights: [
      "Streamlined Free Quote lead-capture workflow",
      "Configured as a Progressive Web App (PWA) with GA4 analytics",
      "Optimized via Hostinger CDN and HTTP/3",
    ],
    tech: ["React", "Tailwind CSS", "Framer Motion", "GA4", "PWA"],
    github: null,
    live: "https://genzlancer.com/",
    featured: false,
  },
  {
    slug: "flyease-traveling",
    title: "FlyEase Traveling",
    category: "Booking Platform",
    shortDescription:
      "Consumer-facing UK travel booking platform built for flight and hotel discovery with fast CDN-backed delivery.",
    overview:
      "A travel booking platform for FlyEase (UK) designed to handle flight and hotel search queries with a modular UI architecture and optimized static-plus-dynamic routing.",
    highlights: [
      "Interactive flight and hotel search interface",
      "Modular UI architecture for multi-service navigation",
      "High-speed asset delivery using Cloudflare CDN",
    ],
    tech: ["React", "Tailwind CSS", "PHP", "Cloudflare CDN"],
    github: null,
    live: "https://flyease.co.uk/",
    featured: false,
  },
  {
    slug: "msw-foundation",
    title: "MSW Foundation",
    category: "Non-Profit · Web App",
    shortDescription:
      "NGO platform for Mehmooda Saleem Welfare Foundation focused on donor tracking, transparency, and impact storytelling.",
    overview:
      "A mission-driven web platform combining a compassionate, accessible frontend with structured donor data management for tracking contributions.",
    highlights: [
      "Donor management system for tracking contributions",
      "Responsive, accessible mission-driven layout",
      "Clear impact metrics and story presentation",
    ],
    tech: ["React", "TypeScript", "Tailwind CSS", "PHP"],
    github: null,
    live: "https://mswfoundation.com/",
    featured: false,
  },
  {
    slug: "rupense-tracker",
    title: "Rupense Tracker",
    category: "Mobile App",
    shortDescription:
      "Social expense-tracking mobile app with friend groups, shared ledgers, and automated overdue payment reminders.",
    overview:
      "A mobile finance-accountability app where users connect with friends, form shared expense groups, track balances in real time, and trigger automated reminders when payments are overdue.",
    highlights: [
      "Username-based friend search and request system",
      "Shared group expense ledger and in-app chat",
      "Automated overdue payment reminder notifications",
    ],
    tech: ["Flutter", "Firebase", "Mobile App"],
    github: "https://github.com/mabdullahchaudhary/rupense-tracker",
    live: null,
    featured: false,
  },
  {
    slug: "developer-talks",
    title: "Developer Talks",
    category: "Mobile App",
    shortDescription:
      "Community mobile app for developers featuring code sharing, direct messaging, and gamified daily coding streaks.",
    overview:
      "A niche social networking app built specifically for developers to share code updates, ask for peer guidance, and build consistent habits through daily posting streaks.",
    highlights: [
      "Code and post sharing feed with peer guidance",
      "Direct messaging with image-sharing support",
      "Gamified daily coding streak mechanic",
    ],
    tech: ["Flutter", "Firebase", "Mobile App"],
    github: "https://github.com/mabdullahchaudhary/app-project",
    live: null,
    featured: false,
  },
  {
    slug: "bookstack-university",
    title: "Bookstack University Project",
    category: "Backend · Python",
    shortDescription:
      "Django and Python backend-driven web application focused on structured application logic and database modeling.",
    overview:
      "A backend-focused university project built with Django and Python, demonstrating relational database design, routing, and server-side application architecture.",
    highlights: [
      "Backend-driven architecture with Django and Python",
      "Structured relational database modeling",
    ],
    tech: ["Python", "Django", "Backend", "Database"],
    github: "https://github.com/mabdullahchaudhary/bookstack-university-project",
    live: null,
    featured: false,
  },
  {
    slug: "ans-real-estate",
    title: "ANS Real Estate",
    category: "Static Landing Page",
    shortDescription:
      "Lightweight single-page real estate showcase built with pure HTML, Tailwind CSS, and vanilla JavaScript.",
    overview:
      "A fast, zero-framework landing page presenting property listings and brand details cleanly without backend overhead.",
    highlights: [
      "Pure static build for instant load times",
      "Responsive property showcase layout",
    ],
    tech: ["HTML", "Tailwind CSS", "JavaScript"],
    github: "https://github.com/mabdullahchaudhary/ans-real-estate",
    live: "https://ans-real-estate-055.vercel.app/",
    featured: false,
  },
  {
    slug: "atif-anjum-portfolio",
    title: "Atif Anjum Portfolio",
    category: "Portfolio Build",
    shortDescription:
      "Executive portfolio translating 16+ years of production and quality management experience into a clean career timeline.",
    overview:
      "An operational-branding portfolio developed for a Senior Production & Quality Manager, turning a dense career history into an accessible digital showcase.",
    highlights: [
      "Chronological career timeline storytelling",
      "Responsive, fast-loading Next.js deployment",
    ],
    tech: ["Next.js", "Tailwind CSS", "Vercel"],
    github: "https://github.com/mabdullahchaudhary/atif-portfolio",
    live: "https://atifanjum.vercel.app/",
    featured: false,
  },
  {
    slug: "maida-awan-portfolio",
    title: "Maida Awan Portfolio",
    category: "Portfolio Build",
    shortDescription:
      "Minimal developer portfolio featuring technology-based project filtering, dark/light mode, and copy-to-clipboard contact.",
    overview:
      "A personal portfolio designed to highlight web, mobile, and IT coursework alongside leadership experience in a clean, scannable layout.",
    highlights: [
      "Interactive project filtering by technology",
      "Dark/light theme toggle and copy-to-clipboard contact",
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "Flutter"],
    github: "https://github.com/mabdullahchaudhary/maida-portfolio",
    live: "https://maidaawan.vercel.app/",
    featured: false,
  },
];