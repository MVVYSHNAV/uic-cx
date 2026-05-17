"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Search, Target, Fingerprint, Sparkles, Code, Rocket, ArrowRight, ChevronDown } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    num: "01",
    title: "DISCOVER",
    subtitle: "Deep Research & Audit",
    desc: "We dissect your market, study competitors, and map your audience psychology to identify the strategic gaps your brand can dominate.",
    icon: Search,
    color: "bg-neo-secondary",
    rotation: "-rotate-1",
    detail: "Competitor analysis • User persona mapping • Technical SEO audit • Brand gap identification"
  },
  {
    num: "02",
    title: "STRATEGY",
    subtitle: "Blueprinting the Architecture",
    desc: "Every pixel has a purpose. We create wireframes, information architecture, and conversion funnels — no guesswork, pure engineering.",
    icon: Target,
    color: "bg-neo-accent",
    rotation: "rotate-1",
    detail: "Conversion funnels • Information architecture • Wireframe prototyping • Tech stack selection"
  },
  {
    num: "03",
    title: "IDENTITY",
    subtitle: "Forging the Visual Core",
    desc: "Your brand receives a high-signature visual identity system — typography hierarchies, cinematic color palettes, and motion language that commands authority.",
    icon: Fingerprint,
    color: "bg-neo-muted",
    rotation: "-rotate-2",
    detail: "Design system tokens • Typography scales • Color science • Motion language definition"
  },
  {
    num: "04",
    title: "EXPERIENCE",
    subtitle: "Interaction & Motion Design",
    desc: "We engineer weighted scroll physics, micro-interactions, and tactile hover states that transform passive browsing into immersive engagement.",
    icon: Sparkles,
    color: "bg-neo-secondary",
    rotation: "rotate-2",
    detail: "GSAP scroll animations • Hover micro-physics • Loading choreography • Responsive fluidity"
  },
  {
    num: "05",
    title: "DEVELOPMENT",
    subtitle: "Precision Code Engineering",
    desc: "Built on Next.js with Turbopack compilation, optimized DOM structures, and sub-50ms static delivery — every millisecond is accounted for.",
    icon: Code,
    color: "bg-neo-white",
    rotation: "-rotate-1",
    detail: "Next.js 16 • Static ISR delivery • Headless CMS • API route engineering"
  },
  {
    num: "06",
    title: "LAUNCH",
    subtitle: "Deployment & Continuous Growth",
    desc: "Production deployment with real-time analytics, performance monitoring, and iterative refinement cycles to ensure long-term dominance.",
    icon: Rocket,
    color: "bg-neo-accent",
    rotation: "rotate-1",
    detail: "Edge deployment • Lighthouse audits • A/B testing • Growth analytics pipeline"
  }
];

