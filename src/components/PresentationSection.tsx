import { useState } from 'react';
import { ChevronRight, Heart, MessageCircle, PawPrint } from 'lucide-react';
import { PRESENTATION_IMAGE } from '../data/defaultConfig';

interface PresentationSectionProps {
  brandName: string;
  slogan: string;
  city: string;
  onOpenReception: () => void;
  onOpenWhatsAppFilter: (prefillNotes?: string) => void;
}

export function PresentationSection({
  brandName,
  slogan,
  city,
  onOpenReception,
  onOpenWhatsAppFilter,
}: PresentationSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="apresentacao"
      className="relative overflow-hidden bg-gradient-to-b from-[#E5F9FE] via-[#F7FDFF] to-[#DDF6FD] py-16 sm:py-24"
    >
      <div className="relative max-w-7xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-[2rem] overflow-hidden pink-card-frame bg-[#C6F2FC] aspect-[4/3]">
              {!imgError ? (
                <img
                  src={PRESENTATION_IMAGE}
                  alt={`Turma de cães reunida e feliz no pátio da ${brandName}`}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 text-[#082F49] font-display font-bold">
                  {brandName} · {city}
                </div>
              )}
            </div>

            <div
              className="absolute -bottom-5 -right-3 sm:right-2 w-16 h-16 rounded-full bg-gradient-to-br from-[#FF4DA6] to-[#E60073] border-4 border-white shadow-lg shadow-[#FF1E8E]/35 flex items-center justify-center text-white"
              aria-hidden="true"
            >
              <PawPrint className="w-7 h-7" />
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-sm font-bold text-[#FF1E8E] mb-2">
              DAY CARE E HOTELZINHO PARA CÃES · {city}
            </p>

            <h1 className="font-display text-[clamp(2rem,3.4vw,2.85rem)] font-extrabold leading-[1.1] tracking-tight text-[#082F49] text-balance mb-5">
              Um segundo lar para{' '}
              <span className="text-[#FF1E8E]">o seu melhor amigo!</span>
            </h1>

            <p className="text-base leading-relaxed text-[#234B64] mb-4">
              Aqui na <strong className="font-bold text-[#082F49]">{brandName}</strong>,
              oferecemos um ambiente preparado para proporcionar diversão,
              socialização, carinho e descanso.{' '}
              <span className="font-semibold text-[#0074A8]">{slogan}</span>
            </p>

            <p className="text-sm sm:text-base leading-relaxed text-[#355C73] mb-7">
              Tudo começa com uma{' '}
              <strong className="font-semibold text-[#082F49]">
                Avaliação Comportamental Gratuita (~2h)
              </strong>{' '}
              para conhecermos seu cão no pátio e no espaço de descanso, com
              atualizações diárias por fotos e vídeos no grupo do WhatsApp.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onOpenWhatsAppFilter(
                    'Quero agendar a Avaliação Comportamental Gratuita para o meu cão.',
                  )
                }
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full pink-glow-btn text-white font-semibold text-sm sm:text-base active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FF1E8E]"
              >
                <span>Agendar Avaliação Gratuita</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenReception}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white border border-[#00A6CE]/25 text-[#0074A8] hover:border-[#FF2E93]/50 hover:text-[#FF1E8E] font-semibold text-sm sm:text-base transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A6CE]"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Recepção IA 24h</span>
              </button>
            </div>
          </div>

          <div
            className="hidden lg:flex lg:col-span-2 items-center justify-center"
            aria-hidden="true"
          >
            <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-[#29D3F2] to-[#009EC7] shadow-xl shadow-[#009EC7]/25 flex items-center justify-center">
              <PawPrint className="w-16 h-16 text-white/95" />
              <Heart className="w-7 h-7 text-[#FF2E93] fill-[#FF2E93] absolute translate-y-2" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
