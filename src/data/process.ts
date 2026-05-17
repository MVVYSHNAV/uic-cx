import type { ProcessStep } from "@/types";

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
