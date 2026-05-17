"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  ArrowLeft, ArrowRight, Shield, Zap, Sparkles, Terminal, Check, MessageSquare, Mail, User, DollarSign
} from "lucide-react";
import { contactData } from "@/data/cms";
import { useDesignSystem } from "@/context/DesignSystemContext";
import { cn } from "@/lib/utils";

export default function ContactPage() {
  const data = contactData;
  const { design } = useDesignSystem();
  const isLuxury = design === "luxury";
  
  // Scope selector state map colors dynamically
  const bgColors = ["bg-neo-secondary", "bg-neo-accent text-white", "bg-neo-muted", "bg-neo-white"];

  const [selectedScopes, setSelectedScopes] = useState<string[]>([data.scopes[0].label]);
  const [budget, setBudget] = useState(data.budgetDefault);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [brief, setBrief] = useState("");
  
  // Submit state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Dynamic budget recommendations
  const getBudgetTier = (val: number) => {
    for (const tier of data.budgetTiers) {
      if (val <= tier.maxValue) {
        return tier;
      }
    }
    return data.budgetTiers[data.budgetTiers.length - 1];
  };

  const currentTier = getBudgetTier(budget);

  // Toggle dynamic scope tags
  const toggleScope = (scope: string) => {
    if (selectedScopes.includes(scope)) {
      if (selectedScopes.length > 1) {
        setSelectedScopes(prev => prev.filter(s => s !== scope));
      }
    } else {
      setSelectedScopes(prev => [...prev, scope]);
    }
  };

  // Submit action
  const handleProtocolSubmission = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !brief) {
      alert("PLEASE COMPLETE ALL COMMISSION PARAMETERS.");
      return;
    }
    
    setIsSubmitting(true);
    setTerminalLogs([data.submissionLogs[0], data.submissionLogs[1]]);

    const timers = [
      setTimeout(() => setTerminalLogs(prev => [...prev, data.submissionLogs[2]]), 400),
      setTimeout(() => setTerminalLogs(prev => [...prev, `TRANSMITTING ENCRYPTED PACKETS (Name: ${name.split(" ")[0]}, Scopes: ${selectedScopes.length})...`]), 800),
      setTimeout(() => setTerminalLogs(prev => [...prev, data.submissionLogs[3]]), 1200),
      setTimeout(() => setTerminalLogs(prev => [...prev, `ALLOCATING SECURE BUDGET PORTAL [TIER: ${currentTier.label.toUpperCase()}]...`]), 1600),
      setTimeout(() => setTerminalLogs(prev => [...prev, data.submissionLogs[5]]), 2000),
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSubmitted(true);
      }, 2300)
    ];

    return () => timers.forEach(clearTimeout);
  };

  return (
    <div 
      className={cn(
        "min-h-screen pt-28 pb-24 px-4 md:px-8 transition-all duration-700",
        isLuxury
          ? "bg-[#F9F8F6] border-b border-black/10 text-black"
          : "bg-neo-bg bg-neo-grid border-b-8 border-black text-black"
      )}
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Back Link */}
        {isLuxury ? (
          <Link 
            href="/" 
            className="inline-flex items-center gap-3 mb-12 text-[10px] tracking-[0.25em] uppercase text-neo-accent hover:text-[#1A1A1A] transition-colors pb-1 border-b border-[#D4AF37]"
          >
            <ArrowLeft className="w-3.5 h-3.5 stroke-[1.5px]" />
            Back to Architecture Craft
          </Link>
        ) : (
          <Link 
            href="/" 
            className="inline-flex items-center gap-3 neo-btn-secondary py-3 px-6 mb-12 -rotate-1 text-sm"
          >
            <ArrowLeft className="w-5 h-5 stroke-[3px]" />
            Back to Architecture Craft
          </Link>
        )}

        {/* Title */}
        <div className="mb-16">
          {isLuxury ? (
            <span className="inline-block font-sans text-xs tracking-[0.3em] uppercase text-[#D4AF37] font-medium mb-6">
              {data.badge}
            </span>
          ) : (
            <span className="inline-block border-4 border-black bg-neo-accent px-4 py-2 font-black uppercase tracking-widest text-xs md:text-sm -rotate-2 shadow-neo-sm mb-6 text-white">
              {data.badge}
            </span>
          )}
          
          {isLuxury ? (
            <h1 className="text-[clamp(1.8rem,7vw,5.0rem)] font-serif font-light leading-[1.0] text-[#1A1A1A]">
              {data.titleLine1}<br />
              <span className="text-[#D4AF37] italic font-serif font-normal my-2 inline-block">
                {data.titleHighlight}
              </span>
            </h1>
          ) : (
            <h1 className="text-[clamp(1.8rem,7vw,5.5rem)] font-black uppercase leading-[0.9] tracking-tighter text-black">
              {data.titleLine1}<br />
              <span className="text-neo-white text-stroke-2 relative inline-block rotate-1 bg-black px-3 sm:px-6 py-2 shadow-neo-md my-2 max-w-full break-words">
                {data.titleHighlight}
              </span>
            </h1>
          )}
          
          <p 
            className={cn(
              "max-w-2xl mt-6",
              isLuxury
                ? "font-sans text-xs md:text-sm tracking-wider text-[#6C6863] leading-relaxed"
                : "max-w-2xl font-bold uppercase tracking-wide text-sm md:text-base text-black/75"
            )}
          >
            We do not pitch or compile standard templated solutions. Tell us about your operational parameters below, and let's craft a sovereign presence.
          </p>
        </div>

        {isSubmitted ? (
          /* SUCCESS STATE */
          isLuxury ? (
            <div className="max-w-3xl mx-auto bg-[#F9F8F6] border border-[#1A1A1A]/10 p-8 md:p-12 shadow-sm text-center rotate-0 relative overflow-hidden transition-all duration-700">
              <div className="w-16 h-16 border border-black/10 bg-[#EBE5DE]/35 rounded-full flex items-center justify-center mx-auto mb-8 shadow-none rotate-0">
                <Check className="w-8 h-8 stroke-[1.5px] text-[#D4AF37]" />
              </div>

              <h2 className="text-2xl md:text-4xl font-serif font-light tracking-wide mb-4 text-black">
                Transmission Logged
              </h2>
              
              <p className="text-xs font-sans tracking-wide text-[#6C6863] leading-relaxed max-w-lg mx-auto mb-8">
                Your architectural specifications are safely recorded inside our pipeline. Our design lead will review the parameters and contact you in under 12 hours.
              </p>

              <div className="border border-black/5 bg-[#EBE5DE]/20 p-5 font-mono text-xs text-[#6C6863] text-left space-y-1 mb-8 max-w-md mx-auto shadow-sm">
                <p className="text-[#6C6863]/50">// Handshake Details</p>
                <p>STATUS: VERIFIED</p>
                <p>ENCRYPTION: AES-128 AUTHENTICATED</p>
                <p>ALLOCATED TIER: {currentTier.label.toUpperCase()}</p>
                <p>QUEUED DELIVERY: {currentTier.timeline}</p>
              </div>

              <Link 
                href="/" 
                className="border border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F9F8F6] py-3.5 px-8 text-xs tracking-[0.2em] font-sans transition-all duration-500 uppercase inline-block"
              >
                Return to Craft Core
              </Link>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto bg-neo-white border-8 border-black p-8 md:p-12 shadow-neo-lg text-center -rotate-1 relative overflow-hidden">
              <div className="absolute top-4 right-4 flex gap-2">
                <span className="w-3.5 h-3.5 rounded-full bg-neo-accent border-2 border-black" />
                <span className="w-3.5 h-3.5 rounded-full bg-neo-secondary border-2 border-black" />
              </div>

              <div className="w-20 h-20 border-4 border-black bg-neo-secondary rounded-full flex items-center justify-center mx-auto mb-8 shadow-neo-md rotate-12">
                <Check className="w-12 h-12 stroke-[4px]" />
              </div>

              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-4 text-black">
                Transmission Logged
              </h2>
              
              <p className="text-sm font-bold uppercase opacity-80 leading-relaxed max-w-lg mx-auto mb-8">
                Your architectural specifications are safely recorded inside our pipeline. Our design lead will review the parameters and contact you in under 12 hours.
              </p>

              <div className="border-4 border-black bg-[#121212] p-4 font-mono text-xs md:text-sm text-green-400 text-left space-y-1 mb-8 max-w-md mx-auto shadow-neo-sm">
                <p className="text-gray-500">// Handshake Details</p>
                <p>STATUS: VERIFIED</p>
                <p>ENCRYPTION: AES-128 AUTHENTICATED</p>
                <p>ALLOCATED TIER: {currentTier.label.toUpperCase()}</p>
                <p>QUEUED DELIVERY: {currentTier.timeline}</p>
              </div>

              <Link href="/" className="neo-btn inline-block py-4 px-8 text-sm">
                Return to Craft Core
              </Link>
            </div>
          )
        ) : (
          /* FORM INTERFACE */
          <form onSubmit={handleProtocolSubmission} className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-start">
            
            {/* Left side: Interactive inputs */}
            <div className="col-span-1 lg:col-span-7 space-y-12">
              
              {/* 1. Scope select */}
              <div 
                className={cn(
                  "transition-all duration-500",
                  isLuxury
                    ? "border border-[#1A1A1A]/10 bg-[#F9F8F6] p-6 md:p-8 shadow-sm rotate-0 relative overflow-hidden"
                    : "bg-neo-white border-4 border-black p-6 md:p-8 shadow-neo-md -rotate-1"
                )}
              >
                <h3 
                  className={cn(
                    "flex items-center gap-3",
                    isLuxury
                      ? "text-base md:text-lg font-serif font-light text-black border-b border-[#1A1A1A]/5 pb-4 mb-6 tracking-wide"
                      : "text-lg md:text-xl font-black uppercase tracking-widest mb-6 border-b-4 border-black pb-4"
                  )}
                >
                  <Zap className={cn("w-6 h-6 shrink-0", isLuxury ? "stroke-[1.5px] text-[#D4AF37]" : "stroke-[3px] text-neo-accent")} />
                  1. Project Target Scope
                </h3>
                
                <p 
                  className={cn(
                    "mb-6",
                    isLuxury ? "text-[10px] tracking-wide text-[#6C6863] uppercase" : "text-xs font-bold uppercase opacity-75"
                  )}
                >
                  Select all services you wish to coordinate under this commission:
                </p>

                <div className="flex flex-wrap gap-3">
                  {data.scopes.map((scope, index) => {
                    const isSelected = selectedScopes.includes(scope.label);
                    const color = bgColors[index % bgColors.length];
                    
                    const activeClass = isLuxury
                      ? "bg-[#1A1A1A] text-[#F9F8F6] border-[#1A1A1A]"
                      : `${color} translate-x-0.5 translate-y-0.5 shadow-none`;
                      
                    const inactiveClass = isLuxury
                      ? "bg-transparent text-black border-black/10 hover:bg-black/3"
                      : "bg-neo-bg shadow-neo-sm hover:-translate-y-0.5";

                    return (
                      <button
                        type="button"
                        key={index}
                        onClick={() => toggleScope(scope.label)}
                        className={cn(
                          "transition-all duration-300 border uppercase",
                          isLuxury 
                            ? "font-sans px-4 py-2 text-[10px] tracking-widest rounded-none" 
                            : "border-4 border-black px-4 py-2 text-xs font-black",
                          isSelected ? activeClass : inactiveClass
                        )}
                      >
                        {scope.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Budget slider */}
              <div 
                className={cn(
                  "transition-all duration-500",
                  isLuxury
                    ? "border border-[#1A1A1A]/10 bg-[#F9F8F6] p-6 md:p-8 shadow-sm rotate-0"
                    : "bg-neo-white border-4 border-black p-6 md:p-8 shadow-neo-md rotate-1"
                )}
              >
                <h3 
                  className={cn(
                    "flex items-center gap-3",
                    isLuxury
                      ? "text-base md:text-lg font-serif font-light text-black border-b border-[#1A1A1A]/5 pb-4 mb-6 tracking-wide"
                      : "text-lg md:text-xl font-black uppercase tracking-widest mb-6 border-b-4 border-black pb-4"
                  )}
                >
                  <DollarSign className={cn("w-6 h-6 shrink-0", isLuxury ? "stroke-[1.5px] text-[#D4AF37]" : "stroke-[3px] text-neo-accent")} />
                  2. Budget Allocations
                </h3>

                {/* Slider bar */}
                <div className="space-y-4 mb-6">
                  <div 
                    className={cn(
                      "flex justify-between items-center uppercase",
                      isLuxury ? "font-sans text-[10px] tracking-widest text-[#1A1A1A] font-medium" : "font-black text-sm"
                    )}
                  >
                    <span>Target Budget Cap</span>
                    {isLuxury ? (
                      <span className="text-[#D4AF37] font-serif text-sm font-medium">₹{budget.toLocaleString('en-IN')} INR</span>
                    ) : (
                      <span className="text-neo-accent border-2 border-black bg-neo-bg px-2 py-0.5">₹{budget.toLocaleString('en-IN')} INR</span>
                    )}
                  </div>
                  <input 
                    type="range" 
                    min={data.budgetMin} 
                    max={data.budgetMax} 
                    step={data.budgetStep}
                    value={budget}
                    onChange={(e) => setBudget(Number(e.target.value))}
                    className={cn(
                      "w-full cursor-pointer",
                      isLuxury
                        ? "accent-[#D4AF37] h-1 bg-[#EBE5DE] rounded-none outline-none appearance-none"
                        : "accent-black h-2 bg-neo-bg rounded-lg"
                    )}
                  />
                </div>

                {/* Budget visual recommendations */}
                <div 
                  className={cn(
                    "transition-all duration-500 relative overflow-hidden",
                    isLuxury
                      ? "border border-[#1A1A1A]/10 bg-[#EBE5DE]/20 p-5 shadow-sm"
                      : "border-4 border-black bg-neo-bg p-5 shadow-neo-sm"
                  )}
                >
                  <span className={cn("absolute top-2 right-2 font-mono text-[9px] uppercase", isLuxury ? "tracking-widest text-[#6C6863]/50" : "opacity-40")}>
                    recommendation engine
                  </span>
                  
                  {isLuxury ? (
                    <div className="border border-black/10 bg-[#1A1A1A] text-[#F9F8F6] font-sans font-medium text-[10px] tracking-widest uppercase w-max px-2.5 py-1 shadow-none mb-3">
                      {currentTier.label}
                    </div>
                  ) : (
                    <div className="border-2 border-black bg-neo-secondary text-black font-black text-[10px] md:text-xs uppercase w-max px-2 py-0.5 shadow-neo-sm mb-3">
                      {currentTier.label}
                    </div>
                  )}
                  
                  <p 
                    className={cn(
                      "leading-relaxed",
                      isLuxury ? "text-xs font-sans tracking-wide text-[#6C6863]" : "text-xs font-bold uppercase opacity-85"
                    )}
                  >
                    {currentTier.recommendation}
                  </p>
                  
                  <div 
                    className={cn(
                      "flex justify-between items-center mt-4 pt-3 uppercase",
                      isLuxury
                        ? "border-t border-black/10 text-[10px] tracking-widest text-[#6C6863] font-sans"
                        : "border-t border-black/10 font-bold text-[10px] md:text-xs"
                    )}
                  >
                    <span>Est. Architecture Timeline:</span>
                    {isLuxury ? (
                      <span className="font-serif text-[#D4AF37] text-xs font-medium">{currentTier.timeline}</span>
                    ) : (
                      <span className="font-black text-neo-accent">{currentTier.timeline}</span>
                    )}
                  </div>
                </div>
              </div>

              {/* 3. Core parameters */}
              <div 
                className={cn(
                  "transition-all duration-500 space-y-6",
                  isLuxury
                    ? "border border-[#1A1A1A]/10 bg-[#F9F8F6] p-6 md:p-8 shadow-sm rotate-0"
                    : "bg-neo-white border-4 border-black p-6 md:p-8 shadow-neo-md -rotate-1"
                )}
              >
                <h3 
                  className={cn(
                    "flex items-center gap-3",
                    isLuxury
                      ? "text-base md:text-lg font-serif font-light text-black border-b border-[#1A1A1A]/5 pb-4 mb-6 tracking-wide"
                      : "text-lg md:text-xl font-black uppercase tracking-widest mb-6 border-b-4 border-black pb-4"
                  )}
                >
                  <MessageSquare className={cn("w-6 h-6 shrink-0", isLuxury ? "stroke-[1.5px] text-[#D4AF37]" : "stroke-[3px] text-neo-accent")} />
                  3. Project Parameters
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label 
                      className={cn(
                        "block mb-2 flex items-center gap-2",
                        isLuxury ? "text-[10px] tracking-[0.25em] font-sans text-[#1A1A1A] font-medium uppercase" : "text-xs font-black uppercase tracking-widest"
                      )}
                    >
                      <User className="w-4 h-4" /> Full Name
                    </label>
                    <input 
                      type="text" 
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={isLuxury ? "Alexander Vane" : "e.g. ALEXANDER VANE"}
                      className={cn(
                        "w-full transition-all outline-none",
                        isLuxury
                          ? "border-b border-[#1A1A1A]/20 bg-transparent p-3 font-sans text-xs text-[#1A1A1A] focus:border-[#D4AF37] placeholder:font-serif placeholder:italic placeholder:text-[#6C6863]/50 rounded-none shadow-none"
                          : "border-4 border-black p-3 font-bold uppercase bg-neo-bg focus:bg-neo-white focus:translate-x-0.5 focus:translate-y-0.5 focus:shadow-none shadow-neo-sm"
                      )}
                    />
                  </div>
                  <div>
                    <label 
                      className={cn(
                        "block mb-2 flex items-center gap-2",
                        isLuxury ? "text-[10px] tracking-[0.25em] font-sans text-[#1A1A1A] font-medium uppercase" : "text-xs font-black uppercase tracking-widest"
                      )}
                    >
                      <Mail className="w-4 h-4" /> Corporate Email
                    </label>
                    <input 
                      type="email" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={isLuxury ? "alex@studio.io" : "e.g. ALEX@STUDIO.IO"}
                      className={cn(
                        "w-full transition-all outline-none",
                        isLuxury
                          ? "border-b border-[#1A1A1A]/20 bg-transparent p-3 font-sans text-xs text-[#1A1A1A] focus:border-[#D4AF37] placeholder:font-serif placeholder:italic placeholder:text-[#6C6863]/50 rounded-none shadow-none"
                          : "border-4 border-black p-3 font-bold uppercase bg-neo-bg focus:bg-neo-white focus:translate-x-0.5 focus:translate-y-0.5 focus:shadow-none shadow-neo-sm"
                      )}
                    />
                  </div>
                </div>

                <div>
                  <label 
                    className={cn(
                      "block mb-2",
                      isLuxury ? "text-[10px] tracking-[0.25em] font-sans text-[#1A1A1A] font-medium uppercase" : "text-xs font-black uppercase tracking-widest"
                    )}
                  >
                    Project Mission & Objectives Brief
                  </label>
                  <textarea 
                    required
                    rows={4}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder={isLuxury ? "Enter duration, system requirements, or core design expectations..." : "ENTER DURATION, SYSTEM REQUIREMENTS, OR CORE DESIGN DIRECTION EXPECTATIONS..."}
                    className={cn(
                      "w-full transition-all outline-none resize-none",
                      isLuxury
                        ? "border-b border-[#1A1A1A]/20 bg-transparent p-3 font-sans text-xs text-[#1A1A1A] focus:border-[#D4AF37] placeholder:font-serif placeholder:italic placeholder:text-[#6C6863]/50 rounded-none shadow-none"
                        : "border-4 border-black p-3 font-bold uppercase bg-neo-bg focus:bg-neo-white focus:translate-x-0.5 focus:translate-y-0.5 focus:shadow-none shadow-neo-sm"
                    )}
                  />
                </div>
              </div>

            </div>

            {/* Right side: Handshake & Submit protocol */}
            <div className="col-span-1 lg:col-span-5 space-y-8">
              
              {/* Security parameters */}
              <div 
                className={cn(
                  "transition-all duration-500",
                  isLuxury
                    ? "border border-[#1A1A1A]/10 bg-[#EBE5DE]/20 p-6 md:p-8 shadow-sm rotate-0"
                    : "bg-neo-secondary border-4 border-black p-6 md:p-8 shadow-neo-md rotate-1"
                )}
              >
                <h3 
                  className={cn(
                    "flex items-center gap-3",
                    isLuxury
                      ? "text-base md:text-lg font-serif font-light text-black mb-4 tracking-wide"
                      : "text-lg md:text-xl font-black uppercase tracking-widest mb-4"
                  )}
                >
                  <Shield className="w-6 h-6 shrink-0 stroke-[1.5px] text-black" />
                  Client Security Protocol
                </h3>
                
                <ul 
                  className={cn(
                    "space-y-4 uppercase",
                    isLuxury ? "font-sans text-xs tracking-wider text-[#6C6863]" : "font-bold text-xs opacity-90"
                  )}
                >
                  <li className="flex items-start gap-2.5">
                    <span className={cn("w-2 h-2 shrink-0 mt-1", isLuxury ? "rounded-none bg-[#D4AF37]" : "rounded-full bg-black")} />
                    Absolute branding isolation - zero template asset recycling.
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className={cn("w-2 h-2 shrink-0 mt-1", isLuxury ? "rounded-none bg-[#D4AF37]" : "rounded-full bg-black")} />
                    Decoupled server architecture defending against standard data intrusion loops.
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className={cn("w-2 h-2 shrink-0 mt-1", isLuxury ? "rounded-none bg-[#D4AF37]" : "rounded-full bg-black")} />
                    Full ownership parameters transferred immediately upon production checkoff.
                  </li>
                </ul>
              </div>

              {/* Handshake Terminal Visual */}
              <div 
                className={cn(
                  "transition-all duration-500",
                  isLuxury
                    ? "bg-[#1A1A1A] border border-[#1A1A1A]/10 p-6 shadow-sm rotate-0 text-[#F9F8F6]"
                    : "bg-[#121212] border-4 border-black p-6 shadow-neo-md -rotate-1 text-[#FFFDF5]"
                )}
              >
                <h3 
                  className={cn(
                    "font-black uppercase tracking-widest mb-4 border-b pb-3 flex items-center gap-2",
                    isLuxury
                      ? "text-xs font-serif font-light tracking-[0.2em] border-white/5 text-[#D4AF37]"
                      : "text-sm border-black/40 text-neo-secondary"
                  )}
                >
                  <Terminal className={cn("w-4 h-4", isLuxury ? "text-[#D4AF37]" : "text-neo-secondary")} />
                  Pipeline Telemetry Interface
                </h3>

                <div 
                  className={cn(
                    "border bg-black p-3 font-mono text-[10px] md:text-xs h-40 overflow-y-auto space-y-1 mb-6",
                    isLuxury ? "border-white/5 bg-[#121212]/50 text-green-400/80 shadow-inner" : "border-black text-green-400"
                  )}
                >
                  {terminalLogs.length === 0 ? (
                    <p className="text-gray-500">// Terminal standby. Waiting for protocol launch parameters...</p>
                  ) : (
                    terminalLogs.map((log, idx) => (
                      <p 
                        key={idx} 
                        className={cn(
                          "",
                          log.startsWith("★") 
                            ? (isLuxury ? "text-[#D4AF37] font-bold" : "text-neo-secondary font-black") 
                            : ""
                        )}
                      >
                        {log}
                      </p>
                    ))
                  )}
                </div>

                {isLuxury ? (
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className={cn(
                      "w-full border border-[#F9F8F6] hover:bg-[#F9F8F6] hover:text-[#1A1A1A] py-4 text-xs tracking-[0.25em] font-sans transition-all duration-500 uppercase flex items-center justify-center gap-3 rounded-none shadow-none cursor-pointer",
                      isSubmitting ? "opacity-50 cursor-not-allowed" : ""
                    )}
                  >
                    {isSubmitting ? "TRANSMITTING SPEC..." : "Transmit Commission Protocol"}
                    <ArrowRight className="w-4 h-4 stroke-[1.5px]" />
                  </button>
                ) : (
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className={`w-full neo-btn py-5 text-sm md:text-lg flex items-center justify-center gap-3 group transition-all ${
                      isSubmitting ? "bg-gray-600 border-gray-700 cursor-not-allowed" : "rotate-1"
                    }`}
                  >
                    {isSubmitting ? "TRANSMITTING SPEC..." : "Transmit Commission Protocol"}
                    <ArrowRight className="w-5 h-5 md:w-6 md:h-6 stroke-[3px] group-hover:translate-x-1.5 transition-transform" />
                  </button>
                )}
              </div>

            </div>

          </form>
        )}

      </div>
    </div>
  );
}
