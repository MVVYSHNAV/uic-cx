"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, Shield, Zap, Sparkles, Globe, Eye, Code, Cpu } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance Animations
      gsap.from(".about-title", {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "back.out(1.5)",
      });

      // Scroll trigger animations for narrative cards
      gsap.from(".narrative-card", {
        scrollTrigger: {
          trigger: ".narrative-grid",
          start: "top 80%",
        },
        y: 60,
        opacity: 0,
        rotation: 1,
        duration: 0.6,
        stagger: 0.2,
        ease: "power2.out",
        clearProps: "all"
      });

      // Scroll trigger animations for pillars
      gsap.from(".focus-pillar", {
        scrollTrigger: {
          trigger: ".pillars-grid",
          start: "top 80%",
        },
        y: 50,
        opacity: 0,
        rotation: -1,
        duration: 0.6,
        stagger: 0.15,
        ease: "back.out(1.2)",
        clearProps: "all"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="bg-neo-bg bg-neo-grid min-h-screen pt-28 pb-24 px-4 md:px-8 border-b-8 border-black">
      <div className="max-w-7xl mx-auto">
        
        {/* Back Link */}
        <Link 
          href="/" 
          className="inline-flex items-center gap-3 neo-btn-secondary py-3 px-6 mb-12 -rotate-1 text-sm"
        >
          <ArrowLeft className="w-5 h-5 stroke-[3px]" />
          Back to Craft Core
        </Link>

        {/* Hero Title Section */}
        <div className="mb-16 md:mb-24">
          <span className="inline-block border-4 border-black bg-neo-accent px-4 py-2 font-black uppercase tracking-widest text-xs md:text-sm -rotate-2 shadow-neo-sm mb-6">
            ARCHIVAL SYNOPSIS
          </span>
          <h1 className="text-[clamp(2.3rem,8vw,7rem)] font-black uppercase leading-[0.85] tracking-tighter text-black">
            Unique Identity<br />
            <span className="text-neo-white text-stroke-2 relative inline-block rotate-1 bg-black px-6 py-2 shadow-neo-md my-2">
              Creation
            </span>
          </h1>
          <p className="max-w-3xl font-bold uppercase tracking-wide text-sm md:text-base mt-6 text-black/75">
            Unique Identity Creation (UIC) is an elite digital identity architecture craft based in India. We engineer premier platforms, dynamic digital profiles, and physical credentials that represent absolute authority.
          </p>
        </div>

        {/* What is UIC & The Vision */}
        <div className="narrative-grid grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 mb-20 md:mb-32">
          
          {/* What is UIC */}
          <div className="narrative-card col-span-1 lg:col-span-6 border-4 border-black bg-neo-white p-8 md:p-12 shadow-neo-lg -rotate-1 relative overflow-hidden">
            <span className="absolute top-4 right-4 font-mono text-[9px] uppercase opacity-40">Section 01 / Identity</span>
            <div className="border-4 border-black bg-neo-secondary w-14 h-14 flex items-center justify-center shadow-neo-sm rotate-12 mb-6">
              <Code className="w-8 h-8 stroke-[3px]" />
            </div>
            <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tighter mb-4">
              What is UIC?
            </h2>
            <p className="font-bold uppercase tracking-wide text-xs md:text-sm leading-relaxed text-black/85">
              UIC is not a design agency. We are architectural engineers for your brand's digital presence. We specialize in transforming standard templates and boring SaaS modules into high-end, brutalist identity systems that communicate confidence, scale, and luxury. By combining cutting-edge static rendering (Next.js) with physical frequency transceivers (NFC), we offer premium brands in India and worldwide an undeniable physical-to-digital authority stream.
            </p>
          </div>

          {/* The Vision */}
          <div className="narrative-card col-span-1 lg:col-span-6 border-4 border-black bg-neo-muted p-8 md:p-12 shadow-neo-lg rotate-2 relative overflow-hidden">
            <span className="absolute top-4 right-4 font-mono text-[9px] uppercase opacity-40">Section 02 / Vision</span>
            <div className="border-4 border-black bg-neo-accent w-14 h-14 flex items-center justify-center shadow-neo-sm -rotate-12 mb-6">
              <Zap className="w-8 h-8 stroke-[3px] text-white" />
            </div>
            <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tighter mb-4">
              Our Vision
            </h2>
            <p className="font-bold uppercase tracking-wide text-xs md:text-sm leading-relaxed text-black/85">
              We envision a digital landscape where premium brands assert dominance through speed, layout brutality, and structural perfection. Standard layouts dilute authority. We seek to build the sovereign infrastructure for modern curators, luxury builders, and dynamic corporations. In a world of fleeting attention, our vision is to construct monuments of code that stand out, load instantly, and remain memorable.
            </p>
          </div>

        </div>

        {/* Pillars of Focus */}
        <div className="mb-20 md:mb-32">
          <div className="border-b-4 border-black pb-4 mb-12 flex justify-between items-end">
            <h2 className="text-2xl md:text-5xl font-black uppercase tracking-tighter">
              Strategic Pillars
            </h2>
            <span className="font-mono text-xs opacity-50 uppercase tracking-widest hidden md:inline">03 Focus Matrices</span>
          </div>

          <div className="pillars-grid grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Pillar 1 */}
            <div className="focus-pillar border-4 border-black bg-neo-white p-6 md:p-8 shadow-neo-md rotate-1 flex flex-col justify-between">
              <div>
                <div className="border-2 border-black bg-neo-secondary w-10 h-10 flex items-center justify-center shadow-neo-sm rotate-6 mb-6">
                  <Cpu className="w-5 h-5 stroke-[2.5px]" />
                </div>
                <h3 className="text-xl md:text-2xl font-black uppercase tracking-tighter mb-3">
                  Extreme Physics
                </h3>
                <p className="text-xs font-bold uppercase tracking-wide opacity-80 leading-relaxed">
                  Utilizing heavy-inertia scroll physics, custom GSAP pinning animations, and strict fluid grids to deliver editorial-grade visual kinetics.
                </p>
              </div>
              <div className="border-t-2 border-black/10 pt-4 mt-6 text-[10px] font-mono text-black/55 uppercase">
                // PERFORMANCE INDEX: 100/100
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="focus-pillar border-4 border-black bg-neo-accent p-6 md:p-8 shadow-neo-md -rotate-1 flex flex-col justify-between text-white">
              <div>
                <div className="border-2 border-black bg-neo-white w-10 h-10 flex items-center justify-center shadow-neo-sm -rotate-6 mb-6 text-black">
                  <Globe className="w-5 h-5 stroke-[2.5px]" />
                </div>
                <h3 className="text-xl md:text-2xl font-black uppercase tracking-tighter mb-3">
                  Decoupled Scaling
                </h3>
                <p className="text-xs font-bold uppercase tracking-wide opacity-90 leading-relaxed">
                  Decoupling presentation layers through headless content studios and serverless API execution pipelines, ensuring sub-50ms rendering speeds.
                </p>
              </div>
              <div className="border-t-2 border-white/20 pt-4 mt-6 text-[10px] font-mono opacity-70 uppercase">
                // INFRASTRUCTURE: STATIC EDGE
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="focus-pillar border-4 border-black bg-neo-white p-6 md:p-8 shadow-neo-md rotate-2 flex flex-col justify-between">
              <div>
                <div className="border-2 border-black bg-neo-muted w-10 h-10 flex items-center justify-center shadow-neo-sm rotate-12 mb-6">
                  <Shield className="w-5 h-5 stroke-[2.5px]" />
                </div>
                <h3 className="text-xl md:text-2xl font-black uppercase tracking-tighter mb-3">
                  Unified Identity
                </h3>
                <p className="text-xs font-bold uppercase tracking-wide opacity-80 leading-relaxed">
                  Unifying premium physical NTAG213 metallic core badges with dynamic cloud reprogramming modules for real-time offline-to-online conversion.
                </p>
              </div>
              <div className="border-t-2 border-black/10 pt-4 mt-6 text-[10px] font-mono text-black/55 uppercase">
                // BRIDGE MECHANISM: NFC CHIP
              </div>
            </div>

          </div>
        </div>

        {/* Call to Action Section */}
        <div className="border-4 border-black bg-neo-white p-8 md:p-16 shadow-neo-lg text-center relative overflow-hidden -rotate-1">
          <div className="absolute -top-12 -left-12 opacity-5 pointer-events-none">
            <Sparkles className="w-64 h-64 fill-black text-black" />
          </div>
          
          <h2 className="text-2xl md:text-5xl font-black uppercase tracking-tighter leading-none mb-6">
            Ready to Architect<br />
            <span className="text-neo-white text-stroke-2 relative inline-block rotate-1 bg-black px-4 py-1 my-2">
              Your Platform?
            </span>
          </h2>
          <p className="max-w-xl mx-auto font-bold uppercase tracking-wide text-xs md:text-sm opacity-80 mb-8">
            Initiate a secure cryptographic handshake with our engineering core to lock in your design slot.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link href="/contact" className="neo-btn py-4 px-8 text-sm md:text-base flex items-center justify-center gap-3">
              Initiate Commission Protocols
              <ArrowRight className="w-5 h-5 stroke-[3px]" />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
