"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowRight, Star, Play, Pause, Zap } from "lucide-react";
import { heroData } from "@/data/cms";

export default function HeroSection() {
  const container = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [videoPaused, setVideoPaused] = useState(false);

  const data = heroData;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-title-line", {
        y: 120, opacity: 0, rotationX: 40,
        transformOrigin: "bottom center", duration: 1, stagger: 0.15,
      });

      tl.from(".hero-subtitle", {
        x: -100, opacity: 0, rotation: -4, duration: 0.8,
      }, "-=0.4");

      tl.from(".hero-badge-item", {
        scale: 0, opacity: 0, rotation: -20,
        duration: 0.5, stagger: 0.1, ease: "back.out(2)",
      }, "-=0.3");

      tl.from(".hero-cta", {
        y: 40, opacity: 0, duration: 0.6, stagger: 0.12,
      }, "-=0.3");

      tl.from(".hero-float-badge", {
        scale: 0, rotation: -90, duration: 0.7, ease: "back.out(1.7)",
      }, "-=0.4");

      gsap.to(".hero-float-badge", {
        y: -15, rotation: "+=5", duration: 2.5,
        yoyo: true, repeat: -1, ease: "sine.inOut",
      });

      gsap.to(".hero-orb", {
        y: -20, x: 10, duration: 3,
        yoyo: true, repeat: -1, ease: "sine.inOut",
      });
    }, container);
    return () => ctx.revert();
  }, []);

  const toggleVideo = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setVideoPaused(false);
    } else {
      videoRef.current.pause();
      setVideoPaused(true);
    }
  };

  return (
    <section
      ref={container}
      className="relative min-h-[100dvh] flex flex-col justify-center overflow-hidden border-b-8 border-black"
      style={{ perspective: "1200px" }}
    >
      {/* LAYER 1: Full-Bleed 3D Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover scale-110"
          autoPlay muted loop playsInline
          onCanPlayThrough={() => setVideoLoaded(true)}
        >
          <source src="https://videos.pexels.com/video-files/3129671/3129671-uhd_2560_1440_30fps.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFFDF5]/85 via-[#FFFDF5]/60 to-[#FFFDF5]/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FFFDF5]/80 via-transparent to-[#FFFDF5]/70" />
        <div className="absolute inset-0 bg-neo-grid opacity-25 mix-blend-multiply pointer-events-none" />
      </div>

      {!videoLoaded && (
        <div className="absolute inset-0 z-[1] bg-neo-bg bg-neo-grid flex items-center justify-center transition-opacity duration-700">
          <div className="border-4 border-black bg-neo-secondary px-6 py-3 shadow-neo-sm animate-pulse font-black text-xs uppercase tracking-widest">
            Initializing Craft Engine...
          </div>
        </div>
      )}

      {/* LAYER 2: Floating Decorative Elements */}
      <div className="hero-float-badge absolute top-24 right-8 md:right-24 z-20 hidden md:block">
        <div className="border-4 border-black bg-neo-secondary p-4 shadow-neo-lg rotate-12">
          <Star className="w-12 h-12 fill-black stroke-[3px]" />
        </div>
      </div>
      <div className="hero-orb absolute bottom-32 left-8 md:left-20 z-20 hidden lg:block">
        <div className="border-4 border-black bg-neo-accent w-16 h-16 flex items-center justify-center shadow-neo-md -rotate-6">
          <Zap className="w-8 h-8 fill-white stroke-[3px] text-white" />
        </div>
      </div>

      {/* LAYER 3: Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 md:px-8 py-16 md:py-24" style={{ transformStyle: "preserve-3d" }}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">

          {/* Left Column */}
          <div className="col-span-1 lg:col-span-7">
            <div className="inline-block border-4 border-black bg-neo-muted/90 backdrop-blur-sm px-4 py-2 mb-6 md:mb-8 hero-title-line -rotate-2 shadow-neo-sm" style={{ transform: "translateZ(30px)" }}>
              <span className="font-black uppercase tracking-widest text-xs md:text-sm">{data.badge}</span>
            </div>

            <h1 className="text-[clamp(2.5rem,9vw,7.5rem)] leading-[0.82] font-black tracking-tighter uppercase text-black">
              {data.titleLines.map((line, i) => (
                <span
                  key={i}
                  className={`block hero-title-line ${line === data.highlightWord ? "text-neo-white text-stroke-2 relative inline-block rotate-1 my-2 md:my-3 bg-neo-accent border-4 border-black px-3 md:px-5 shadow-neo-lg" : i > 0 ? "mt-1 md:mt-2" : ""}`}
                  style={{ transform: `translateZ(${40 + i * 15}px)` }}
                >
                  {line}
                </span>
              ))}
            </h1>

            <div className="hero-subtitle max-w-xl mt-8 md:mt-12" style={{ transform: "translateZ(20px)" }}>
              <div className="border-4 border-black bg-neo-white/85 backdrop-blur-md p-5 md:p-6 shadow-neo-md -rotate-1">
                <p className="font-bold uppercase tracking-widest text-sm md:text-base leading-relaxed text-black">
                  {data.subtitle}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 md:gap-6 mt-8" style={{ transform: "translateZ(25px)" }}>
              <Link href={data.ctaPrimary.url} className="hero-cta neo-btn flex items-center justify-center gap-3 group text-sm md:text-base w-full sm:w-auto">
                {data.ctaPrimary.label}
                <ArrowRight className="w-5 h-5 stroke-[4px] group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href={data.ctaSecondary.url} className="hero-cta neo-btn-secondary flex items-center justify-center gap-3 text-sm md:text-base w-full sm:w-auto">
                {data.ctaSecondary.label}
              </Link>
            </div>

            <div className="flex flex-wrap gap-3 md:gap-4 mt-8 md:mt-10">
              {data.trustBadges.map((badge, i) => (
                <div key={i} className={`hero-badge-item border-2 border-black bg-neo-bg/80 backdrop-blur-sm px-3 py-2 font-black text-[10px] md:text-xs uppercase tracking-widest shadow-neo-sm ${i % 3 === 0 ? "rotate-1" : i % 3 === 1 ? "-rotate-1" : "rotate-2"}`}>
                  {badge}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column — Video Control Card */}
          <div className="col-span-1 lg:col-span-5 hero-title-line hidden lg:block">
            <div className="relative border-4 border-black bg-black/30 backdrop-blur-lg shadow-neo-lg rotate-2 hover:rotate-0 transition-all duration-500 overflow-hidden group" style={{ transform: "translateZ(60px)" }}>
              <div className="aspect-[4/3] relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-neo-accent/20 via-transparent to-neo-muted/20 z-10 pointer-events-none" />
                <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
                  <div className="w-full h-[2px] bg-neo-secondary/50 absolute animate-scan-line" />
                </div>
                <div className="absolute inset-0 bg-black/60 z-10 flex flex-col justify-between p-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="block font-mono text-[9px] text-neo-secondary/80 uppercase tracking-widest mb-1">UIC Craft Engine / v2.0</span>
                      <span className="block font-black text-xs uppercase tracking-widest text-white/50">System Status: Active</span>
                    </div>
                    <div className="flex gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-neo-accent border border-black animate-pulse" />
                      <span className="w-2.5 h-2.5 rounded-full bg-neo-secondary border border-black" />
                      <span className="w-2.5 h-2.5 rounded-full bg-neo-muted border border-black" />
                    </div>
                  </div>
                  <div className="text-center my-auto">
                    <span className="block font-black text-5xl xl:text-7xl tracking-tighter text-white/10 uppercase select-none">{data.badge.split(" — ")[0].replace("Digital Identity ", "")}</span>
                    <span className="block font-bold text-[10px] uppercase tracking-[0.3em] text-white/30 mt-2">Unique Identity Creation</span>
                  </div>
                  <div className="flex items-end justify-between">
                    <div>
                      <span className="block font-black text-[9px] uppercase tracking-widest text-white/40">Showreel / {data.videoYear}</span>
                      <span className="block font-black text-sm md:text-base uppercase tracking-tight text-white mt-0.5">{data.videoLabel}</span>
                    </div>
                    <button onClick={toggleVideo} className="border-4 border-black bg-neo-secondary w-11 h-11 flex items-center justify-center shadow-neo-sm hover:-translate-y-1 active:translate-y-1 active:shadow-none transition-all shrink-0" aria-label={videoPaused ? "Play video" : "Pause video"}>
                      {videoPaused ? <Play className="w-4 h-4 fill-black stroke-[3px]" /> : <Pause className="w-4 h-4 stroke-[3px]" />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-4 border-2 border-black bg-neo-white/80 backdrop-blur-sm px-4 py-2 shadow-neo-sm -rotate-1 inline-block">
              <span className="font-bold text-[10px] md:text-xs uppercase tracking-widest text-black/70">★ Crafting premium identities since Day One</span>
            </div>
          </div>

        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#FFFDF5] to-transparent z-[5] pointer-events-none" />
    </section>
  );
}
