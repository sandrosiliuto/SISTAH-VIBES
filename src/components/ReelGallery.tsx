import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Tv, Video, Heart, Share2, Compass, Layers } from 'lucide-react';
import { VideoItem, TranslationDict } from '../types';
import { videosList } from '../data';

interface ReelGalleryProps {
  t: TranslationDict['videos'];
}

export default function ReelGallery({ t }: ReelGalleryProps) {
  const [selectedVideo, setSelectedVideo] = useState<VideoItem>(videosList[0]);
  const [isRotating, setIsRotating] = useState(false);
  const [videoLikes, setVideoLikes] = useState<Record<string, number>>({
    'highlight-instagram': 492,
    'vid-rototom': 1205,
    'vid-afrofayah': 841
  });
  const [liked, setLiked] = useState<Record<string, boolean>>({});

  const handleSelectVideo = (video: VideoItem) => {
    if (video.id === selectedVideo.id) return;
    setIsRotating(true);
    setTimeout(() => {
      setSelectedVideo(video);
      setIsRotating(false);
    }, 400); // Wait for 3D spin flip timing
  };

  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (liked[id]) {
      setVideoLikes(prev => ({ ...prev, [id]: prev[id] - 1 }));
      setLiked(prev => ({ ...prev, [id]: false }));
    } else {
      setVideoLikes(prev => ({ ...prev, [id]: prev[id] + 1 }));
      setLiked(prev => ({ ...prev, [id]: true }));
      // synthesize a quick warm high percussive sound
      try {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioCtx) {
          const ctx = new AudioCtx();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(600, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.1);
          gain.gain.setValueAtTime(0.08, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.16);
        }
      } catch {}
    }
  };

  return (
    <div className="w-full relative">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Main 3D Glitched Video Play Stage */}
        <div className="col-span-1 lg:col-span-8">
          <motion.div
            animate={{ rotateY: isRotating ? 180 : 0, scale: isRotating ? 0.95 : 1 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="w-full relative rounded-2xl overflow-hidden bg-black aspect-video border border-white/10 shadow-2xl flex flex-col justify-between scanlines"
            style={{ perspective: '1000px' }}
          >
            {/* Real CRT Scanning Static Line Layer */}
            <div className="absolute inset-0 noise-bg opacity-[0.06] z-10 pointer-events-none" />
            
            {/* VHS Header Tracker Simulation */}
            <div className="absolute top-4 left-4 z-20 bg-black/60 backdrop-blur-md border border-[#00FFFF]/20 rounded px-2.5 py-1 text-[10px] font-mono text-[#00FFFF] flex items-center gap-1.5 uppercase select-none">
              <Tv size={12} className="text-[#FF00FF] animate-pulse" />
              <span>SISTAH CAMERA SOURCE: {selectedVideo.type === 'instagram' ? 'REEL_SOURCE' : 'HD_STAGE_CAM'}</span>
            </div>

            {/* VHS PLAY / REC Status */}
            <div className="absolute top-4 right-4 z-20 font-mono text-xs text-red-500 font-bold uppercase flex items-center gap-1 animate-pulse select-none">
              <span className="w-2.5 h-2.5 rounded-full bg-red-600 shadow-[0_0_8px_#EF4444]" />
              REC LIVE 24/04
            </div>

            {/* Main Video Frame Stream */}
            <div className="w-full h-full flex items-center justify-center relative overflow-hidden">
              {selectedVideo.id === 'highlight-instagram' ? (
                // Highly polished embed of Instagram Reel or simulation depending on client rendering
                <div className="w-full h-full relative group">
                  <iframe
                    src="https://www.instagram.com/p/C6Xy_e6sn7n/embed"
                    className="w-full h-full border-none opacity-90 group-hover:opacity-100 transition-all duration-300 pointer-events-auto"
                    title={selectedVideo.title}
                    allow="encrypted-media"
                    loading="lazy"
                  />
                  {/* Subtle retro glowing layer */}
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#FF00FF]/25 pointer-events-none transition-colors" />
                </div>
              ) : selectedVideo.id === 'vid-rototom' ? (
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=0&mute=1&controls=1"
                  title="Rototom Sunsplash"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  referrerPolicy="no-referrer"
                  className="w-full h-full opacity-95"
                />
              ) : (
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=0&mute=1&controls=1"
                  title="Afrofayah Festival Aftermovie"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  referrerPolicy="no-referrer"
                  className="w-full h-full opacity-95"
                />
              )}
            </div>

            {/* VHS Tracking & Bottom details panel */}
            <div className="p-4 bg-gradient-to-t from-black via-black/90 to-transparent border-t border-white/5 relative z-20 font-mono">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                <div>
                  <div className="text-[10px] text-[#FFB800] uppercase tracking-widest font-bold">VIBE PREVIEW ACTIVE</div>
                  <h4 className="text-sm font-bold text-white uppercase font-sans tracking-wide">
                    {selectedVideo.title}
                  </h4>
                </div>
                
                {/* Meta details with simulated VHS timestamp */}
                <div className="flex items-center gap-4 text-[10px] text-white/50">
                  <span className="flex items-center gap-1">
                    <button 
                      onClick={(e) => handleLike(selectedVideo.id, e)}
                      className={`transition-colors duration-200 cursor-pointer ${liked[selectedVideo.id] ? 'text-red-500' : 'hover:text-red-400'}`}
                    >
                      <Heart size={14} className={liked[selectedVideo.id] ? 'fill-current' : ''} />
                    </button>
                    {videoLikes[selectedVideo.id]} VALORACIONES
                  </span>
                  <span>TCR: 00:04:30:15</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Tape Selector Column (VHS Layout) */}
        <div className="col-span-1 lg:col-span-4 flex flex-col gap-4">
          <span className="text-xs font-mono text-white/40 uppercase tracking-widest block font-bold px-1 flex items-center gap-1.5">
            <Layers size={14} className="text-[#FF00FF]" /> CINTAS DE VÍDEO (VHS ARCHIVE)
          </span>

          <div className="space-y-3">
            {videosList.map((video) => {
              const isSelected = video.id === selectedVideo.id;
              
              return (
                <div
                  key={video.id}
                  onClick={() => handleSelectVideo(video)}
                  className={`group relative cursor-pointer rounded-xl overflow-hidden glass transition-all duration-300 flex items-center p-3 gap-4 ${
                    isSelected 
                      ? 'border-[#FF00FF] bg-gradient-to-r from-neon-magenta/10 to-transparent box-glow-magenta' 
                      : 'border-white/10 hover:border-white/25'
                  }`}
                >
                  {/* Miniature CRT picture */}
                  <div className="relative w-20 h-16 md:w-24 md:h-20 bg-black rounded overflow-hidden flex-shrink-0 border border-white/10">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover transition-transform duration-500 ${
                        isSelected ? 'scale-110 saturate-120' : 'opacity-60 group-hover:opacity-80 saturate-50'
                      }`}
                    />
                    
                    {/* VHS scanner glitch strip overlay */}
                    <div className="absolute inset-0 bg-red-500/10 mix-blend-color-dodge opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                    
                    {/* Play tiny icon overlay */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className={`p-1.5 rounded-full ${
                        isSelected ? 'bg-[#FF00FF] text-black' : 'bg-black/60 text-white group-hover:scale-110 transition-transform'
                      }`}>
                        <Play size={10} className="fill-current" />
                      </div>
                    </div>
                  </div>

                  {/* Tape Label Detail info */}
                  <div className="flex-1 flex flex-col justify-center min-w-0 font-mono">
                    {video.id === 'highlight-instagram' && (
                      <span className="text-[8px] bg-[#FFB800] text-black font-bold uppercase px-1 rounded self-start mb-1 tracking-widest">
                        DESTACADO
                      </span>
                    )}
                    
                    <h5 className="text-xs font-bold text-white uppercase font-sans truncate tracking-tight">
                      {video.title.split(' - ')[0]}
                    </h5>
                    
                    <span className="text-[9px] text-white/40 mt-1 uppercase flex items-center gap-1 truncate">
                      {video.type === 'instagram' ? <Compass size={10} /> : <Video size={10} />}
                      Plataforma: {video.type} · VHS 120min
                    </span>
                  </div>

                  {/* Tiny LED Light on active tape state */}
                  <div className="flex-shrink-0 px-1">
                    <div className={`w-2 h-2 rounded-full ${
                      isSelected ? 'bg-[#FF00FF] animate-ping' : 'bg-white/10'
                    }`} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Social connection shortcut */}
          <div className="p-4 bg-black/40 border border-white/5 rounded-xl font-mono text-[11px] text-white/50 leading-relaxed text-center">
            Pulsación de alta frecuencia. Entra en el perfil oficial <a href="https://instagram.com/sistah_vibes" target="_blank" rel="noopener noreferrer" className="text-[#00FFFF] underline hover:text-[#FF00FF] font-bold">@sistah_vibes</a> para capturar el feed diario en directo.
          </div>
        </div>

      </div>
    </div>
  );
}
