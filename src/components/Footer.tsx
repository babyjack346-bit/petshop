import { Instagram, MessageCircle, SlidersHorizontal } from 'lucide-react';
import {
  formatBrazilianPhone,
  OFFICIAL_LOGO_URL,
} from '../data/defaultConfig';

interface FooterProps {
  brandName: string;
  slogan: string;
  city: string;
  phoneDigits: string;
  instagramHandle: string;
  onOpenWhatsAppFilter: () => void;
  onOpenSettings: () => void;
  onOpenSocialSettings: () => void;
}

export function Footer({
  brandName,
  slogan,
  city,
  phoneDigits,
  instagramHandle,
  onOpenWhatsAppFilter,
  onOpenSettings,
  onOpenSocialSettings,
}: FooterProps) {
  const formattedPhone = formatBrazilianPhone(phoneDigits);
  const cleanInstagram = instagramHandle.replace(/^@/, '').trim();

  return (
    <footer className="relative bg-gradient-to-b from-[#D4F3F5] via-[#007D85] via-14% to-[#05454B] text-white pt-32 sm:pt-36 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center pb-14 border-b border-white/15">
          <div className="md:col-span-6 flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <img
              src={OFFICIAL_LOGO_URL}
              alt={`Logo oficial ${brandName} – Creche e Pousada`}
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl object-contain bg-white p-1.5 shrink-0"
            />
            <div>
              <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {brandName}
              </p>
              <p className="text-base text-[#B2ECEF] mt-1 font-medium">
                {slogan}
              </p>
              <p className="text-sm text-white/75 mt-2">
                Creche e Pousada · {city}
              </p>
            </div>
          </div>

          <div className="md:col-span-6 flex flex-col sm:flex-row md:justify-end gap-8 sm:gap-12">
            <div>
              <p className="text-xs font-medium text-[#B2ECEF] mb-2">
                Atendimento
              </p>
              <button
                type="button"
                onClick={onOpenWhatsAppFilter}
                className="inline-flex items-center gap-2 text-base font-semibold text-white hover:text-[#B2ECEF] transition-colors tabular-nums cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{formattedPhone}</span>
              </button>
              <p className="text-xs text-white/70 mt-1">
                Recepção virtual disponível 24h
              </p>
            </div>

            <div>
              <p className="text-xs font-medium text-[#B2ECEF] mb-2">
                Instagram
              </p>
              {cleanInstagram ? (
                <a
                  href={`https://instagram.com/${cleanInstagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-white/90 hover:text-white transition-colors"
                >
                  <Instagram className="w-4 h-4" aria-hidden="true" />
                  <span>@{cleanInstagram}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenSocialSettings}
                  className="inline-flex items-center gap-2 text-sm font-medium text-white/85 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
                >
                  <Instagram className="w-4 h-4" aria-hidden="true" />
                  <span>Inserir @perfil oficial</span>
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-white/75">
          <p>
            © 2026 {brandName} · {city}
          </p>
          <button
            type="button"
            onClick={onOpenSettings}
            className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Personalizar serviços e base da IA</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
