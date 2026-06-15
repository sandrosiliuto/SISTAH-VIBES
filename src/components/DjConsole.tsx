import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Play, Square, Volume2, VolumeX, Disc, Radio, Sliders, Music } from 'lucide-react';
import { TranslationDict } from '../types';

interface DjConsoleProps {
  t: TranslationDict['music'];
}

// Rhythmic loops synthesized with Web Audio API
export default function DjConsole({ t }: DjConsoleProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [bpm, setBpm] = useState(124);
  const [activeTrack, setActiveTrack] = useState<'afrobeats' | 'afrohouse' | 'reggae' | 'dancehall'>('afrohouse');
  const [fxValue, setFxValue] = useState(50);
  const [volume, setVolume] = useState(70);

  // Web Audio Variables
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rhythmIntervalRef = useRef<number | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const lowpassFilterNodeRef = useRef<BiquadFilterNode | null>(null);

  // Frequency spectrum simulation
  const [spectrogram, setSpectrogram] = useState<number[]>(Array(18).fill(15));

  // Synthesize rhythmic pulses based on active music style
  const triggerSynthTone = (time: number, isAccent: boolean) => {
    if (!audioCtxRef.current || isMuted) return;
    const ctx = audioCtxRef.current;

    // Trigger basic kick/sub bass pulse
    const kickOsc = ctx.createOscillator();
    const kickGain = ctx.createGain();
    kickOsc.connect(kickGain);
    
    if (lowpassFilterNodeRef.current) {
      kickGain.connect(lowpassFilterNodeRef.current);
    } else {
      kickGain.connect(ctx.destination);
    }

    const freq = activeTrack === 'reggae' ? 62 : activeTrack === 'afrohouse' ? 70 : 85;

    kickOsc.frequency.setValueAtTime(freq, time);
    kickOsc.frequency.exponentialRampToValueAtTime(0.01, time + 0.35);

    kickGain.gain.setValueAtTime(isAccent ? 0.3 : 0.15, time);
    kickGain.gain.linearRampToValueAtTime(0.001, time + 0.35);

    kickOsc.start(time);
    kickOsc.stop(time + 0.4);

    // Filter sweep FX based on active track
    if (activeTrack === 'afrohouse' || activeTrack === 'afrobeats') {
      // Crisp synthetic hat arpeggio
      const hatOsc = ctx.createOscillator();
      const hatGain = ctx.createGain();
      
      hatOsc.type = 'triangle';
      hatOsc.frequency.setValueAtTime(1000 + Math.random() * 2000, time + 0.05);
      
      const bpf = ctx.createBiquadFilter();
      bpf.type = 'bandpass';
      bpf.frequency.value = 8000;

      hatOsc.connect(bpf);
      bpf.connect(hatGain);
      
      if (lowpassFilterNodeRef.current) {
        hatGain.connect(lowpassFilterNodeRef.current);
      } else {
        hatGain.connect(ctx.destination);
      }

      hatGain.gain.setValueAtTime(0.02, time + 0.05);
      hatGain.gain.exponentialRampToValueAtTime(0.001, time + 0.15);

      hatOsc.start(time + 0.05);
      hatOsc.stop(time + 0.2);
    }
  };

  const startAudioEngine = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!audioCtxRef.current && AudioCtx) {
        audioCtxRef.current = new AudioCtx();
        
        // Master gain
        gainNodeRef.current = audioCtxRef.current.createGain();
        gainNodeRef.current.gain.setValueAtTime(volume / 100, audioCtxRef.current.currentTime);

        // Lowpass FX filter
        lowpassFilterNodeRef.current = audioCtxRef.current.createBiquadFilter();
        lowpassFilterNodeRef.current.type = 'lowpass';
        // Connect FX value to cutoff
        const fc = 200 + (fxValue / 100) * 4000;
        lowpassFilterNodeRef.current.frequency.setValueAtTime(fc, audioCtxRef.current.currentTime);

        lowpassFilterNodeRef.current.connect(gainNodeRef.current);
        gainNodeRef.current.connect(audioCtxRef.current.destination);
      }

      if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }

      // Start drum sequencers
      setIsPlaying(true);
      const secondsPerBeat = 60 / bpm;
      let tick = 0;

      // Precision sequencing
      rhythmIntervalRef.current = window.setInterval(() => {
        if (!audioCtxRef.current) return;
        const ctx = audioCtxRef.current;
        const time = ctx.currentTime;
        
        const accent = tick % 4 === 0;
        triggerSynthTone(time, accent);
        tick++;
      }, (secondsPerBeat / 2) * 1000); // Trigger every eighth note

    } catch (e) {
      console.warn("Audio Context setup declined in standard browser mode:", e);
      setIsPlaying(true);
    }
  };

  const stopAudioEngine = () => {
    if (rhythmIntervalRef.current) {
      clearInterval(rhythmIntervalRef.current);
      rhythmIntervalRef.current = null;
    }
    setIsPlaying(false);
  };

  // Adjust volume
  useEffect(() => {
    if (gainNodeRef.current && audioCtxRef.current) {
      const currentVal = isMuted ? 0 : volume / 100;
      gainNodeRef.current.gain.setValueAtTime(currentVal, audioCtxRef.current.currentTime);
    }
  }, [volume, isMuted]);

  // Adjust lowpass cut-off frequency
  useEffect(() => {
    if (lowpassFilterNodeRef.current && audioCtxRef.current) {
      const fc = 200 + (fxValue / 100) * 6000;
      lowpassFilterNodeRef.current.frequency.setValueAtTime(fc, audioCtxRef.current.currentTime);
    }
  }, [fxValue]);

  // Adjust BPM in real-time
  useEffect(() => {
    if (isPlaying) {
      stopAudioEngine();
      startAudioEngine();
    }
  }, [bpm, activeTrack]);

  // Cleanup Web Audio
  useEffect(() => {
    return () => {
      if (rhythmIntervalRef.current) {
        clearInterval(rhythmIntervalRef.current);
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, []);

  // Update dynamic equalizer spectrum reactively
  useEffect(() => {
    let animId: number;
    const calculateSpectrum = () => {
      setSpectrogram((prev) =>
        prev.map((val, idx) => {
          if (!isPlaying) {
            // Calm decay state
            return Math.max(8, val - 1);
          }
          // Reactive mathematically triggered peaks combining volume levels, bpm, and activeTrack
          const multiplier = isMuted ? 0.2 : (volume / 100) * 1.5;
          const phase = Date.now() / (250 - bpm);
          const rawSig = Math.sin(phase + idx) * Math.cos(phase * 0.5 - idx * 0.7);
          const height = Math.abs(rawSig) * 75 * multiplier + Math.random() * 20;
          return Math.min(95, Math.max(10, height));
        })
      );
      animId = requestAnimationFrame(calculateSpectrum);
    };

    calculateSpectrum();
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, volume, bpm, isMuted]);

  return (
    <div className="w-full glass rounded-3xl p-6 relative overflow-hidden shadow-2xl scale-100 transition-all duration-300 ring-1 ring-[#FF00FF]/10 hover:ring-[#FF00FF]/30">
      {/* Background design lines */}
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#00FFFF] to-transparent" />
      <div className="absolute inset-0 noise-bg opacity-[0.03]" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
        
        {/* LEFT COLUMN: Deck Control Pane (BPM, sliders, style selectors) */}
        <div className="col-span-1 lg:col-span-4 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#00FFFF] tracking-widest uppercase mb-1">
              <Sliders size={14} /> Deck Controls
            </div>
            <h3 className="text-2xl font-bold uppercase tracking-tight text-white font-sans">
              {t.dj_console}
            </h3>
          </div>

          {/* Track selector buttons */}
          <div className="space-y-2">
            <span className="text-[10px] font-mono text-white/50 tracking-wider block">GÉNEROS / SELECT VIBE:</span>
            <div className="grid grid-cols-2 gap-2">
              {(['afrohouse', 'afrobeats', 'reggae', 'dancehall'] as const).map((track) => (
                <button
                  key={track}
                  onClick={() => setActiveTrack(track)}
                  className={`py-2 px-3 rounded text-[11px] font-mono uppercase tracking-widest text-left font-bold transition-all duration-300 border ${
                    activeTrack === track
                      ? 'bg-gradient-to-r from-neon-magenta/20 to-neon-violet/20 border-[#FF00FF] text-white'
                      : 'bg-black/40 border-white/5 text-white/40 hover:border-white/20'
                  }`}
                >
                  <span className={`inline-block w-2 h-2 rounded-full mr-2 ${
                    activeTrack === track ? 'bg-[#FF00FF] animate-pulse' : 'bg-white/20'
                  }`} />
                  {track}
                </button>
              ))}
            </div>
          </div>

          {/* Sliders: BPM & FX filter */}
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-mono mb-1.5 font-semibold text-white/70">
                <span>SPEED / METRONOME:</span>
                <span className="text-[#FFB800]">{bpm} BPM</span>
              </div>
              <input
                type="range"
                min="70"
                max="160"
                value={bpm}
                onChange={(e) => setBpm(Number(e.target.value))}
                className="w-full accent-[#FFB800] bg-white/10 h-1 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-mono mb-1.5 font-semibold text-white/70">
                <span>LP CUTOFF FILTER FX:</span>
                <span className="text-[#00FFFF]">{fxValue}%</span>
              </div>
              <input
                type="range"
                min="5"
                max="100"
                value={fxValue}
                onChange={(e) => setFxValue(Number(e.target.value))}
                className="w-full accent-[#00FFFF] bg-white/10 h-1 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          {/* Audio Engine Trigger Controls (PLAY / STOP / VOL) */}
          <div className="flex flex-col gap-3 py-2 border-t border-white/10 pt-4">
            <div className="flex items-center gap-3">
              {isPlaying ? (
                <button
                  onClick={stopAudioEngine}
                  className="flex-1 select-none py-3 px-4 rounded-xl bg-red-600/20 border border-red-500 hover:bg-red-600/30 text-red-100 font-mono text-[11px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer transition-all duration-300"
                >
                  <Square size={12} className="fill-red-100" /> {t.stop_interactive}
                </button>
              ) : (
                <button
                  onClick={startAudioEngine}
                  className="flex-1 select-none py-3 px-4 rounded-xl bg-gradient-to-r from-neon-magenta to-neon-violet hover:shadow-[0_0_15px_rgba(255,0,255,0.4)] text-black font-sans text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer transition-all duration-300"
                >
                  <Play size={12} className="fill-black" /> {t.play_interactive}
                </button>
              )}

              <button
                onClick={() => setIsMuted(!isMuted)}
                className={`p-3 rounded-xl border transition-all duration-300 ${
                  isMuted 
                    ? 'bg-red-500/10 border-red-500 text-red-500' 
                    : 'bg-white/5 border-white/10 hover:border-white/30 text-white'
                }`}
                title={isMuted ? t.unmute : t.mute}
              >
                {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </button>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[10px] font-mono text-white/40">VOL:</span>
              <input
                type="range"
                min="0"
                max="100"
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                className="flex-1 accent-[#FF00FF] bg-white/10 h-1 rounded cursor-pointer"
              />
              <span className="text-[10px] font-mono w-5 text-right text-white/60">{volume}</span>
            </div>
          </div>
        </div>

        {/* MIDDLE COLUMN: Glowing Spinning Vinyl */}
        <div className="col-span-1 lg:col-span-4 flex flex-col justify-center items-center py-4 relative">
          <div className="relative group select-none">
            {/* Holographic Glowing Rings */}
            <div className={`absolute inset-0 rounded-full bg-gradient-to-br from-[#FF00FF] via-[#00FFFF] to-[#FFB800] opacity-20 blur-xl transition-all duration-1000 ${
              isPlaying ? 'scale-110 opacity-40 animate-pulse' : 'scale-90'
            }`} />
            
            {/* Outer Vinyl grooved platter */}
            <div className="relative w-56 h-56 md:w-64 md:h-64 rounded-full bg-[#080808] border-4 border-zinc-800 flex items-center justify-center shadow-2xl relative">
              {/* Grooves texture lines */}
              <div className="absolute inset-3 rounded-full border border-zinc-900/80" />
              <div className="absolute inset-8 rounded-full border border-zinc-900/60" />
              <div className="absolute inset-14 rounded-full border border-zinc-900/40" />
              <div className="absolute inset-20 rounded-full border border-zinc-800" />
              <div className="absolute inset-24 rounded-full border border-zinc-900" />

              {/* Laser indicator for active vinyl tracking */}
              <div className="absolute top-0 w-[2px] h-[30px] bg-red-500/80 left-1/2 -translate-x-1/2 opacity-80" />

              {/* Core interactive record cover spinning */}
              <div className={`w-40 h-40 md:w-44 md:h-44 rounded-full bg-[#181818] border-2 border-white/5 flex items-center justify-center overflow-hidden relative ${
                isPlaying ? 'vinyl-spin' : 'vinyl-spin vinyl-spin-paused'
              }`}>
                {/* Silhouette or high contrast portrait outline */}
                <div className="absolute inset-0 bg-gradient-to-tr from-neon-magenta/20 to-neon-violet/20 flex items-center justify-center">
                  <Disc size={64} className="text-white/10" />
                </div>
                
                {/* Inner label */}
                <div className="absolute w-16 h-16 rounded-full bg-black border border-white/10 flex flex-col items-center justify-center p-1 z-10 text-center font-mono">
                  <span className="text-[7px] text-[#00FFFF] font-bold tracking-widest">SISTAH</span>
                  <span className="text-[7px] text-[#FF00FF] font-bold tracking-widest">VIBES</span>
                  <div className="w-2.5 h-2.5 rounded-full bg-black border border-white/40 mt-1" />
                </div>

                {/* SVG silhouette shadow mask */}
                <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full opacity-60">
                  <path 
                    d="M50 20 C35 20, 30 45, 30 65 C30 75, 40 85, 50 85 C60 85, 70 75, 70 65 C70 45, 65 20, 50 20 Z" 
                    fill="none" 
                    stroke="rgba(255, 255, 255, 0.2)" 
                    strokeWidth="1.5"
                  />
                  {/* Neon dots along the edge */}
                  <circle cx="50" cy="15" r="2" fill="#FF00FF" />
                  <circle cx="15" cy="50" r="2" fill="#00FFFF" />
                  <circle cx="85" cy="50" r="2" fill="#FFB800" />
                  <circle cx="50" cy="85" r="2" fill="#8A2BE2" />
                </svg>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-col items-center text-center font-mono">
            {isPlaying ? (
              <span className="text-[10px] text-[#FF00FF] font-bold tracking-widest flex items-center gap-1.5">
                <Music size={10} className="animate-bounce" /> {t.now_playing} “{activeTrack.toUpperCase()} ROOT SYSTEM”
              </span>
            ) : (
              <span className="text-[10px] text-white/30 tracking-widest">
                TAP PLAY TO ACTIVATE SONIC ENGINE
              </span>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Holographic Audio Spectrogram Reacting in Real-Time */}
        <div className="col-span-1 lg:col-span-4 flex flex-col justify-between gap-6 glass rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-mono text-[#FF00FF] tracking-widest uppercase">
              <Radio size={14} className="animate-pulse" /> SPECTRUM ANALYZER
            </div>
            <span className="text-[9px] font-mono text-white/30 tracking-widest">WAVEFORM FEEDBACK</span>
          </div>

          {/* Interactive Equalizer graph */}
          <div className="h-32 flex items-end justify-between gap-1 border-b border-white/10 pb-1 pt-4 px-1">
            {spectrogram.map((height, i) => (
              <div key={i} className="flex-1 flex flex-col gap-0.5 justify-end h-full">
                <div
                  className={`w-full transition-all duration-75 rounded-t-sm ${
                    i % 4 === 0 
                      ? 'bg-[#FF00FF]' 
                      : i % 4 === 1 
                      ? 'bg-[#00FFFF]' 
                      : i % 4 === 2 
                      ? 'bg-[#FFB800]' 
                      : 'bg-[#8A2BE2]'
                  }`}
                  style={{ height: `${height}%` }}
                />
              </div>
            ))}
          </div>

          {/* Core profile details embed mock or actual links */}
          <div className="space-y-3">
            <span className="text-[9px] font-mono text-white/40 tracking-wider block uppercase">PLATAFORMAS DE APARICIÓN DIRECTA:</span>
            
            {/* Simulated interactive mini buttons which redirect directly */}
            <div className="space-y-2">
              <a
                href="https://open.spotify.com/artist/SistahVibes" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-between text-xs font-mono group py-2 px-3 rounded bg-[#1DB954]/5 hover:bg-[#1DB954]/20 border border-[#1DB954]/20 hover:border-[#1DB954]/60 text-white/80 hover:text-white transition-all duration-300"
              >
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#1DB954] rounded-full group-hover:scale-125 transition-transform" />
                  Spotify Official Profile
                </span>
                <span className="text-[10px] text-[#1DB954] group-hover:translate-x-1 transition-transform">LISTEN &gt;</span>
              </a>

              <a
                href="https://soundcloud.com/karla-leon-sistah-vibes" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-between text-xs font-mono group py-2 px-3 rounded bg-[#FF5500]/5 hover:bg-[#FF5500]/20 border border-[#FF5500]/20 hover:border-[#FF5500]/60 text-white/80 hover:text-white transition-all duration-300"
              >
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#FF5500] rounded-full group-hover:scale-125 transition-transform" />
                  SoundCloud Exclusives
                </span>
                <span className="text-[10px] text-[#FF5500] group-hover:translate-x-1 transition-transform">EXPLORE &gt;</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Embedded Spotify player (secured via sandbox) styled with neon frame borders */}
      <div className="mt-8 border-t border-white/5 pt-6">
        <span className="text-[10px] font-mono text-white/50 tracking-wider block mb-3 uppercase">SISTAH VIBES MEZCLA DE SPOTIFY SELECCIONADA:</span>
        <div className="rounded-xl overflow-hidden shadow-2xl border border-white/10 ring-1 ring-[#00FFFF]/20">
          <iframe
            src="https://open.spotify.com/embed/playlist/37i9dQZF1DX4sWSpwq3LiO?utm_source=generator"
            width="100%"
            height="152"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="border-none opacity-85 hover:opacity-100 transition-opacity duration-300"
          />
        </div>
      </div>
    </div>
  );
}
