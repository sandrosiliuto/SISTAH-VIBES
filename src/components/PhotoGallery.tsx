import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Filter, X, Sparkles, ZoomIn, Heart } from 'lucide-react';
import { GalleryItem, TranslationDict } from '../types';
import { galleryItems } from '../data';

interface PhotoGalleryProps {
  t: TranslationDict['gallery'];
}

export default function PhotoGallery({ t }: PhotoGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [likes, setLikes] = useState<Record<string, number>>({});
  const [particles, setParticles] = useState<{ id: number; top: number; left: number; size: number }[]>([]);

  const handleOpenLightbox = (item: GalleryItem) => {
    setSelectedItem(item);
    
    // Procedural sound synth trigger on click
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.setValueAtTime(800, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1500, ctx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.04, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.1);
      }
    } catch {}

    // Generate lightweight random dispersing particle coords for the lightbox effect
    const newParticles = Array.from({ length: 15 }).map((_, idx) => ({
      id: idx,
      top: 30 + Math.random() * 40, // 30% to 70%
      left: 30 + Math.random() * 40, // 30% to 70%
      size: Math.random() * 6 + 2 // 2px to 8px
    }));
    setParticles(newParticles);
  };

  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikes((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1
    }));
  };

  // Categories list
  const categories = [
    { id: 'all', label: t.filter_all },
    { id: 'afrohouse', label: 'Afro House' },
    { id: 'reggae', label: 'Reggae' },
    { id: 'rototom', label: 'Rototom' },
    { id: 'backstage', label: 'Backstage' }
  ];

  // Filtering list
  const filteredItems = activeCategory === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <div className="w-full">
      {/* Category Filter Buttons */}
      <div className="flex flex-wrap justify-center items-center gap-2 mb-8 font-mono">
        <span className="text-xs text-white/40 uppercase mr-2 tracking-widest flex items-center gap-1">
          <Filter size={12} /> Filtro:
        </span>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`py-1.5 px-4 rounded-full text-xs uppercase tracking-widest font-semibold cursor-pointer transition-all duration-350 border ${
              activeCategory === cat.id
                ? 'bg-gradient-to-r from-neon-magenta to-neon-violet border-transparent text-black font-bold shadow-[0_0_12px_rgba(255,0,255,0.4)]'
                : 'bg-black/40 border-white/10 text-white/60 hover:text-white hover:border-white/30'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Masonry-like Grid Layout */}
      <motion.div 
        layout
        className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.35 }}
              onClick={() => handleOpenLightbox(item)}
              className="break-inside-avoid relative rounded-2xl overflow-hidden glass group cursor-pointer hover:border-[#00FFFF]/50 group-hover:shadow-[0_0_20px_rgba(0,255,255,0.15)] transition-all duration-300"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full object-cover rounded-2xl transition-transform duration-700 ease-out group-hover:scale-105 saturate-[0.85] group-hover:saturate-110"
              />

              {/* Glowing overlay styled on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
                <div className="flex justify-end">
                  <div className="p-2 rounded-full bg-black/60 border border-white/20 backdrop-blur-md">
                    <ZoomIn size={14} className="text-white" />
                  </div>
                </div>
                
                <div className="font-mono">
                  <span className="text-[9px] text-[#00FFFF] uppercase tracking-widest font-bold">
                    {item.category}
                  </span>
                  <h4 className="text-sm font-sans font-bold text-white uppercase tracking-tight mt-0.5">
                    {item.title}
                  </h4>
                  
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/10">
                    <button
                      onClick={(e) => handleLike(item.id, e)}
                      className="flex items-center gap-1.5 text-[10px] text-white/70 hover:text-red-400 Transition-colors"
                    >
                      <Heart size={12} className="fill-red-500/20 text-red-500 hover:fill-red-500" />
                      <span>{likes[item.id] || idxToLikes(item.id)} VIBES</span>
                    </button>
                    <span className="text-[8px] text-white/40 uppercase">ROTOTOM LINK</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox Modal Layer with Dispersing Neon Particles */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md font-mono"
            onClick={() => setSelectedItem(null)}
          >
            {/* Ambient Backlight Aura */}
            <div className="absolute h-96 w-96 rounded-full bg-[#FF00FF]/5 blur-[120px] pointer-events-none" />
            <div className="absolute h-96 w-96 rounded-full bg-[#00FFFF]/5 blur-[120px] pointer-events-none" />

            {/* Glowing Dispersing Particles Representation on active Load */}
            {particles.map((p) => (
              <motion.div
                key={p.id}
                initial={{ scale: 0, opacity: 0.9, y: 0, x: 0 }}
                animate={{
                  scale: [1, 2, 0],
                  opacity: [0.8, 0.4, 0],
                  y: (Math.random() - 0.5) * 350,
                  x: (Math.random() - 0.5) * 350
                }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="absolute rounded-full pointer-events-none z-10"
                style={{
                  top: `${p.top}%`,
                  left: `${p.left}%`,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  backgroundColor: p.id % 2 === 0 ? '#FF00FF' : '#00FFFF',
                  boxShadow: p.id % 2 === 0 ? '0 0 10px #FF00FF' : '0 0 10px #00FFFF'
                }}
              />
            ))}

            <motion.div
              initial={{ scale: 0.9, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 15 }}
              transition={{ type: "spring", damping: 25, stiffness: 180 }}
              className="relative max-w-4xl w-full bg-[#111111] border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button top-right corner */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/60 hover:bg-black border border-white/10 text-white/80 hover:text-white transition-all cursor-pointer box-glow-magenta"
              >
                <X size={18} />
              </button>

              {/* Left Column: Big Image Display */}
              <div className="flex-1 max-h-[70vh] flex items-center justify-center bg-black">
                <img
                  src={selectedItem.imageUrl}
                  alt={selectedItem.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Right Column: Label detail and Meta values */}
              <div className="w-full md:w-80 p-6 flex flex-col justify-between border-t md:border-t-0 md:border-l border-white/10 bg-[#121212]">
                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] bg-gradient-to-r from-neon-magenta to-neon-violet text-black font-extrabold uppercase px-2 py-0.5 rounded-full tracking-widest">
                      {selectedItem.category}
                    </span>
                    <h3 className="text-xl font-bold font-sans text-white uppercase tracking-tight mt-3">
                      {selectedItem.title}
                    </h3>
                  </div>

                  <p className="text-xs text-white/50 leading-relaxed font-mono pt-1">
                    Captura oficial de alta fidelidad tomada durante el tour de Sistah Vibes en directo, sintonizando ritmos de afro house y dancehall global en Canarias.
                  </p>
                </div>

                <div className="space-y-4 pt-6 border-t border-white/5">
                  <div className="flex items-center justify-between text-xs font-mono text-white/70">
                    <span>VIBES EN CONEXIÓN:</span>
                    <button
                      onClick={(e) => handleLike(selectedItem.id, e)}
                      className="flex items-center gap-1 px-3 py-1 bg-[#FF00FF]/10 text-[#FF00FF] hover:bg-[#FF00FF]/30 hover:shadow-[0_0_10px_rgba(255,0,255,0.2)] rounded-lg transition-all"
                    >
                      <Sparkles size={12} />
                      <span>{likes[selectedItem.id] || idxToLikes(selectedItem.id)} VIBES</span>
                    </button>
                  </div>
                  
                  <div className="text-[10px] flex justify-between text-white/40 uppercase">
                    <span>UBICACIÓN BASE: </span>
                    <span className="text-white/80">Canarias, Rototom</span>
                  </div>
                  <div className="text-[10px] flex justify-between text-white/40 uppercase">
                    <span>SOPORTE: </span>
                    <span className="text-white/80">Cámara digital HD</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Pseudo random generator for default likes count
function idxToLikes(id: string): number {
  const charCodeSum = id.split('').reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
  return (charCodeSum % 40) + 124;
}
