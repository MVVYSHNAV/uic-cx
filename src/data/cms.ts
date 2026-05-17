import type {
  SiteConfig, NavbarData, HeroData, PhilosophyData,
  ServiceItem, ProjectItem, ProcessStep, TestimonialItem,
  WhyUicData, CtaData, AboutData, ContactData, FooterData, NfcData
} from "@/types";

// ══════════════════════════════════════════════════
// UIC CMS DATA — Single Source of Truth
// Replace these imports with API fetch calls when
// connecting to Frappe / any headless CMS backend.
// ══════════════════════════════════════════════════

// ── Site Config ──
export const siteConfig: SiteConfig = {
  name: "UIC",
  tagline: "Unique Identity Creation",
  description: "A neo-brutalist digital identity architecture craft.",
  url: "https://uic.craft",
  email: "hello@uic.craft",
  logo: "UIC",
  socialLinks: [
    { label: "Instagram", url: "#" },
    { label: "Twitter", url: "#" },
    { label: "LinkedIn", url: "#" },
    { label: "Awwwards", url: "#" },
  ],
};

// ── Navbar ──
export const navbarData: NavbarData = {
  logo: "UIC",
  links: [
    { label: "Work", url: "/#work" },
    { label: "Services", url: "/#services" },
    { label: "Process", url: "/#process" },
    { label: "About", url: "/about" },
  ],
  ctaLabel: "Contact",
  ctaUrl: "/contact",
};

// ── Hero Section ──
export const heroData: HeroData = {
  badge: "Digital Identity Craft — India",
  titleLines: ["We Craft", "Brands That", "Command."],
  highlightWord: "Brands That",
  subtitle:
    "Premium websites, sovereign admin systems, and NFC metal cards — engineered for ambitious Indian businesses ready to own their digital presence.",
  ctaPrimary: { label: "Start Your Project", url: "/contact" },
  ctaSecondary: { label: "View Our Work", url: "/#work" },
  trustBadges: ["⚡ 100/100 Lighthouse", "🇮🇳 Made in India", "🔒 Enterprise Grade"],
  videoLabel: "Architecture in Motion",
  videoYear: "2026",
};

// ── Philosophy (Home About Section) ──
export const philosophyData: PhilosophyData = {
  headingLines: [
    { text: "Identity is not", color: "bg-neo-secondary", rotation: "-rotate-1" },
    { text: "a logo.", color: "bg-neo-white", rotation: "rotate-1" },
    { text: "It is the entire experience.", color: "bg-neo-accent", rotation: "-rotate-2" },
  ],
  body: "We architect premium digital ecosystems that communicate confidence and innovation. From web platforms to NFC-powered Smart Identity Experiences, every interaction is calculated and undeniable.",
  ctaLabel: "Know More",
  ctaUrl: "/about",
};

