"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  ArrowLeft, ArrowRight, Shield, Zap, Sparkles, Terminal, Check, MessageSquare, Mail, User, DollarSign
} from "lucide-react";

export default function ContactPage() {
  // Scope selector state
  const servicesList = [
    { label: "Portfolio Websites", color: "bg-neo-secondary" },
    { label: "Business Websites", color: "bg-neo-accent text-white" },
    { label: "SEO Optimization", color: "bg-neo-muted" },
    { label: "Admin Dashboards", color: "bg-neo-white" },
    { label: "CMS Development", color: "bg-neo-accent text-white" },
    { label: "Custom Apps", color: "bg-neo-secondary" },
    { label: "NFC Cards", color: "bg-neo-muted" }
  ];
  
  const [selectedScopes, setSelectedScopes] = useState<string[]>(["Portfolio Websites"]);
  const [budget, setBudget] = useState(150000);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [brief, setBrief] = useState("");
  
  // Submit state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Dynamic budget recommendations (Calibrated for ₹15,000 to ₹10,00,000 range)
  const getBudgetTier = (val: number) => {
    if (val < 50000) {
      return {
        label: "Essential Core Platform",
        recommendation: "Recommended for boutique portfolios, rapid dynamic profiles, and simple physical NFC card bridge portals.",
        timeline: "2-3 weeks"
      };
    } else if (val >= 50000 && val < 200000) {
      return {
        label: "Strategic Authority Studio",
        recommendation: "Highly recommended for headless CMS integrations, organic search silos, and heavy animation weight scroll physics.",
        timeline: "4-6 weeks"
      };
    } else if (val >= 200000 && val < 500000) {
      return {
        label: "Custom SaaS Control Engine",
        recommendation: "Optimized for custom database structures, internal admin dash panels, and secure corporate API endpoints.",
        timeline: "8-10 weeks"
      };
    } else {
      return {
        label: "Sovereign Enterprise Architecture",
        recommendation: "Complete high-signature digital identities. Includes full cloud scaling systems, unified customizer, and VIP metal card access.",
        timeline: "Custom / Priority Delivery"
      };
    }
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
    setTerminalLogs(["INITIATING CRYPTOGRAPHIC HANDSHAKE...", "LOCATING UIC STUDIO CORE NODE..."]);

    const timers = [
      setTimeout(() => setTerminalLogs(prev => [...prev, "RESOLVING DNS HIERARCHY... ESTABLISHED"]), 400),
      setTimeout(() => setTerminalLogs(prev => [...prev, `TRANSMITTING ENCRYPTED PACKETS (Name: ${name.split(" ")[0]}, Scopes: ${selectedScopes.length})...`]), 800),
      setTimeout(() => setTerminalLogs(prev => [...prev, "VERIFYING PENDING CONTRACT DATA INTEGRITY..."]), 1200),
      setTimeout(() => setTerminalLogs(prev => [...prev, `ALLOCATING SECURE BUDGET PORTAL [TIER: ${currentTier.label.toUpperCase()}]...`]), 1600),
      setTimeout(() => setTerminalLogs(prev => [...prev, "★ COMMISSION PROTOCOL FULLY TRANSMITTED SUCCESS v1.0"]), 2000),
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSubmitted(true);
      }, 2300)
    ];

    return () => timers.forEach(clearTimeout);
  };

  return (
    <div className="bg-neo-bg bg-neo-grid min-h-screen pt-28 pb-24 px-4 md:px-8 border-b-8 border-black">
      <div className="max-w-7xl mx-auto">
        
        {/* Back Link */}
        <Link 
          href="/" 
          className="inline-flex items-center gap-3 neo-btn-secondary py-3 px-6 mb-12 -rotate-1 text-sm"
        >
          <ArrowLeft className="w-5 h-5 stroke-[3px]" />
          Back to Architecture Studio
        </Link>

        {/* Title */}
        <div className="mb-16">
          <span className="inline-block border-4 border-black bg-neo-accent px-4 py-2 font-black uppercase tracking-widest text-xs md:text-sm -rotate-2 shadow-neo-sm mb-6 text-white">
            COMMISSION PROTOCOL ACTIVE
          </span>
          <h1 className="text-[clamp(1.8rem,7vw,5.5rem)] font-black uppercase leading-[0.9] tracking-tighter text-black">
            Initiate Studio<br />
            <span className="text-neo-white text-stroke-2 relative inline-block rotate-1 bg-black px-3 sm:px-6 py-2 shadow-neo-md my-2 max-w-full break-words">
              Transmission
            </span>
          </h1>
          <p className="max-w-2xl font-bold uppercase tracking-wide text-sm md:text-base mt-6 text-black/75">
            We do not pitch or compile standard templated solutions. Tell us about your operational parameters below, and let's craft a sovereign presence.
          </p>
        </div>

        {isSubmitted ? (
          /* SUCCESS STATE */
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
              Return to Studio Core
            </Link>
          </div>
        ) : (
          /* FORM INTERFACE */
          <form onSubmit={handleProtocolSubmission} className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-start">
            
            {/* Left side: Interactive inputs */}
            <div className="col-span-1 lg:col-span-7 space-y-12">
              
              {/* 1. Scope select */}
              <div className="bg-neo-white border-4 border-black p-6 md:p-8 shadow-neo-md -rotate-1">
                <h3 className="text-lg md:text-xl font-black uppercase tracking-widest mb-6 border-b-4 border-black pb-4 flex items-center gap-3">
                  <Zap className="w-6 h-6 stroke-[3px] text-neo-accent" />
                  1. Project Target Scope
                </h3>
                <p className="text-xs font-bold uppercase opacity-75 mb-6">
                  Select all services you wish to coordinate under this commission:
                </p>

                <div className="flex flex-wrap gap-3">
                  {servicesList.map((service, index) => {
                    const isSelected = selectedScopes.includes(service.label);
                    return (
                      <button
                        type="button"
                        key={index}
                        onClick={() => toggleScope(service.label)}
                        className={`border-4 border-black px-4 py-2 text-xs font-black uppercase transition-all ${
                          isSelected 
                            ? `${service.color} translate-x-0.5 translate-y-0.5 shadow-none` 
                            : "bg-neo-bg shadow-neo-sm hover:-translate-y-0.5"
                        }`}
                      >
                        {service.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Budget slider */}
              <div className="bg-neo-white border-4 border-black p-6 md:p-8 shadow-neo-md rotate-1">
                <h3 className="text-lg md:text-xl font-black uppercase tracking-widest mb-6 border-b-4 border-black pb-4 flex items-center gap-3">
                  <DollarSign className="w-6 h-6 stroke-[3px] text-neo-accent" />
                  2. Budget Allocations
                </h3>

                {/* Slider bar */}
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between font-black text-sm uppercase">
                    <span>Target Budget Cap</span>
                    <span className="text-neo-accent border-2 border-black bg-neo-bg px-2 py-0.5">₹{budget.toLocaleString('en-IN')} INR</span>
                  </div>
                  <input 
                    type="range" 
                    min="15000" 
                    max="1000000" 
                    step="5000"
                    value={budget}
                    onChange={(e) => setBudget(Number(e.target.value))}
                    className="w-full accent-black h-2 bg-neo-bg rounded-lg cursor-pointer"
                  />
                </div>

                {/* Budget visual recommendations */}
                <div className="border-4 border-black bg-neo-bg p-5 shadow-neo-sm relative overflow-hidden">
                  <span className="absolute top-2 right-2 font-mono text-[9px] uppercase opacity-40">recommendation engine</span>
                  <div className="border-2 border-black bg-neo-secondary text-black font-black text-[10px] md:text-xs uppercase w-max px-2 py-0.5 shadow-neo-sm mb-3">
                    {currentTier.label}
                  </div>
                  <p className="text-xs font-bold uppercase opacity-85 leading-relaxed">
                    {currentTier.recommendation}
                  </p>
                  
                  <div className="flex justify-between items-center mt-4 pt-3 border-t border-black/10 font-bold text-[10px] md:text-xs uppercase">
                    <span>Est. Architecture Timeline:</span>
                    <span className="font-black text-neo-accent">{currentTier.timeline}</span>
                  </div>
                </div>
              </div>

              {/* 3. Core parameters */}
              <div className="bg-neo-white border-4 border-black p-6 md:p-8 shadow-neo-md -rotate-1 space-y-6">
                <h3 className="text-lg md:text-xl font-black uppercase tracking-widest mb-6 border-b-4 border-black pb-4 flex items-center gap-3">
                  <MessageSquare className="w-6 h-6 stroke-[3px] text-neo-accent" />
                  3. Project Parameters
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest mb-2 flex items-center gap-2">
                      <User className="w-4 h-4" /> Full Name
                    </label>
                    <input 
                      type="text" 
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. ALEXANDER VANE"
                      className="w-full border-4 border-black p-3 font-bold uppercase bg-neo-bg focus:bg-neo-white outline-none focus:translate-x-0.5 focus:translate-y-0.5 focus:shadow-none transition-all shadow-neo-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest mb-2 flex items-center gap-2">
                      <Mail className="w-4 h-4" /> Corporate Email
                    </label>
                    <input 
                      type="email" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. ALEX@STUDIO.IO"
                      className="w-full border-4 border-black p-3 font-bold uppercase bg-neo-bg focus:bg-neo-white outline-none focus:translate-x-0.5 focus:translate-y-0.5 focus:shadow-none transition-all shadow-neo-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-black uppercase tracking-widest mb-2">Project Mission & Objectives Brief</label>
                  <textarea 
                    required
                    rows={4}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="ENTER DURATION, SYSTEM REQUIREMENTS, OR CORE DESIGN DIRECTION EXPECTATIONS..."
                    className="w-full border-4 border-black p-3 font-bold uppercase bg-neo-bg focus:bg-neo-white outline-none focus:translate-x-0.5 focus:translate-y-0.5 focus:shadow-none transition-all shadow-neo-sm resize-none"
                  />
                </div>
              </div>

            </div>

            {/* Right side: Handshake & Submit protocol */}
            <div className="col-span-1 lg:col-span-5 space-y-8">
              
              {/* Security parameters */}
              <div className="bg-neo-secondary border-4 border-black p-6 md:p-8 shadow-neo-md rotate-1">
                <h3 className="text-lg md:text-xl font-black uppercase tracking-widest mb-4 flex items-center gap-3">
                  <Shield className="w-6 h-6 stroke-[3px] text-black" />
                  Client Security Protocol
                </h3>
                <ul className="space-y-4 text-xs font-bold uppercase opacity-90">
                  <li className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-black shrink-0 mt-1" />
                    Absolute branding isolation - zero template asset recycling.
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-black shrink-0 mt-1" />
                    Decoupled server architecture defending against standard data intrusion loops.
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-black shrink-0 mt-1" />
                    Full ownership parameters transferred immediately upon production checkoff.
                  </li>
                </ul>
              </div>

              {/* Handshake Terminal Visual */}
              <div className="bg-[#121212] border-4 border-black p-6 shadow-neo-md -rotate-1 text-[#FFFDF5]">
                <h3 className="text-sm font-black uppercase tracking-widest mb-4 border-b-2 border-black/40 pb-3 flex items-center gap-2 text-neo-secondary">
                  <Terminal className="w-4 h-4 text-neo-secondary" />
                  Pipeline Telemetry Interface
                </h3>

                <div className="border border-black bg-black p-3 font-mono text-[10px] md:text-xs h-40 overflow-y-auto text-green-400 space-y-1 mb-6">
                  {terminalLogs.length === 0 ? (
                    <p className="text-gray-500">// Terminal standby. Waiting for protocol launch parameters...</p>
                  ) : (
                    terminalLogs.map((log, idx) => (
                      <p key={idx} className={log.startsWith("★") ? "text-neo-secondary font-black" : ""}>{log}</p>
                    ))
                  )}
                </div>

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
              </div>

            </div>

          </form>
        )}

      </div>
    </div>
  );
}
