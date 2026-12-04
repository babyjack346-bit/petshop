import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  SlidersHorizontal,
} from 'lucide-react';
import { formatBrazilianPhone } from '../data/defaultConfig';

interface ContactSectionProps {
  brandName: string;
  city: string;
  phoneDigits: string;
  address: string;
  mapsUrl: string;
  onOpenReception: () => void;
  onOpenWhatsAppFilter: () => void;
  onOpenLocationSettings: () => void;
}

export function ContactSection({
  brandName,
  city,
  phoneDigits,
  address,
  mapsUrl,
  onOpenReception,
  onOpenWhatsAppFilter,
  onOpenLocationSettings,
}: ContactSectionProps) {
  const formattedPhone = formatBrazilianPhone(phoneDigits);

  return (
    <section
      id="contato"
      className="relative bg-gradient-to-b from-[#F6FCFC] via-[#EBF9FA] to-[#D4F3F5] py-20 sm:py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#008E97] mb-3">
              Localização e contato
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#073A40] text-balance leading-[1.1] mb-6">
              Estamos em {city}, prontos para receber você e seu pet.
            </h2>

            <div className="space-y-6 my-8">
              <div className="flex items-start gap-4">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-white text-[#008E97] shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-base font-semibold text-[#073A40]">
                    {brandName} · {city}
                  </p>
                  <p className="text-sm text-[#2C6166] mt-0.5">
                    {address.trim()
                      ? address
                      : 'Endereço completo pronto para inserção nas configurações da empresa.'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-white text-[#008E97] shrink-0">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-base font-semibold text-[#073A40]">
                    WhatsApp Oficial
                  </p>
                  <button
                    type="button"
                    onClick={onOpenWhatsAppFilter}
                    className="inline-block text-sm sm:text-base font-medium text-[#008E97] hover:text-[#075B62] transition-colors tabular-nums cursor-pointer"
                  >
                    {formattedPhone}
                  </button>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-white text-[#008E97] shrink-0">
                  <Clock className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-base font-semibold text-[#073A40]">
                    Atendimento
                  </p>
                  <p className="text-sm sm:text-base text-[#1E4F54] mt-0.5">
                    Recepção virtual 24h todos os dias · Horários presenciais
                    confirmados com a equipe
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onOpenWhatsAppFilter}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#008E97] to-[#00A7B2] text-white font-semibold text-sm sm:text-base hover:brightness-105 active:scale-[0.98] transition-all duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#008E97]"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Falar no WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={onOpenReception}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/85 text-[#075B62] font-semibold text-sm sm:text-base hover:bg-white transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008E97]"
              >
                <span>Falar com a IA agora</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-[2.25rem] overflow-hidden bg-gradient-to-br from-[#008E97] via-[#00A7B2] to-[#075B62] p-8 sm:p-12 text-white min-h-[380px] flex flex-col justify-between">
              <svg
                viewBox="0 0 600 420"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="pointer-events-none absolute inset-0 w-full h-full opacity-20"
                aria-hidden="true"
              >
                <path
                  d="M-30 110 C 120 40, 240 210, 410 130 C 500 85, 570 150, 640 120"
                  stroke="white"
                  strokeWidth="2"
                />
                <path
                  d="M-30 220 C 150 280, 280 140, 450 240 C 520 280, 570 250, 640 280"
                  stroke="white"
                  strokeWidth="1.5"
                />
                <path
                  d="M90 -20 C 140 120, 80 260, 170 440"
                  stroke="white"
                  strokeWidth="1.5"
                />
                <path
                  d="M360 -20 C 310 140, 420 260, 350 440"
                  stroke="white"
                  strokeWidth="2"
                />
                <circle
                  cx="300"
                  cy="200"
                  r="95"
                  stroke="white"
                  strokeDasharray="6 8"
                  strokeWidth="1.5"
                />
              </svg>

              <div className="relative z-10 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#B2ECEF] tracking-wide">
                    Região de atendimento
                  </p>
                  <p className="font-display text-2xl sm:text-3xl font-bold mt-1">
                    {city}
                  </p>
                </div>
                <span className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/15 backdrop-blur-sm">
                  <MapPin className="w-7 h-7 text-white" aria-hidden="true" />
                </span>
              </div>

              <div className="relative z-10 my-8">
                <p className="text-base sm:text-lg text-white/95 leading-relaxed max-w-md">
                  {address.trim()
                    ? address
                    : 'Espaço reservado para o endereço completo e o link oficial do mapa quando forem cadastrados pela equipe.'}
                </p>
              </div>

              <div className="relative z-10 flex flex-wrap items-center gap-4">
                {mapsUrl.trim() && (
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#075B62] hover:bg-[#F6FCFC] font-semibold text-sm transition-colors"
                  >
                    <span>Abrir no mapa</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={onOpenLocationSettings}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/18 hover:bg-white/25 backdrop-blur-sm text-white font-medium text-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {address.trim() || mapsUrl.trim()
                      ? 'Editar endereço e mapa'
                      : 'Inserir endereço e link do mapa'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
