import { useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { HERO_VIDEO_URL } from '../data/defaultConfig';

interface HeroSectionProps {
  brandName: string;
}

export function HeroSection({ brandName }: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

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

  return (
    <section
      id="inicio"
      aria-label={brandName}
      className="relative w-full pt-16 overflow-hidden bg-gradient-to-b from-[#0074A8] via-[#00A8CC] to-[#0094BA]"
    >
      <div className="relative w-full aspect-video">
        <video
          ref={videoRef}
          src={HERO_VIDEO_URL}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="w-full h-full block object-contain"
        />

        <button
          type="button"
          onClick={togglePlayback}
          aria-label={
            isPlaying ? 'Pausar vídeo principal' : 'Reproduzir vídeo principal'
          }
          className="absolute top-3 left-3 sm:top-5 sm:left-6 z-20 inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#062E46]/55 hover:bg-[#062E46]/80 backdrop-blur-sm text-white ring-1 ring-white/25 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Play className="w-4 h-4 translate-x-[1px]" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Signature pink & cyan curved wave transition into Services (without overlapping the video) */}
      <div
        className="pointer-events-none relative z-10 w-full leading-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-10 sm:h-16 block"
        >
          <path
            d="M0 16C280 78 520 0 720 30C920 60 1180 82 1440 16V96H0V16Z"
            fill="#FF1E8E"
          />
          <path
            d="M0 34C290 90 530 12 720 42C910 72 1170 92 1440 32V96H0V34Z"
            fill="#FFFFFF"
            fillOpacity="0.65"
          />
          <path
            d="M0 48C300 98 540 24 720 54C900 84 1160 100 1440 46V96H0V48Z"
            fill="#E5F9FE"
          />
        </svg>
      </div>
    </section>
  );
}
