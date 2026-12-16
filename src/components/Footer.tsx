import {
  Instagram,
  MapPin,
  MessageCircle,
  PawPrint,
  SlidersHorizontal,
} from 'lucide-react';
import {
  FACEBOOK_PAGE_NAME,
  formatBrazilianPhone,
} from '../data/defaultConfig';

interface FooterProps {
  brandName: string;
  city: string;
  phoneDigits: string;
  instagramHandle: string;
  onOpenWhatsAppFilter: () => void;
  onOpenSettings: () => void;
}

export function Footer({
  brandName,
  city,
  phoneDigits,
  instagramHandle,
  onOpenWhatsAppFilter,
  onOpenSettings,
}: FooterProps) {
  const formattedPhone = formatBrazilianPhone(phoneDigits);
  const cleanInstagram =
    instagramHandle.replace(/^@/, '').trim() || 'familiapet_daycare';

  return (
    <footer className="bg-[#041421] text-white py-5 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 flex flex-col lg:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
        <div className="flex flex-wrap items-center justify-center gap-5">
          <span className="inline-flex items-center gap-2 text-white/90">
            <MapPin className="w-4 h-4 text-[#FF3B9A]" aria-hidden="true" />
            <span>{city}</span>
          </span>

          <button
            type="button"
            onClick={onOpenWhatsAppFilter}
            className="inline-flex items-center gap-2 font-semibold text-white hover:text-[#FF5BAE] transition-colors tabular-nums cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-[#29D3F2]" aria-hidden="true" />
            <span>{formattedPhone}</span>
          </button>

          <a
            href={`https://instagram.com/${cleanInstagram}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-white/85 hover:text-[#FF5BAE] transition-colors"
          >
            <Instagram className="w-4 h-4 text-[#FF3B9A]" aria-hidden="true" />
            <span>@{cleanInstagram}</span>
          </a>

          <span className="text-white/80">
            Facebook: <strong className="font-medium text-white">{FACEBOOK_PAGE_NAME}</strong>
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 text-white/80">
          <button
            type="button"
            onClick={onOpenSettings}
            className="inline-flex items-center gap-1.5 hover:text-[#FF5BAE] transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Personalizar serviços e base da IA</span>
          </button>

          <span className="inline-flex items-center gap-2 font-medium text-white">
            <PawPrint className="w-4 h-4 text-[#FF3B9A]" aria-hidden="true" />
            <span>{brandName} — Um segundo lar para o seu melhor amigo!</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
