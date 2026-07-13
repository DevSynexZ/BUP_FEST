

"use client";
import { motion } from "framer-motion";

function TerminalHero() {
  return (
    <section className="relative w-full max-w-5xl mx-auto border border-blue-500/30 bg-gradient-to-br from-amber-950/40 via-amber-900/20 to-black/60 rounded-xl overflow-hidden backdrop-blur-md shadow-[0_0_30px_rgba(245,158,11,0.1)]">
      {/* OS Header Panel - Un-commented and adjusted for the new amber theme */}
      <div className="flex items-center justify-between px-5 py-1 bg-cyan-950/60 border-b border-amber-500/10 font-mono text-[11px] text-amber-200/60">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-500/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
        </div>
        <span className="font-medium tracking-wide">bup@cse-carnival:~</span>
        <span className="text-[10px] text-amber-400/40 font-semibold">v2.0.0-stable</span>
      </div>

      {/* Panel Terminal Execution Content - Shifted to a landscape grid layout */}
      <div className="p-6 md:p-6 font-mono grid grid-cols-1 md:grid-cols-3 items-center gap-6 md:gap-8">
        
        {/* Left Column: Department Sub-heading & Version Badge */}
        <div className="flex flex-col justify-center items-center md:items-start space-y-3 text-center md:text-left md:border-r md:border-amber-500/10 md:pr-6 h-full">
          <p className="text-amber-400 text-[11px] tracking-wider font-semibold uppercase leading-relaxed max-w-[220px]">
             Bangladesh University of Professionals
             <span className="block text-[10px] text-amber-200/50 mt-0.5">Dept. of CSE</span>
          </p>
          <div className="inline-block bg-gradient-to-r from-amber-400 to-amber-500 text-black font-black px-4 py-0.5 text-lg rounded shadow-md transform -rotate-1">
            2.0
          </div>
        </div>

        {/* Center Column: Core Branding (Tighter typography to keep it wide/short) */}
        <div className="space-y-1 text-center md:col-span-1">
          <h1 className="text-3xl md:text-4xl font-black tracking-tighter text-white leading-none uppercase">
            BUP CSE
          </h1>
          <span className="block text-2xl md:text-3xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-200 to-amber-400 leading-none">
            TECH CARNIVAL
          </span>
        </div>

        {/* Right Column: Motto/Tagline */}
        <div className="flex items-center justify-center md:justify-start md:pl-6 md:border-l md:border-amber-500/10 h-full">
          <p className="text-center md:text-left text-xs md:text-sm text-amber-100/70 tracking-wide max-w-[240px] leading-relaxed">
            Three tracks. One weekend. <br />
            <span className="text-amber-400 font-bold bg-amber-400/10 px-1.5 py-0.5 rounded inline-block mt-1">
              Compile your ambition.
            </span>
          </p>
        </div>

      </div>
    </section>
  );
}

export default TerminalHero;