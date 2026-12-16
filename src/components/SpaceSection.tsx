import { useEffect, useRef, useState } from 'react';
import {
  BedDouble,
  Camera,
  ChevronLeft,
  ChevronRight,
  Expand,
  Heart,
  Pause,
  PawPrint,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { GALLERY_ITEMS, SLEEP_ROOM_VIDEO_URL } from '../data/defaultConfig';

interface SpaceSectionProps {
  brandName: string;
  onConsultOnboarding: () => void;
}

export function SpaceSection({
  brandName,
  onConsultOnboarding,
}: SpaceSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const sleepVideoRef = useRef<HTMLVideoElement>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [isVideoMuted, setIsVideoMuted] = useState(true);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  const toggleSleepVideoPlay = () => {
    const video = sleepVideoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsVideoPlaying(true);
    } else {
      video.pause();
      setIsVideoPlaying(false);
    }
  };

  const toggleSleepVideoMute = () => {
    const video = sleepVideoRef.current;
    if (!video) return;
    const nextMuted = !isVideoMuted;
    video.muted = nextMuted;
    setIsVideoMuted(nextMuted);
  };

  const activeItem =
    activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section
      id="espaco"
      className="relative overflow-hidden bg-gradient-to-b from-[#DDF6FD] via-[#BCEFFB] to-[#DDF6FD] py-16 sm:py-24"
    >
      <div className="relative max-w-7xl mx-auto px-6 sm:px-10">
        <div className="flex flex-col items-center text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-3 mb-2">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#00A6CE]/20 text-[#0074A8]">
              <PawPrint className="w-5 h-5" aria-hidden="true" />
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#082F49]">
              Nossa <span className="text-[#FF1E8E]">Estrutura</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#234B64] max-w-2xl">
            Pátio amplo, brincadeiras com água e brinquedos, área arborizada e
            sala de descanso adaptada sem canis, baias ou gaiolas na {brandName}.
          </p>
        </div>

        {/* Destaque em vídeo: Sala de Descanso do Hotelzinho e Day Care */}
        <div className="mb-10 bg-white rounded-[2rem] p-5 sm:p-8 border border-white shadow-[0_18px_42px_-14px_rgba(0,116,168,0.28)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="lg:col-span-6 relative rounded-[1.5rem] overflow-hidden pink-card-frame bg-[#062E46] aspect-video">
              <video
                ref={sleepVideoRef}
                src={SLEEP_ROOM_VIDEO_URL}
                autoPlay
                muted={isVideoMuted}
                loop
                playsInline
                preload="metadata"
                className="w-full h-full object-contain bg-[#062E46]"
              />

              <div className="absolute bottom-3 left-3 z-10 flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleSleepVideoPlay}
                  aria-label={
                    isVideoPlaying
                      ? 'Pausar vídeo da sala de descanso'
                      : 'Reproduzir vídeo da sala de descanso'
                  }
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#062E46]/75 hover:bg-[#FF1E8E] text-white transition-colors cursor-pointer"
                >
                  {isVideoPlaying ? (
                    <Pause className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Play className="w-4 h-4 translate-x-[1px]" aria-hidden="true" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={toggleSleepVideoMute}
                  aria-label={isVideoMuted ? 'Ativar áudio' : 'Silenciar áudio'}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#062E46]/75 hover:bg-[#FF1E8E] text-white transition-colors cursor-pointer"
                >
                  {isVideoMuted ? (
                    <VolumeX className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Volume2 className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF1E8E]">
                <BedDouble className="w-4 h-4" aria-hidden="true" />
                <span>Um espaço preparado para descansar</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#082F49] leading-tight">
                Nada de canis, baias ou gaiolas na hora de dormir
              </h3>

              <p className="text-sm sm:text-base text-[#355C73] leading-relaxed">
                Aqui os cães descansam juntos em uma sala adaptada, limpa e
                aconchegante, com caminhas individuais e mantinhas para se
                sentirem em casa tanto na pausa do Day Care quanto durante a
                noite no Hotelzinho.
              </p>

              <div className="rounded-xl bg-[#F4FCFF] border border-[#00A6CE]/18 p-4 flex items-start gap-3">
                <Camera
                  className="w-5 h-5 text-[#0074A8] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="text-xs sm:text-sm text-[#234B64] leading-relaxed">
                  <strong className="text-[#082F49]">
                    Grupo exclusivo no WhatsApp:
                  </strong>{' '}
                  enviamos fotos e vídeos reais ao longo do dia para você
                  acompanhar as brincadeiras e os momentos de descanso.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Ampliar foto: ${item.title}`}
              className="group relative rounded-2xl overflow-hidden bg-white p-1.5 shadow-[0_12px_28px_-10px_rgba(0,116,168,0.28)] border border-white hover:border-[#FF2E93] transition-all duration-200 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1E8E]"
            >
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#C6F2FC]">
                <img
                  src={item.image}
                  alt={item.alt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.05]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#062E46]/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3.5">
                  <div>
                    <p className="text-[11px] font-medium text-[#B9F2FF]">
                      {item.category}
                    </p>
                    <p className="font-display text-sm font-semibold text-white">
                      {item.title}
                    </p>
                  </div>
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#FF1E8E] text-white shrink-0">
                    <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={onConsultOnboarding}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/90 hover:bg-white border border-[#00A6CE]/25 hover:border-[#FF2E93]/45 text-sm font-semibold text-[#082F49] hover:text-[#FF1E8E] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1E8E]"
          >
            <Heart
              className="w-4 h-4 text-[#FF1E8E] fill-[#FF1E8E]"
              aria-hidden="true"
            />
            <span>
              Agendar avaliação gratuita ou visita (sáb/dom com 48h de
              antecedência)
            </span>
          </button>
        </div>
      </div>

      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#041421]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Fechar foto"
              className="absolute -top-12 right-0 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#FF1E8E] hover:brightness-110 text-white transition-all cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="relative w-full max-h-[75vh] rounded-[2rem] overflow-hidden bg-[#062E46] border-2 border-[#FF2E93]/70 flex items-center justify-center">
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto max-w-full object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + GALLERY_ITEMS.length) %
                      GALLERY_ITEMS.length,
                  )
                }
                aria-label="Foto anterior"
                className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#041421]/70 hover:bg-[#FF1E8E] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex + 1) % GALLERY_ITEMS.length)
                }
                aria-label="Próxima foto"
                className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#041421]/70 hover:bg-[#FF1E8E] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 text-center text-white">
              <p className="text-xs text-[#7CE5FA]">{activeItem.category}</p>
              <p className="font-display text-lg font-semibold mt-0.5">
                {activeItem.title}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
