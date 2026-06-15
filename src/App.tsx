import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Instagram, 
  Facebook, 
  Music, 
  Radio, 
  Calendar, 
  Tv, 
  Image as ImageIcon, 
  Mail, 
  Sparkles, 
  Volume2, 
  Heart,
  ExternalLink,
  ChevronRight,
  Globe,
  Plus
} from 'lucide-react';

// Subcomponents import
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import DjConsole from './components/DjConsole';
import ReelGallery from './components/ReelGallery';
import PhotoGallery from './components/PhotoGallery';
import PhysioEgg from './components/PhysioEgg';
import BookingAndTour from './components/BookingAndTour';

import { translations } from './translations';
import { Language } from './types';

// Asset paths
const portraitImg = '/src/assets/images/sistah_vibes_portrait_1781526465829.jpg';
const heroImg = '/src/assets/images/sistah_vibes_hero_1781526482670.jpg';
const festivalImg = '/src/assets/images/sistah_vibes_festival_1781526500587.jpg';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [language, setLanguage] = useState<Language>('es');
  
  // Easter Egg setup
  const [logoClicks, setLogoClicks] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [confettiPieces, setConfettiPieces] = useState<{ id: number; x: number; y: number; color: string; size: number; delay: number }[]>([]);

  // Radio Countdown State
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  const t = translations[language];

  // Initialize countdown to upcoming Thursday at 20:00 h
  useEffect(() => {
    const calculateCountdown = () => {
      const now = new Date();
      const nextShow = new Date();
      
      // Calculate next Thursday
      const currentDay = now.getDay();
      let daysRemaining = (4 - currentDay + 7) % 7;
      
      // If it is Thursday but after 20:00, jump to next Thursday
      if (currentDay === 4 && now.getHours() >= 20) {
        daysRemaining = 7;
      } else if (currentDay === 4 && now.getHours() === 19 && now.getMinutes() >= 59) {
        daysRemaining = 7;
      }
      
      nextShow.setDate(now.getDate() + daysRemaining);
      nextShow.setHours(20, 0, 0, 0);

      const diff = nextShow.getTime() - now.getTime();
      
      if (diff > 0) {
        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const m = Math.floor((diff / 1000 / 60) % 60);
        const s = Math.floor((diff / 1000) % 60);
        setCountdown({ days: d, hours: h, minutes: m, seconds: s });
      }
    };

    calculateCountdown();
    const interval = setInterval(calculateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  // Handle Costa Rica + Canarias logo clicks easter egg
  const handleLogoClick = () => {
    const nextClicks = logoClicks + 1;
    setLogoClicks(nextClicks);

    // Audio chime on hit
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.setValueAtTime(440 + nextClicks * 80, ctx.currentTime);
        gain.gain.setValueAtTime(0.04, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.16);
      }
    } catch {}

    if (nextClicks >= 5) {
      setLogoClicks(0);
      triggerConfettiRain();
    }
  };

  const triggerConfettiRain = () => {
    setShowConfetti(true);
    
    // Colorful confetti arrays (representing flags)
    // Costa Rica: Red (#EF4444), Blue (#3B82F6), White (#FFFFFF)
    // Canarias: Yellow (#FBBF24), Blue (#3B82F6), White (#FFFFFF)
    const colors = ['#EF4444', '#3B82F6', '#FFFFFF', '#FBBF24', '#3B82F6', '#FFFFFF'];
    const confetti = Array.from({ length: 120 }).map((_, idx) => ({
      id: idx,
      x: Math.random() * 100, // percentage x-axis
      y: -10 - Math.random() * 20, // offset y-axis
      color: colors[Math.random() * colors.length | 0],
      size: Math.random() * 10 + 6,
      delay: Math.random() * 2
    }));

    setConfettiPieces(confetti);

    // Sound alert explosion chime
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        // create chord
        const notes = [261.63, 329.63, 392.00, 523.25]; // C chord
        notes.forEach((freq) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.frequency.value = freq;
          gain.gain.setValueAtTime(0.05, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 1.25);
        });
      }
    } catch {}

    setTimeout(() => {
      setShowConfetti(false);
      setConfettiPieces([]);
    }, 4500);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white selection:bg-[#FF00FF] selection:text-white overflow-x-hidden relative font-sans leading-normal">
      
      {/* Scanline Overlay */}
      <div className="absolute inset-0 scanline pointer-events-none opacity-[0.08] z-20" />
      
      {/* Absolute floating ambient backgrounds */}
      <div className="absolute inset-x-0 top-0 h-[800px] bg-[radial-gradient(ellipse_at_top,rgba(255,0,255,0.08),transparent_50%)] pointer-events-none" />
      <div className="absolute top-[1200px] right-0 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(0,255,255,0.04),transparent_60%)] pointer-events-none" />
      <div className="absolute bottom-[800px] left-0 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(255,184,0,0.04),transparent_60%)] pointer-events-none" />

      {/* CUSTOM DESKTOP MOUSE POINTER */}
      <CustomCursor />

      {/* ANIME LOADING SCREEN PRELOADER */}
      <AnimatePresence>
        {loading && <Preloader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {/* COSTA RICA & CANARIAS CONFETTI EASTER EGG LAYERS */}
      <AnimatePresence>
        {showConfetti && (
          <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden select-none">
            {confettiPieces.map((p) => (
              <motion.div
                key={p.id}
                initial={{ y: `${p.y}vh`, x: `${p.x}vw`, rotate: 0, opacity: 1 }}
                animate={{ 
                  y: '110vh', 
                  x: `${p.x + (Math.sin(p.id) * 15)}vw`, 
                  rotate: 360, 
                  opacity: [1, 1, 0.8, 0] 
                }}
                transition={{ duration: 2.5 + Math.random() * 2, delay: p.delay, ease: "linear" }}
                className="absolute font-mono text-[9px] font-extrabold"
                style={{
                  color: p.color,
                  fontSize: `${p.size}px`,
                  textShadow: `0 0 8px ${p.color}`
                }}
              >
                🏝️
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* NAVIGATION HEADER BAR */}
      <header className="sticky top-0 z-40 bg-[#0A0A0A]/85 backdrop-blur-md border-b border-white/5 px-6 py-4 transition-all duration-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo Brand with Clicks Easter Egg count */}
          <div 
            onClick={handleLogoClick}
            className="flex items-center gap-2 cursor-pointer select-none group"
            title="Sistah Vibes (Click 5 veces para desatar el Pura Vida Linkup!)"
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#FF00FF] via-[#00FFFF] to-[#FFB800] p-[1.5px] flex items-center justify-center relative box-glow-magenta group-hover:scale-105 transition-transform">
              <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                <span className="text-white text-xs font-mono font-extrabold tracking-widest glow-magenta">SV</span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-sans font-extrabold text-base tracking-widest text-white uppercase group-hover:text-[#FF00FF] transition-colors leading-none">
                SISTAH VIBES
              </span>
              <span className="text-[8px] font-mono tracking-widest text-[#00FFFF] uppercase leading-none mt-1">
                COSTA RICA &gt; CANARIAS
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 font-mono text-xs">
            <a href="#bio" className="text-white/60 hover:text-white uppercase tracking-wider transition-colors">
              {t.nav.bio}
            </a>
            <a href="#music" className="text-white/60 hover:text-white uppercase tracking-wider transition-colors">
              {t.nav.music}
            </a>
            <a href="#radio" className="text-white/60 hover:text-white uppercase tracking-wider transition-colors">
              {t.nav.radio}
            </a>
            <a href="#tour" className="text-white/60 hover:text-white uppercase tracking-wider transition-colors">
              {t.nav.tour}
            </a>
            <a href="#videos" className="text-white/60 hover:text-white uppercase tracking-wider transition-colors">
              {t.nav.videos}
            </a>
            <a href="#gallery" className="text-white/60 hover:text-white uppercase tracking-wider transition-colors">
              {t.nav.gallery}
            </a>
            <a href="#booking" className="py-2 px-4 rounded border border-[#FF00FF]/40 hover:border-[#FF00FF] bg-[#FF00FF]/5 text-white uppercase tracking-widest transition-all">
              {t.nav.booking}
            </a>
          </nav>

          {/* Right Menu Controls: Language toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setLanguage(language === 'es' ? 'en' : 'es');
                // audio toggled click
                try {
                  const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
                  if (AudioCtx) {
                    const ctx = new AudioCtx();
                    const osc = ctx.createOscillator();
                    const gain = ctx.createGain();
                    osc.frequency.setValueAtTime(700, ctx.currentTime);
                    gain.gain.setValueAtTime(0.04, ctx.currentTime);
                    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
                    osc.connect(gain);
                    gain.connect(ctx.destination);
                    osc.start();
                    osc.stop(ctx.currentTime + 0.1);
                  }
                } catch {}
              }}
              className="py-1 px-2.5 rounded bg-white/5 border border-white/10 hover:border-white/20 font-mono text-[10px] text-white/80 hover:text-white uppercase tracking-wider cursor-pointer flex items-center gap-1"
            >
              <Globe size={11} className="text-[#00FFFF]" />
              {language === 'es' ? 'EN' : 'ES'}
            </button>
          </div>

        </div>
      </header>

      {/* HERO SECTION INICIO */}
      <section className="relative min-h-[92vh] flex items-center justify-center p-6 border-b border-white/5 overflow-hidden">
        
        {/* Background photo with parallax-like overlay */}
        <div className="absolute inset-0 bg-cover bg-center select-none" style={{ backgroundImage: `url(${heroImg})` }}>
          {/* Real overlay layers for deep cyberpunk tech aura */}
          <div className="absolute inset-0 bg-black/80" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-black/20" />
          <div className="absolute inset-0 noise-bg opacity-[0.035]" />
          <div className="absolute inset-0 circuit-grid opacity-[0.05]" />
        </div>

        <div className="max-w-5xl w-full mx-auto relative z-10 flex flex-col items-center justify-center text-center">
          
          {/* DJ Glow Crown icon */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1 }}
            className="mb-6 select-none"
          >
            <div className="h-10 w-10 rounded-full border border-[#00FFFF]/40 flex items-center justify-center relative animate-pulse">
              <Music size={16} className="text-[#00FFFF] animate-pulse" />
              <div className="absolute inset-0 rounded-full border border-[#FF00FF]/30 scale-125 animate-ping opacity-30" />
            </div>
          </motion.div>

          {/* Master title with glitch RGB effect */}
          <h1 
            data-text="SISTAH VIBES"
            className="glitch-text text-6xl sm:text-7xl md:text-9xl font-bold uppercase tracking-tight text-white font-sans relative"
          >
            SISTAH VIBES
          </h1>

          {/* Subtitle with typing animation emulator */}
          <p className="mt-4 text-xs sm:text-sm md:text-base font-mono text-[#00FFFF] tracking-widest font-extrabold uppercase">
            {t.hero.subtitle}
          </p>

          <p className="mt-6 text-xs md:text-sm text-white/50 font-mono tracking-wide max-w-xl">
            PURA VIDA VIBES — LA ALQUIMIA ABSOLUTA DE AFROBEATS, AFRO HOUSE, REGGAE, DANCEHALL Y GLOBAL BEATS CONECTANDO COSTA RICA CON TENERIFE.
          </p>

          {/* Action CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
            <a
              href="#music"
              className="py-3 px-8 rounded-full bg-gradient-to-r from-neon-magenta via-neon-violet to-neon-cyan hover:shadow-[0_0_20px_rgba(0,255,255,0.6)] text-black font-extrabold uppercase tracking-widest text-xs flex items-center gap-2 cursor-pointer transition-all duration-300"
            >
              <Volume2 size={14} className="fill-current" /> {t.hero.cta_music}
            </a>

            <a
              href="#booking"
              className="py-3 px-8 rounded-full border border-[#FF00FF]/40 hover:border-[#FF00FF] bg-black/60 backdrop-blur-md text-white font-mono text-xs uppercase tracking-widest hover:shadow-[0_0_15px_rgba(255,0,255,0.2)] cursor-pointer transition-all duration-300"
            >
              {t.hero.cta_booking}
            </a>
          </div>

          {/* Floating Neon Media Badges */}
          <div className="mt-12 flex gap-4 font-mono select-none">
            <a 
              href="https://instagram.com/sistah_vibes" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 text-white/60 hover:text-[#FF00FF] hover:border-[#FF00FF]/50 transition-all duration-300 transform hover:scale-110 shadow-lg"
              title="Sistah Vibes Instagram"
            >
              <Instagram size={16} />
            </a>
            <a 
              href="https://facebook.com/sistah_vibes" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 text-white/60 hover:text-[#00FFFF] hover:border-[#00FFFF]/50 transition-all duration-300 transform hover:scale-110 shadow-lg"
              title="Sistah Vibes Facebook"
            >
              <Facebook size={16} />
            </a>
            <a 
              href="https://open.spotify.com/artist/SistahVibes" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 text-white/60 hover:text-[#22C55E] hover:border-[#22C55E]/50 transition-all duration-300 transform hover:scale-110 shadow-lg"
              title="Sistah Vibes Spotify"
            >
              <Music size={16} />
            </a>
          </div>

        </div>

        {/* Scroll cues indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[9px] uppercase tracking-widest text-white/40 flex flex-col items-center gap-1 pointer-events-none select-none">
          <span>DESPLAZAR PARA ENTRAR</span>
          <div className="w-1 h-3.5 border border-white/20 rounded-full flex justify-center p-[2px]">
            <motion.div 
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1 h-1 bg-[#00FFFF] rounded-full" 
            />
          </div>
        </div>
      </section>

      {/* BIOGRAPHY SECTION */}
      <section id="bio" className="py-24 px-6 max-w-7xl mx-auto relative border-b border-white/5">
        
        {/* Holographic glowing rings decoration */}
        <div className="absolute top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#FF00FF]/5 blur-[120px] pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Bio text detail - Span 7 */}
          <div className="col-span-1 lg:col-span-7 space-y-6">
            <span className="text-xs font-mono text-[#FF00FF] uppercase tracking-widest font-bold flex items-center gap-1.5">
              <Sparkles size={14} className="text-[#FF00FF]" /> {language === 'es' ? 'CONOCE A KARLA LEÓN' : 'MEET KARLA LEÓN'}
            </span>
            
            <h2 className="text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-white font-sans">
              {t.bio.title}
            </h2>

            <div className="space-y-4 font-mono text-xs md:text-sm text-white/70 leading-relaxed">
              <p>{t.bio.p1}</p>
              <p>{t.bio.p2}</p>
              <p>{t.bio.p3}</p>
            </div>

            {/* External link CTA "Ellas en su Arte" */}
            <div className="pt-4">
              <a
                href="https://www.canarias7.es" // Representing Canarias7 / Ellas en su arte
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 py-3 px-6 rounded-lg bg-[#FFB800]/10 border border-[#FFB800]/30 hover:border-[#FFB800] text-[#FFB800] font-sans text-xs font-bold uppercase tracking-widest transition-all duration-300"
              >
                {t.bio.cta_read_more} <ExternalLink size={14} />
              </a>
            </div>
          </div>

          {/* Portrait profile card - Span 5 */}
          <div className="col-span-1 lg:col-span-5 flex justify-center">
            <div className="relative group p-[2px] rounded-2xl bg-gradient-to-br from-neon-magenta via-neon-cyan to-neon-gold select-none overflow-hidden max-w-sm shadow-2xl">
              
              {/* Image Frame with glowing hover */}
              <div className="relative rounded-2xl bg-black overflow-hidden aspect-[4/5]">
                <img
                  src={portraitImg}
                  alt="Sistah Vibes DJ Profile"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover saturate-[0.85] group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* CRT Screen scanline layer overlay */}
                <div className="absolute inset-0 opacity-[0.04] noise-bg pointer-events-none" />

                {/* Holographic border marker coordinates */}
                <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-md border border-white/10 rounded-lg p-3 font-mono">
                  <div className="flex justify-between text-[8px] text-white/40 uppercase">
                    <span>SISTAH VIBES</span>
                    <span>HD PROFILE CORRELATION</span>
                  </div>
                  <div className="flex justify-between items-center mt-1">
                    <span className="text-xs font-bold text-white uppercase font-sans tracking-wide">Karla León</span>
                    <span className="text-[9px] text-[#00FFFF] font-bold">100% ONLINE</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* MUSIC TRACK CONSOLE PLAYER */}
      <section id="music" className="py-24 px-6 bg-black/35 relative border-b border-white/5">
        <div className="max-w-7xl mx-auto space-y-8">
          
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-mono text-[#00FFFF] uppercase tracking-widest font-extrabold">
              {t.music.subtitle}
            </span>
            <h2 className="text-4xl font-extrabold uppercase tracking-tight text-white font-sans">
              {t.music.title}
            </h2>
            <p className="text-xs font-mono text-white/40 leading-relaxed">
              Prueba los selectores de tempo, sliders de filtros de sonido y triggers de pistas de la consola interactiva sintetizada para sintonizar ritmos.
            </p>
          </div>

          <DjConsole t={t.music} />
        </div>
      </section>

      {/* PROGRAMA DE RADIO – BLACK BEATS */}
      <section id="radio" className="py-24 px-6 max-w-7xl mx-auto border-b border-white/5 relative">
        {/* Background radio waves elements */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,255,255,0.04),transparent_60%)] pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LED display readout representation - Span 5 */}
          <div className="col-span-1 lg:col-span-5 flex flex-col justify-center items-center">
            
            <div className="w-full glass neon-border-cyan rounded-3xl p-6 relative overflow-hidden shadow-2xl scanlines">
              <div className="absolute inset-0 noise-bg opacity-[0.05]" />
              <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#FFB800] to-transparent" />
              
              {/* Radio waveform container */}
              <div className="flex items-center justify-between text-xs font-mono text-white/40 mb-4 pb-2 border-b border-white/5">
                <span className="flex items-center gap-1.5 uppercase">
                  <Radio size={13} className="text-[#FFB800]" /> FM Transmitter Node
                </span>
                <span className="text-[#FF00FF] animate-pulse">LIVE LINK</span>
              </div>

              {/* Station display logo */}
              <div className="text-center py-6">
                <span className="text-[10px] font-mono text-[#FFB800] tracking-widest font-extrabold uppercase">
                  BLACK BEATS BROADCAST
                </span>
                <h3 className="text-4xl md:text-5xl font-extrabold font-mono text-white tracking-widest uppercase mt-1 glow-gold">
                  98.2 FM / WEB
                </h3>
              </div>

              {/* Countdown panel to upcoming Thursday */}
              <div className="bg-black/60 border border-white/5 rounded-xl p-4 font-mono">
                <span className="text-[9px] text-[#00FFFF] font-bold block mb-3 uppercase text-center tracking-widest">
                  {t.radio.next_show}
                </span>

                <div className="grid grid-cols-4 gap-2 text-center">
                  <div className="p-2 bg-white/5 rounded">
                    <span className="text-lg md:text-xl font-bold font-mono text-white block">{countdown.days}</span>
                    <span className="text-[8px] text-white/40 uppercase">{t.radio.countdown_days}</span>
                  </div>
                  <div className="p-2 bg-white/5 rounded">
                    <span className="text-lg md:text-xl font-bold font-mono text-white block">{countdown.hours}</span>
                    <span className="text-[8px] text-white/40 uppercase">{t.radio.countdown_hours}</span>
                  </div>
                  <div className="p-2 bg-white/5 rounded">
                    <span className="text-lg md:text-xl font-bold font-mono text-white block">{countdown.minutes}</span>
                    <span className="text-[8px] text-white/40 uppercase">{t.radio.countdown_minutes}</span>
                  </div>
                  <div className="p-2 bg-white/5 rounded">
                    <span className="text-lg md:text-xl font-bold font-mono text-white block">{countdown.seconds}</span>
                    <span className="text-[8px] text-white/40 uppercase">{t.radio.countdown_seconds}</span>
                  </div>
                </div>

                <div className="mt-4 text-center border-t border-white/5 pt-3">
                  <span className="text-[9px] text-white/60 uppercase">
                    {t.radio.next_date}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Description of Radio - Span 7 */}
          <div className="col-span-1 lg:col-span-7 space-y-6">
            <span className="text-xs font-mono text-[#FFB800] uppercase tracking-widest font-extrabold flex items-center gap-1.5">
              <Radio size={14} className="text-[#FFB800] animate-pulse" /> BROADCAST & SPEAKING
            </span>

            <h2 className="text-4xl mt-1 font-extrabold uppercase tracking-tight text-white font-sans">
              {t.radio.title}
            </h2>

            <div className="space-y-4 font-mono text-xs md:text-sm text-white/60 leading-relaxed">
              <p>{t.radio.description}</p>
              <p>Con sede en Tenerife, el proyecto unifica sets contemporáneos de raíces, dancehall, afrobeat sintético y entrevistas exclusivas con figuras caribeñas y tinerfeñas. Karla ejerce la conducción, el manejo técnico y la producción ejecutiva global de las entregas semanales.</p>
            </div>

            <div className="pt-4 flex items-center gap-2">
              <a
                href="https://soundcloud.com/karla-leon-sistah-vibes"
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-5 rounded bg-[#FF5500]/10 hover:bg-[#FF5500]/25 border border-[#FF5500]/30 hover:border-[#FF5500] text-white hover:text-white font-mono text-xs font-bold uppercase tracking-widest transition-all inline-flex items-center gap-2"
              >
                ESCUCHARÚLTIMO EPISODIO <ExternalLink size={12} />
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* TOUR DATES & EVENTS */}
      <section id="tour" className="py-24 px-6 max-w-7xl mx-auto border-b border-white/5">
        <BookingAndTour t={t.tour} tB={t.booking} />
      </section>

      {/* PHYSIOTHERAPY HOLISTIC VIBES */}
      <section className="py-24 px-6 bg-black/40 border-b border-white/5">
        <div className="max-w-7xl mx-auto space-y-6">
          <PhysioEgg t={t.physio} />
        </div>
      </section>

      {/* VIDEOS AND REELS - MIRA LA VIBRA */}
      <section id="videos" className="py-24 px-6 max-w-7xl mx-auto border-b border-white/5">
        <div className="space-y-8">
          <div className="border-l-4 border-[#00FFFF] pl-4">
            <h2 className="text-3xl font-extrabold uppercase tracking-tight text-white font-sans">
              {t.videos.title}
            </h2>
            <span className="text-xs font-mono text-[#00FFFF] uppercase tracking-widest block mt-0.5">
              {t.videos.subtitle}
            </span>
          </div>

          <ReelGallery t={t.videos} />
        </div>
      </section>

      {/* PHOTOGRAPHIC GALLERY */}
      <section id="gallery" className="py-24 px-6 max-w-7xl mx-auto border-b border-white/5">
        <div className="space-y-8">
          <div className="text-center max-w-md mx-auto space-y-1">
            <h2 className="text-3.5xl font-extrabold uppercase tracking-tight text-white font-sans">
              {t.gallery.title}
            </h2>
            <span className="text-xs font-mono text-[#FF00FF] uppercase tracking-widest block">
              {t.gallery.subtitle}
            </span>
          </div>

          <PhotoGallery t={t.gallery} />
        </div>
      </section>

      {/* PRESS & MEDIA HIGHLIGHTS */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="space-y-6">
          <div className="text-center">
            <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest font-bold">APARICIONES EN PRENSA & COLLABS</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Card 1: Ellas en Su Arte */}
            <a 
              href="https://www.canarias7.es"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl glass hover:border-[#FFB800]/50 hover:shadow-[0_0_15px_rgba(255,184,0,0.15)] transition-all duration-300 flex flex-col justify-between h-48 font-mono group"
            >
              <div className="space-y-2">
                <span className="text-[9px] bg-[#FFB800] text-black font-extrabold px-1.5 py-0.5 rounded uppercase tracking-wider">
                  PRENSA DESTACADA
                </span>
                <h4 className="text-base font-sans font-bold text-white uppercase tracking-tight mt-2 group-hover:text-[#FFB800] transition-colors">
                  ELLAS EN SU ARTE — CANARIAS7
                </h4>
                <p className="text-[11px] text-white/50 leading-relaxed font-mono">
                  “Sistah Vibes: Karla León y el pulso musical que conecta la pureza tica con la identidad volcánica canaria...”
                </p>
              </div>

              <div className="flex items-center justify-between text-[10px] text-white/40 pt-2 border-t border-white/5">
                <span>CANARIAS EDITORIAL</span>
                <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">LEER MÁS &gt;</span>
              </div>
            </a>

            {/* Card 2: Rototom Collab */}
            <div
              className="p-5 rounded-2xl glass hover:border-[#FF00FF]/50 hover:shadow-[0_0_15px_rgba(255,0,255,0.15)] transition-all duration-300 flex flex-col justify-between h-48 font-mono"
            >
              <div className="space-y-2">
                <span className="text-[9px] bg-[#FF00FF]/15 text-[#FF00FF] border border-[#FF00FF]/25 font-extrabold px-1.5 py-0.5 rounded uppercase tracking-wider">
                  FESTIVAL INTERNACIONAL
                </span>
                <h4 className="text-base font-sans font-bold text-white uppercase tracking-tight mt-2">
                  ROTOTOM SUNSPLASH
                </h4>
                <p className="text-[11px] text-white/50 leading-relaxed font-mono">
                  Sistah Vibes consolida su rol anual como Presentadora Oficial del escenario principal del festival reggae más grande de Europa.
                </p>
              </div>

              <div className="flex items-center justify-between text-[10px] text-white/40 pt-2 border-t border-white/5">
                <span>BENICÀSSIM, ESPAÑA</span>
                <span className="text-[#FF00FF] font-bold uppercase tracking-widest">PRESENTER</span>
              </div>
            </div>

            {/* Card 3: Afrofayah */}
            <div
              className="p-5 rounded-2xl glass hover:border-[#00FFFF]/50 hover:shadow-[0_0_15px_rgba(0,255,255,0.15)] transition-all duration-300 flex flex-col justify-between h-48 font-mono"
            >
              <div className="space-y-2">
                <span className="text-[9px] bg-[#00FFFF]/15 text-[#00FFFF] border border-[#00FFFF]/25 font-extrabold px-1.5 py-0.5 rounded uppercase tracking-wider">
                  MIND POWER CREATION
                </span>
                <h4 className="text-base font-sans font-bold text-white uppercase tracking-tight mt-2">
                  AFROFAYAH FESTIVAL
                </h4>
                <p className="text-[11px] text-white/50 leading-relaxed font-mono">
                  Fundadora de la plataforma y festival independiente @afrofayah, canalizador líder de ritmos folclóricos y beats contemporáneos del continente africano en Canarias.
                </p>
              </div>

              <div className="flex items-center justify-between text-[10px] text-white/40 pt-2 border-t border-white/5">
                <span>CANARIAN EVENTS</span>
                <span className="text-[#00FFFF] font-bold uppercase tracking-widest">FOUNDER</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black border-t border-white/5 py-12 px-6 font-mono text-xs text-white/40">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-1">
            <span className="text-sm font-sans font-bold uppercase tracking-widest text-white">SISTAH VIBES</span>
            <span className="text-[10px] text-[#00FFFF] uppercase tracking-widest font-extrabold animate-pulse">
              {t.footer.tagline}
            </span>
          </div>

          <div className="flex gap-4">
            <a href="https://instagram.com/sistah_vibes" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram</a>
            <a href="https://facebook.com/sistah_vibes" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Facebook</a>
            <a href="https://open.spotify.com/artist/SistahVibes" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Spotify</a>
            <a href="#booking" className="hover:text-white transition-colors">Booking</a>
          </div>

          <div className="text-[10px] text-white/20 text-center md:text-right">
            <span>{t.footer.dev}</span>
          </div>

        </div>
      </footer>

    </div>
  );
}
