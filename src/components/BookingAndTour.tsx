import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Calendar, MapPin, Ticket, Send, Check, Copy, Globe, AlertTriangle } from 'lucide-react';
import { TourEvent, TranslationDict } from '../types';
import { tourEvents } from '../data';

interface BookingAndTourProps {
  t: TranslationDict['tour'];
  tB: TranslationDict['booking'];
}

export default function BookingAndTour({ t, tB }: BookingAndTourProps) {
  // Booking Form State
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSending, setIsSending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, boolean>>({});

  // Copy Email State
  const [isCopied, setIsCopied] = useState(false);

  // Quick days-to-event count solver
  const [daysLeft, setDaysLeft] = useState<Record<string, number>>({});

  useEffect(() => {
    // Solve estimated days remaining
    const solved: Record<string, number> = {};
    tourEvents.forEach((ev) => {
      const diff = new Date(ev.date).getTime() - Date.now();
      const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
      solved[ev.id] = days > 0 ? days : 0;
    });
    setDaysLeft(solved);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('leonsistahvibes@gmail.com');
    setIsCopied(true);
    
    // Quick success chime audio synthesize
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5 note
        osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08); // E5 note
        gain.gain.setValueAtTime(0.06, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.22);
      }
    } catch {}

    setTimeout(() => {
      setIsCopied(false);
    }, 2000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, boolean> = {};
    
    if (!formData.name.trim()) errors.name = true;
    if (!formData.email.trim() || !formData.email.includes('@')) errors.email = true;
    if (!formData.subject.trim()) errors.subject = true;
    if (!formData.message.trim()) errors.message = true;

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      // audio error buzz synthesize
      try {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioCtx) {
          const ctx = new AudioCtx();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(120, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(50, ctx.currentTime + 0.15);
          gain.gain.setValueAtTime(0.1, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.22);
        }
      } catch {}
      return;
    }

    setFormErrors({});
    setIsSending(true);

    // Dynamic futuristic sound sending loop
    let ticks = 0;
    const sendSoundInterval = setInterval(() => {
      try {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioCtx) {
          const ctx = new AudioCtx();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.frequency.setValueAtTime(1000 + ticks * 150, ctx.currentTime);
          gain.gain.setValueAtTime(0.02, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.1);
        }
      } catch {}
      ticks++;
      if (ticks > 6) clearInterval(sendSoundInterval);
    }, 250);

    // Simulate sending dispatch signal
    setTimeout(() => {
      setIsSending(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });

      // success synth chime
      try {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioCtx) {
          const ctx = new AudioCtx();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.frequency.setValueAtTime(523.25, ctx.currentTime);
          osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1);
          osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.2);
          gain.gain.setValueAtTime(0.08, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.45);
        }
      } catch {}

      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    }, 1800);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-12 items-start">
      
      {/* LEFT COLUMN (TOUR DATES GRID) - Span 7 */}
      <div className="col-span-1 xl:col-span-7 space-y-6">
        <div className="border-l-4 border-[#FFB800] pl-4">
          <h2 className="text-3xl font-extrabold uppercase tracking-tight text-white font-sans">
            {t.title}
          </h2>
          <span className="text-xs font-mono text-[#FFB800] uppercase tracking-widest font-semibold block mt-0.5">
            {t.subtitle}
          </span>
        </div>

        {/* Tour List Cards with Neon hover */}
        <div className="space-y-4">
          {tourEvents.map((ev) => {
            const isSoon = daysLeft[ev.id] !== undefined && daysLeft[ev.id] <= 90;
            return (
              <motion.div
                key={ev.id}
                whileHover={{ y: -3 }}
                className={`p-4 glass rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 card-shine transition-all duration-300 ${
                  ev.soldOut 
                    ? 'opacity-60' 
                    : isSoon 
                    ? 'border-[#00FFFF]/40 hover:border-[#00FFFF] hover:shadow-[0_0_15px_rgba(0,255,255,0.2)]' 
                    : 'border-white/10 hover:border-[#FF00FF]/50 hover:shadow-[0_0_15px_rgba(255,0,255,0.15)]'
                }`}
              >
                {/* Date slot */}
                <div className="flex items-center gap-3.5 flex-shrink-0 font-mono">
                  <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-[#FF00FF] flex flex-col items-center justify-center w-14 h-14">
                    <span className="text-sm font-bold leading-none">
                      {ev.date.split('-')[2]}
                    </span>
                    <span className="text-[8px] font-semibold mt-1">
                      {new Date(ev.date).toLocaleDateString('es', { month: 'short' }).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-white/40 block">AÑO 2026</span>
                    <span className="text-xs text-white/80 font-bold block">{ev.date}</span>
                  </div>
                </div>

                {/* City & Venue info */}
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] text-[#00FFFF] font-bold uppercase tracking-wider flex items-center gap-1.5">
                    <MapPin size={11} /> {ev.city}
                  </span>
                  
                  <h4 className="text-sm md:text-base font-sans font-bold text-white uppercase truncate tracking-wide mt-1">
                    {ev.venue}
                  </h4>
                  
                  {isSoon && !ev.soldOut && (
                    <span className="inline-block text-[8px] font-mono font-bold bg-[#00FFFF]/10 text-[#00FFFF] px-1.5 py-0.5 rounded mt-1.5 animate-pulse uppercase tracking-widest">
                      QUEDAN {daysLeft[ev.id]} DÍAS
                    </span>
                  )}
                </div>

                {/* Call to tickets */}
                <div className="flex-shrink-0 self-end md:self-auto font-mono">
                  {ev.soldOut ? (
                    <span className="py-2 px-4 rounded text-xs select-none bg-zinc-900 border border-zinc-800 text-zinc-500 font-extrabold uppercase tracking-widest">
                      {t.sold_out}
                    </span>
                  ) : (
                    <a
                      href={ev.ticketUrl}
                      target={ev.ticketUrl.startsWith('http') ? '_blank' : '_self'}
                      rel="noopener noreferrer"
                      className={`py-2 px-4 rounded text-xs cursor-pointer font-bold uppercase tracking-widest border transition-all duration-300 flex items-center gap-1.5 ${
                        isSoon 
                          ? 'bg-[#00FFFF]/10 border-[#00FFFF]/30 hover:bg-[#00FFFF]/20 text-[#00FFFF] hover:shadow-[0_0_10px_rgba(0,255,255,0.2)]' 
                          : 'bg-[#FF00FF]/10 border-[#FF00FF]/30 hover:bg-[#FF00FF]/25 text-[#FF00FF] hover:shadow-[0_0_10px_rgba(255,0,255,0.2)]'
                      }`}
                    >
                      <Ticket size={12} /> {t.tickets}
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic button to social updates */}
        <div className="pt-2">
          <a
            href="https://instagram.com/sistah_vibes"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center py-3.5 px-6 rounded-xl bg-black border border-white/5 hover:border-white/20 font-mono text-xs text-white/60 hover:text-white uppercase tracking-widest transition-all duration-300 text-center"
          >
            {t.btn_follow} →
          </a>
        </div>
      </div>

      {/* RIGHT COLUMN (BOOKING FORM + GEO COORDINATES) - Span 5 */}
      <div className="col-span-1 xl:col-span-5 space-y-8">
        
        {/* Holographic Hologram Email Banner */}
        <div className="p-6 neon-border-magenta glass rounded-2xl relative overflow-hidden flex flex-col justify-between h-48 sm:h-44 shadow-2xl relative scanlines">
          <div className="absolute inset-0 noise-bg opacity-[0.04]" />
          
          <div className="flex items-center justify-between font-mono relative z-10">
            <span className="text-[10px] text-[#FF00FF] font-bold tracking-widest uppercase flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-[#FF00FF] rounded-full animate-ping" />
              CANAL DE CORREO DIRECTO
            </span>
            <Mail size={16} className="text-[#FF00FF]" />
          </div>

          <div className="py-2 relative z-10">
            <span className="text-2xl sm:text-3xl font-mono text-white tracking-widest font-bold glow-magenta uppercase block border-b border-white/5 pb-2">
              leonsistahvibes<span className="text-[#FF00FF]">@</span>gmail.com
            </span>
          </div>

          <div className="flex items-center justify-between relative z-10 font-mono text-[11px]">
            <span className="text-white/40 uppercase">Atención rápida booking</span>
            <button
              onClick={handleCopyEmail}
              className="py-1 px-3 rounded bg-[#FF00FF]/10 text-[#FF00FF] hover:bg-[#FF00FF]/25 border border-[#FF00FF]/20 cursor-pointer font-bold uppercase transition-all flex items-center gap-1 hover:shadow-[0_0_8px_rgba(255,0,255,0.3)]"
            >
              <AnimatePresence mode="wait">
                {isCopied ? (
                  <motion.span 
                    key="copied" 
                    initial={{ scale: 0.8 }} 
                    animate={{ scale: 1 }} 
                    className="flex items-center gap-1"
                  >
                    <Check size={12} /> {tB.copied}
                  </motion.span>
                ) : (
                  <motion.span 
                    key="copy" 
                    initial={{ scale: 0.8 }} 
                    animate={{ scale: 1 }} 
                    className="flex items-center gap-1"
                  >
                    <Copy size={12} /> {tB.copy_email}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Neon Structured Inquiry Form */}
        <div className="p-6 glass neon-border-cyan rounded-2xl relative shadow-2xl">
          <span className="text-xs font-mono text-white/50 tracking-widest uppercase font-bold block mb-4 flex items-center gap-1.5">
            <Send size={13} className="text-[#00FFFF]" /> RESERVA DE EVENTO / BOOKING
          </span>

          <form onSubmit={handleFormSubmit} className="space-y-4 font-mono">
            
            {/* Input Name */}
            <div>
              <label className="text-[10px] text-white/40 uppercase block mb-1">
                {tB.name}
              </label>
              <input
                type="text"
                placeholder="Karla León"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={`w-full bg-black border rounded-lg p-2.5 text-xs text-white placeholder-white/20 transition-all outline-none ${
                  formErrors.name 
                    ? 'border-red-500 box-glow-magenta animate-shake' 
                    : 'border-white/10 focus:border-[#00FFFF] focus:ring-1 focus:ring-[#00FFFF]/30'
                }`}
              />
            </div>

            {/* Input Email */}
            <div>
              <label className="text-[10px] text-white/40 uppercase block mb-1">
                {tB.email}
              </label>
              <input
                type="email"
                placeholder="promotora@islandvibes.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={`w-full bg-black border rounded-lg p-2.5 text-xs text-white placeholder-white/20 transition-all outline-none ${
                  formErrors.email 
                    ? 'border-red-500 box-glow-magenta animate-shake' 
                    : 'border-white/10 focus:border-[#00FFFF] focus:ring-1 focus:ring-[#00FFFF]/30'
                }`}
              />
            </div>

            {/* Input Subject */}
            <div>
              <label className="text-[10px] text-white/40 uppercase block mb-1">
                {tB.subject}
              </label>
              <input
                type="text"
                placeholder="Rototom Sunsplash 2026 Line-up"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className={`w-full bg-black border rounded-lg p-2.5 text-xs text-white placeholder-white/20 transition-all outline-none ${
                  formErrors.subject 
                    ? 'border-red-500 box-glow-magenta animate-shake' 
                    : 'border-white/10 focus:border-[#00FFFF] focus:ring-1 focus:ring-[#00FFFF]/30'
                }`}
              />
            </div>

            {/* Input Message */}
            <div>
              <label className="text-[10px] text-white/40 uppercase block mb-1">
                {tB.message}
              </label>
              <textarea
                rows={3}
                placeholder="Detalle de fechas, requerimiento técnico, ciudad..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className={`w-full bg-black border rounded-lg p-2.5 text-xs text-white placeholder-white/20 transition-all outline-none resize-none ${
                  formErrors.message 
                    ? 'border-red-500 box-glow-magenta animate-shake' 
                    : 'border-white/10 focus:border-[#00FFFF] focus:ring-1 focus:ring-[#00FFFF]/30'
                }`}
              />
            </div>

            {/* Error disclaimer */}
            {Object.keys(formErrors).length > 0 && (
              <span className="text-[10px] text-red-500 flex items-center gap-1 font-bold">
                <AlertTriangle size={12} /> COMPRUEBA CAMPOS REQUERIDOS
              </span>
            )}

            {/* Submit Trigger Action Button */}
            <button
              type="submit"
              disabled={isSending}
              className={`w-full py-3 px-4 rounded-lg font-bold text-xs uppercase tracking-widest cursor-pointer transition-all duration-300 relative overflow-hidden flex items-center justify-center gap-2 ${
                isSuccess
                  ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-[0_0_15px_rgba(16,185,129,0.3)]'
                  : 'bg-gradient-to-r from-neon-magenta to-neon-violet hover:shadow-[0_0_15px_rgba(255,0,255,0.4)] text-black'
              }`}
            >
              <AnimatePresence mode="wait">
                {isSending ? (
                  <motion.span 
                    key="sending" 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    className="flex items-center gap-1.5"
                  >
                    <span className="w-2.5 h-2.5 rounded-full border border-black border-t-transparent animate-spin" />
                    {tB.btn_sending}
                  </motion.span>
                ) : isSuccess ? (
                  <motion.span 
                    key="success" 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    className="flex items-center gap-1.5"
                  >
                    <Check size={14} /> {tB.btn_success}
                  </motion.span>
                ) : (
                  <motion.span 
                    key="idle" 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    className="flex items-center gap-1.5"
                  >
                    <Send size={12} /> {tB.btn_send}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </form>
        </div>

        {/* Vector map coordinate box - Canarias Tenerife base */}
        <div className="p-4 bg-black/45 border border-white/5 rounded-2xl font-mono text-[10px] text-white/50 space-y-3">
          <div className="flex items-center justify-between text-white/40 border-b border-white/5 pb-2">
            <span>ISLA BASE COORDENADAS:</span>
            <span className="text-[#00FFFF] font-bold">TERRITORIO CANARIO (TENERIFE)</span>
          </div>

          <div className="h-24 relative rounded-lg border border-white/5 overflow-hidden bg-black/80 flex items-center justify-center">
            {/* Visual Vector Grid map drawing */}
            <div className="absolute inset-0 opacity-[0.03] circuit-grid" />
            
            {/* Minimal SVG of Canary Islands representation */}
            <svg viewBox="0 0 100 60" className="w-2/3 h-full opacity-35 stroke-[#00FFFF] fill-none stroke-1">
              {/* Tenerife stylized outline */}
              <path d="M45 25 L35 40 L50 45 L58 35 L52 22 Z" strokeWidth="1.5" fill="rgba(0, 255, 255, 0.05)" />
              {/* Gran canaria circular outline */}
              <circle cx="75" cy="40" r="8" fill="rgba(255, 0, 255, 0.03)" stroke="#FF00FF" strokeWidth="1.2" />
              {/* La gomera circle */}
              <circle cx="22" cy="42" r="3" stroke="#FFB800" />
              {/* Target glowing beacon over Tenerife */}
              <circle cx="48" cy="33" r="1.5" fill="#FF00FF" />
              <circle cx="48" cy="33" r="5" stroke="#FF00FF" strokeWidth="0.5" className="animate-ping" />
            </svg>

            {/* Glowing coordinate tooltip */}
            <div className="absolute bottom-2 left-2 bg-black/80 border border-white/10 px-1.5 py-0.5 rounded text-[8px] text-white/60">
              TENERIFE BASE: 28.4682° N, 16.2518° W
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
