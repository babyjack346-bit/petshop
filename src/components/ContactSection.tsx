import {
  ExternalLink,
  Heart,
  MapPin,
  MessageCircle,
  SlidersHorizontal,
} from 'lucide-react';
import {
  FACEBOOK_PAGE_NAME,
  OFFICIAL_LOGO_URL,
} from '../data/defaultConfig';

interface ContactSectionProps {
  brandName: string;
  city: string;
  address: string;
  mapsUrl: string;
  instagramHandle: string;
  onOpenReception: () => void;
  onOpenWhatsAppFilter: (prefillNotes?: string) => void;
  onOpenLocationSettings: () => void;
}

export function ContactSection({
  brandName,
  city,
  address,
  mapsUrl,
  instagramHandle,
  onOpenReception,
  onOpenWhatsAppFilter,
  onOpenLocationSettings,
}: ContactSectionProps) {
  const cleanInstagram = instagramHandle.replace(/^@/, '').trim() || 'familiapet_daycare';

  return (
    <section
      id="contato"
      className="relative overflow-hidden bg-gradient-to-r from-[#0082B3] via-[#00A8CC] to-[#005B87] text-white"
    >
      {/* Top pink wave border */}
      <div className="pointer-events-none w-full leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-12 sm:h-16 block"
        >
          <path
            d="M0 0H1440V22C1180 72 860 12 620 42C360 74 160 52 0 18V0Z"
            fill="#E6FAFE"
          />
          <path
            d="M0 18C160 52 360 74 620 42C860 12 1180 72 1440 22V38C1180 86 860 28 620 56C360 88 160 66 0 34V18Z"
            fill="#FF1E8E"
          />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 text-center lg:text-left">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold leading-[1.12] tracking-tight text-white text-balance">
              Venha fazer parte da nossa{' '}
              <span className="text-[#FFD1EA]">família!</span>
            </h2>

            <div className="mt-4 flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xs sm:text-sm text-white/90">
              <MapPin className="w-4 h-4 text-[#FF5BAE] shrink-0" aria-hidden="true" />
              <span>
                {address.trim()
                  ? address
                  : `${city} · Day Care Seg–Sex (7h–19h) · Hotelzinho todos os dias`}
              </span>
            </div>

            <p className="mt-2 text-xs text-white/85">
              Visitas ao espaço: sábados e domingos com agendamento prévio de 48h ·
              Instagram{' '}
              <a
                href={`https://instagram.com/${cleanInstagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline underline-offset-2 hover:text-[#FFD1EA]"
              >
                @{cleanInstagram}
              </a>{' '}
              · Facebook: {FACEBOOK_PAGE_NAME}
            </p>

            <div className="mt-3 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              {mapsUrl.trim() && (
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-white underline underline-offset-4 hover:text-[#FFD1EA]"
                >
                  <span>Abrir mapa</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                onClick={onOpenLocationSettings}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-white/85 hover:text-white cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {address.trim()
                    ? 'Editar endereço e mapa'
                    : 'Inserir endereço e mapa'}
                </span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-center text-center gap-3">
            <button
              type="button"
              onClick={() => onOpenWhatsAppFilter()}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full pink-glow-btn text-white font-display font-bold text-base sm:text-lg active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              <span>Fale Conosco Agora</span>
            </button>

            <p className="text-sm font-medium text-white/90">
              Agende sua Avaliação Comportamental Gratuita!
            </p>

            <button
              type="button"
              onClick={onOpenReception}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer"
            >
              <Heart
                className="w-3.5 h-3.5 text-[#FF5BAE] fill-[#FF5BAE]"
                aria-hidden="true"
              />
              <span>Tirar dúvidas com a Recepção IA 24h</span>
            </button>
          </div>

          <div className="lg:col-span-3 flex justify-center lg:justify-end">
            <div className="relative p-2 rounded-full bg-gradient-to-br from-[#29D3F2] via-white to-[#FF2E93] shadow-2xl">
              <img
                src={OFFICIAL_LOGO_URL}
                alt={`Logo oficial ${brandName} – Day Care e Hotelzinho em ${city}`}
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                className="w-32 h-32 sm:w-36 sm:h-36 rounded-full object-cover bg-white p-1"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom pink wave transition into dark footer */}
      <div className="pointer-events-none w-full leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 70"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-10 sm:h-14 block"
        >
          <path
            d="M0 32C280 -8 640 62 960 28C1180 6 1340 16 1440 34V70H0V32Z"
            fill="#FF1E8E"
          />
          <path
            d="M0 44C280 6 640 74 960 40C1180 18 1340 28 1440 46V70H0V44Z"
            fill="#041421"
          />
        </svg>
      </div>
    </section>
  );
}