// ── Services ──
export const servicesData: ServiceItem[] = [
  {
    title: "Portfolio Websites",
    slug: "portfolio-websites",
    description: "Cinematic digital archives for creators and curators",
    color: "bg-neo-secondary",
    icon: "Layout",
    displayTitle: "Cinematic Digital Archives",
    subtitle: "Bespoke high-end portfolios for curators, creators, luxury studios, and architectural artists.",
    badgeBg: "bg-neo-accent",
    desc: "We build immersive archives that present your work as luxury assets. Strict typography hierarchy meets GSAP weighted physics to ensure every pixel feels curated.",
    features: [
      { icon: "Layout", title: "Weighted Smooth Scroll", desc: "Weighted inertia physics for editorial-grade navigation." },
      { icon: "Sparkles", title: "Cinematic Grid Stacking", desc: "Dynamic structural spacing designed around archival principles." },
      { icon: "Smartphone", title: "Mobile Fluidity Core", desc: "Zero horizontal viewport overflow on screens as narrow as 320px." }
    ]
  },
  {
    title: "Business Websites",
    slug: "business-websites",
    description: "High-performance strategic core terminals",
    color: "bg-neo-accent",
    icon: "Zap",
    displayTitle: "Strategic Core Terminals",
    subtitle: "High-performance assets designed to project authority and convert high-intent volume.",
    badgeBg: "bg-neo-secondary",
    desc: "Our strategic business designs ditch SaaS template layouts in favor of raw, editorial brutalism. Engineered on Next.js Static Delivery for extreme speed.",
    features: [
      { icon: "Zap", title: "Static Delivery", desc: "Under 50ms time-to-interactive for search engine optimization dominance." },
      { icon: "Shield", title: "Bespoke Branding Integrity", desc: "No generic templates; tailored visual systems that lock in attention." },
      { icon: "Globe", title: "Infinite Growth Ready", desc: "Built with decoupled headless architecture for dynamic scaling." }
    ]
  },
  {
    title: "SEO Optimization",
    slug: "seo-optimization",
    description: "Crawl engine domination and organic authority",
    color: "bg-neo-muted",
    icon: "TrendingUp",
    displayTitle: "Crawl Engine Overlord",
    subtitle: "Strategic structural search architecture engineered to dominate high-intent organic traffic.",
    badgeBg: "bg-neo-accent",
    desc: "SEO is code structure, semantic HTML, and lightning page speed. We audit, rewrite, and align your entire DOM architecture with current crawl engine signals.",
    features: [
      { icon: "Gauge", title: "Semantic HTML Domination", desc: "Precise DOM outlines, rich JSON-LD schema graphs, and optimized semantic structure." },
      { icon: "Zap", title: "Crawl Budget Optimization", desc: "Extremely clean Next.js file routing and lightweight code payloads." },
      { icon: "TrendingUp", title: "Domain Authority Scaling", desc: "Bespoke strategic context alignment to maximize organic conversion value." }
    ]
  },
  {
    title: "Admin Dashboard Systems",
    slug: "admin-dashboard-systems",
    description: "Sovereign control panels for data orchestration",
    color: "bg-neo-white",
    icon: "Terminal",
    displayTitle: "Sovereign Control Panels",
    subtitle: "Custom data orchestration panels built to manage telemetry, logistics, and company intelligence.",
    badgeBg: "bg-neo-secondary",
    desc: "Ditch generic admin templates. We craft high-speed, modern internal dashboards with modular widgets, dynamic widgets, and sub-millisecond database queries.",
    features: [
      { icon: "Terminal", title: "Real-time Telemetry Streams", desc: "Sub-second dashboard visual updates using advanced WebSocket systems." },
      { icon: "Database", title: "Lightweight Data Tables", desc: "Fast column filters, CSV pipelines, and optimized state queries." },
      { icon: "Shield", title: "Cryptographic Authorization", desc: "Fine-grained role authorization engineered with Next.js middleware guards." }
    ]
  },
  {
    title: "CMS Development",
    slug: "cms-development",
    description: "Headless content studios with modular editing",
    color: "bg-neo-accent",
    icon: "Sliders",
    displayTitle: "Headless Content Studios",
    subtitle: "Custom-configured content platforms decoupled from your frontend for rapid, modular editing.",
    badgeBg: "bg-neo-muted",
    desc: "Engineered around Next.js Incremental Static Regeneration (ISR). Write content, click publish, and see the static page update globally in under 200 milliseconds.",
    features: [
      { icon: "Sliders", title: "Bespoke Editor UI", desc: "Tailored to your specific content fields, eliminating bloated standard panels." },
      { icon: "Code", title: "Headless API Architecture", desc: "Clean GraphQL/Rest endpoints decoupled from the presentation layer." },
      { icon: "Plus", title: "Dynamic Block Systems", desc: "Assemble new landing pages modularly using predefined design tokens." }
    ]
  },
  {
    title: "Custom Web Applications",
    slug: "custom-web-applications",
    description: "Bespoke software engines built from scratch",
    color: "bg-neo-secondary",
    icon: "Server",
    displayTitle: "Bespoke Software Engines",
    subtitle: "Complex, custom-crafted applications and SaaS software built from scratch without compromise.",
    badgeBg: "bg-neo-accent",
    desc: "For digital ecosystems that exceed standard frameworks. We design robust database systems, real-time webhooks, telemetry, and scalable serverless APIs.",
    features: [
      { icon: "Server", title: "Serverless Scale Orchestration", desc: "Auto-scalable infrastructure designed for sudden traffic spikes." },
      { icon: "Database", title: "Optimized Database Architecture", desc: "Highly structured schema design ensuring fast index lookups." },
      { icon: "Shield", title: "Advanced Security Tokenization", desc: "Strict API protection layers preventing standard injection risks." }
    ]
  },
  {
    title: "NFC Business Cards",
    slug: "nfc-business-cards",
    description: "Brushed metal physical identity transmitters",
    color: "bg-neo-muted",
    icon: "Smartphone",
    displayTitle: "Bespoke Physical Identity",
    subtitle: "Brushed metal physical identity cards engineered to transmit your digital portal instantly.",
    badgeBg: "bg-neo-accent",
    desc: "The absolute bridge between high-end physical assets and modern digital speed. An elite anodized metallic card that flashes your contact, portfolio, and branding instantly.",
    features: [
      { icon: "Smartphone", title: "High-Frequency Transmit", desc: "Premium NTAG213 core microchip operating at 13.56 MHz." },
      { icon: "Shield", title: "Secure Cryptographic Core", desc: "Integrated AES-128 secure token protection parameters." },
      { icon: "Zap", title: "Cloud Reprogramming", desc: "Instantly adjust destination URLs at any time in under 5 seconds." }
    ]
  },
];

