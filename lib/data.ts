import {
  Code2,
  Smartphone,
  Cloud,
  Palette,
  Cpu,
  ShieldCheck,
  Target,
  Users,
  Lightbulb,
  Handshake,
} from "lucide-react";
import type {
  Service,
  Project,
  Post,
  Testimonial,
  TeamMember,
  Stat,
  CoreValue,
} from "@/types";

export const siteConfig = {
  name: "Pezkovi Soft",
  tagline: "Software, engineered with intent.",
  description:
    "Pezkovi Soft is a software engineering company that designs, builds, and scales digital products for ambitious businesses — from custom platforms to cloud infrastructure and AI-driven automation.",
  url: "https://www.pezkovisoft.com",
  email: "hello@pezkovisoft.com",
  phone: "+1 (415) 555-0182",
  address: "540 Market Street, Suite 400, San Francisco, CA 94104",
  social: {
    linkedin: "https://linkedin.com/company/pezkovisoft",
    twitter: "https://x.com/pezkovisoft",
    github: "https://github.com/pezkovisoft",
    dribbble: "https://dribbble.com/pezkovisoft",
  },
};

export const navLinks = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export const services: Service[] = [
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    shortDescription:
      "Bespoke platforms engineered around your exact workflows, not the other way around.",
    description:
      "We design and build custom software from the ground up — internal tools, customer-facing platforms, and everything in between. Every architecture decision is made with your growth trajectory in mind, so the system you launch with is still the system that scales.",
    icon: Code2,
    features: [
      "Requirements discovery & technical architecture",
      "Full-stack web application development",
      "Legacy system modernization",
      "API design and third-party integrations",
      "Quality assurance & automated testing",
    ],
    process: [
      { title: "Discover", description: "We map your workflows, constraints, and success metrics before writing a line of code." },
      { title: "Architect", description: "A technical blueprint that balances speed to market with long-term maintainability." },
      { title: "Build", description: "Iterative development in two-week sprints with continuous demos and feedback loops." },
      { title: "Ship & support", description: "Production launch backed by monitoring, documentation, and an ongoing support plan." },
    ],
  },
  {
    slug: "web-mobile-app-development",
    title: "Web & Mobile App Development",
    shortDescription:
      "Responsive web apps and native-quality mobile experiences from a single codebase strategy.",
    description:
      "From marketing sites to complex SaaS dashboards and cross-platform mobile apps, we build interfaces that feel fast and intuitive. We favor proven frameworks — React, Next.js, React Native — that keep your product portable and your team productive.",
    icon: Smartphone,
    features: [
      "React & Next.js web applications",
      "iOS and Android apps with React Native",
      "Design systems & component libraries",
      "Progressive Web Apps (PWA)",
      "Performance and accessibility optimization",
    ],
    process: [
      { title: "Prototype", description: "Clickable prototypes validate flows before engineering resources are committed." },
      { title: "Design system", description: "A shared component library keeps web and mobile visually and behaviorally consistent." },
      { title: "Develop", description: "Parallel workstreams for frontend, backend, and QA keep timelines tight." },
      { title: "Launch", description: "App store submission, release management, and post-launch iteration." },
    ],
  },
  {
    slug: "cloud-devops-solutions",
    title: "Cloud & DevOps Solutions",
    shortDescription:
      "Infrastructure that scales quietly in the background while you focus on the product.",
    description:
      "We design cloud architecture on AWS, Azure, and GCP that's secure, cost-efficient, and built to handle growth. CI/CD pipelines, infrastructure as code, and observability are set up from day one — not bolted on after an outage.",
    icon: Cloud,
    features: [
      "Cloud architecture (AWS / Azure / GCP)",
      "CI/CD pipeline design & automation",
      "Infrastructure as Code (Terraform)",
      "Container orchestration (Docker, Kubernetes)",
      "Monitoring, logging & cost optimization",
    ],
    process: [
      { title: "Assess", description: "An audit of your current infrastructure, spend, and reliability gaps." },
      { title: "Design", description: "A target architecture with clear migration or greenfield rollout paths." },
      { title: "Automate", description: "Infrastructure as code and CI/CD pipelines replace manual deployment steps." },
      { title: "Operate", description: "Dashboards, alerting, and runbooks so your team can operate with confidence." },
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    shortDescription:
      "Interfaces shaped by research, not guesswork — built to convert and retain.",
    description:
      "Good software feels obvious to use. Our design team runs user research, wireframes, and high-fidelity prototypes to make sure every screen earns its place, then partners with engineering to ensure nothing is lost in translation.",
    icon: Palette,
    features: [
      "User research & usability testing",
      "Wireframing & interactive prototyping",
      "Visual design & brand-aligned UI kits",
      "Design systems documentation",
      "Conversion-focused product design",
    ],
    process: [
      { title: "Research", description: "Interviews and analytics uncover what users actually need, not just what they ask for." },
      { title: "Wireframe", description: "Low-fidelity flows are stress-tested before visual polish begins." },
      { title: "Design", description: "High-fidelity screens aligned to your brand and a reusable component library." },
      { title: "Handoff", description: "Developer-ready specs and assets, plus close collaboration through implementation." },
    ],
  },
  {
    slug: "ai-automation-solutions",
    title: "AI & Automation Solutions",
    shortDescription:
      "Practical AI features and workflow automation that remove manual work, not add complexity.",
    description:
      "We help teams apply AI where it actually moves the needle — intelligent document processing, chat-based interfaces, predictive analytics, and workflow automation — grounded in your real data and operational constraints.",
    icon: Cpu,
    features: [
      "LLM-powered features & chat interfaces",
      "Workflow & business process automation",
      "Predictive analytics & data pipelines",
      "Retrieval-augmented generation (RAG) systems",
      "Model evaluation & responsible AI practices",
    ],
    process: [
      { title: "Scope", description: "We identify high-leverage automation opportunities with measurable ROI." },
      { title: "Prototype", description: "A working proof of concept validates feasibility before full investment." },
      { title: "Integrate", description: "AI features are woven into your existing systems and data pipelines." },
      { title: "Monitor", description: "Ongoing evaluation keeps outputs accurate, safe, and cost-effective." },
    ],
  },
  {
    slug: "it-consulting",
    title: "IT Consulting",
    shortDescription:
      "Strategic technical guidance for teams making high-stakes technology decisions.",
    description:
      "Sometimes the highest-value engagement is advisory. We embed with leadership teams to evaluate technology choices, audit security posture, and build roadmaps that align engineering investment with business goals.",
    icon: ShieldCheck,
    features: [
      "Technology stack audits & roadmaps",
      "Security & compliance assessments",
      "Vendor and build-vs-buy evaluation",
      "Technical due diligence for investors",
      "Fractional CTO / technical advisory",
    ],
    process: [
      { title: "Audit", description: "A structured review of architecture, security, and team practices." },
      { title: "Prioritize", description: "Findings are ranked by risk and business impact, not just technical severity." },
      { title: "Roadmap", description: "A pragmatic, phased plan your team can execute against." },
      { title: "Advise", description: "Ongoing advisory to keep decisions aligned as priorities shift." },
    ],
  },
];

