"use client";
import Link from "next/link";

function Navbar() {
  const links = ["IUPC", "CTF", "HACKATHON", "GALLERY", "CHECK STATUS", "FAQ"];
  
  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl z-50 px-8 py-4 flex items-center justify-between bg-[#061426]/75 backdrop-blur-xl border border-cyan-500/10 rounded-full shadow-glow-cyan">
      {/* Brand Terminal Node */}
      <div className="flex items-center gap-2.5">
        <div className="w-2 h-2 rounded-full bg-accent-green animate-ping" />
        <span className="font-bold tracking-widest text-sm text-white font-mono">
          BUP <span className="text-accent-cyan">_</span> CSE <span className="text-accent-cyan">.</span> CARNIVAL
        </span>
      </div>

      {/* Center Utilities */}
      <div className="hidden lg:flex items-center gap-8 font-mono text-[12px] tracking-widest text-text-muted">
        {links.map((link) => (
          <Link key={link} href={`/${link.toLowerCase().replace(" ", "-")}`} className="hover:text-accent-cyan transition-colors duration-200">
            {link}
          </Link>
        ))}
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-md bg-black/40 border border-white/5 font-mono text-[10px] text-text-muted">
          <span>Notification</span>
          <span className="w-4 h-4 rounded-full bg-accent-cyan text-black font-bold flex items-center justify-center text-[9px]">3</span>
        </div>
        
        <button className="bg-accent-yellow text-black font-black px-6 py-2 rounded-full text-[11px] tracking-wider shadow-glow-yellow hover:bg-white hover:scale-105 transition-all duration-300">
          REGISTER →
        </button>
      </div>
    </nav>
  );
}

export default Navbar;