// ── Projects / Portfolio ──
export const projectsData: ProjectItem[] = [
  {
    title: "Ankith Madhav",
    category: "Cinematic Actor Portfolio",
    image: "/project_ankith.png",
    color: "bg-neo-muted",
    href: "https://www.ankithmadhav.com/",
    isLive: true,
  },
  {
    title: "Aura Systems",
    category: "Identity & Engineering",
    image: "/project_one.png",
    color: "bg-neo-secondary",
    href: "#",
    isLive: false,
  },
  {
    title: "Nexus Labs",
    category: "Motion Experience",
    image: "/project_two.png",
    color: "bg-neo-accent",
    href: "#",
    isLive: false,
  },
  {
    title: "Void Digital",
    category: "Brand Strategy",
    image: "/project_one.png",
    color: "bg-neo-muted",
    href: "#",
    isLive: false,
  },
];

// ── Process / Methodology ──
export const processData: ProcessStep[] = [
  {
    num: "01", title: "DISCOVER", subtitle: "Deep Research & Audit",
    desc: "We dissect your market, study competitors, and map your audience psychology to identify the strategic gaps your brand can dominate.",
    icon: "Search", color: "bg-neo-secondary", rotation: "-rotate-1",
    detail: "Competitor analysis • User persona mapping • Technical SEO audit • Brand gap identification",
  },
  {
    num: "02", title: "STRATEGY", subtitle: "Blueprinting the Architecture",
    desc: "Every pixel has a purpose. We create wireframes, information architecture, and conversion funnels — no guesswork, pure engineering.",
    icon: "Target", color: "bg-neo-accent", rotation: "rotate-1",
    detail: "Conversion funnels • Information architecture • Wireframe prototyping • Tech stack selection",
  },
  {
    num: "03", title: "IDENTITY", subtitle: "Forging the Visual Core",
    desc: "Your brand receives a high-signature visual identity system — typography hierarchies, cinematic color palettes, and motion language that commands authority.",
    icon: "Fingerprint", color: "bg-neo-muted", rotation: "-rotate-2",
    detail: "Design system tokens • Typography scales • Color science • Motion language definition",
  },
  {
    num: "04", title: "EXPERIENCE", subtitle: "Interaction & Motion Design",
    desc: "We engineer weighted scroll physics, micro-interactions, and tactile hover states that transform passive browsing into immersive engagement.",
    icon: "Sparkles", color: "bg-neo-secondary", rotation: "rotate-2",
    detail: "GSAP scroll animations • Hover micro-physics • Loading choreography • Responsive fluidity",
  },
  {
    num: "05", title: "DEVELOPMENT", subtitle: "Precision Code Engineering",
    desc: "Built on Next.js with Turbopack compilation, optimized DOM structures, and sub-50ms static delivery — every millisecond is accounted for.",
    icon: "Code", color: "bg-neo-white", rotation: "-rotate-1",
    detail: "Next.js 16 • Static ISR delivery • Headless CMS • API route engineering",
  },
  {
    num: "06", title: "LAUNCH", subtitle: "Deployment & Continuous Growth",
    desc: "Production deployment with real-time analytics, performance monitoring, and iterative refinement cycles to ensure long-term dominance.",
    icon: "Rocket", color: "bg-neo-accent", rotation: "rotate-1",
    detail: "Edge deployment • Lighthouse audits • A/B testing • Growth analytics pipeline",
  },
];

