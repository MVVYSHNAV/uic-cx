import type { ServiceItem } from "@/types";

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
