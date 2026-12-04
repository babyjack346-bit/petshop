import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ChevronDown, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { HERO_POSTER_URL, HERO_VIDEO_URL } from '../data/defaultConfig';

interface HeroSectionProps {
  brandName: string;
}

export function HeroSection({ brandName }: HeroSectionProps) {
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [videoReady, setVideoReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  return (
    <section
      ref={containerRef}
      id="inicio"
      aria-label={brandName}
      className="relative w-full h-[100dvh] min-h-[580px] pt-16 overflow-hidden bg-gradient-to-br from-[#0096A0] via-[#00A7B2] to-[#007D86]"
    >
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { scale: mediaScale, y: mediaY }
        }
        className="relative w-full h-full will-change-transform"
      >
        <img
          src={HERO_POSTER_URL}
          alt={`${brandName} – Estética e Pet Shop. O cuidado que seu pet merece.`}
          fetchPriority="high"
          decoding="sync"
          className="w-full h-full object-cover object-center"
        />

        <video
          ref={videoRef}
          src={HERO_VIDEO_URL}
          poster={HERO_POSTER_URL}
          autoPlay={!prefersReducedMotion}
          muted={isMuted}
          loop
          playsInline
          preload="auto"
          onCanPlay={() => setVideoReady(true)}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </motion.div>

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#008E97] via-transparent to-[#006F77]/15"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 inset-x-0 h-32 sm:h-40 bg-gradient-to-t from-[#008E97] via-[#008E97]/55 to-transparent"
        aria-hidden="true"
      />

      <div className="absolute bottom-6 inset-x-0 z-10 max-w-7xl mx-auto px-6 sm:px-10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={togglePlayback}
            aria-label={isPlaying ? 'Pausar vídeo principal' : 'Reproduzir vídeo principal'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#053B40]/55 hover:bg-[#053B40]/80 backdrop-blur-sm text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Play className="w-4 h-4 translate-x-[1px]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Ativar som do vídeo' : 'Silenciar vídeo'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#053B40]/55 hover:bg-[#053B40]/80 backdrop-blur-sm text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Volume2 className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>

        <a
          href="#apresentacao"
          aria-label="Rolar para apresentação"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/18 hover:bg-white/28 backdrop-blur-sm text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <span>Conhecer a {brandName}</span>
          <ChevronDown className="w-4 h-4" aria-hidden="true" />
        </a>

        <span className="w-20" aria-hidden="true" />
      </div>
    </section>
  );
}