// ── Testimonials ──
export const testimonialsData: TestimonialItem[] = [
  {
    quote: "UIC transformed our entire digital presence. They don't just design; they architect experiences.",
    author: "Elena Rostova",
    role: "CEO, Aura Systems",
    rating: 5,
  },
  {
    quote: "The attention to detail and cinematic approach to motion design is unmatched in the industry.",
    author: "Marcus Chen",
    role: "Founder, Nexus Labs",
    rating: 5,
  },
];

// ── Why UIC ──
export const whyUicData: WhyUicData = {
  titleLine1: "A Digital Identity",
  titleLine2: "Architecture Craft.",
  stats: [
    { value: "100/100", label: "Lighthouse Score" },
    { value: "<50ms", label: "Time to Interactive" },
    { value: "∞", label: "Scalability" },
  ],
};

// ── CTA Section ──
export const ctaData: CtaData = {
  titleLine1: "Ready to Own",
  titleHighlight: "Your Identity?",
  subtitle: "Initiate a secure cryptographic handshake with our engineering core.",
  ctaLabel: "Start Project",
  ctaUrl: "/contact",
};

// ── About Page ──
export const aboutData: AboutData = {
  badge: "ARCHIVAL SYNOPSIS",
  titleLine1: "Unique Identity",
  titleHighlight: "Creation",
  intro: "Unique Identity Creation (UIC) is an elite digital identity architecture craft based in India. We engineer premier platforms, dynamic digital profiles, and physical credentials that represent absolute authority.",
  sections: [
    {
      title: "What is UIC?",
      content: "UIC is not a design agency. We are architectural engineers for your brand's digital presence. We specialize in transforming standard templates and boring SaaS modules into high-end, brutalist identity systems that communicate confidence, scale, and luxury. By combining cutting-edge static rendering (Next.js) with physical frequency transceivers (NFC), we offer premium brands in India and worldwide an undeniable physical-to-digital authority stream.",
      icon: "Code",
      color: "bg-neo-white",
    },
    {
      title: "Our Vision",
      content: "We envision a digital landscape where premium brands assert dominance through speed, layout brutality, and structural perfection. Standard layouts dilute authority. We seek to build the sovereign infrastructure for modern curators, luxury builders, and dynamic corporations. In a world of fleeting attention, our vision is to construct monuments of code that stand out, load instantly, and remain memorable.",
      icon: "Zap",
      color: "bg-neo-muted",
    },
  ],
  pillars: [
    {
      title: "Extreme Physics",
      desc: "Utilizing heavy-inertia scroll physics, custom GSAP pinning animations, and strict fluid grids to deliver editorial-grade visual kinetics.",
      icon: "Cpu",
      color: "bg-neo-white",
      textColor: "text-black",
      footer: "// PERFORMANCE INDEX: 100/100",
    },
    {
      title: "Decoupled Scaling",
      desc: "Decoupling presentation layers through headless content studios and serverless API execution pipelines, ensuring sub-50ms rendering speeds.",
      icon: "Globe",
      color: "bg-neo-accent",
      textColor: "text-white",
      footer: "// INFRASTRUCTURE: STATIC EDGE",
    },
    {
      title: "Unified Identity",
      desc: "Unifying premium physical NTAG213 metallic core badges with dynamic cloud reprogramming modules for real-time offline-to-online conversion.",
      icon: "Shield",
      color: "bg-neo-white",
      textColor: "text-black",
      footer: "// BRIDGE MECHANISM: NFC CHIP",
    },
  ],
};

