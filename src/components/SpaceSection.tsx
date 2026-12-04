import { useRef, useState } from 'react';
import { Heart, Pause, Play } from 'lucide-react';
import {
  DAYCARE_IMAGE,
  PATIO_VIDEO_URL,
  SPACE_REST_IMAGE,
} from '../data/defaultConfig';

interface SpaceSectionProps {
  brandName: string;
  city: string;
  onConsultOnboarding: () => void;
}

export function SpaceSection({
  brandName,
  city,
  onConsultOnboarding,
}: SpaceSectionProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [restImgError, setRestImgError] = useState(false);

  const toggleVideo = () => {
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
      id="espaco"
      className="relative overflow-hidden bg-gradient-to-b from-[#E0F5F7] via-[#007B84] via-12% to-[#07555D] text-white pt-32 pb-24 sm:pt-40 sm:pb-32"
    >
      <div
        className="pointer-events-none absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-[#E0F5F7] to-transparent"
        aria-hidden="true"
      />
      <div className="relative max-w-7xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end mb-14 sm:mb-20">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#B2ECEF] mb-3">
              O universo {brandName}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1] text-white text-balance">
              Um espaço feito para eles descansarem, brincarem e se sentirem em
              casa.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base sm:text-lg leading-relaxed text-white/90 mb-5">
              Pátio seguro, áreas de descanso confortáveis e supervisão atenta em
              todos os momentos. Cada detalhe foi pensado para reduzir o estresse
              e cultivar bem-estar real para cães de porte pequeno, médio e
              grande, além de gatos.
            </p>
            <button
              type="button"
              onClick={onConsultOnboarding}
              className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#B2ECEF] hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
            >
              <span>Conhecer como funciona o acolhimento</span>
              <Heart
                className="w-4 h-4 text-[#E12D39] fill-[#E12D39]"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          <div className="lg:col-span-5 relative rounded-[2.25rem] overflow-hidden aspect-[4/5] lg:aspect-auto lg:min-h-[520px] bg-[#0B4A50]">
            <video
              ref={videoRef}
              src={PATIO_VIDEO_URL}
              poster={DAYCARE_IMAGE}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              onClick={toggleVideo}
              aria-label={isPlaying ? 'Pausar vídeo do pátio' : 'Reproduzir vídeo do pátio'}
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-[#053B40]/65 hover:bg-[#053B40]/90 backdrop-blur-sm text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Play className="w-4 h-4 translate-x-[1px]" aria-hidden="true" />
              )}
            </button>

            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#053B40]/85 via-[#053B40]/35 to-transparent flex items-end p-6 sm:p-8"
              aria-hidden="true"
            >
              <div>
                <p className="font-display text-lg sm:text-xl font-semibold text-white">
                  Socialização alegre no pátio
                </p>
                <p className="text-xs sm:text-sm text-white/85 mt-1">
                  Brincadeiras acompanhadas em ambiente seguro e acolhedor
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 relative rounded-[2.25rem] overflow-hidden aspect-[16/10] lg:aspect-auto lg:min-h-[520px] bg-[#0B4A50] flex items-center justify-center">
            {!restImgError ? (
              <img
                src={SPACE_REST_IMAGE}
                alt={`Ambiente iluminado com madeira natural, almofadas turquesa, cães e gatos descansando tranquilos na ${brandName}`}
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                onError={() => setRestImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <p className="text-white/85 font-display text-lg p-8">
                Espaço de descanso {brandName}
              </p>
            )}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#053B40]/80 via-transparent to-transparent flex items-end p-6 sm:p-10"
              aria-hidden="true"
            >
              <div className="max-w-lg">
                <p className="font-display text-xl sm:text-2xl font-semibold text-white">
                  O melhor espaço para o seu pet!
                </p>
                <p className="text-sm text-white/85 mt-1">
                  Cuidado tranquilo, afetuoso e acompanhado de perto em {city}.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12 mt-14 sm:mt-16 pt-10 border-t border-white/15">
          <div>
            <h3 className="font-display text-lg font-semibold text-white mb-2">
              Acolhimento por porte e perfil
            </h3>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              Respeitamos o porte, a energia e o tempo de adaptação de cada cão
              ou gato para que todos convivam com segurança.
            </p>
          </div>
          <div>
            <h3 className="font-display text-lg font-semibold text-white mb-2">
              Atenção a horários e cuidados
            </h3>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              Conferimos vacinas, horários de medicação e itens pessoais do seu
              pet desde o primeiro contato.
            </p>
          </div>
          <div>
            <h3 className="font-display text-lg font-semibold text-white mb-2">
              Proximidade com o tutor
            </h3>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              Comunicação aberta pelo WhatsApp e recepção virtual 24h para
              responder dúvidas a qualquer hora.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
