import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Music, ListMusic, Volume2 } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "Neon Horizon",
    artist: "SynthWave AI",
    duration: "3:45",
    color: "bg-pink-500"
  },
  {
    id: 2,
    title: "Pixelized Dreams",
    artist: "Glitch Mob Boss",
    duration: "4:12",
    color: "bg-cyan-500"
  },
  {
    id: 3,
    title: "Cyber City Rain",
    artist: "Lofi Runner",
    duration: "2:58",
    color: "bg-purple-500"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showQueue, setShowQueue] = useState(false);

  const currentTrack = TRACKS[currentTrackIndex];

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  return (
    <div className="h-full flex flex-col glass-morphism p-8 pointer-events-auto border-2 border-neon-cyan">
      <div className="flex items-center justify-between mb-10 border-b-2 border-neon-cyan/20 pb-4">
        <div className="flex items-center gap-3">
          <Music className="w-5 h-5 text-neon-cyan fracture" />
          <h2 className="text-[10px] font-pixel tracking-widest text-white">AUDIO_DECK.LOG</h2>
        </div>
        <button 
          onClick={() => setShowQueue(!showQueue)}
          className={`p-2 transition-all ${showQueue ? 'bg-neon-cyan text-black' : 'text-neon-cyan hover:bg-neon-cyan/10'}`}
        >
          <ListMusic className="w-6 h-6" />
        </button>
      </div>

      <div className="flex-1 flex flex-col justify-center items-center">
        <AnimatePresence mode="wait">
          {!showQueue ? (
            <motion.div
              key="player"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="w-full space-y-10"
            >
              <div className="relative group mx-auto w-56 h-56 ">
                <div className={`absolute inset-0 blur-3xl opacity-30 transition-opacity ${currentTrack.color}`} />
                <div className="relative w-full h-full bg-black border-4 border-neon-cyan flex items-center justify-center overflow-hidden shadow-[inset_0_0_20px_rgba(0,255,255,0.2)]">
                  <div className={`w-40 h-40 border-2 border-dashed border-neon-cyan/40 animate-spin-slow flex items-center justify-center`}>
                    <div className={`w-16 h-16 ${currentTrack.color} shadow-[0_0_30px_rgba(255,255,255,0.4)] animate-pulse`} />
                  </div>
                  {/* Digital static simulation */}
                  <div className="absolute inset-0 opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none" />
                </div>
              </div>

              <div className="text-center overflow-hidden space-y-4">
                <h3 
                  className="text-lg font-pixel text-white tracking-widest uppercase glitch pb-2"
                  data-text={currentTrack.title}
                >
                  {currentTrack.title}
                </h3>
                <p 
                  className="text-neon-pink text-[8px] font-pixel tracking-[0.4em] uppercase"
                >
                  SOURCE: {currentTrack.artist}
                </p>
              </div>

              <div className="space-y-4 border-t-2 border-neon-cyan/10 pt-6">
                <div className="h-2 bg-neon-cyan/10 overflow-hidden border border-neon-cyan/20">
                  <motion.div 
                    className={`h-full ${currentTrack.color} shadow-[0_0_15px_rgba(0,255,255,0.5)]`}
                    animate={{ width: isPlaying ? '100%' : '35%' }}
                    transition={{ duration: isPlaying ? 225 : 0.5, ease: 'linear' }}
                  />
                </div>
                <div className="flex justify-between text-[8px] font-pixel text-neon-cyan/60 tracking-tighter">
                  <span>PKT_0112</span>
                  <span>LEN_{currentTrack.duration.replace(':', '')}</span>
                </div>
              </div>

              <div className="flex items-center justify-center gap-12 pt-4">
                <button onClick={handlePrev} className="text-neon-cyan hover:text-white transition-colors hover:fracture">
                  <SkipBack className="w-8 h-8 fill-current" />
                </button>
                <button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-16 h-16 bg-neon-cyan text-black flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-[0_0_30px_rgba(0,255,255,0.4)]"
                >
                  {isPlaying ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current translate-x-0.5" />}
                </button>
                <button onClick={handleNext} className="text-neon-cyan hover:text-white transition-colors hover:fracture">
                  <SkipForward className="w-8 h-8 fill-current" />
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="queue"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="w-full h-full pt-4 overflow-y-auto max-h-[400px] scrollbar-hide"
            >
              <div className="space-y-3">
                {TRACKS.map((track, idx) => (
                  <button
                    key={track.id}
                    onClick={() => {
                      setCurrentTrackIndex(idx);
                      setShowQueue(false);
                      setIsPlaying(true);
                    }}
                    className={`w-full flex items-center gap-6 p-5 transition-all border-2 ${
                      idx === currentTrackIndex 
                        ? 'bg-neon-cyan/20 border-neon-cyan text-white' 
                        : 'border-transparent text-neon-cyan/40 hover:bg-neon-cyan/5 hover:border-neon-cyan/10'
                    }`}
                  >
                    <div className={`w-12 h-12 ${track.color} opacity-40 flex-shrink-0 flex items-center justify-center`}>
                      <Music className="w-6 h-6 text-black" />
                    </div>
                    <div className="flex-1 text-left space-y-1">
                      <div className="font-pixel text-[10px] truncate uppercase text-white">{track.title}</div>
                      <div className="text-[7px] font-pixel text-neon-pink opacity-80 uppercase">BY_{track.artist}</div>
                    </div>
                    <div className="text-[7px] font-pixel opacity-40 flex-shrink-0">T_{track.duration.replace(':', '')}</div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-10 flex items-center gap-6 py-6 border-t font-pixel text-[8px] text-neon-cyan/50 border-neon-cyan/20">
        <span>VOL_LVL</span>
        <div className="flex-1 h-3 bg-neon-cyan/10 border border-neon-cyan/20 relative">
          <div className="w-2/3 h-full bg-neon-cyan" />
          <div className="absolute top-0 right-0 h-full w-1 bg-neon-cyan animate-pulse" />
        </div>
      </div>
    </div>
  );
}
