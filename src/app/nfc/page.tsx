"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Shield, Zap, Sparkles, Smartphone, Eye, Settings } from "lucide-react";

export default function NfcShowcasePage() {
  const [cardColor, setCardColor] = useState<"black" | "silver" | "purple">("black");
  const [userName, setUserName] = useState("ALEXANDER VANE");
  const [userTitle, setUserTitle] = useState("CHIEF DESIGN ARCHITECT");
  const [isFlipped, setIsFlipped] = useState(false);

  const colors = {
    black: {
      bg: "bg-[#121212]",
      text: "text-[#FFFDF5]",
      border: "border-black",
      label: "Matte Void Black",
      badgeBg: "bg-neo-accent",
      desc: "Architectural grade brushed stainless steel with laser-etched precision detailing.",
    },
    silver: {
      bg: "bg-[#E5E7EB]",
      text: "text-black",
      border: "border-black",
      label: "Brushed Chrome",
      badgeBg: "bg-neo-secondary",
      desc: "Pure raw-finish aluminum card showcasing the mechanical beauty of raw metal.",
    },
    purple: {
      bg: "bg-neo-muted",
      text: "text-black",
      border: "border-black",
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
          href="/" 
          className="inline-flex items-center gap-3 neo-btn-secondary py-3 px-6 mb-12 -rotate-1 text-sm"
        >
          <ArrowLeft className="w-5 h-5 stroke-[3px]" />
          Back to Architecture Studio
        </Link>

        {/* Hero Title */}
        <div className="mb-16">
          <span className="inline-block border-4 border-black bg-neo-accent px-4 py-2 font-black uppercase tracking-widest text-xs md:text-sm -rotate-2 shadow-neo-sm mb-6">
            Smart Identity Experience
          </span>
          <h1 className="text-[clamp(2.5rem,8vw,7rem)] font-black uppercase leading-[0.85] tracking-tighter text-black">
            NFC Physical<br />
            <span className="text-neo-white text-stroke-2 relative inline-block rotate-1 bg-black px-6 py-2 shadow-neo-md my-2">
              Identity Card
            </span>
          </h1>
          <p className="max-w-2xl font-bold uppercase tracking-wide text-sm md:text-base mt-6 text-black/75">
            We bridge physical luxury and raw digital speed. A tactile bespoke metal card that instantly transmits your digital core to any modern receiver.
          </p>
        </div>

        {/* Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-start">
          
          {/* Left Column: Interactive Customizer */}
          <div className="col-span-1 lg:col-span-7 flex flex-col items-center">
            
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
                <div className={`absolute inset-0 backface-hidden rounded-2xl border-8 border-black p-6 md:p-8 flex flex-col justify-between shadow-neo-lg select-none ${colors[cardColor].bg} ${colors[cardColor].text}`}>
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
                <div className={`absolute inset-0 backface-hidden rotate-y-180 rounded-2xl border-8 border-black p-6 md:p-8 flex flex-col justify-between shadow-neo-lg select-none ${colors[cardColor].bg} ${colors[cardColor].text}`}>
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
                      CUSTOM LASER ENGRAVED BY UIC STUDIOS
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

          {/* Right Column: Spec Sheet & Order details */}
          <div className="col-span-1 lg:col-span-5 space-y-8">
            
            {/* Color Switcher */}
            <div className="neo-card p-6 md:p-8 bg-neo-white rotate-1">
              <h3 className="text-lg md:text-xl font-black uppercase tracking-widest mb-4">
                1. Select Core Materials
              </h3>
              <p className="text-sm font-bold uppercase opacity-75 mb-6">
                {colors[cardColor].desc}
              </p>

              <div className="flex flex-col gap-3">
                {(Object.keys(colors) as Array<keyof typeof colors>).map((key) => (
                  <button
                    key={key}
                    onClick={() => setCardColor(key)}
                    className={`w-full flex items-center justify-between border-4 border-black p-4 font-black uppercase transition-all ${
                      cardColor === key 
                        ? `${colors[key].badgeBg} translate-x-1 translate-y-1 shadow-none` 
                        : "bg-neo-bg hover:-translate-y-0.5 shadow-neo-sm active:translate-x-[2px] active:translate-y-[2px]"
                    }`}
                  >
                    <span>{colors[key].label}</span>
                    <span className={`w-6 h-6 border-2 border-black rounded-full ${colors[key].bg}`} />
                  </button>
                ))}
              </div>
            </div>

            {/* Spec Table */}
            <div className="neo-card p-6 md:p-8 bg-neo-secondary -rotate-1">
              <h3 className="text-lg md:text-xl font-black uppercase tracking-widest mb-6">
                2. Technical Architecture
              </h3>

              <div className="space-y-4">
                <div className="flex items-center gap-4 border-b-2 border-black pb-3">
                  <Smartphone className="w-6 h-6 shrink-0 stroke-[3px]" />
                  <div>
                    <h4 className="font-black text-sm uppercase">NTAG213 High Frequency</h4>
                    <p className="text-xs font-bold uppercase opacity-80">Instant transmission, 13.56 MHz, 144 bytes storage</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 border-b-2 border-black pb-3">
                  <Shield className="w-6 h-6 shrink-0 stroke-[3px]" />
                  <div>
                    <h4 className="font-black text-sm uppercase">AES-128 Encryption</h4>
                    <p className="text-xs font-bold uppercase opacity-80">Secured cryptographic token verification option</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Zap className="w-6 h-6 shrink-0 stroke-[3px]" />
                  <div>
                    <h4 className="font-black text-sm uppercase">Dynamic Porting</h4>
                    <p className="text-xs font-bold uppercase opacity-80">Reprogram target destination via cloud instantly</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Final Commission Action */}
            <button className="w-full neo-btn py-6 md:py-8 text-lg md:text-2xl flex items-center justify-center gap-4 group rotate-1">
              Initiate Commission
              <ArrowRight className="w-6 h-6 md:w-8 md:h-8 stroke-[4px] group-hover:translate-x-2 transition-transform" />
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}
