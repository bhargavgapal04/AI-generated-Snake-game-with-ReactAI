import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Terminal, Cpu, Zap } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen w-full flex flex-col p-4 md:p-8 lg:p-12 overflow-x-hidden relative crt-pulse cursor-crosshair">
      {/* Global Overlays */}
      <div className="scanline" />
      <div className="noise-overlay" />
      <div className="fixed inset-0 pointer-events-none border-[12px] border-neon-cyan/10 z-50 mix-blend-screen" />

      {/* Header */}
      <header className="flex flex-col md:flex-row items-center justify-between mb-8 md:mb-12 gap-6 relative z-10">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 bg-neon-cyan flex items-center justify-center shadow-[0_0_30px_#00ffff] fracture">
            <Zap className="w-10 h-10 text-black fill-current" />
          </div>
          <div>
            <h1 
              className="text-4xl md:text-6xl font-pixel uppercase tracking-tighter leading-none text-neon-cyan glitch"
              data-text="SNAK_OS_V1"
            >
              SNAK_OS_V1
            </h1>
            <p 
              className="text-[8px] md:text-[10px] font-pixel text-neon-pink mt-3 tracking-widest opacity-80"
            >
              KERNEL_ACCESS: GRANTED // FREQ: 44.1kHz
            </p>
          </div>
        </div>

        <div className="flex flex-col items-end gap-1 font-pixel text-[8px] text-neon-cyan/50 h-full justify-center hidden md:flex">
          <div className="flex items-center gap-2">
            <Terminal className="w-3 h-3" />
            <span>ERR_LOG: 0x00</span>
          </div>
          <div className="flex items-center gap-2">
            <Cpu className="w-3 h-3" />
            <span>MEM: 0x01_STABLE</span>
          </div>
          <div className="w-full h-1 bg-neon-cyan/20 mt-1">
            <div className="w-2/3 h-full bg-neon-cyan animate-pulse" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-7xl mx-auto w-full">
        {/* Game Area */}
        <section className="lg:col-span-7 xl:col-span-8 flex items-center justify-center relative">
          <div className="absolute top-0 left-0 w-full h-full bg-neon-cyan/5 blur-[150px] rounded-full pointer-events-none" />
          <div className="relative z-10 w-full">
            <SnakeGame />
          </div>
        </section>

        {/* Music Player Area */}
        <aside className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-8">
          <MusicPlayer />
        </aside>
      </main>

      {/* Footer Decoration */}
      <footer className="mt-12 md:mt-24 pt-8 border-t-2 border-neon-cyan/20 flex flex-col md:flex-row justify-between items-center gap-4 relative z-10">
        <div className="text-[8px] font-pixel text-zinc-600 uppercase tracking-widest leading-relaxed">
          {`> [REDACTED]_PROTOCOL_ACTIVE // SESSION_ID: ${Math.random().toString(16).slice(2, 10).toUpperCase()}`}
        </div>
        <div className="flex gap-6">
          {['TERMINATE', 'REBOOT', 'BYPASS', 'OVERRIDE'].map(item => (
            <span key={item} className="text-[8px] font-pixel text-neon-pink hover:text-neon-cyan cursor-pointer transition-all hover:fracture">
              {item}
            </span>
          ))}
        </div>
      </footer>
    </div>
  );
}
