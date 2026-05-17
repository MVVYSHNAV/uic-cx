"use client";

import { useState, use, useEffect } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { 
  ArrowLeft, ArrowRight, Shield, Zap, Sparkles, Smartphone, Eye, 
  Settings, Code, Database, TrendingUp, Terminal, Sliders, Plus, Layout, Server, Gauge, Globe
} from "lucide-react";
import { servicesData, nfcData } from "@/data/cms";
import { useDesignSystem } from "@/context/DesignSystemContext";
import { cn } from "@/lib/utils";

// Icon resolver map for dynamic specifications rendering
const iconMap: Record<string, any> = {
  Layout, Sparkles, Smartphone, Zap, Shield, Globe, Gauge, TrendingUp, 
  Terminal, Database, Sliders, Plus, Server, Eye, ArrowLeft, ArrowRight, Settings
};

export default function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  // Resolve params promise in Next.js App Router
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;

  // Find dynamic service details from CMS layer
  const details = servicesData.find(s => s.slug === slug);

  if (!details) {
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
  const [cardColor, setCardColor] = useState<string>(nfcData.defaultColor);
  const [userName, setUserName] = useState(nfcData.defaultName);
  const [userTitle, setUserTitle] = useState(nfcData.defaultTitle);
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

  const { design } = useDesignSystem();
  const isLuxury = design === "luxury";

  // Find card color spec dynamically
  const cardColorSpec = nfcData.colors.find(c => c.key === cardColor) || nfcData.colors[0];

  return (
    <div 
      className={cn(
        "min-h-screen pt-28 pb-24 px-4 md:px-8 transition-all duration-700",
        isLuxury 
          ? "bg-[#F9F8F6] border-b border-black/10" 
          : "bg-neo-bg bg-neo-grid border-b-8 border-black"
      )}
    >
      <div className="max-w-7xl mx-auto">
        {/* Back Link */}
        {isLuxury ? (
          <Link 
            href="/#services" 
            className="inline-flex items-center gap-3 mb-12 text-[10px] tracking-[0.25em] uppercase text-neo-accent hover:text-[#1A1A1A] transition-colors pb-1 border-b border-[#D4AF37]"
          >
            <ArrowLeft className="w-3.5 h-3.5 stroke-[1.5px]" />
            Back to Architecture Craft
          </Link>
        ) : (
          <Link 
            href="/#services" 
            className="inline-flex items-center gap-3 neo-btn-secondary py-3 px-6 mb-12 -rotate-1 text-sm"
          >
            <ArrowLeft className="w-5 h-5 stroke-[3px]" />
            Back to Architecture Craft
          </Link>
        )}

        {/* Hero Title */}
        <div className="mb-16">
          {isLuxury ? (
            <div className="border-b border-[#D4AF37] pb-1 w-fit mb-6">
              <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-neo-accent font-medium">
                {details.title}
              </span>
            </div>
          ) : (
            <span className={`inline-block border-4 border-black ${details.badgeBg} px-4 py-2 font-black uppercase tracking-widest text-xs md:text-sm -rotate-2 shadow-neo-sm mb-6 text-white`}>
              {details.title}
            </span>
          )}

          {isLuxury ? (
            <h1 className="text-[clamp(2.3rem,6.5vw,5.5rem)] font-serif font-light leading-[1.05] tracking-tight text-black">
              {details.displayTitle.split(" ").slice(0, -1).join(" ")}{" "}
              <span className="font-serif italic text-neo-accent block md:inline-block">
                {details.displayTitle.split(" ").slice(-1)[0]}
              </span>
            </h1>
          ) : (
            <h1 className="text-[clamp(2.3rem,8vw,7rem)] font-black uppercase leading-[0.85] tracking-tighter text-black">
              {details.displayTitle.split(" ").slice(0, -1).join(" ")}<br />
              <span className="text-neo-white text-stroke-2 relative inline-block rotate-1 bg-black px-6 py-2 shadow-neo-md my-2">
                {details.displayTitle.split(" ").slice(-1)[0]}
              </span>
            </h1>
          )}

          <p 
            className={cn(
              "max-w-2xl mt-6 leading-relaxed",
              isLuxury 
                ? "text-base md:text-lg text-neo-muted font-sans" 
                : "font-bold uppercase tracking-wide text-sm md:text-base text-black/75"
            )}
          >
            {details.subtitle}
          </p>
        </div>

        {/* Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-start">
          
          {/* Left Column: BESPOKE INTERACTIVE MODULE FOR EACH SLUG */}
          <div className="col-span-1 lg:col-span-7 flex flex-col items-center w-full">
            
            {/* 1. PORTFOLIO WEBSITES INTERACTIVE SHOWCASE */}
            {slug === "portfolio-websites" && (
              <div 
                className={cn(
                  "w-full transition-all duration-500",
                  isLuxury 
                    ? "bg-[#F9F8F6] border border-black/10 p-8 shadow-[0_4px_24px_rgba(0,0,0,0.03)]" 
                    : "w-full bg-neo-white border-4 border-black p-6 md:p-8 shadow-neo-lg relative -rotate-1"
                )}
              >
                {!isLuxury && (
                  <div className="absolute top-4 right-4 flex gap-2">
                    <span className="w-3 h-3 rounded-full bg-neo-accent border-2 border-black" />
                    <span className="w-3 h-3 rounded-full bg-neo-secondary border-2 border-black" />
                  </div>
                )}
                
                <h3 
                  className={cn(
                    "mb-6",
                    isLuxury 
                      ? "text-lg md:text-xl font-serif text-black border-b border-black/5 pb-4 font-light" 
                      : "text-lg md:text-2xl font-black uppercase tracking-widest border-b-4 border-black pb-4"
                  )}
                >
                  Visual Layout Grid Simulator
                </h3>

                {/* Toggles */}
                <div className="grid grid-cols-3 gap-3 mb-8">
                  {["curator", "cinematic", "ribbon"].map((style) => {
                    const activeBtnClass = isLuxury
                      ? "bg-[#1A1A1A] text-[#F9F8F6] border-[#1A1A1A]"
                      : "bg-neo-secondary translate-x-0.5 translate-y-0.5 shadow-none border-black";
                    
                    const inactiveBtnClass = isLuxury
                      ? "bg-transparent text-[#1A1A1A] border-black/10 hover:bg-black/3"
                      : "bg-neo-bg shadow-neo-sm hover:-translate-y-0.5 border-black";

                    return (
                      <button
                        key={style}
                        onClick={() => setPortfolioStyle(style as any)}
                        className={cn(
                          "py-2 px-1 text-xs md:text-sm uppercase transition-all duration-300 border",
                          isLuxury ? "font-sans tracking-wider" : "border-4 font-black",
                          portfolioStyle === style ? activeBtnClass : inactiveBtnClass
                        )}
                      >
                        {style}
                      </button>
                    );
                  })}
                </div>

                {/* Simulated Screen */}
                <div 
                  className={cn(
                    "aspect-[16/10] p-4 md:p-6 overflow-hidden relative shadow-neo-sm",
                    isLuxury ? "border border-black/10 bg-[#EBE5DE]/30 rounded-lg" : "border-4 border-black bg-neo-bg"
                  )}
                >
                  {portfolioStyle === "curator" && (
                    <div className="grid grid-cols-12 gap-4 h-full">
                      <div 
                        className={cn(
                          "col-span-8 p-4 flex flex-col justify-end shadow-neo-sm",
                          isLuxury 
                            ? "border border-black/10 bg-[#1D1C1A] text-[#F9F8F6]" 
                            : "border-4 border-black bg-neo-accent text-white"
                        )}
                      >
                        <span className="font-mono text-[10px] opacity-60">01 / ART CURATOR</span>
                        <h4 className={cn("text-base md:text-xl", isLuxury ? "font-serif font-light" : "font-black")}>Aura Studio</h4>
                      </div>
                      <div className="col-span-4 grid grid-rows-2 gap-4 h-full">
                        <div className={cn(isLuxury ? "border border-black/10 bg-[#F9F8F6] rounded-md shadow-sm" : "border-4 border-black bg-neo-secondary shadow-neo-sm")} />
                        <div className={cn(isLuxury ? "border border-black/10 bg-[#EBE5DE]/50 rounded-md shadow-sm" : "border-4 border-black bg-neo-white shadow-neo-sm")} />
                      </div>
                    </div>
                  )}

                  {portfolioStyle === "cinematic" && (
                    <div className="flex flex-col justify-between h-full">
                      <div className={cn("pb-2 flex justify-between items-center", isLuxury ? "border-b border-black/5" : "border-b-4 border-black")}>
                        <span className={cn(isLuxury ? "font-sans text-[10px] tracking-wider text-neo-accent" : "font-black text-xs")}>UIC EXHIBIT</span>
                        <span className="font-mono text-[9px] opacity-65">2026 EDITION</span>
                      </div>
                      <div 
                        className={cn(
                          "my-auto h-[60%] flex items-center justify-center relative overflow-hidden",
                          isLuxury 
                            ? "border border-black/10 bg-[#F9F8F6] rounded-md shadow-sm" 
                            : "border-4 border-black bg-neo-muted shadow-neo-sm"
                        )}
                      >
                        <h4 className={cn("text-xl md:text-3xl tracking-tighter uppercase", isLuxury ? "font-serif text-[#6C6863]/60 italic font-light font-normal" : "font-black text-black")}>cinematic asset</h4>
                      </div>
                      <div className={cn("flex justify-between text-[9px] uppercase", isLuxury ? "font-sans text-neo-muted tracking-wider" : "font-bold")}>
                        <span>EST. BRAND DESIGN</span>
                        <span>04 ITEMS SHOWN</span>
                      </div>
                    </div>
                  )}

                  {portfolioStyle === "ribbon" && (
                    <div className="flex gap-4 h-full items-center overflow-x-hidden">
                      <div 
                        className={cn(
                          "w-[60%] shrink-0 h-[80%] p-4 flex flex-col justify-between",
                          isLuxury 
                            ? "border border-black/10 bg-[#F9F8F6] rounded-lg shadow-sm" 
                            : "border-4 border-black bg-neo-white shadow-neo-sm -rotate-1"
                        )}
                      >
                        <span className={cn(isLuxury ? "font-serif text-lg text-[#D4AF37]" : "font-black text-2xl")}>01</span>
                        <span className={cn("text-xs", isLuxury ? "font-sans tracking-wider text-neo-muted" : "font-bold")}>HORIZONTAL GALLERY</span>
                      </div>
                      <div 
                        className={cn(
                          "w-[60%] shrink-0 h-[80%] p-4 flex flex-col justify-between",
                          isLuxury 
                            ? "border border-black/10 bg-[#1D1C1A] text-[#F9F8F6] rounded-lg shadow-sm" 
                            : "border-4 border-black bg-neo-accent text-white rotate-2"
                        )}
                      >
                        <span className={cn(isLuxury ? "font-serif text-lg text-[#D4AF37]" : "font-black text-2xl text-white")}>02</span>
                        <span className={cn("text-xs", isLuxury ? "font-sans tracking-wider text-[#EBE5DE]/80" : "font-bold text-white")}>CASE INTERFACE</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 2. BUSINESS WEBSITES INTERACTIVE SHOWCASE */}
            {slug === "business-websites" && (
              <div 
                className={cn(
                  "w-full transition-all duration-500",
                  isLuxury 
                    ? "bg-[#1A1A1A] border border-black/10 p-8 shadow-[0_4px_24px_rgba(0,0,0,0.06)] text-[#F9F8F6] relative" 
                    : "w-full bg-[#121212] border-4 border-black p-6 md:p-8 shadow-neo-lg text-[#FFFDF5] relative rotate-1"
                )}
              >
                <h3 
                  className={cn(
                    "mb-6 flex items-center gap-3",
                    isLuxury 
                      ? "text-lg md:text-xl font-serif text-[#F9F8F6] border-b border-white/5 pb-4 font-light" 
                      : "text-lg md:text-2xl font-black uppercase tracking-widest border-b-4 border-black pb-4"
                  )}
                >
                  <Terminal className={cn("w-6 h-6 shrink-0", isLuxury ? "stroke-[1.5px] text-[#D4AF37]" : "stroke-[3px] text-neo-secondary")} />
                  Speed Diagnostic Engine
                </h3>

                <button
                  onClick={() => setLighthouseRun(true)}
                  disabled={lighthouseRun}
                  className={cn(
                    "w-full mb-8 transition-all border",
                    isLuxury 
                      ? cn(
                          "py-4 px-6 text-xs uppercase tracking-[0.25em] font-medium transition-all duration-500",
                          lighthouseRun 
                            ? "border-white/10 text-white/30 cursor-not-allowed bg-transparent" 
                            : "border-[#D4AF37] text-[#D4AF37] bg-transparent hover:bg-[#D4AF37] hover:text-black"
                        )
                      : cn(
                          "border-4 border-black py-4 px-6 font-black uppercase tracking-widest",
                          lighthouseRun 
                            ? "bg-gray-600 cursor-not-allowed text-gray-400" 
                            : "bg-neo-secondary text-black shadow-neo-sm hover:-translate-y-1 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
                        )
                  )}
                >
                  {lighthouseRun ? "Executing Diagnostics..." : "Run Simulated Lighthouse"}
                </button>

                {/* Console output */}
                <div 
                  className={cn(
                    "p-4 font-mono text-xs md:text-sm h-64 overflow-y-auto space-y-2",
                    isLuxury 
                      ? "border border-white/10 bg-black text-green-400 rounded-md shadow-inner" 
                      : "border-4 border-black bg-black text-green-400"
                  )}
                >
                  <p className="text-gray-500">// Diagnostic Terminal Ready...</p>
                  {terminalOutput.map((line, idx) => (
                    <p key={idx} className={line.startsWith("★") ? (isLuxury ? "text-[#D4AF37] font-bold" : "text-neo-secondary font-black") : ""}>{line}</p>
                  ))}
                </div>
              </div>
            )}

            {/* 3. SEO OPTIMIZATION INTERACTIVE SHOWCASE */}
            {slug === "seo-optimization" && (
              <div 
                className={cn(
                  "w-full transition-all duration-500",
                  isLuxury 
                    ? "bg-[#F9F8F6] border border-black/10 p-8 shadow-[0_4px_24px_rgba(0,0,0,0.03)]" 
                    : "w-full bg-neo-white border-4 border-black p-6 md:p-8 shadow-neo-lg relative -rotate-1"
                )}
              >
                <h3 
                  className={cn(
                    "mb-6 flex items-center gap-3",
                    isLuxury 
                      ? "text-lg md:text-xl font-serif text-black border-b border-black/5 pb-4 font-light" 
                      : "text-lg md:text-2xl font-black uppercase tracking-widest border-b-4 border-black pb-4"
                  )}
                >
                  <Gauge className={cn("w-6 h-6 shrink-0", isLuxury ? "stroke-[1.5px] text-[#D4AF37]" : "stroke-[3px]")} />
                  Organic Search Authority Calculator
                </h3>

                <div className="space-y-6 mb-8">
                  {/* Slider 1 */}
                  <div>
                    <div className="flex justify-between font-bold text-xs uppercase mb-2">
                      <span className={cn(isLuxury && "font-sans text-[10px] tracking-wider text-neo-muted")}>Target Keyword Difficulty</span>
                      <span className={cn(isLuxury ? "font-serif text-[#D4AF37] text-lg font-light" : "font-black text-neo-accent")}>{difficulty}%</span>
                    </div>
                    <input 
                      type="range" 
                      min="10" 
                      max="100" 
                      value={difficulty}
                      onChange={(e) => setDifficulty(Number(e.target.value))}
                      className="w-full accent-black h-1 bg-neo-bg rounded-lg cursor-pointer"
                    />
                  </div>

                  {/* Slider 2 */}
                  <div>
                    <div className="flex justify-between font-bold text-xs uppercase mb-2">
                      <span className={cn(isLuxury && "font-sans text-[10px] tracking-wider text-neo-muted")}>Estimated Domain Authority (DA)</span>
                      <span className={cn(isLuxury ? "font-serif text-neo-accent text-lg font-light" : "font-black text-neo-secondary")}>{authority}</span>
                    </div>
                    <input 
                      type="range" 
                      min="1" 
                      max="100" 
                      value={authority}
                      onChange={(e) => setAuthority(Number(e.target.value))}
                      className="w-full accent-black h-1 bg-neo-bg rounded-lg cursor-pointer"
                    />
                  </div>
                </div>

                {/* Score Projection Visual */}
                <div 
                  className={cn(
                    "p-6 text-center relative",
                    isLuxury 
                      ? "border border-black/10 bg-[#EBE5DE]/30 rounded-lg shadow-sm" 
                      : "border-4 border-black bg-neo-bg p-6 shadow-neo-sm"
                  )}
                >
                  <div className="absolute top-2 left-2 font-mono text-[9px] uppercase opacity-60">telemetry engine</div>
                  
                  <span 
                    className={cn(
                      "block tracking-tighter uppercase",
                      isLuxury ? "font-serif text-[#D4AF37] text-4xl md:text-5xl font-light" : "font-black text-3xl md:text-5xl text-black"
                    )}
                  >
                    {Math.max(10, Math.round((authority * 250) / (difficulty * 0.8)))}%
                  </span>
                  <span className={cn("block text-[10px] md:text-xs mt-2 uppercase tracking-widest", isLuxury ? "font-sans text-neo-muted" : "font-bold text-black/75")}>
                    Estimated Conversion Boost Factor
                  </span>

                  <div className="mt-4 border-t border-black/10 pt-4 text-xs font-bold uppercase tracking-wide opacity-75">
                    {authority > difficulty ? "★ Optimal Strategy: Immediate Rank Potential" : "💡 Strategy: Structural content silos recommended"}
                  </div>
                </div>
              </div>
            )}

            {/* 4. ADMIN DASHBOARD SYSTEMS INTERACTIVE SHOWCASE */}
            {slug === "admin-dashboard-systems" && (
              <div 
                className={cn(
                  "w-full transition-all duration-500",
                  isLuxury 
                    ? "bg-[#F9F8F6] border border-black/10 p-8 shadow-[0_4px_24px_rgba(0,0,0,0.03)]" 
                    : "w-full bg-neo-white border-4 border-black p-6 md:p-8 shadow-neo-lg relative rotate-1"
                )}
              >
                <h3 
                  className={cn(
                    "mb-6",
                    isLuxury 
                      ? "text-lg md:text-xl font-serif text-black border-b border-black/5 pb-4 font-light" 
                      : "text-lg md:text-2xl font-black uppercase tracking-widest border-b-4 border-black pb-4"
                  )}
                >
                  Sovereign Telemetry Monitor
                </h3>

                {/* Toggle menu */}
                <div className="flex gap-2 mb-8">
                  {["revenue", "cpu", "telemetry"].map((metric) => {
                    const activeBtnClass = isLuxury
                      ? "bg-[#1A1A1A] text-[#F9F8F6] border-[#1A1A1A]"
                      : "bg-neo-muted translate-x-0.5 translate-y-0.5 shadow-none border-black";
                    
                    const inactiveBtnClass = isLuxury
                      ? "bg-transparent text-[#1A1A1A] border-black/10 hover:bg-black/3"
                      : "bg-neo-bg shadow-neo-sm hover:-translate-y-0.5 border-black";

                    return (
                      <button
                        key={metric}
                        onClick={() => setActiveMetric(metric as any)}
                        className={cn(
                          "flex-1 py-2 text-[10px] md:text-xs uppercase transition-all duration-300 border",
                          isLuxury ? "font-sans tracking-widest" : "border-4 font-black",
                          activeMetric === metric ? activeBtnClass : inactiveBtnClass
                        )}
                      >
                        {metric}
                      </button>
                    );
                  })}
                </div>

                {/* Graphical card */}
                <div 
                  className={cn(
                    "p-6 flex flex-col justify-between aspect-[16/9]",
                    isLuxury 
                      ? "border border-white/5 bg-[#1A1A1A] text-[#F9F8F6] rounded-lg shadow-lg" 
                      : "border-4 border-black bg-[#121212] p-6 text-[#FFFDF5] shadow-neo-sm"
                  )}
                >
                  <div className={cn("flex justify-between items-start pb-3", isLuxury ? "border-b border-white/5" : "border-b-2 border-black/25")}>
                    <span className="font-mono text-[10px] uppercase text-neo-secondary">CORE METRIC REPORT</span>
                    <span className={cn(isLuxury ? "border border-[#D4AF37] text-[#D4AF37] px-2 py-0.5 text-[8px] font-sans tracking-wider" : "bg-neo-accent border-2 border-black text-black px-2 py-0.5 text-[8px] font-black uppercase shadow-neo-sm")}>ACTIVE STATE</span>
                  </div>

                  <div className="my-4">
                    {activeMetric === "revenue" && (
                      <div className="space-y-1">
                        <span className={cn("block tracking-tighter", isLuxury ? "font-serif text-3xl md:text-4xl text-[#F9F8F6] font-light" : "font-black text-4xl text-neo-white")}>$88,402.10</span>
                        <span className="block text-[10px] text-green-400 font-bold uppercase">▲ 14.8% FROM PREVIOUS SESSION</span>
                      </div>
                    )}

                    {activeMetric === "cpu" && (
                      <div className="space-y-1">
                        <span className={cn("block tracking-tighter", isLuxury ? "font-serif text-3xl md:text-4xl text-[#F9F8F6] font-light" : "font-black text-4xl text-neo-white")}>12.2% LOAD</span>
                        <span className="block text-[10px] text-[#D4AF37] font-bold uppercase">OPTIONAL LATENCY HELD IN EDGES</span>
                      </div>
                    )}

                    {activeMetric === "telemetry" && (
                      <div className="space-y-1">
                        <span className={cn("block tracking-tighter", isLuxury ? "font-serif text-3xl md:text-4xl text-[#F9F8F6] font-light" : "font-black text-4xl text-neo-white")}>204 NODES</span>
                        <span className="block text-[10px] text-[#A78BFA] font-bold uppercase">SECURED BY AES-128 WRAPPERS</span>
                      </div>
                    )}
                  </div>

                  <div className={cn("flex items-center gap-1.5 pt-3 font-mono text-[8px] tracking-widest", isLuxury ? "border-t border-white/5 text-[#F9F8F6]/40" : "border-t-2 border-black/25 text-[#FFFDF5]/40")}>
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse inline-block shrink-0" />
                    LIVE PIPELINE SECURED v1.0
                  </div>
                </div>
              </div>
            )}

            {/* 5. CMS DEVELOPMENT INTERACTIVE SHOWCASE */}
            {slug === "cms-development" && (
              <div 
                className={cn(
                  "w-full transition-all duration-500",
                  isLuxury 
                    ? "bg-[#F9F8F6] border border-black/10 p-8 shadow-[0_4px_24px_rgba(0,0,0,0.03)]" 
                    : "w-full bg-neo-white border-4 border-black p-6 md:p-8 shadow-neo-lg relative -rotate-1"
                )}
              >
                <h3 
                  className={cn(
                    "mb-6",
                    isLuxury 
                      ? "text-lg md:text-xl font-serif text-black border-b border-black/5 pb-4 font-light" 
                      : "text-lg md:text-2xl font-black uppercase tracking-widest border-b-4 border-black pb-4"
                  )}
                >
                  Bespoke Editorial Block Assembler
                </h3>

                <div className="flex gap-3 mb-6">
                  <button
                    onClick={() => setCmsBlocks(prev => [...prev, `Text Block ${prev.length + 1}`])}
                    className={cn(
                      "flex-1 inline-flex items-center justify-center gap-2 p-3 text-xs uppercase tracking-wider hover:-translate-y-0.5 transition-all shadow-sm border",
                      isLuxury ? "font-sans border-black/10 bg-[#1A1A1A] text-[#F9F8F6] rounded-md" : "border-4 border-black bg-neo-accent font-black text-white shadow-neo-sm"
                    )}
                  >
                    <Plus className="w-4 h-4 stroke-[2px]" />
                    Add Text
                  </button>
                  <button
                    onClick={() => setCmsBlocks(prev => [...prev, `Media Grid ${prev.length + 1}`])}
                    className={cn(
                      "flex-1 inline-flex items-center justify-center gap-2 p-3 text-xs uppercase tracking-wider hover:-translate-y-0.5 transition-all shadow-sm border",
                      isLuxury ? "font-sans border-black/10 bg-transparent text-black hover:bg-black/3 rounded-md" : "border-4 border-black bg-neo-secondary font-black text-black shadow-neo-sm"
                    )}
                  >
                    <Plus className="w-4 h-4 stroke-[2px]" />
                    Add Media
                  </button>
                </div>

                {/* Editor Container */}
                <div 
                  className={cn(
                    "p-4 space-y-3 min-h-[220px] max-h-[350px] overflow-y-auto relative",
                    isLuxury ? "border border-black/10 bg-[#EBE5DE]/30 rounded-lg shadow-inner" : "border-4 border-black bg-neo-bg shadow-neo-sm"
                  )}
                >
                  <div className="absolute top-2 right-2 text-[9px] font-mono opacity-50 uppercase">Modular Editor Canvas</div>
                  
                  {cmsBlocks.map((block, idx) => (
                    <div 
                      key={idx} 
                      className={cn(
                        "p-3 font-bold uppercase text-xs flex justify-between items-center relative overflow-hidden shadow-sm",
                        isLuxury 
                          ? "border border-black/5 bg-[#F9F8F6] rounded-md" 
                          : "border-4 border-black bg-neo-white shadow-neo-sm rotate-1"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-4 h-4 bg-black text-[9px] font-black text-white flex items-center justify-center rounded">
                          {idx + 1}
                        </span>
                        {block}
                      </div>
                      <button 
                        onClick={() => setCmsBlocks(prev => prev.filter((_, i) => i !== idx))}
                        className={cn("text-[10px] font-medium transition-colors", isLuxury ? "text-[#D4AF37] hover:text-black" : "font-black hover:text-neo-accent")}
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
              <div 
                className={cn(
                  "w-full transition-all duration-500",
                  isLuxury 
                    ? "bg-[#1A1A1A] border border-black/10 p-8 shadow-[0_4px_24px_rgba(0,0,0,0.06)] text-[#F9F8F6] relative" 
                    : "w-full bg-[#121212] border-4 border-black p-6 md:p-8 shadow-neo-lg text-[#FFFDF5] relative rotate-1"
                )}
              >
                <h3 
                  className={cn(
                    "mb-6 flex items-center gap-3",
                    isLuxury 
                      ? "text-lg md:text-xl font-serif text-[#F9F8F6] border-b border-white/5 pb-4 font-light" 
                      : "text-lg md:text-2xl font-black uppercase tracking-widest border-b-4 border-black pb-4"
                  )}
                >
                  <Server className={cn("w-6 h-6 shrink-0", isLuxury ? "stroke-[1.5px] text-[#D4AF37]" : "stroke-[3px] text-neo-secondary")} />
                  Distributed Infrastructure Mapper
                </h3>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                  {["Database", "Redis Cache", "Next.js Edge", "CDN Hub"].map((node) => {
                    const activeBtnClass = isLuxury
                      ? "bg-[#D4AF37] text-black border-[#D4AF37]"
                      : "bg-neo-accent text-black translate-x-0.5 translate-y-0.5 shadow-none border-black";
                    
                    const inactiveBtnClass = isLuxury
                      ? "bg-transparent text-[#F9F8F6] border-white/10 hover:bg-white/3"
                      : "bg-neo-bg text-black shadow-neo-sm hover:-translate-y-0.5 border-black";

                    return (
                      <button
                        key={node}
                        onClick={() => {
                          setActiveNodes(prev => 
                            prev.includes(node) ? prev.filter(n => n !== node) : [...prev, node]
                          );
                        }}
                        className={cn(
                          "py-2 px-1 text-[10px] md:text-xs uppercase transition-all duration-300 border",
                          isLuxury ? "font-sans tracking-wide" : "border-4 font-black",
                          activeNodes.includes(node) ? activeBtnClass : inactiveBtnClass
                        )}
                      >
                        {node}
                      </button>
                    );
                  })}
                </div>

                {/* Graph display */}
                <div 
                  className={cn(
                    "p-6 h-56 flex flex-col justify-between relative shadow-neo-sm",
                    isLuxury ? "border border-white/5 bg-black rounded-lg" : "border-4 border-black bg-black"
                  )}
                >
                  <div className="absolute top-2 right-2 font-mono text-[8px] text-neo-secondary">TELEMETRY SIMULATOR</div>
                  
                  <div className="flex justify-between items-center my-auto px-4 relative z-10">
                    <div className={cn("font-black text-[9px] md:text-xs p-2 shadow-neo-sm rotate-3", isLuxury ? "border border-white/15 bg-[#1A1A1A] text-white rounded-md" : "border-2 border-black bg-neo-white text-black")}>
                      REQUEST IN
                    </div>

                    <div className="w-12 h-0.5 bg-neo-accent border-b border-black shrink-0 relative">
                      <div className="absolute w-2 h-2 rounded-full bg-neo-secondary top-1/2 -translate-y-1/2 left-0 animate-ping" />
                    </div>

                    <div className={cn("font-black text-[9px] md:text-xs p-2 shadow-neo-sm", isLuxury ? "border border-white/15 bg-white/5 text-white/50 rounded-md" : "border-2 border-black bg-neo-muted text-black")}>
                      Next.js Core
                    </div>

                    <div className="w-12 h-0.5 bg-neo-accent border-b border-black shrink-0" />

                    <div 
                      className={cn(
                        "font-black text-[9px] md:text-xs p-2 shadow-neo-sm transition-all duration-300 border",
                        isLuxury 
                          ? activeNodes.includes("Database") 
                            ? "bg-[#D4AF37] text-black border-[#D4AF37] rounded-md" 
                            : "bg-[#1A1A1A] text-white/20 border-white/5 rounded-md"
                          : activeNodes.includes("Database") 
                            ? "border-2 border-black bg-neo-secondary text-black" 
                            : "border-2 border-black bg-gray-800 text-gray-500 border-gray-700"
                      )}
                    >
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
                    <div 
                      className={cn(
                        `absolute inset-0 backface-hidden p-6 md:p-8 flex flex-col justify-between select-none ${cardColorSpec.bg} ${cardColorSpec.text}`,
                        isLuxury 
                          ? "border border-white/10 rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.12)]" 
                          : "border-8 border-black rounded-2xl shadow-neo-lg"
                      )}
                    >
                      <div className="flex justify-between items-start">
                        <div className={cn("tracking-tighter uppercase", isLuxury ? "font-serif text-xl md:text-2xl font-light" : "font-black text-2xl md:text-3xl")}>
                          UIC
                        </div>
                        {/* Embedded Chip Visual */}
                        {isLuxury ? (
                          <div className="border border-[#D4AF37] w-12 h-10 rounded-md flex items-center justify-center relative overflow-hidden shrink-0">
                            <Zap className="w-5 h-5 text-[#D4AF37] stroke-[1.5px]" />
                          </div>
                        ) : (
                          <div className="border-4 border-black bg-neo-secondary w-12 h-10 rounded-md flex items-center justify-center shadow-neo-sm rotate-6 relative overflow-hidden shrink-0">
                            <div className="absolute inset-0 bg-neo-grid opacity-30" />
                            <Zap className="w-6 h-6 fill-black stroke-[3px]" />
                          </div>
                        )}
                      </div>

                      <div className="space-y-1">
                        <p className={cn("tracking-tight uppercase truncate", isLuxury ? "font-serif text-lg md:text-xl font-light" : "font-black text-xl md:text-2xl")}>
                          {userName || "YOUR NAME HERE"}
                        </p>
                        <p className={cn("tracking-widest text-[9px] md:text-xs opacity-75 truncate", isLuxury ? "font-sans" : "font-bold")}>
                          {userTitle || "YOUR TITLE HERE"}
                        </p>
                      </div>

                      <div className="flex justify-between items-end pt-4 border-t border-black/10">
                        <div className="text-[10px] md:text-xs tracking-wider opacity-60 font-sans">
                          SECURE NFC CORE v1.0
                        </div>
                        <div className="font-mono text-[8px] md:text-[10px] tracking-widest opacity-40">
                          ID: #55b-4c03
                        </div>
                      </div>
                    </div>

                    {/* BACK OF CARD */}
                    <div 
                      className={cn(
                        `absolute inset-0 backface-hidden rotate-y-180 p-6 md:p-8 flex flex-col justify-between select-none ${cardColorSpec.bg} ${cardColorSpec.text}`,
                        isLuxury 
                          ? "border border-white/10 rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.12)]" 
                          : "border-8 border-black rounded-2xl shadow-neo-lg"
                      )}
                    >
                      <div className="flex justify-between items-start">
                        <div className="font-bold text-[9px] tracking-widest opacity-60 font-sans">
                          TAP ANY PHONE TO TRANSMIT
                        </div>
                        <Eye className="w-6 h-6 shrink-0 stroke-[1.5px]" />
                      </div>

                      <div className="flex justify-center my-2">
                        {/* Simulated Dynamic QR fallback */}
                        <div className={cn("p-2 rotate-2", isLuxury ? "border border-black/10 bg-white rounded-md shadow-sm" : "border-4 border-black bg-white shadow-neo-sm")}>
                          <div className="w-16 h-16 bg-[#121212] flex items-center justify-center">
                            <span className="text-[7px] font-bold text-white tracking-widest uppercase font-sans">DYNAMIC</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-between items-end border-t border-black/10 pt-3 font-sans">
                        <div className="text-[8px] md:text-[10px] opacity-60 tracking-wider max-w-[70%]">
                          CUSTOM LASER ENGRAVED BY UIC CRAFT
                        </div>
                        <span className={cn(isLuxury ? "font-serif" : "font-black")}>04/09</span>
                      </div>
                    </div>
                  </div>

                  {/* Float Hint */}
                  <div 
                    className={cn(
                      "absolute -bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1 font-bold text-xs uppercase shadow-sm rotate-1 animate-bounce mt-4 text-black",
                      isLuxury ? "border border-black/10 bg-[#F9F8F6] rounded-md font-sans text-[10px] tracking-wider" : "border-2 border-black bg-neo-white shadow-neo-sm"
                    )}
                  >
                    <Sparkles className="w-4 h-4 text-neo-secondary fill-black shrink-0" />
                    Click Card to Flip
                  </div>
                </div>

                {/* Editor Console */}
                <div 
                  className={cn(
                    "w-full mt-12 transition-all duration-500",
                    isLuxury 
                      ? "bg-[#F9F8F6] border border-black/10 p-8 shadow-[0_4px_24px_rgba(0,0,0,0.03)]" 
                      : "w-full bg-neo-white border-4 border-black p-6 md:p-8 shadow-neo-md -rotate-1"
                  )}
                >
                  <h3 
                    className={cn(
                      "mb-6 flex items-center gap-3",
                      isLuxury 
                        ? "text-lg md:text-xl font-serif text-black border-b border-black/5 pb-4 font-light" 
                        : "text-xl md:text-2xl font-black uppercase tracking-tighter"
                    )}
                  >
                    <Settings className={cn("w-6 h-6 shrink-0", isLuxury ? "stroke-[1.5px]" : "stroke-[3px]")} />
                    Card Commission Protocol
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold tracking-wider mb-2 text-black font-sans">ENGRAVED NAME</label>
                      <input 
                        type="text" 
                        value={userName} 
                        onChange={(e) => setUserName(e.target.value.toUpperCase())}
                        maxLength={24}
                        className={cn(
                          "w-full p-3 uppercase transition-all text-black outline-none",
                          isLuxury 
                            ? "border border-black/10 bg-transparent focus:border-[#D4AF37] rounded-md font-sans text-xs tracking-wider" 
                            : "border-4 border-black bg-neo-bg focus:bg-neo-white focus:translate-x-1 focus:translate-y-1 focus:shadow-none shadow-neo-sm font-bold"
                        )}
                        placeholder="ENTER FULL NAME"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold tracking-wider mb-2 text-black font-sans">CORPORATE DESIGNATION</label>
                      <input 
                        type="text" 
                        value={userTitle} 
                        onChange={(e) => setUserTitle(e.target.value.toUpperCase())}
                        maxLength={28}
                        className={cn(
                          "w-full p-3 uppercase transition-all text-black outline-none",
                          isLuxury 
                            ? "border border-black/10 bg-transparent focus:border-[#D4AF37] rounded-md font-sans text-xs tracking-wider" 
                            : "border-4 border-black bg-neo-bg focus:bg-neo-white focus:translate-x-1 focus:translate-y-1 focus:shadow-none shadow-neo-sm font-bold"
                        )}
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
              <div 
                className={cn(
                  "transition-all duration-500",
                  isLuxury 
                    ? "p-8 bg-[#F9F8F6] border border-black/10 shadow-[0_4px_24px_rgba(0,0,0,0.03)]" 
                    : "neo-card p-6 md:p-8 bg-neo-white rotate-1 text-black"
                )}
              >
                <h3 
                  className={cn(
                    "mb-4",
                    isLuxury 
                      ? "text-lg md:text-xl font-serif text-black border-b border-black/5 pb-2 font-light" 
                      : "text-lg md:text-xl font-black uppercase tracking-widest"
                  )}
                >
                  1. Select Core Materials
                </h3>
                <p className={cn("text-xs uppercase opacity-75 mb-6 font-sans", isLuxury ? "tracking-wider text-neo-muted" : "font-bold")}>
                  {cardColorSpec.desc}
                </p>

                <div className="flex flex-col gap-3">
                  {nfcData.colors.map((colorSpec) => {
                    const activeColorClass = isLuxury
                      ? "bg-[#1A1A1A] text-[#F9F8F6] border-[#1A1A1A]"
                      : `${colorSpec.badgeBg} text-black translate-x-1 translate-y-1 shadow-none border-black`;
                    
                    const inactiveColorClass = isLuxury
                      ? "bg-transparent text-black border-black/10 hover:bg-black/3"
                      : "bg-neo-bg text-black hover:-translate-y-0.5 shadow-neo-sm active:translate-x-[2px] active:translate-y-[2px] border-black";

                    return (
                      <button
                        key={colorSpec.key}
                        onClick={() => setCardColor(colorSpec.key)}
                        className={cn(
                          "w-full flex items-center justify-between p-4 uppercase transition-all duration-300 border",
                          isLuxury ? "font-sans tracking-widest text-xs" : "border-4 font-black",
                          cardColor === colorSpec.key ? activeColorClass : inactiveColorClass
                        )}
                      >
                        <span>{colorSpec.label}</span>
                        <span className={cn("w-6 h-6 rounded-full border", isLuxury ? "border-white/20" : "border-2 border-black", colorSpec.bg)} />
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div 
                className={cn(
                  "transition-all duration-500",
                  isLuxury 
                    ? "p-8 bg-[#F9F8F6] border border-black/10 shadow-[0_4px_24px_rgba(0,0,0,0.03)]" 
                    : "neo-card p-6 md:p-8 bg-neo-white rotate-1 text-black"
                )}
              >
                <h3 
                  className={cn(
                    "mb-4",
                    isLuxury 
                      ? "text-lg md:text-xl font-serif text-black border-b border-black/5 pb-2 font-light" 
                      : "text-lg md:text-xl font-black uppercase tracking-widest"
                  )}
                >
                  Craft Principles
                </h3>
                <p className={cn("leading-relaxed mb-6", isLuxury ? "font-sans text-xs text-neo-muted" : "text-sm font-bold uppercase text-black/75")}>
                  {details.desc}
                </p>

                <div 
                  className={cn(
                    "p-4 uppercase text-xs text-center shadow-sm",
                    isLuxury 
                      ? "border border-[#D4AF37]/35 text-[#D4AF37] bg-transparent rounded-md font-sans tracking-widest text-[9px]" 
                      : "border-4 border-black bg-neo-bg font-black shadow-neo-sm rotate-1 text-black"
                  )}
                >
                  💡 BESPOKE IDENTITY COMMISSION PROTOCOL ACTIVE
                </div>
              </div>
            )}

            {/* General Specs Table */}
            <div 
              className={cn(
                "transition-all duration-500",
                isLuxury 
                  ? "p-8 bg-[#EBE5DE]/35 border border-black/10 shadow-[0_4px_24px_rgba(0,0,0,0.03)]" 
                  : "neo-card p-6 md:p-8 bg-neo-secondary -rotate-1 text-black"
              )}
            >
              <h3 
                className={cn(
                  "mb-6",
                  isLuxury 
                    ? "text-lg md:text-xl font-serif text-black border-b border-black/5 pb-4 font-light" 
                    : "text-lg md:text-xl font-black uppercase tracking-widest"
                )}
              >
                Technical Specifications
              </h3>

              <div className="space-y-6">
                {details.features.map((feature, idx) => {
                  const Icon = iconMap[feature.icon] || Code;
                  return (
                    <div 
                      key={idx} 
                      className={cn(
                        "flex items-start gap-4 pb-4 last:border-b-0 last:pb-0",
                        isLuxury ? "border-b border-black/5" : "border-b-2 border-black"
                      )}
                    >
                      {isLuxury ? (
                        <div className="text-neo-accent shrink-0 pt-0.5">
                          <Icon className="w-5 h-5 stroke-[1.5px]" />
                        </div>
                      ) : (
                        <div className="border-2 border-black bg-neo-white p-2 shadow-neo-sm rotate-2 shrink-0">
                          <Icon className="w-5 h-5 md:w-6 md:h-6 stroke-[3px]" />
                        </div>
                      )}
                      <div>
                        <h4 className={cn("uppercase", isLuxury ? "font-serif text-sm text-black font-light tracking-wide" : "font-black text-sm")}>{feature.title}</h4>
                        <p className={cn("mt-1", isLuxury ? "font-sans text-[10px] text-neo-muted leading-relaxed" : "text-xs font-bold uppercase opacity-85")}>{feature.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Final Action */}
            {isLuxury ? (
              <Link 
                href="/contact" 
                className="w-full neo-btn py-5 text-xs font-medium uppercase tracking-[0.25em] flex items-center justify-center gap-4"
              >
                <span>Initiate Commission</span>
                <ArrowRight className="w-4 h-4 stroke-[1.5px]" />
              </Link>
            ) : (
              <Link href="/contact" className="w-full neo-btn py-6 md:py-8 text-lg md:text-2xl flex items-center justify-center gap-4 group rotate-1">
                Initiate Commission
                <ArrowRight className="w-6 h-6 md:w-8 md:h-8 stroke-[4px] group-hover:translate-x-2 transition-transform" />
              </Link>
            )}

          </div>

      </div>
    </div>
  </div>
  );
}


