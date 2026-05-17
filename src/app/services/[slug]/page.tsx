"use client";

import { useState, use, useEffect } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { 
  ArrowLeft, ArrowRight, Shield, Zap, Sparkles, Smartphone, Eye, 
  Settings, Code, Database, TrendingUp, Terminal, Sliders, Plus, Layout, Server, Gauge, Globe
} from "lucide-react";

// Types
type ServiceSlug = 
  | "portfolio-websites"
  | "business-websites"
  | "seo-optimization"
  | "admin-dashboard-systems"
  | "cms-development"
  | "custom-web-applications"
  | "nfc-business-cards";

interface ServiceData {
  title: string;
  displayTitle: string;
  subtitle: string;
  color: string;
  badgeBg: string;
  desc: string;
  features: { icon: any; title: string; desc: string }[];
}

export default function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  // Resolve params promise in Next.js 15+ App Router
  const resolvedParams = use(params);
  const slug = resolvedParams.slug as ServiceSlug;

  // Valid service validation
  const validSlugs: ServiceSlug[] = [
    "portfolio-websites",
    "business-websites",
    "seo-optimization",
    "admin-dashboard-systems",
    "cms-development",
    "custom-web-applications",
    "nfc-business-cards"
  ];

  if (!validSlugs.includes(slug)) {
    notFound();
  }

  // --- Dynamic States for each interactive block ---
  // Slugs: portfolio-websites
  const [portfolioStyle, setPortfolioStyle] = useState<"curator" | "cinematic" | "ribbon">("curator");
  // Slugs: business-websites
  const [lighthouseRun, setLighthouseRun] = useState(false);
  const [terminalOutput, setTerminalOutput] = useState<string[]>([]);
  // Slugs: seo-optimization
  const [authority, setAuthority] = useState(45);
  const [difficulty, setDifficulty] = useState(60);
  // Slugs: admin-dashboard-systems
  const [activeMetric, setActiveMetric] = useState<"revenue" | "cpu" | "telemetry">("revenue");
  // Slugs: cms-development
  const [cmsBlocks, setCmsBlocks] = useState<string[]>(["Header Block", "Visual Grid"]);
  // Slugs: custom-web-applications
  const [activeNodes, setActiveNodes] = useState<string[]>(["Next.js Core"]);
  // Slugs: nfc-business-cards
  const [cardColor, setCardColor] = useState<"black" | "silver" | "purple">("black");
  const [userName, setUserName] = useState("ALEXANDER VANE");
  const [userTitle, setUserTitle] = useState("CHIEF DESIGN ARCHITECT");
  const [isFlipped, setIsFlipped] = useState(false);

  // --- Run Simulated Lighthouse Diagnostic ---
  useEffect(() => {
    if (!lighthouseRun) return;
    setTerminalOutput(["Initializing Lighthouse Core...", "Scanning network hops...", "Checking DOM depth (optimal)..."]);
    
    const timers = [
      setTimeout(() => setTerminalOutput(prev => [...prev, "Checking CSS payloads... OK (Tailwind compilation optimized)"]), 500),
      setTimeout(() => setTerminalOutput(prev => [...prev, "Evaluating Next.js server latency... OK (22ms)"]), 1000),
      setTimeout(() => setTerminalOutput(prev => [...prev, "Crawl budget calculation... OK"]), 1500),
      setTimeout(() => setTerminalOutput(prev => [...prev, "★ DIAGNOSTIC COMPLETED: PERFORMANCE SCORE: 100/100"]), 2000),
      setTimeout(() => setLighthouseRun(false), 2200)
    ];

    return () => timers.forEach(clearTimeout);
  }, [lighthouseRun]);

  // --- Dynamic Data Dictionary for Slugs ---
  const serviceDetails: Record<ServiceSlug, ServiceData> = {
    "portfolio-websites": {
      title: "Portfolio Websites",
      displayTitle: "Cinematic Digital Archives",
      subtitle: "Bespoke high-end portfolios for curators, creators, luxury studios, and architectural artists.",
      color: "bg-neo-secondary",
      badgeBg: "bg-neo-accent",
      desc: "We build immersive archives that present your work as luxury assets. Strict typography hierarchy meets GSAP weighted physics to ensure every pixel feels curated.",
      features: [
        { icon: Layout, title: "Weighted Smooth Scroll", desc: "Weighted inertia physics for editorial-grade navigation." },
        { icon: Sparkles, title: "Cinematic Grid Stacking", desc: "Dynamic structural spacing designed around archival principles." },
        { icon: Smartphone, title: "Mobile Fluidity Core", desc: "Zero horizontal viewport overflow on screens as narrow as 320px." }
      ]
    },
    "business-websites": {
      title: "Business Websites",
      displayTitle: "Strategic Core Terminals",
      subtitle: "High-performance assets designed to project authority and convert high-intent volume.",
      color: "bg-neo-accent",
      badgeBg: "bg-neo-secondary",
      desc: "Our strategic business designs ditch SaaS template layouts in favor of raw, editorial brutalism. Engineered on Next.js Static Delivery for extreme speed.",
      features: [
        { icon: Zap, title: "Static Delivery", desc: "Under 50ms time-to-interactive for search engine optimization dominance." },
        { icon: Shield, title: "Bespoke Branding Integrity", desc: "No generic templates; tailored visual systems that lock in attention." },
        { icon: Globe, title: "Infinite Growth Ready", desc: "Built with decoupled headless architecture for dynamic scaling." }
      ]
    },
    "seo-optimization": {
      title: "SEO Optimization",
      displayTitle: "Crawl Engine Overlord",
      subtitle: "Strategic structural search architecture engineered to dominate high-intent organic traffic.",
      color: "bg-neo-muted",
      badgeBg: "bg-neo-accent",
      desc: "SEO is code structure, semantic HTML, and lightning page speed. We audit, rewrite, and align your entire DOM architecture with current crawl engine signals.",
      features: [
        { icon: Gauge, title: "Semantic HTML Domination", desc: "Precise DOM outlines, rich JSON-LD schema graphs, and optimized semantic structure." },
        { icon: Zap, title: "Crawl Budget Optimization", desc: "Extremely clean Next.js file routing and lightweight code payloads." },
        { icon: TrendingUp, title: "Domain Authority Scaling", desc: "Bespoke strategic context alignment to maximize organic conversion value." }
      ]
    },
    "admin-dashboard-systems": {
      title: "Admin Dashboard Systems",
      displayTitle: "Sovereign Control Panels",
      subtitle: "Custom data orchestration panels built to manage telemetry, logistics, and company intelligence.",
      color: "bg-neo-white",
      badgeBg: "bg-neo-secondary",
      desc: "Ditch generic admin templates. We craft high-speed, modern internal dashboards with modular widgets, dynamic widgets, and sub-millisecond database queries.",
      features: [
        { icon: Terminal, title: "Real-time Telemetry Streams", desc: "Sub-second dashboard visual updates using advanced WebSocket systems." },
        { icon: Database, title: "Lightweight Data Tables", desc: "Fast column filters, CSV pipelines, and optimized state queries." },
        { icon: Shield, title: "Cryptographic Authorization", desc: "Fine-grained role authorization engineered with Next.js middleware guards." }
      ]
    },
    "cms-development": {
      title: "CMS Development",
      displayTitle: "Headless Content Studios",
      subtitle: "Custom-configured content platforms decoupled from your frontend for rapid, modular editing.",
      color: "bg-neo-accent",
      badgeBg: "bg-neo-muted",
      desc: "Engineered around Next.js Incremental Static Regeneration (ISR). Write content, click publish, and see the static page update globally in under 200 milliseconds.",
      features: [
        { icon: Sliders, title: "Bespoke Editor UI", desc: "Tailored to your specific content fields, eliminating bloated standard panels." },
        { icon: Code, title: "Headless API Architecture", desc: "Clean GraphQL/Rest endpoints decoupled from the presentation layer." },
        { icon: Plus, title: "Dynamic Block Systems", desc: "Assemble new landing pages modularly using predefined design tokens." }
      ]
    },
    "custom-web-applications": {
      title: "Custom Web Applications",
      displayTitle: "Bespoke Software Engines",
      subtitle: "Complex, custom-crafted applications and SaaS software built from scratch without compromise.",
      color: "bg-neo-secondary",
      badgeBg: "bg-neo-accent",
      desc: "For digital ecosystems that exceed standard frameworks. We design robust database systems, real-time webhooks, telemetry, and scalable serverless APIs.",
      features: [
        { icon: Server, title: "Serverless Scale Orchestration", desc: "Auto-scalable infrastructure designed for sudden traffic spikes." },
        { icon: Database, title: "Optimized Database Architecture", desc: "Highly structured schema design ensuring fast index lookups." },
        { icon: Shield, title: "Advanced Security Tokenization", desc: "Strict API protection layers preventing standard injection risks." }
      ]
    },
    "nfc-business-cards": {
      title: "NFC Business Cards",
      displayTitle: "Bespoke Physical Identity",
      subtitle: "Brushed metal physical identity cards engineered to transmit your digital portal instantly.",
      color: "bg-neo-muted",
      badgeBg: "bg-neo-accent",
      desc: "The absolute bridge between high-end physical assets and modern digital speed. An elite anodized metallic card that flashes your contact, portfolio, and branding instantly.",
      features: [
        { icon: Smartphone, title: "High-Frequency Transmit", desc: "Premium NTAG213 core microchip operating at 13.56 MHz." },
        { icon: Shield, title: "Secure Cryptographic Core", desc: "Integrated AES-128 secure token protection parameters." },
        { icon: Zap, title: "Cloud Reprogramming", desc: "Instantly adjust destination URLs at any time in under 5 seconds." }
      ]
    }
  };

  const details = serviceDetails[slug];

  // --- NFC Card Colors Helper ---
  const nfcColors = {
    black: {
      bg: "bg-[#121212]",
      text: "text-[#FFFDF5]",
      label: "Matte Void Black",
      badgeBg: "bg-neo-accent",
      desc: "Brushed stainless steel with laser-etched precision detailing.",
    },
    silver: {
      bg: "bg-[#E5E7EB]",
      text: "text-black",
      label: "Brushed Chrome",
      badgeBg: "bg-neo-secondary",
      desc: "Pure raw-finish aluminum card showcasing raw mechanical beauty.",
    },
    purple: {
      bg: "bg-neo-muted",
      text: "text-black",
      label: "Neon Cyber Violet",
      badgeBg: "bg-neo-accent",
      desc: "Anodized purple titanium core engineered for high visual signature impact.",
    },
  };

  return (
    <div className="bg-neo-bg bg-neo-grid min-h-screen pt-28 pb-24 px-4 md:px-8 border-b-8 border-black">
      <div className="max-w-7xl mx-auto">
        {/* Back Link */}
        <Link 
          href="/#services" 
          className="inline-flex items-center gap-3 neo-btn-secondary py-3 px-6 mb-12 -rotate-1 text-sm"
        >
          <ArrowLeft className="w-5 h-5 stroke-[3px]" />
          Back to Architecture Craft
        </Link>

        {/* Hero Title */}
        <div className="mb-16">
          <span className={`inline-block border-4 border-black ${details.badgeBg} px-4 py-2 font-black uppercase tracking-widest text-xs md:text-sm -rotate-2 shadow-neo-sm mb-6`}>
            {details.title}
          </span>
          <h1 className="text-[clamp(2.3rem,8vw,7rem)] font-black uppercase leading-[0.85] tracking-tighter text-black">
            {details.displayTitle.split(" ").slice(0, -1).join(" ")}<br />
            <span className="text-neo-white text-stroke-2 relative inline-block rotate-1 bg-black px-6 py-2 shadow-neo-md my-2">
              {details.displayTitle.split(" ").slice(-1)[0]}
            </span>
          </h1>
          <p className="max-w-2xl font-bold uppercase tracking-wide text-sm md:text-base mt-6 text-black/75">
            {details.subtitle}
          </p>
        </div>

        {/* Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-start">
          
          {/* Left Column: BESPOKE INTERACTIVE MODULE FOR EACH SLUG */}
          <div className="col-span-1 lg:col-span-7 flex flex-col items-center w-full">
            
            {/* 1. PORTFOLIO WEBSITES INTERACTIVE SHOWCASE */}
            {slug === "portfolio-websites" && (
              <div className="w-full bg-neo-white border-4 border-black p-6 md:p-8 shadow-neo-lg relative -rotate-1">
                <div className="absolute top-4 right-4 flex gap-2">
                  <span className="w-3 h-3 rounded-full bg-neo-accent border-2 border-black" />
                  <span className="w-3 h-3 rounded-full bg-neo-secondary border-2 border-black" />
                </div>
                
                <h3 className="text-lg md:text-2xl font-black uppercase tracking-widest mb-6 border-b-4 border-black pb-4">
                  Visual Layout Grid Simulator
                </h3>

                {/* Toggles */}
                <div className="grid grid-cols-3 gap-3 mb-8">
                  {["curator", "cinematic", "ribbon"].map((style) => (
                    <button
                      key={style}
                      onClick={() => setPortfolioStyle(style as any)}
                      className={`border-4 border-black py-2 px-1 text-xs md:text-sm font-black uppercase transition-all ${
                        portfolioStyle === style 
                          ? "bg-neo-secondary translate-x-0.5 translate-y-0.5 shadow-none" 
                          : "bg-neo-bg shadow-neo-sm hover:-translate-y-0.5"
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>

                {/* Simulated Screen */}
                <div className="border-4 border-black bg-neo-bg aspect-[16/10] p-4 md:p-6 overflow-hidden relative shadow-neo-sm">
                  {portfolioStyle === "curator" && (
                    <div className="grid grid-cols-12 gap-4 h-full">
                      <div className="col-span-8 border-4 border-black bg-neo-accent p-4 flex flex-col justify-end shadow-neo-sm">
                        <span className="font-mono text-[10px] text-white">01 / BRANDING</span>
                        <h4 className="text-white text-base md:text-xl font-black">Aura Studio</h4>
                      </div>
                      <div className="col-span-4 grid grid-rows-2 gap-4 h-full">
                        <div className="border-4 border-black bg-neo-secondary shadow-neo-sm" />
                        <div className="border-4 border-black bg-neo-white shadow-neo-sm" />
                      </div>
                    </div>
                  )}

                  {portfolioStyle === "cinematic" && (
                    <div className="flex flex-col justify-between h-full">
                      <div className="border-b-4 border-black pb-2 flex justify-between items-center">
                        <span className="font-black text-xs">UIC EXHIBIT</span>
                        <span className="font-mono text-[9px]">2026 EDITION</span>
                      </div>
                      <div className="my-auto h-[60%] border-4 border-black bg-neo-muted flex items-center justify-center shadow-neo-sm relative overflow-hidden">
                        <h4 className="text-xl md:text-4xl font-black tracking-tighter text-black uppercase">cinematic asset</h4>
                      </div>
                      <div className="flex justify-between text-[9px] font-bold uppercase">
                        <span>EST. BRAND DESIGN</span>
                        <span>04 ITEMS SHOWN</span>
                      </div>
                    </div>
                  )}

                  {portfolioStyle === "ribbon" && (
                    <div className="flex gap-4 h-full items-center overflow-x-hidden">
                      <div className="w-[60%] shrink-0 h-[80%] border-4 border-black bg-neo-white p-4 shadow-neo-sm flex flex-col justify-between -rotate-1">
                        <span className="font-black text-2xl">01</span>
                        <span className="font-bold text-xs">HORIZONTAL GALLERY</span>
                      </div>
                      <div className="w-[60%] shrink-0 h-[80%] border-4 border-black bg-neo-accent p-4 shadow-neo-sm flex flex-col justify-between rotate-2">
                        <span className="font-black text-2xl text-white">02</span>
                        <span className="font-bold text-xs text-white">CASE INTERFACE</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 2. BUSINESS WEBSITES INTERACTIVE SHOWCASE */}
            {slug === "business-websites" && (
              <div className="w-full bg-[#121212] border-4 border-black p-6 md:p-8 shadow-neo-lg text-[#FFFDF5] relative rotate-1">
                <h3 className="text-lg md:text-2xl font-black uppercase tracking-widest mb-6 border-b-4 border-black pb-4 flex items-center gap-3">
                  <Terminal className="w-6 h-6 stroke-[3px] text-neo-secondary" />
                  Speed Diagnostic Engine
                </h3>

                <button
                  onClick={() => setLighthouseRun(true)}
                  disabled={lighthouseRun}
                  className={`w-full border-4 border-black py-4 px-6 font-black uppercase tracking-widest mb-8 transition-all ${
                    lighthouseRun 
                      ? "bg-gray-600 cursor-not-allowed text-gray-400" 
                      : "bg-neo-secondary text-black shadow-neo-sm hover:-translate-y-1 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
                  }`}
                >
                  {lighthouseRun ? "Executing Diagnostics..." : "Run Simulated Lighthouse"}
                </button>

                {/* Console output */}
                <div className="border-4 border-black bg-black p-4 font-mono text-xs md:text-sm h-64 overflow-y-auto text-green-400 space-y-2">
                  <p className="text-gray-500">// Diagnostic Terminal Ready...</p>
                  {terminalOutput.map((line, idx) => (
                    <p key={idx} className={line.startsWith("★") ? "text-neo-secondary font-black" : ""}>{line}</p>
                  ))}
                </div>
              </div>
            )}

            {/* 3. SEO OPTIMIZATION INTERACTIVE SHOWCASE */}
            {slug === "seo-optimization" && (
              <div className="w-full bg-neo-white border-4 border-black p-6 md:p-8 shadow-neo-lg relative -rotate-1">
                <h3 className="text-lg md:text-2xl font-black uppercase tracking-widest mb-6 border-b-4 border-black pb-4 flex items-center gap-3">
                  <Gauge className="w-6 h-6 stroke-[3px]" />
                  Organic Search Authority Calculator
                </h3>

                <div className="space-y-6 mb-8">
                  {/* Slider 1 */}
                  <div>
                    <div className="flex justify-between font-bold text-xs uppercase mb-2">
                      <span>Target Keyword Difficulty</span>
                      <span className="font-black text-neo-accent">{difficulty}%</span>
                    </div>
                    <input 
                      type="range" 
                      min="10" 
                      max="100" 
                      value={difficulty}
                      onChange={(e) => setDifficulty(Number(e.target.value))}
                      className="w-full accent-black h-2 bg-neo-bg rounded-lg cursor-pointer"
                    />
                  </div>

                  {/* Slider 2 */}
                  <div>
                    <div className="flex justify-between font-bold text-xs uppercase mb-2">
                      <span>Estimated Domain Authority (DA)</span>
                      <span className="font-black text-neo-secondary">{authority}</span>
                    </div>
                    <input 
                      type="range" 
                      min="1" 
                      max="100" 
                      value={authority}
                      onChange={(e) => setAuthority(Number(e.target.value))}
                      className="w-full accent-black h-2 bg-neo-bg rounded-lg cursor-pointer"
                    />
                  </div>
                </div>

                {/* Score Projection Visual */}
                <div className="border-4 border-black bg-neo-bg p-6 text-center shadow-neo-sm relative">
                  <div className="absolute top-2 left-2 font-mono text-[9px] uppercase opacity-60">telemetry engine</div>
                  
                  <span className="block font-black text-3xl md:text-5xl tracking-tighter uppercase text-black">
                    {Math.max(10, Math.round((authority * 250) / (difficulty * 0.8)))}%
                  </span>
                  <span className="block text-[10px] md:text-xs font-bold uppercase tracking-widest text-black/75 mt-2">
                    Estimated Conversion Boost Factor
                  </span>

                  <div className="mt-4 border-t-2 border-black/10 pt-4 text-xs font-bold uppercase tracking-wide opacity-75">
                    {authority > difficulty ? "★ Optimal Strategy: Immediate Rank Potential" : "💡 Strategy: Structural content silos recommended"}
                  </div>
                </div>
              </div>
            )}

            {/* 4. ADMIN DASHBOARD SYSTEMS INTERACTIVE SHOWCASE */}
            {slug === "admin-dashboard-systems" && (
              <div className="w-full bg-neo-white border-4 border-black p-6 md:p-8 shadow-neo-lg relative rotate-1">
                <h3 className="text-lg md:text-2xl font-black uppercase tracking-widest mb-6 border-b-4 border-black pb-4">
                  Sovereign Telemetry Monitor
                </h3>

                {/* Toggle menu */}
                <div className="flex gap-2 mb-8">
                  {["revenue", "cpu", "telemetry"].map((metric) => (
                    <button
                      key={metric}
                      onClick={() => setActiveMetric(metric as any)}
                      className={`flex-1 border-4 border-black py-2 text-[10px] md:text-xs font-black uppercase transition-all ${
                        activeMetric === metric 
                          ? "bg-neo-muted translate-x-0.5 translate-y-0.5 shadow-none" 
                          : "bg-neo-bg shadow-neo-sm hover:-translate-y-0.5"
                      }`}
                    >
                      {metric}
                    </button>
                  ))}
                </div>

                {/* Graphical card */}
                <div className="border-4 border-black bg-[#121212] p-6 text-[#FFFDF5] shadow-neo-sm aspect-[16/9] flex flex-col justify-between">
                  <div className="flex justify-between items-start border-b-2 border-black/25 pb-3">
                    <span className="font-mono text-[10px] uppercase text-neo-secondary">CORE METRIC REPORT</span>
                    <span className="bg-neo-accent border-2 border-black text-black px-2 py-0.5 text-[8px] font-black uppercase shadow-neo-sm">ACTIVE STATE</span>
                  </div>

                  <div className="my-4">
                    {activeMetric === "revenue" && (
                      <div className="space-y-1">
                        <span className="block font-black text-4xl tracking-tighter text-neo-white">$88,402.10</span>
                        <span className="block text-[10px] text-green-400 font-bold uppercase">▲ 14.8% FROM PREVIOUS SESSION</span>
                      </div>
                    )}

                    {activeMetric === "cpu" && (
                      <div className="space-y-1">
                        <span className="block font-black text-4xl tracking-tighter text-neo-white">12.2% LOAD</span>
                        <span className="block text-[10px] text-neo-secondary font-bold uppercase">OPTIONAL LATENCY HELD IN EDGES</span>
                      </div>
                    )}

                    {activeMetric === "telemetry" && (
                      <div className="space-y-1">
                        <span className="block font-black text-4xl tracking-tighter text-neo-white">204 NODES</span>
                        <span className="block text-[10px] text-[#A78BFA] font-bold uppercase">SECURED BY AES-128 WRAPPERS</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 pt-3 border-t-2 border-black/25 font-mono text-[8px] tracking-widest text-[#FFFDF5]/40">
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse border border-black inline-block shrink-0" />
                    LIVE PIPELINE SECURED v1.0
                  </div>
                </div>
              </div>
            )}

            {/* 5. CMS DEVELOPMENT INTERACTIVE SHOWCASE */}
            {slug === "cms-development" && (
              <div className="w-full bg-neo-white border-4 border-black p-6 md:p-8 shadow-neo-lg relative -rotate-1">
                <h3 className="text-lg md:text-2xl font-black uppercase tracking-widest mb-6 border-b-4 border-black pb-4">
                  Bespoke Editorial Block Assembler
                </h3>

                <div className="flex gap-3 mb-6">
                  <button
                    onClick={() => setCmsBlocks(prev => [...prev, `Text Block ${prev.length + 1}`])}
                    className="flex-1 inline-flex items-center justify-center gap-2 border-4 border-black bg-neo-accent p-3 text-xs md:text-sm font-black uppercase tracking-widest hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none shadow-neo-sm"
                  >
                    <Plus className="w-4 h-4 stroke-[3px]" />
                    Add Text
                  </button>
                  <button
                    onClick={() => setCmsBlocks(prev => [...prev, `Media Grid ${prev.length + 1}`])}
                    className="flex-1 inline-flex items-center justify-center gap-2 border-4 border-black bg-neo-secondary p-3 text-xs md:text-sm font-black uppercase tracking-widest hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none shadow-neo-sm"
                  >
                    <Plus className="w-4 h-4 stroke-[3px]" />
                    Add Media
                  </button>
                </div>

                {/* Editor Container */}
                <div className="border-4 border-black bg-neo-bg p-4 space-y-3 min-h-[220px] max-h-[350px] overflow-y-auto shadow-neo-sm relative">
                  <div className="absolute top-2 right-2 text-[9px] font-mono opacity-50 uppercase">Modular Editor Canvas</div>
                  
                  {cmsBlocks.map((block, idx) => (
                    <div 
                      key={idx} 
                      className="border-4 border-black bg-neo-white p-3 font-bold uppercase text-xs flex justify-between items-center shadow-neo-sm relative overflow-hidden rotate-1"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-4 h-4 bg-black text-[9px] font-black text-white flex items-center justify-center rounded">
                          {idx + 1}
                        </span>
                        {block}
                      </div>
                      <button 
                        onClick={() => setCmsBlocks(prev => prev.filter((_, i) => i !== idx))}
                        className="text-[10px] font-black hover:text-neo-accent transition-colors"
                      >
                        [REMOVE]
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 6. CUSTOM WEB APPLICATIONS INTERACTIVE SHOWCASE */}
            {slug === "custom-web-applications" && (
              <div className="w-full bg-[#121212] border-4 border-black p-6 md:p-8 shadow-neo-lg text-[#FFFDF5] relative rotate-1">
                <h3 className="text-lg md:text-2xl font-black uppercase tracking-widest mb-6 border-b-4 border-black pb-4 flex items-center gap-3">
                  <Server className="w-6 h-6 stroke-[3px] text-neo-secondary" />
                  Distributed Infrastructure Mapper
                </h3>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                  {["Database", "Redis Cache", "Next.js Edge", "CDN Hub"].map((node) => (
                    <button
                      key={node}
                      onClick={() => {
                        setActiveNodes(prev => 
                          prev.includes(node) ? prev.filter(n => n !== node) : [...prev, node]
                        );
                      }}
                      className={`border-4 border-black py-2 px-1 text-[10px] md:text-xs font-black uppercase transition-all ${
                        activeNodes.includes(node) 
                          ? "bg-neo-accent text-black translate-x-0.5 translate-y-0.5 shadow-none" 
                          : "bg-neo-bg text-black shadow-neo-sm hover:-translate-y-0.5"
                      }`}
                    >
                      {node}
                    </button>
                  ))}
                </div>

                {/* Graph display */}
                <div className="border-4 border-black bg-black p-6 h-56 flex flex-col justify-between relative shadow-neo-sm">
                  <div className="absolute top-2 right-2 font-mono text-[8px] text-neo-secondary">TELEMETRY SIMULATOR</div>
                  
                  <div className="flex justify-between items-center my-auto px-4 relative z-10">
                    <div className="border-2 border-black bg-neo-white text-black font-black text-[9px] md:text-xs p-2 shadow-neo-sm rotate-3">
                      REQUEST IN
                    </div>

                    <div className="w-12 h-0.5 bg-neo-accent border-b border-black shrink-0 relative">
                      <div className="absolute w-2 h-2 rounded-full bg-neo-secondary top-1/2 -translate-y-1/2 left-0 animate-ping" />
                    </div>

                    <div className="border-2 border-black bg-neo-muted text-black font-black text-[9px] md:text-xs p-2 shadow-neo-sm">
                      Next.js Core
                    </div>

                    <div className="w-12 h-0.5 bg-neo-accent border-b border-black shrink-0" />

                    <div className={`border-2 border-black font-black text-[9px] md:text-xs p-2 shadow-neo-sm transition-all duration-300 ${
                      activeNodes.includes("Database") ? "bg-neo-secondary text-black" : "bg-gray-800 text-gray-500 border-gray-700"
                    }`}>
                      Database
                    </div>
                  </div>

                  <div className="flex justify-between font-mono text-[9px] text-gray-500 uppercase">
                    <span>STATUS: ACTIVE</span>
                    <span>ACTIVE POOLS: {activeNodes.length + 1}</span>
                  </div>
                </div>
              </div>
            )}

            {/* 7. NFC BUSINESS CARDS INTERACTIVE SHOWCASE */}
            {slug === "nfc-business-cards" && (
              <div className="w-full flex flex-col items-center">
                {/* Card Container */}
                <div className="relative w-full max-w-[500px] aspect-[1.586/1] perspective-1000 my-8">
                  
                  {/* Actual 3D Card */}
                  <div 
                    className={`relative w-full h-full duration-700 preserve-3d cursor-pointer ${
                      isFlipped ? "rotate-y-180" : ""
                    }`}
                    onClick={() => setIsFlipped(!isFlipped)}
                  >
                    
                    {/* FRONT OF CARD */}
                    <div className={`absolute inset-0 backface-hidden rounded-2xl border-8 border-black p-6 md:p-8 flex flex-col justify-between shadow-neo-lg select-none ${nfcColors[cardColor].bg} ${nfcColors[cardColor].text}`}>
                      <div className="flex justify-between items-start">
                        <div className="font-black text-2xl md:text-3xl tracking-tighter uppercase">
                          UIC
                        </div>
                        {/* Embedded Chip Visual */}
                        <div className="border-4 border-black bg-neo-secondary w-12 h-10 rounded-md flex items-center justify-center shadow-neo-sm relative overflow-hidden shrink-0">
                          <div className="absolute inset-0 bg-neo-grid opacity-30" />
                          <Zap className="w-6 h-6 fill-black stroke-[3px]" />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <p className="font-black text-xl md:text-2xl tracking-tight uppercase truncate">
                          {userName || "YOUR NAME HERE"}
                        </p>
                        <p className="font-bold tracking-widest text-[9px] md:text-xs opacity-75 truncate">
                          {userTitle || "YOUR TITLE HERE"}
                        </p>
                      </div>

                      <div className="flex justify-between items-end pt-4 border-t-4 border-black/10">
                        <div className="font-black text-[10px] md:text-xs tracking-wider opacity-60">
                          SECURE NFC CORE v1.0
                        </div>
                        <div className="font-mono text-[8px] md:text-[10px] tracking-widest opacity-40">
                          ID: #55b-4c03
                        </div>
                      </div>
                    </div>

                    {/* BACK OF CARD */}
                    <div className={`absolute inset-0 backface-hidden rotate-y-180 rounded-2xl border-8 border-black p-6 md:p-8 flex flex-col justify-between shadow-neo-lg select-none ${nfcColors[cardColor].bg} ${nfcColors[cardColor].text}`}>
                      <div className="flex justify-between items-start">
                        <div className="font-bold text-[9px] tracking-widest opacity-60">
                          TAP ANY PHONE TO TRANSMIT
                        </div>
                        <Eye className="w-6 h-6 shrink-0" />
                      </div>

                      <div className="flex justify-center my-2">
                        {/* Simulated Dynamic QR fallback */}
                        <div className="border-4 border-black bg-white p-2 shadow-neo-sm rotate-2">
                          <div className="w-16 h-16 bg-[#121212] flex items-center justify-center">
                            <span className="text-[7px] font-black text-white tracking-widest uppercase">DYNAMIC</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-between items-end border-t-4 border-black/10 pt-3">
                        <div className="text-[8px] md:text-[10px] font-bold uppercase tracking-wider max-w-[70%]">
                          CUSTOM LASER ENGRAVED BY UIC CRAFT
                        </div>
                        <span className="font-black text-sm md:text-base">04/09</span>
                      </div>
                    </div>
                  </div>

                  {/* Float Hint */}
                  <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-neo-white border-2 border-black px-3 py-1 font-bold text-xs uppercase shadow-neo-sm rotate-1 animate-bounce mt-4">
                    <Sparkles className="w-4 h-4 text-neo-secondary fill-black shrink-0" />
                    Click Card to Flip
                  </div>
                </div>

                {/* Editor Console */}
                <div className="w-full mt-12 bg-neo-white border-4 border-black p-6 md:p-8 shadow-neo-md -rotate-1">
                  <h3 className="text-xl md:text-2xl font-black uppercase tracking-tighter mb-6 flex items-center gap-3">
                    <Settings className="w-6 h-6 stroke-[3px]" />
                    Card Commission Protocol
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest mb-2">ENGRAVED NAME</label>
                      <input 
                        type="text" 
                        value={userName} 
                        onChange={(e) => setUserName(e.target.value.toUpperCase())}
                        maxLength={24}
                        className="w-full border-4 border-black p-3 font-bold uppercase bg-neo-bg focus:bg-neo-white outline-none focus:translate-x-1 focus:translate-y-1 focus:shadow-none transition-all shadow-neo-sm"
                        placeholder="ENTER FULL NAME"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest mb-2">CORPORATE DESIGNATION</label>
                      <input 
                        type="text" 
                        value={userTitle} 
                        onChange={(e) => setUserTitle(e.target.value.toUpperCase())}
                        maxLength={28}
                        className="w-full border-4 border-black p-3 font-bold uppercase bg-neo-bg focus:bg-neo-white outline-none focus:translate-x-1 focus:translate-y-1 focus:shadow-none transition-all shadow-neo-sm"
                        placeholder="ENTER DESIGNATION"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Right Column: Spec Sheets & Call Actions */}
          <div className="col-span-1 lg:col-span-5 space-y-8">
            
            {/* dynamic card customized color settings (nfc only) or generic design spec summary */}
            {slug === "nfc-business-cards" ? (
              <div className="neo-card p-6 md:p-8 bg-neo-white rotate-1">
                <h3 className="text-lg md:text-xl font-black uppercase tracking-widest mb-4">
                  1. Select Core Materials
                </h3>
                <p className="text-sm font-bold uppercase opacity-75 mb-6">
                  {nfcColors[cardColor].desc}
                </p>

                <div className="flex flex-col gap-3">
                  {(Object.keys(nfcColors) as Array<keyof typeof nfcColors>).map((key) => (
                    <button
                      key={key}
                      onClick={() => setCardColor(key)}
                      className={`w-full flex items-center justify-between border-4 border-black p-4 font-black uppercase transition-all ${
                        cardColor === key 
                          ? `${nfcColors[key].badgeBg} translate-x-1 translate-y-1 shadow-none` 
                          : "bg-neo-bg hover:-translate-y-0.5 shadow-neo-sm active:translate-x-[2px] active:translate-y-[2px]"
                      }`}
                    >
                      <span>{nfcColors[key].label}</span>
                      <span className={`w-6 h-6 border-2 border-black rounded-full ${nfcColors[key].bg}`} />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="neo-card p-6 md:p-8 bg-neo-white rotate-1">
                <h3 className="text-lg md:text-xl font-black uppercase tracking-widest mb-4">
                  Craft Principles
                </h3>
                <p className="text-sm font-bold uppercase leading-relaxed text-black/75 mb-6">
                  {details.desc}
                </p>

                <div className="border-4 border-black bg-neo-bg p-4 font-black uppercase text-xs rotate-1 text-center shadow-neo-sm">
                  💡 BESPOKE IDENTITY COMMISSION PROTOCOL ACTIVE
                </div>
              </div>
            )}

            {/* General Specs Table */}
            <div className="neo-card p-6 md:p-8 bg-neo-secondary -rotate-1">
              <h3 className="text-lg md:text-xl font-black uppercase tracking-widest mb-6">
                Technical Specifications
              </h3>

              <div className="space-y-6">
                {details.features.map((feature, idx) => {
                  const Icon = feature.icon;
                  return (
                    <div key={idx} className="flex items-start gap-4 border-b-2 border-black pb-4 last:border-b-0 last:pb-0">
                      <div className="border-2 border-black bg-neo-white p-2 shadow-neo-sm rotate-2">
                        <Icon className="w-5 h-5 md:w-6 md:h-6 shrink-0 stroke-[3px]" />
                      </div>
                      <div>
                        <h4 className="font-black text-sm uppercase">{feature.title}</h4>
                        <p className="text-xs font-bold uppercase opacity-85 mt-1">{feature.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Final Action */}
            <Link href="/contact" className="w-full neo-btn py-6 md:py-8 text-lg md:text-2xl flex items-center justify-center gap-4 group rotate-1">
              Initiate Commission
              <ArrowRight className="w-6 h-6 md:w-8 md:h-8 stroke-[4px] group-hover:translate-x-2 transition-transform" />
            </Link>

          </div>

        </div>

      </div>
    </div>
  );
}
