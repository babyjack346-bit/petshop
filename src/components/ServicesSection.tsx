import { useState } from 'react';
import {
  ArrowUpRight,
  Bath,
  Heart,
  PawPrint,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import type { ServiceIconType, ServiceItem } from '../types/site';

interface ServicesSectionProps {
  services: ServiceItem[];
  onOpenSettings: () => void;
  onConsultService: (serviceTitle: string) => void;
}

function renderServiceIcon(icon: ServiceIconType) {
  switch (icon) {
    case 'sparkles':
      return <Sparkles className="w-5 h-5" aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className="w-5 h-5" aria-hidden="true" />;
    case 'bath':
      return <Bath className="w-5 h-5" aria-hidden="true" />;
    case 'paw':
      return <PawPrint className="w-5 h-5" aria-hidden="true" />;
    case 'heart':
    default:
      return <Heart className="w-5 h-5" aria-hidden="true" />;
  }
}

function ServiceRow({
  service,
  index,
  onConsultService,
}: {
  service: ServiceItem;
  index: number;
  onConsultService: (title: string) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const isReversed = index % 2 === 1;
  const displayNumber = String(index + 1).padStart(2, '0');

  const hasImage = Boolean(service.image);

  return (
    <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
      {hasImage && (
        <div className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
          <div className="group relative aspect-[16/10] sm:aspect-[4/3] lg:aspect-[16/10] rounded-[2rem] overflow-hidden bg-gradient-to-br from-[#B2ECEF] to-[#7DDCE2]/50 flex items-center justify-center">
            {!imgFailed ? (
              <img
                src={service.image}
                alt={service.title}
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
            ) : (
              <div className="flex flex-col items-center gap-3 p-8 text-[#075B62]">
                {renderServiceIcon(service.icon)}
                <span className="font-display font-semibold text-base">
                  {service.title}
                </span>
              </div>
            )}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#073A40]/20 via-transparent to-transparent"
              aria-hidden="true"
            />
          </div>
        </div>
      )}

      <div
        className={
          hasImage
            ? `lg:col-span-5 ${
                isReversed ? 'lg:order-1 lg:pr-4' : 'lg:order-2 lg:pl-4'
              }`
            : 'lg:col-span-12 max-w-3xl'
        }
      >
        <div className="inline-flex items-center gap-3 mb-4">
          <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-white/80 text-[#008E97] transition-transform duration-300 hover:scale-105">
            {renderServiceIcon(service.icon)}
          </span>
          <span className="font-display text-sm font-semibold text-[#008E97] tabular-nums">
            {displayNumber}.
          </span>
          <span className="text-sm text-[#2C6166]">{service.subtitle}</span>
        </div>

        <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#073A40] mb-4 text-balance">
          {service.title}
        </h3>

        <p className="text-base leading-relaxed text-[#1E4F54] mb-5">
          {service.description}
        </p>

        <p className="text-sm font-medium text-[#075B62]/85 mb-6">
          {service.priceNote}
        </p>

        <button
          type="button"
          onClick={() => onConsultService(service.title)}
          className="group inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#008E97] hover:text-[#075B62] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008E97] rounded"
        >
          <span>Consultar com a recepção 24h</span>
          <ArrowUpRight
            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </article>
  );
}

export function ServicesSection({
  services,
  onOpenSettings,
  onConsultService,
}: ServicesSectionProps) {
  return (
    <section
      id="servicos"
      className="relative bg-gradient-to-b from-[#F6FCFC] via-[#EBF9FA] to-[#E0F5F7] py-20 sm:py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 sm:mb-20">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#008E97] mb-3">
              Nossos serviços <span aria-hidden="true">·</span> Estrutura
              personalizável
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#073A40] text-balance leading-[1.12]">
              Experiências planejadas para o conforto e a alegria do seu pet.
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenSettings}
            className="self-start md:self-auto inline-flex items-center gap-2 text-sm font-medium text-[#075B62] hover:text-[#008E97] transition-colors cursor-pointer py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008E97] rounded-lg"
          >
            <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
            <span>Editar serviços e informações</span>
          </button>
        </div>

        <div className="space-y-20 sm:space-y-28">
          {services.map((service, index) => (
            <ServiceRow
              key={service.id}
              service={service}
              index={index}
              onConsultService={onConsultService}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
