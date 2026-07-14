"use client";
import * as React from "react";

export default function TerminalDashboardBar() {
  const [timeLeft, setTimeLeft] = React.useState({ hours: 0, minutes: 0, seconds: 0 });

  const dataset = [
    { label: "Live Participants", value: "3" },
    { label: "Active Events", value: "3" },
    { label: "Execution Days", value: "2" },
    { label: "Universities Registered", value: "2" },
  ];

  React.useEffect(() => {
    const targetDate = new Date("2026-08-10T00:00:00").getTime();

    const calculateTime = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const totalHours = Math.floor(difference / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ hours: totalHours, minutes, seconds });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatNum = (num: number) => String(num).padStart(2, "0");

  return (
    <div className="max-w-6xl mx-auto border-2 border-cyan-500/30 bg-gradient-to-br from-amber-950/40 via-amber-900/15 to-black/80 rounded-xl overflow-hidden backdrop-blur-md shadow-[0_0_30px_rgba(245,158,11,0.08)] font-mono">
      
      {/* Mini Terminal Sub-bar - Enhanced visibility */}
      <div className="flex items-center justify-between px-6 py-3 bg-cyan-950/60 border-b-2 border-cyan-500/20 text-xs text-amber-400 font-bold">
        <span className="tracking-wider flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
          SYSTEM_METRICS_AND_COUNTDOWN.SH
        </span>
        <span className="text-zinc-400 font-black tracking-wide">STATUS: METRICS_LIVE</span>
      </div>

      {/* Main Grid Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y-2 lg:divide-y-0 lg:divide-x-2 divide-amber-500/20 items-center">
        
        {/* Left Side: Stats Dataset (Enlarged numerals and cleaner label heights) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:col-span-7 h-full">
          {dataset.map((data, index) => (
            <div 
              key={index} 
              className="p-6 text-center space-y-2 border-amber-500/10 [&:not(:last-child)]:border-r-2 max-sm:[&:nth-child(2n)]:border-r-0"
            >
              <div className="text-5xl font-black text-amber-400 tracking-tighter drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
                {data.value}
              </div>
              <div className="text-[12px] font-bold uppercase tracking-widest text-zinc-300 leading-snug min-h-[32px] flex items-center justify-center">
                {data.label}
              </div>
            </div>
          ))}
        </div>

        {/* Right Side: Countdown Timer (Bold massive digit slots with high contrast) */}
        <div className="p-6 flex flex-col sm:flex-row items-center justify-between gap-6 lg:col-span-5 bg-black/40 h-full w-full">
          <div className="text-center sm:text-left space-y-0.5">
            <div className="text-xs text-amber-400 font-black uppercase tracking-wider">T-MINUS EXECUTION</div>
            <div className="text-[13px] font-semibold text-zinc-400">Hours until pipeline freeze</div>
          </div>

          {/* Time Blocks - Drastically scaled up sizes */}
          <div className="flex items-center gap-3">
            <div className="flex flex-col items-center">
              <span className="text-4xl md:text-5xl font-black text-white tracking-tighter bg-amber-500/20 px-3.5 py-2 rounded-lg border-2 border-amber-500/40 shadow-md">
                {formatNum(timeLeft.hours)}
              </span>
              <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest mt-1.5">Hours</span>
            </div>

            <span className="text-3xl font-black text-amber-500 animate-pulse -translate-y-3">:</span>

            <div className="flex flex-col items-center">
              <span className="text-4xl md:text-5xl font-black text-zinc-100 tracking-tighter bg-zinc-900/90 px-3.5 py-2 rounded-lg border-2 border-zinc-700/50 shadow-md">
                {formatNum(timeLeft.minutes)}
              </span>
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mt-1.5">Mins</span>
            </div>

            {/* <span className="text-3xl font-black text-amber-500/40 -translate-y-3">:</span> */}

            {/* <div className="flex flex-col items-center">
              <span className="text-4xl md:text-5xl font-black text-zinc-300 tracking-tighter bg-zinc-900/90 px-3.5 py-2 rounded-lg border-2 border-zinc-700/50 shadow-md">
                // {formatNum(timeLeft.seconds)}
              </span>
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mt-1.5">Secs</span>
            </div> */}
          </div>
        </div>

      </div>
    </div>
  );
}