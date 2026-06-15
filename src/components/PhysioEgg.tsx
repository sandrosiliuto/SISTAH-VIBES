import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { HeartPulse, Activity, Zap, ShieldAlert } from 'lucide-react';
import { TranslationDict } from '../types';

interface PhysioEggProps {
  t: TranslationDict['physio'];
}

export default function PhysioEgg({ t }: PhysioEggProps) {
  const [pulseRate, setPulseRate] = useState(120); // BPM pulse speed matches bass frequency
  const [beating, setBeating] = useState(true);
  const [clicks, setClicks] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setBeating(prev => !prev);
    }, (60 / pulseRate) * 1000 * 0.5); // Beat according to BPM

    return () => clearInterval(interval);
  }, [pulseRate]);

  const handlePulseBoost = () => {
    // Increase pulse on hover or click
    setClicks(prev => prev + 1);
    setPulseRate(prev => {
      if (prev >= 170) return 90; // reset
      return prev + 15;
    });

    // Synthesize blood pulsing node
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.setValueAtTime(55, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.32);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.35);
      }
    } catch {}
  };

  return (
    <div className="w-full glass neon-border-cyan rounded-3xl p-6 relative overflow-hidden shadow-xl">
      {/* Circuit board and grid mesh accents */}
      <div className="absolute inset-0 circuit-grid opacity-20 pointer-events-none" />
      <div className="absolute top-0 right-0 w-48 h-48 bg-[#00FFFF]/5 blur-3xl pointer-events-none" />

      {/* Title block with heart beating emblem */}
      <div className="flex items-center gap-3 mb-6 relative z-10 font-mono">
        <div className="p-3 rounded-xl bg-[#00FFFF]/10 border border-[#00FFFF]/30 hover:scale-105 transition-transform">
          <HeartPulse 
            size={24} 
            className={`text-[#00FFFF] transition-transform duration-200 ${
              beating ? 'scale-125' : 'scale-90'
            }`} 
          />
        </div>
        <div>
          <h3 className="text-xl font-bold uppercase tracking-tight text-white font-sans">
            {t.title}
          </h3>
          <span className="text-[9px] text-[#00FFFF] tracking-widest font-bold uppercase flex items-center gap-1">
            <Activity size={10} className="animate-pulse" /> SALUD INTEGRATIVO Y BIENESTAR
          </span>
        </div>
      </div>

      {/* Main split display */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center relative z-10">
        
        {/* Anatomy wireframe and medical signal */}
        <div className="col-span-1 md:col-span-4 flex flex-col items-center justify-center glass p-4 rounded-xl relative overflow-hidden">
          {/* Heart rate monitor scope */}
          <div className="w-full flex items-center justify-between text-[9px] font-mono text-white/40 mb-3 border-b border-white/5 pb-2 uppercase">
            <span>ANATOMY FREQUENCY:</span>
            <span className="text-[#00FFFF]">{pulseRate} BPM PULSE</span>
          </div>

          <div className="relative w-36 h-36 flex items-center justify-center">
            {/* Pulsing ring aura */}
            <motion.div
              animate={{ 
                scale: beating ? [1, 1.3, 1] : 1, 
                opacity: beating ? [0.6, 0, 0.6] : 0.4 
              }}
              transition={{ duration: 0.8, ease: "easeInOut", repeat: Infinity }}
              className="absolute inset-0 rounded-full border border-[#00FFFF]/30"
            />
            <motion.div
              animate={{ 
                scale: beating ? [1, 1.15, 1] : 1 
              }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="w-24 h-24 rounded-full bg-[#111111]/90 border border-[#00FFFF]/40 flex items-center justify-center flex-col shadow-inner cursor-pointer"
              onClick={handlePulseBoost}
            >
              <Zap size={24} className="text-[#00FFFF] animate-pulse" />
              <span className="text-[8px] font-mono text-[#00FFFF] font-bold mt-1.5 uppercase">
                PULSAR
              </span>
            </motion.div>
          </div>

          <div className="mt-4 text-center font-mono">
            <span className="text-[9px] text-white/50 uppercase leading-normal">
              Haz clic sobre el núcleo para acelerar el ritmo cardíaco de las vibraciones.
            </span>
          </div>
        </div>

        {/* Bio information column */}
        <div className="col-span-1 md:col-span-8 flex flex-col justify-between h-full gap-4">
          <div className="space-y-3">
            <p className="text-xs text-white/70 italic leading-relaxed font-mono relative pl-4 border-l-2 border-[#00FFFF]/40">
              {t.quote}
            </p>
            <p className="text-xs text-white/50 leading-relaxed font-mono">
              Además de sus giras mundiales y de albergar cientos de miles de voces en festivales como el Rototom Sunsplash, Karla León mantiene viva su profesión clínica de fisioterapeuta diplomada en Tenerife. Integra la kinesiología corporal y la ciencia médica para tratar la salud integral del aparato locomotor humano.
            </p>
          </div>

          {/* Interactive stats and anatomical pulse banner */}
          <div className="pt-4 border-t border-white/5 flex flex-wrap gap-4 items-center justify-between">
            <div className="flex gap-4 font-mono">
              <div className="text-left">
                <div className="text-[10px] text-white/40 uppercase">Especialidad</div>
                <div className="text-xs font-bold text-white uppercase">Soma & Movimiento</div>
              </div>
              <div className="text-left">
                <div className="text-[10px] text-white/40 uppercase">Vinculación</div>
                <div className="text-xs font-bold text-white uppercase">Cuerpo / Ritmo</div>
              </div>
            </div>

            <button
              onClick={handlePulseBoost}
              className="py-1.5 px-4 rounded border border-[#00FFFF]/40 hover:border-[#00FFFF] bg-[#00FFFF]/5 font-mono text-[10px] text-[#00FFFF] font-bold uppercase tracking-widest cursor-pointer hover:bg-[#00FFFF]/10 transition-all duration-300 flex items-center gap-1.5"
            >
              <Activity size={10} className="animate-spin" /> {t.cta}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
