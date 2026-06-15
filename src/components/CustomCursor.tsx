import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState<{ x: number; y: number; id: number }[]>([]);
  const [isMobile, setIsMobile] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    // Check if device is desktop
    const checkDevice = () => {
      const mobileStatus = 
        window.innerWidth < 768 || 
        ('ontouchstart' in window) || 
        (navigator.maxTouchPoints > 0);
      setIsMobile(mobileStatus);
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);

    if (isMobile) return;

    let trailId = 0;
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      
      // Update trailing sparks trail (rate limited list size)
      setTrail((prev) => {
        const nextTrail = [...prev, { x: e.clientX, y: e.clientY, id: trailId++ }];
        if (nextTrail.length > 8) {
          nextTrail.shift();
        }
        return nextTrail;
      });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.closest('button') || 
        target.closest('a') ||
        target.classList.contains('cursor-pointer')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('resize', checkDevice);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <>
      {/* Primary Laser Pointer */}
      <div
        className="custom-cursor pointer-events-none fixed z-50 bg-gradient-to-r from-[#FF00FF] to-[#00FFFF]"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          width: isHovered ? '24px' : '10px',
          height: isHovered ? '24px' : '10px',
          boxShadow: isHovered 
            ? '0 0 20px #FF00FF, 0 0 10px #00FFFF' 
            : '0 0 10px #FF00FF, 0 0 5px #00FFFF',
          transform: 'translate(-50%, -50%)',
          transition: 'width 0.15s, height 0.15s, opacity 0.15s',
          opacity: 0.85
        }}
      />

      {/* Trailing particles */}
      {trail.map((spark, idx) => {
        const scale = (idx + 1) / trail.length;
        const opacity = (idx + 1) / trail.length * 0.45;
        const size = scale * 5;
        
        return (
          <div
            key={spark.id}
            className="pointer-events-none fixed z-40 rounded-full"
            style={{
              left: `${spark.x}px`,
              top: `${spark.y}px`,
              width: `${size}px`,
              height: `${size}px`,
              backgroundColor: idx % 2 === 0 ? '#00FFFF' : '#FF00FF',
              boxShadow: idx % 2 === 0 ? '0 0 10px #00FFFF' : '0 0 10px #FF00FF',
              transform: 'translate(-50%, -50%)',
              opacity: opacity,
              transition: 'opacity 0.2s ease-out'
            }}
          />
        );
      })}
    </>
  );
}