// ── Contact Page ──
export const contactData: ContactData = {
  badge: "COMMISSION PROTOCOL ACTIVE",
  titleLine1: "Initiate Craft",
  titleHighlight: "Transmission",
  scopes: [
    { label: "Portfolio Websites" },
    { label: "Business Websites" },
    { label: "SEO Strategy" },
    { label: "Admin Dashboards" },
    { label: "CMS Platforms" },
    { label: "Custom Apps" },
    { label: "NFC Cards" },
  ],
  budgetMin: 15000,
  budgetMax: 1000000,
  budgetStep: 5000,
  budgetDefault: 150000,
  budgetTiers: [
    { maxValue: 50000, label: "Essential Core Platform", recommendation: "Recommended for boutique portfolios, rapid dynamic profiles, and simple physical NFC card bridge portals.", timeline: "2-3 weeks" },
    { maxValue: 200000, label: "Strategic Authority Craft", recommendation: "Highly recommended for headless CMS integrations, organic search silos, and heavy animation weight scroll physics.", timeline: "4-6 weeks" },
    { maxValue: 500000, label: "Custom SaaS Control Engine", recommendation: "Optimized for custom database structures, internal admin dash panels, and secure corporate API endpoints.", timeline: "8-10 weeks" },
    { maxValue: Infinity, label: "Sovereign Enterprise Architecture", recommendation: "Complete high-signature digital identities. Includes full cloud scaling systems, unified customizer, and VIP metal card access.", timeline: "Custom / Priority Delivery" },
  ],
  submissionLogs: [
    "INITIATING CRYPTOGRAPHIC HANDSHAKE...",
    "LOCATING UIC CRAFT CORE NODE...",
    "RESOLVING DNS HIERARCHY... ESTABLISHED",
    "ENCRYPTING PAYLOAD WITH AES-256...",
    "TRANSMITTING TO SECURE ENDPOINT...",
    "★ SIGNAL RECEIVED — COMMISSION LOGGED SUCCESSFULLY",
  ],
};

// ── Footer ──
export const footerData: FooterData = {
  logo: "UIC",
  description: "A digital identity architecture craft. Strategy, motion, and engineering for modern brands.",
  email: "hello@uic.craft",
  socialLinks: [
    { label: "Instagram", url: "#" },
    { label: "Twitter", url: "#" },
    { label: "LinkedIn", url: "#" },
    { label: "Awwwards", url: "#" },
  ],
  officeLines: ["Digital Native", "Global Reach"],
};

// ── NFC Card ──
export const nfcData: NfcData = {
  defaultColor: "black",
  defaultName: "ALEXANDER VANE",
  defaultTitle: "CHIEF DESIGN ARCHITECT",
  colors: [
    { key: "black", bg: "bg-[#121212]", text: "text-[#FFFDF5]", label: "Matte Void Black", badgeBg: "bg-neo-accent", desc: "Brushed stainless steel with laser-etched precision detailing." },
    { key: "silver", bg: "bg-[#E5E7EB]", text: "text-black", label: "Brushed Chrome", badgeBg: "bg-neo-secondary", desc: "Pure raw-finish aluminum card showcasing raw mechanical beauty." },
    { key: "purple", bg: "bg-neo-muted", text: "text-black", label: "Neon Cyber Violet", badgeBg: "bg-neo-accent", desc: "Anodized purple titanium core engineered for high visual signature impact." },
  ],
};
