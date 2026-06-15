import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Radio, Activity } from 'lucide-react';

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState('BOOTING SONIC CORE...');
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const textStages = [
      'BOOTING SONIC CORE...',
      'CONNECTING PACIFIC & ATLANTIC CHANNELS...',
      'SYNCHRONIZING AFROBEATS & REGGAE FREQUENCIES...',
      'ALIGNING TENERIFE NEON VOLTAGE...',
      'READY FOR TRANSMISSION!'
    ];

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsReady(true);
          setLoadingText('SYSTEM ONLINE');
          return 100;
        }
        
        // Random incremental growth
        const next = prev + Math.floor(Math.random() * 8) + 4;
        const currentProgress = Math.min(next, 100);
        
        // Adjust text depending on progress
        const stageIndex = Math.min(Math.floor((currentProgress / 100) * textStages.length), textStages.length - 1);
        setLoadingText(textStages[stageIndex]);
        
        return currentProgress;
      });
    }, 120);

    return () => clearInterval(interval);
  }, []);

  const handleStart = () => {
    // Generate a quick premium synthesized soundscape to initialize Web Audio safely
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        
        // Create an oscillator for futuristic synth sweep
        const osc = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gainNode = ctx.createGain();
        
        osc.type = 'triangle';
        osc2.type = 'sawtooth';
        
        // Root chord note (A2 tone / 110Hz and E3 tone / 164Hz)
        osc.frequency.setValueAtTime(110, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 1.2);
        
        osc2.frequency.setValueAtTime(164, ctx.currentTime);
        osc2.frequency.exponentialRampToValueAtTime(329.6, ctx.currentTime + 1.2);
        
        // Cool filter sweep
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(200, ctx.currentTime);
        filter.frequency.exponentialRampToValueAtTime(2000, ctx.currentTime + 0.8);
        filter.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 1.5);

        gainNode.gain.setValueAtTime(0.01, ctx.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 0.3);
        gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.8);
        
        osc.connect(filter);
        osc2.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(ctx.destination);
        
        osc.start();
        osc2.start();
        osc.stop(ctx.currentTime + 2.0);
        osc2.stop(ctx.currentTime + 2.0);
      }
    } catch (e) {
      console.warn("Web Audio automatic entry sound is ignored by security policies:", e);
    }
    
    onComplete();
  };

  return (
    <div className="fixed inset-0 bg-[#0A0A0A] z-50 flex flex-col items-center justify-center scanlines font-mono select-none px-6">
      {/* Background neon dots */}
      <div className="absolute inset-0 noise-bg pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,0,255,0.06),transparent_70%)] pointer-events-none" />

      <div className="w-full max-w-lg flex flex-col items-center gap-8 relative">
        {/* Holographic Logo Spinner */}
        <div className="relative flex items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
            className="w-28 h-28 rounded-full border-2 border-dashed border-[#FF00FF] flex items-center justify-center box-glow-magenta"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 5, ease: "linear" }}
            className="absolute w-20 h-20 rounded-full border border-dotted border-[#00FFFF] box-glow-cyan"
          />
          <span className="absolute text-2xl font-bold tracking-widest text-white glow-magenta uppercase">
            SV
          </span>
        </div>

        {/* Status terminal readout */}
        <div className="w-full bg-[#121212]/90 border border-white/10 rounded-lg p-5 flex flex-col gap-3 font-mono text-[11px] leading-relaxed relative overflow-hidden shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 text-white/50">
            <span className="flex items-center gap-1.5"><Radio size={12} className="text-[#00FFFF]" /> SISTAH VIBES SYSTEM V.2026</span>
            <span className="animate-pulse flex items-center gap-1"><Activity size={12} className="text-[#FF00FF]" /> LIVE WAVES</span>
          </div>

          <div className="space-y-1 py-1">
            <div className="text-white/40">SYSTEM: ONLINE_LOAD_INIT</div>
            <div className="text-white/40">GEO_LOCATION: [COSTA RICA] &gt;&gt; [TENERIFE, CANARIAS]</div>
            <div className="text-white/40">TARGET_SPECTRUM: [AFROBEATS - REGGAE - AFROHOUSE]</div>
            <div className="text-[#00FFFF]">&gt; {loadingText}</div>
          </div>

          {/* Graphical Equalizer Bars representing loading */}
          <div className="flex justify-between items-end h-8 gap-[3px] border-b border-white/5 pb-1">
            {Array.from({ length: 24 }).map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  height: isReady ? [4, 12, 4] : [4, Math.random() * 28 + 4, 4]
                }}
                transition={{
                  repeat: Infinity,
                  duration: 0.3 + Math.random() * 0.4,
                  ease: "easeInOut"
                }}
                className={`w-full rounded-t-sm ${
                  i % 3 === 0
                    ? 'bg-[#FF00FF]'
                    : i % 3 === 1
                    ? 'bg-[#00FFFF]'
                    : 'bg-[#FFB800]'
                }`}
              />
            ))}
          </div>

          {/* Progress bar container */}
          <div className="w-full flex items-center justify-between font-mono mt-1 text-white/60">
            <span>SIGNAL STRENGTH:</span>
            <span className="text-[#FF00FF] font-bold">{progress}%</span>
          </div>
          <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-gradient-to-r from-[#FF00FF] via-[#00FFFF] to-[#FFB800] h-full transition-all duration-150 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Enter Trigger Button */}
        <AnimatePresence>
          {isReady && (
            <motion.button
              id="enter-btn"
              initial={{ scale: 0.8, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={handleStart}
              className="py-3 px-8 rounded-full bg-gradient-to-r from-[#FF00FF] via-[#00FFFF] to-[#FFB800] text-black font-bold uppercase tracking-widest text-xs cursor-pointer hover:shadow-[0_0_25px_rgba(0,255,255,0.8)] transition-all duration-300 flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Sparkles size={16} /> ENTER VIBES SYSTEM
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      <div className="absolute bottom-6 text-[10px] text-white/30 uppercase tracking-widest">
        COSTA RICA · MILAN · CANARIAS · ROTOTOM SUNSPLASH LINK UP
      </div>
    </div>
  );
}
