import { useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { PRESENTATION_IMAGE } from '../data/defaultConfig';

interface PresentationSectionProps {
  brandName: string;
  slogan: string;
  city: string;
  onOpenReception: () => void;
  onOpenWhatsAppFilter: () => void;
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
      className="relative overflow-hidden bg-gradient-to-b from-[#008E97] via-[#B2ECEF] via-12% to-[#F6FCFC] to-26% pt-28 pb-24 sm:pt-36 sm:pb-32"
    >
      <div
        className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-[#3EC4CE]/20 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative max-w-7xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="mb-7">
              <BrandMark showWordmark={false} size="lg" />
            </div>

            <p className="text-sm font-medium text-[#075B62]/90 tracking-wide mb-4">
              {city} <span aria-hidden="true">·</span> Creche, Pousada e Estética
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#073A40] text-balance mb-6">
              Um lugar especial para quem faz parte da sua família.
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#1E4F54] max-w-xl mb-5">
              Na <strong className="font-semibold text-[#075B62]">{brandName}</strong>,
              cada cão e cada gato é recebido com respeito ao seu jeito único,
              carinho genuíno e atenção aos detalhes que trazem tranquilidade para
              quem ama.
            </p>

            <p className="text-base leading-relaxed text-[#2C6166] max-w-xl mb-9">
              Mais do que uma creche, pousada e pet shop em Curitiba, construímos
              uma rotina leve, alegre e acolhedora para que seu companheiro viva
              experiências seguras e cheias de afeto — com{' '}
              <span className="font-medium text-[#075B62]">
                {slogan.toLowerCase()}
              </span>
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenReception}
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#008E97] to-[#00A7B2] text-white font-semibold text-sm sm:text-base hover:brightness-105 active:scale-[0.98] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#008E97]"
              >
                <MessageCircle
                  className="w-4 h-4 transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                <span className="whitespace-nowrap">
                  Conversar com nossa recepção
                </span>
              </button>

              <button
                type="button"
                onClick={onOpenWhatsAppFilter}
                className="group inline-flex items-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-[#075B62] hover:text-[#008E97] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008E97] rounded-full"
              >
                <span>Falar no WhatsApp</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex items-stretch">
            <div className="relative w-full min-h-[340px] lg:min-h-[500px] rounded-[2.25rem] overflow-hidden bg-gradient-to-br from-[#B2ECEF] to-[#008E97]/30 flex items-center justify-center">
              {!imgError ? (
                <img
                  src={PRESENTATION_IMAGE}
                  alt={`Cães convivendo felizes no pátio da ${brandName}`}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="p-8 text-center text-[#075B62]">
                  <BrandMark showWordmark={false} className="mb-3" size="lg" />
                  <p className="font-display font-semibold">{brandName}</p>
                </div>
              )}

              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#073A40]/70 via-[#073A40]/25 to-transparent flex items-end p-7"
                aria-hidden="true"
              >
                <p className="text-white/95 text-sm font-medium tracking-wide">
                  Cães acolhidos com atenção, diversão e tranquilidade
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