export const projects: Project[] = [
  {
    slug: "atlas-fintech-platform",
    title: "Atlas Banking Platform",
    client: "Atlas Financial",
    category: "Web App",
    summary: "A core banking platform rebuilt for scale, serving 200K+ active accounts.",
    description:
      "Atlas Financial's legacy core banking system couldn't keep pace with customer growth. We re-architected the platform as a set of modern services with a new React-based dashboard, cutting transaction processing time by more than half while meeting strict financial compliance requirements.",
    image: "from-brand-500 to-brand-700",
    year: "2025",
    services: ["Custom Software Development", "Cloud & DevOps Solutions"],
    results: [
      { label: "Faster transactions", value: "58%" },
      { label: "Active accounts", value: "200K+" },
      { label: "Uptime SLA", value: "99.98%" },
    ],
  },
  {
    slug: "orbit-logistics-app",
    title: "Orbit Fleet Tracker",
    client: "Orbit Logistics",
    category: "Mobile App",
    summary: "A real-time fleet tracking app used daily by 3,000+ drivers.",
    description:
      "We built a cross-platform mobile app for Orbit's driver fleet, combining live GPS tracking, route optimization, and offline-first data sync. The companion web dashboard gives dispatchers real-time visibility into every vehicle on the road.",
    image: "from-ink-800 to-ink-950",
    year: "2024",
    services: ["Web & Mobile App Development", "UI/UX Design"],
    results: [
      { label: "Daily active drivers", value: "3,000+" },
      { label: "Route efficiency gain", value: "22%" },
      { label: "Support tickets reduced", value: "40%" },
    ],
  },
  {
    slug: "vireo-saas-platform",
    title: "Vireo HR Suite",
    client: "Vireo Technologies",
    category: "SaaS Platform",
    summary: "A multi-tenant HR SaaS product taken from prototype to 500+ paying customers.",
    description:
      "Vireo came to us with a validated idea and a rough prototype. We designed and built a production-grade, multi-tenant SaaS platform with role-based permissions, billing integration, and an extensible plugin architecture that now powers their entire go-to-market.",
    image: "from-brand-400 to-brand-600",
    year: "2024",
    services: ["Custom Software Development", "UI/UX Design"],
    results: [
      { label: "Paying customers", value: "500+" },
      { label: "Time to first launch", value: "14 weeks" },
      { label: "Churn rate", value: "<3%" },
    ],
  },
  {
    slug: "meridian-cloud-migration",
    title: "Meridian Cloud Migration",
    client: "Meridian Health Group",
    category: "Cloud Infrastructure",
    summary: "A zero-downtime migration of critical healthcare systems to a modern cloud stack.",
    description:
      "Meridian needed to move off aging on-premise infrastructure without disrupting patient-facing systems. We designed a phased migration to AWS with infrastructure as code, automated failover, and HIPAA-compliant security controls throughout.",
    image: "from-ink-700 to-ink-900",
    year: "2023",
    services: ["Cloud & DevOps Solutions", "IT Consulting"],
    results: [
      { label: "Migration downtime", value: "0 min" },
      { label: "Infrastructure cost", value: "-31%" },
      { label: "Deploy frequency", value: "10x" },
    ],
  },
  {
    slug: "lumen-ai-assistant",
    title: "Lumen Support Assistant",
    client: "Lumen Retail Co.",
    category: "AI & Automation",
    summary: "An AI support assistant that resolves 65% of customer inquiries without a human agent.",
    description:
      "We built a retrieval-augmented AI assistant trained on Lumen's product catalog and support history. It handles order status, returns, and product questions automatically, escalating only complex cases — freeing the human support team for high-value work.",
    image: "from-brand-500 to-ink-900",
    year: "2025",
    services: ["AI & Automation Solutions", "Custom Software Development"],
    results: [
      { label: "Inquiries auto-resolved", value: "65%" },
      { label: "Avg. response time", value: "8 sec" },
      { label: "CSAT score", value: "4.7/5" },
    ],
  },
  {
    slug: "northstar-brand-redesign",
    title: "Northstar Product Redesign",
    client: "Northstar Analytics",
    category: "UI/UX Design",
    summary: "A full design system overhaul that lifted trial-to-paid conversion by 34%.",
    description:
      "Northstar's analytics dashboard had grown organically for years and usability had suffered. We led a research-driven redesign, shipping a new design system and information architecture that made complex data approachable for non-technical users.",
    image: "from-brand-300 to-brand-500",
    year: "2023",
    services: ["UI/UX Design", "Web & Mobile App Development"],
    results: [
      { label: "Trial-to-paid conversion", value: "+34%" },
      { label: "Support tickets", value: "-27%" },
      { label: "Task completion time", value: "-45%" },
    ],
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Elena Marsh",
    role: "VP of Engineering",
    company: "Atlas Financial",
    quote:
      "Pezkovi Soft rebuilt a system our entire business runs on without missing a single compliance deadline. Their engineers think like owners, not contractors.",
  },
  {
    name: "Daniel Cho",
    role: "COO",
    company: "Orbit Logistics",
    quote:
      "The fleet app they built just works — day one, three thousand drivers, zero chaos. That level of polish is rare from an outside team.",
  },
  {
    name: "Priya Nair",
    role: "Founder & CEO",
    company: "Vireo Technologies",
    quote:
      "We went from a rough prototype to 500 paying customers on infrastructure that hasn't needed a rewrite. Pezkovi Soft builds for where you're headed, not just where you are.",
  },
  {
    name: "James Whitfield",
    role: "CTO",
    company: "Meridian Health Group",
    quote:
      "Migrating healthcare infrastructure with zero downtime sounded impossible until we saw their plan. Meticulous, transparent, and exactly on schedule.",
  },
];