export default function ProcessSection() {
  const container = useRef<HTMLDivElement>(null);
  const [expandedStep, setExpandedStep] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section title entrance
      gsap.from(".process-title", {
        scrollTrigger: {
          trigger: container.current,
          start: "top 75%",
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        clearProps: "all"
      });

      // Cards stagger entrance
      gsap.from(".process-step", {
        scrollTrigger: {
          trigger: ".process-grid",
          start: "top 80%",
        },
        y: 80,
        opacity: 0,
        rotation: 3,
        duration: 0.6,
        stagger: 0.12,
        ease: "back.out(1.2)",
        clearProps: "all"
      });

      // Timeline connector animation
      gsap.from(".timeline-connector", {
        scrollTrigger: {
          trigger: ".process-grid",
          start: "top 75%",
        },
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1.5,
        ease: "power2.inOut",
        clearProps: "all"
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={container}
      id="process"
      className="py-24 md:py-32 px-4 md:px-8 bg-neo-muted border-b-8 border-black relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute top-16 right-12 font-black text-[15rem] leading-none tracking-tighter text-black/[0.03] uppercase select-none pointer-events-none hidden xl:block">
        06
      </div>

      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <div className="process-title mb-16 md:mb-24">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b-4 border-black pb-8">
            <div>
              <span className="inline-block border-4 border-black bg-neo-accent px-4 py-2 font-black uppercase tracking-widest text-xs -rotate-2 shadow-neo-sm mb-4 text-white">
                How We Work
              </span>
              <h2 className="text-[clamp(2.5rem,8vw,6rem)] font-black uppercase leading-[0.85] tracking-tighter text-black">
                Build<br />
                <span className="text-neo-white text-stroke-2 relative inline-block rotate-1 bg-black px-4 py-1 shadow-neo-md">
                  Methodology
                </span>
              </h2>
            </div>
            <p className="max-w-sm font-bold uppercase tracking-widest text-xs md:text-sm text-black/70 md:text-right">
              Six precision-engineered phases that transform concepts into sovereign digital identities.
            </p>
          </div>
        </div>

        {/* Process Grid */}
        <div className="process-grid grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isExpanded = expandedStep === index;

            return (
              <div
                key={index}
                className={`process-step group cursor-pointer ${step.rotation}`}
                onClick={() => setExpandedStep(isExpanded ? null : index)}
              >
                <div
                  className={`relative border-4 border-black ${step.color} p-6 md:p-8 shadow-neo-md transition-all duration-300 h-full flex flex-col ${
                    isExpanded
                      ? "shadow-neo-lg -translate-y-2 rotate-0"
                      : "group-hover:-translate-y-1 group-hover:shadow-neo-lg"
                  }`}
                >
                  {/* Step Number + Icon Row */}
                  <div className="flex items-start justify-between mb-5">
                    <span className="font-black text-4xl md:text-5xl tracking-tighter text-stroke-2 select-none">
                      {step.num}
                    </span>
                    <div className="border-4 border-black bg-neo-bg w-12 h-12 flex items-center justify-center shadow-neo-sm rotate-6 group-hover:-rotate-6 transition-transform duration-300 shrink-0">
                      <Icon className="w-6 h-6 stroke-[2.5px]" />
                    </div>
                  </div>

                  {/* Step Title */}
                  <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tighter text-black mb-1">
                    {step.title}
                  </h3>
                  <span className="block font-bold uppercase tracking-widest text-[10px] md:text-xs text-black/60 mb-4">
                    {step.subtitle}
                  </span>

                  {/* Description */}
                  <p className="font-bold uppercase tracking-wide text-[11px] md:text-xs leading-relaxed text-black/80 flex-1">
                    {step.desc}
                  </p>

                  {/* Expandable Detail Section */}
                  <div
                    className={`overflow-hidden transition-all duration-400 ${
                      isExpanded ? "max-h-40 mt-5 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="border-t-4 border-black/15 pt-4">
                      <span className="block font-mono text-[9px] uppercase tracking-widest text-black/45 mb-2">
                        Deliverables
                      </span>
                      <p className="font-bold text-[11px] uppercase tracking-wide text-black/70 leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  </div>

                  {/* Expand Indicator */}
                  <div className="flex items-center justify-between mt-5 pt-4 border-t-2 border-black/10">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-black/40">
                      {isExpanded ? "Click to Collapse" : "Tap for Details"}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 stroke-[3px] text-black/40 transition-transform duration-300 ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </div>

                  {/* Active Step Indicator */}
                  {isExpanded && (
                    <div className="absolute -top-2 -right-2 w-5 h-5 bg-neo-accent border-2 border-black rounded-full animate-pulse" />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Strip */}
        <div className="mt-16 md:mt-20 border-4 border-black bg-neo-white p-6 md:p-8 shadow-neo-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6 rotate-1">
          <div>
            <h4 className="font-black text-lg md:text-2xl uppercase tracking-tighter">
              Ready to Begin Phase 01?
            </h4>
            <p className="font-bold text-xs uppercase tracking-widest text-black/60 mt-1">
              Average turnaround: 2–10 weeks depending on project scope
            </p>
          </div>
          <a href="/contact" className="neo-btn flex items-center gap-3 text-sm shrink-0">
            Initiate Discovery
            <ArrowRight className="w-5 h-5 stroke-[3px]" />
          </a>
        </div>

      </div>
    </section>
  );
}
