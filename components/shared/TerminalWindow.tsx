import React from 'react';

export function TerminalWindow({ children, title }: { children: React.ReactNode; title: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-[var(--bg-card)] overflow-hidden shadow-2xl">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-black/20">
      
        <span className="text-xs text-white/40 ml-2 font-mono">{title}</span>
      </div>
      <div className="p-6">
        {children}
      </div>
    </div>
  );
}