export const teamMembers: TeamMember[] = [
  {
    name: "Marcus Ionescu",
    role: "Co-Founder & CEO",
    bio: "Fifteen years building software for regulated industries before starting Pezkovi Soft to help other teams move faster without cutting corners.",
  },
  {
    name: "Sofia Rentería",
    role: "Co-Founder & CTO",
    bio: "Former staff engineer leading cloud architecture for high-growth startups. Sets the technical bar for every engagement.",
  },
  {
    name: "Idris Okafor",
    role: "Head of Design",
    bio: "Designs systems that make complex products feel simple, with a background in enterprise SaaS and fintech interfaces.",
  },
  {
    name: "Hannah Lindqvist",
    role: "Head of AI Engineering",
    bio: "Leads applied AI projects, translating research-grade models into dependable, production-ready features.",
  },
  {
    name: "Tomás Vidal",
    role: "Director of Client Delivery",
    bio: "Keeps every engagement on time and on budget, acting as the throughline between client goals and engineering execution.",
  },
  {
    name: "Grace Adeyemi",
    role: "Lead DevOps Engineer",
    bio: "Builds the invisible infrastructure — CI/CD, monitoring, and cloud architecture — that lets products scale without drama.",
  },
];

export const coreValues: CoreValue[] = [
  {
    title: "Outcomes over output",
    description: "We measure success by the business results our software creates, not lines of code shipped.",
    icon: Target,
  },
  {
    title: "Radical transparency",
    description: "Clear timelines, honest trade-offs, and no surprises — you always know exactly where a project stands.",
    icon: Users,
  },
  {
    title: "Engineering craft",
    description: "We build systems we'd be proud to maintain ourselves, because often, we're the ones who do.",
    icon: Lightbulb,
  },
  {
    title: "Long-term partnership",
    description: "Most of our clients stay with us for years. We build relationships, not just software.",
    icon: Handshake,
  },
];

export const stats: Stat[] = [
  { label: "Projects delivered", value: 140, suffix: "+" },
  { label: "Years in business", value: 9, suffix: "" },
  { label: "Client retention rate", value: 94, suffix: "%" },
  { label: "Engineers & designers", value: 38, suffix: "" },
];

export const blogCategories = [
  "All",
  "Engineering",
  "Product",
  "AI",
  "Design",
  "Company News",
];

export const posts: Post[] = [
  {
    slug: "scaling-nextjs-apps-at-enterprise-level",
    title: "Scaling Next.js Applications at the Enterprise Level",
    excerpt:
      "Lessons from migrating a high-traffic platform from a monolithic React app to a modular Next.js architecture.",
    content: [
      "When we started working with a client whose React application had grown to over 400 components with no clear ownership boundaries, the first question wasn't 'how do we add features' — it was 'how do we stop shipping regressions.'",
      "The migration to Next.js wasn't about chasing a trend. App Router's layout model gave us a natural way to enforce boundaries between teams, while server components let us cut the client-side JavaScript bundle by nearly 40% without a rewrite of business logic.",
      "The biggest lesson: migrate incrementally, route by route, behind a reverse proxy that lets old and new systems run side by side. Attempting a big-bang rewrite is the single most common reason these projects fail.",
      "Nine months later, deploy frequency tripled and the team's onboarding time for new engineers dropped from three weeks to five days — because the codebase finally had a shape that matched how the product actually worked.",
    ],
    category: "Engineering",
    author: "Sofia Rentería",
    authorRole: "Co-Founder & CTO",
    date: "2026-05-12",
    readTime: "7 min read",
    image: "from-brand-500 to-brand-700",
  },
  {
    slug: "designing-ai-features-users-trust",
    title: "Designing AI Features Users Actually Trust",
    excerpt:
      "AI features fail more often from bad UX than bad models. Here's how we design for trust.",
    content: [
      "The gap between a demo and a product people trust isn't usually the model — it's the interface around it. Users need to know what the AI can and can't do, and what happens when it gets something wrong.",
      "In every AI feature we ship, we design three things before writing a prompt: the failure state, the confidence signal, and the escape hatch back to a human or manual process.",
      "Showing sources, not just answers, has consistently increased user trust scores in our post-launch surveys. People don't need AI to be perfect — they need to be able to verify it quickly.",
      "The teams that get this right treat AI as a co-pilot embedded in an existing workflow, not a separate destination users have to learn from scratch.",
    ],
    category: "AI",
    author: "Hannah Lindqvist",
    authorRole: "Head of AI Engineering",
    date: "2026-04-02",
    readTime: "6 min read",
    image: "from-ink-800 to-ink-950",
  },
  {
    slug: "cloud-cost-optimization-playbook",
    title: "A Practical Cloud Cost Optimization Playbook",
    excerpt:
      "How we cut a client's monthly cloud bill by 31% in six weeks without touching reliability.",
    content: [
      "Cloud cost problems are rarely about pricing — they're about visibility. Most teams we work with can't answer 'what does this specific feature cost us per month' without a multi-day investigation.",
      "We start every cost engagement with tagging: every resource mapped to a team, environment, and product feature. It sounds unglamorous, but it's the single highest-leverage step.",
      "From there, the wins compound — right-sizing over-provisioned instances, moving cold storage to cheaper tiers, and replacing always-on services with event-driven architecture where it made sense.",
      "The result for one healthcare client: a 31% reduction in monthly spend with zero reliability regressions, verified against six months of uptime data before and after.",
    ],
    category: "Engineering",
    author: "Grace Adeyemi",
    authorRole: "Lead DevOps Engineer",
    date: "2026-03-18",
    readTime: "5 min read",
    image: "from-brand-400 to-brand-600",
  },
  {
    slug: "product-discovery-before-first-commit",
    title: "What We Do Before Writing the First Line of Code",
    excerpt:
      "A look inside our discovery process, and why the projects that skip it are the ones that go over budget.",
    content: [
      "Every project that has gone significantly over budget in our nine years shares one root cause: unclear requirements discovered mid-build, not before it.",
      "Our discovery phase isn't a formality — it typically runs one to three weeks and produces a technical architecture document, a prioritized feature list, and a set of explicit trade-off decisions signed off by stakeholders.",
      "We deliberately involve engineers in discovery, not just product managers. The people who will build the system need to stress-test the plan before it's locked in.",
      "Clients sometimes push back on the time this takes early on. None have ever told us it wasn't worth it once the project shipped on schedule.",
    ],
    category: "Product",
    author: "Tomás Vidal",
    authorRole: "Director of Client Delivery",
    date: "2026-02-24",
    readTime: "4 min read",
    image: "from-ink-700 to-ink-900",
  },
  {
    slug: "design-systems-that-survive-scale",
    title: "Building Design Systems That Survive Scale",
    excerpt:
      "Most design systems rot within a year. Here's the maintenance model that keeps ours alive.",
    content: [
      "A design system isn't a Figma file — it's a piece of software with its own lifecycle, versioning, and technical debt. Teams that treat it as documentation are the ones whose systems drift out of sync within months.",
      "We version our component libraries the same way we version APIs, with clear deprecation windows and migration guides whenever a breaking change is unavoidable.",
      "The teams that succeed assign explicit ownership — a rotating design-engineering pair responsible for triaging every proposed change to the system.",
      "The payoff shows up in velocity: teams building on a well-maintained design system ship UI work 2-3x faster than teams rebuilding components from scratch each time.",
    ],
    category: "Design",
    author: "Idris Okafor",
    authorRole: "Head of Design",
    date: "2026-01-30",
    readTime: "6 min read",
    image: "from-brand-300 to-brand-500",
  },
  {
    slug: "pezkovi-soft-turns-nine",
    title: "Pezkovi Soft Turns Nine: What We've Learned",
    excerpt:
      "Reflections on nine years, 140+ projects, and the lessons that reshaped how we work.",
    content: [
      "Nine years ago, Pezkovi Soft started as a two-person team taking on any web project we could find. Today we're a team of 38 engineers, designers, and strategists working with companies from early-stage startups to established enterprises.",
      "The biggest shift in how we work has been discovery-first engagements — we build less, but what we build survives longer and costs less to maintain.",
      "We've also learned to say no more often. Turning down projects outside our expertise has done more for our reputation than any project we've shipped.",
      "As we look toward year ten, our focus is deepening our AI and automation practice while staying true to the engineering rigor that got us here.",
    ],
    category: "Company News",
    author: "Marcus Ionescu",
    authorRole: "Co-Founder & CEO",
    date: "2026-01-08",
    readTime: "5 min read",
    image: "from-ink-900 to-brand-600",
  },
];
