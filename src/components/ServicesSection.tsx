import { useState } from 'react';
import {
  Bath,
  BedDouble,
  CalendarClock,
  Camera,
  Check,
  ClipboardCheck,
  Clock,
  CreditCard,
  Heart,
  MessageCircle,
  PawPrint,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import {
  DAYCARE_ROUTINE_ITEMS,
  EVALUATION_ASPECTS,
  HOSTING_BRING_ITEMS,
  MANDATORY_REQUIREMENTS,
  OVERNIGHT_RATES_DAYCARE_STUDENTS,
  OVERNIGHT_RATES_REGULAR,
  PHOTO_SLEEPING_ROOM,
} from '../data/defaultConfig';
import type { ServiceIconType, ServiceItem } from '../types/site';

type GuideTab = 'daycare' | 'hotelzinho' | 'requisitos';

interface ServicesSectionProps {
  services: ServiceItem[];
  onOpenSettings: () => void;
  onConsultService: (serviceTitle: string) => void;
  onOpenWhatsAppFilter: (prefillNotes?: string) => void;
}

function renderServiceIcon(icon: ServiceIconType) {
  switch (icon) {
    case 'sparkles':
      return <Sparkles className="w-8 h-8" aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className="w-8 h-8" aria-hidden="true" />;
    case 'bath':
      return <Bath className="w-8 h-8" aria-hidden="true" />;
    case 'heart':
      return <Heart className="w-8 h-8 fill-white/25" aria-hidden="true" />;
    case 'paw':
    default:
      return <PawPrint className="w-8 h-8" aria-hidden="true" />;
  }
}

export function ServicesSection({
  services,
  onOpenSettings,
  onConsultService,
  onOpenWhatsAppFilter,
}: ServicesSectionProps) {
  const [activeTab, setActiveTab] = useState<GuideTab>('daycare');

  return (
    <section
      id="servicos"
      className="relative bg-gradient-to-b from-[#E5F9FE] via-[#F2FCFF] to-[#E5F9FE] pt-10 pb-20 sm:pt-14 sm:pb-24 overflow-hidden"
    >
      <div className="relative max-w-7xl mx-auto px-6 sm:px-10">
        <div className="flex flex-col items-center text-center mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-3 mb-2">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#00A6CE]/15 text-[#0094BA]">
              <PawPrint className="w-5 h-5" aria-hidden="true" />
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#082F49]">
              Day Care &amp; <span className="text-[#FF1E8E]">Hotelzinho</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#234B64] max-w-2xl">
            Ambiente preparado para diversão, socialização, carinho e descanso —
            sem canis, baias ou gaiolas.
          </p>

          <button
            type="button"
            onClick={onOpenSettings}
            className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#0074A8] hover:text-[#FF1E8E] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1E8E] rounded-lg px-2 py-1"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Editar serviços e informações</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={() => onConsultService(service.title)}
              className="group text-center bg-white rounded-[1.75rem] p-7 border border-[#00A6CE]/12 shadow-[0_14px_34px_-14px_rgba(0,130,175,0.22)] hover:shadow-[0_18px_38px_-12px_rgba(255,30,142,0.28)] hover:border-[#FF2E93]/45 transition-all duration-200 flex flex-col items-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1E8E]"
            >
              <span className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FF4DA6] to-[#E60073] text-white shadow-lg shadow-[#FF1E8E]/30 mb-5 transition-transform duration-200 group-hover:scale-105">
                {renderServiceIcon(service.icon)}
              </span>

              <h3 className="font-display text-lg font-bold text-[#082F49] leading-snug mb-2">
                {service.title}
              </h3>

              <p className="text-sm text-[#355C73] leading-relaxed mb-4 flex-1">
                {service.description}
              </p>

              <span className="text-xs font-semibold text-[#FF1E8E] group-hover:underline">
                {service.priceNote || 'Consultar na recepção 24h'}
              </span>
            </button>
          ))}
        </div>

        {/* Guia detalhado interativo: Day Care, Hotelzinho e Requisitos */}
        <div
          id="planos-e-regras"
          className="mt-14 bg-white rounded-[2rem] border border-[#00A6CE]/15 shadow-[0_18px_42px_-16px_rgba(0,130,175,0.22)] overflow-hidden"
        >
          <div
            role="tablist"
            aria-label="Informações detalhadas da Família Pet"
            className="flex flex-wrap border-b border-[#00A6CE]/12 bg-[#F4FCFF] p-2 gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'daycare'}
              onClick={() => setActiveTab('daycare')}
              className={`flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl font-display text-sm sm:text-base font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'daycare'
                  ? 'pink-glow-btn text-white'
                  : 'text-[#082F49] hover:bg-white'
              }`}
            >
              <PawPrint className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Day Care (Creche)</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'hotelzinho'}
              onClick={() => setActiveTab('hotelzinho')}
              className={`flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl font-display text-sm sm:text-base font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'hotelzinho'
                  ? 'pink-glow-btn text-white'
                  : 'text-[#082F49] hover:bg-white'
              }`}
            >
              <BedDouble className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Hotelzinho e Valores</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'requisitos'}
              onClick={() => setActiveTab('requisitos')}
              className={`flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl font-display text-sm sm:text-base font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'requisitos'
                  ? 'pink-glow-btn text-white'
                  : 'text-[#082F49] hover:bg-white'
              }`}
            >
              <ClipboardCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Requisitos e Avaliação</span>
            </button>
          </div>

          <div className="p-6 sm:p-10">
            {activeTab === 'daycare' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#FF1E8E] mb-1">
                      DAY CARE – CRECHE PARA CÃES
                    </p>
                    <h3 className="font-display text-2xl font-extrabold text-[#082F49]">
                      Diversão, gasto de energia e socialização supervisionada
                    </h3>
                    <p className="text-sm sm:text-base text-[#355C73] mt-2 leading-relaxed">
                      Um espaço onde seu cão pode brincar, gastar energia,
                      socializar e viver momentos especiais enquanto você cuida
                      dos seus compromissos — respeitando suas necessidades e
                      características individuais.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-display text-base font-bold text-[#082F49] mb-3">
                      Nossa rotina inclui
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {DAYCARE_ROUTINE_ITEMS.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#234B64] bg-[#F7FDFF] border border-[#00A6CE]/12 rounded-xl p-3"
                        >
                          <Check
                            className="w-4 h-4 text-[#FF1E8E] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl bg-[#FFF4FA] border border-[#FF2E93]/20 p-5 flex items-start gap-3.5">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#FF1E8E] text-white shrink-0">
                      <Camera className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h4 className="font-display text-sm sm:text-base font-bold text-[#082F49]">
                        Acompanhamento durante o dia no WhatsApp
                      </h4>
                      <p className="text-sm text-[#355C73] mt-1 leading-relaxed">
                        Acreditamos que a tranquilidade dos tutores também é
                        importante. Disponibilizamos um grupo no WhatsApp onde
                        compartilhamos fotos e vídeos dos pets ao longo do dia.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-5">
                  <div className="rounded-2xl bg-[#F4FCFF] border border-[#00A6CE]/20 p-6 space-y-4">
                    <div className="flex items-center gap-2.5 text-[#082F49]">
                      <CalendarClock
                        className="w-5 h-5 text-[#FF1E8E]"
                        aria-hidden="true"
                      />
                      <h4 className="font-display text-lg font-bold">
                        Planos e Horários do Day Care
                      </h4>
                    </div>

                    <dl className="space-y-3 text-sm border-t border-[#00A6CE]/12 pt-4 tabular-nums">
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#355C73]">Funcionamento</dt>
                        <dd className="font-semibold text-[#082F49] text-right">
                          Segunda a sexta, 7h às 19h
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#355C73]">Entrada permitida</dt>
                        <dd className="font-semibold text-[#082F49] text-right">
                          Até às 10h
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#355C73]">Tolerância de saída</dt>
                        <dd className="font-semibold text-[#082F49] text-right">
                          Até às 19h15
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#355C73]">Saída 19h15 às 19h40</dt>
                        <dd className="font-semibold text-[#FF1E8E] text-right">
                          Taxa adicional R$ 25
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#355C73]">Após 19h40</dt>
                        <dd className="font-semibold text-[#082F49] text-right">
                          Considerado hospedagem
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#355C73]">Sábados e domingos</dt>
                        <dd className="font-semibold text-[#0074A8] text-right">
                          Exclusivo hospedagem
                        </dd>
                      </div>
                    </dl>

                    <div className="rounded-xl bg-white border border-[#00A6CE]/15 p-3.5 text-xs sm:text-sm text-[#234B64]">
                      <strong className="font-bold text-[#082F49]">
                        Planos Mensais e Dias Fixos:
                      </strong>{' '}
                      para manter a harmonia e o bem-estar do grupo, não
                      disponibilizamos diárias avulsas para creche.
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onOpenWhatsAppFilter(
                          'Gostaria de saber sobre planos mensais e agendar a avaliação gratuita para o Day Care.',
                        )
                      }
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full pink-glow-btn text-white text-sm font-semibold active:scale-[0.98] transition-all cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Consultar planos pelo WhatsApp</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'hotelzinho' && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7 space-y-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#FF1E8E]">
                      HOTELZINHO – HOSPEDAGEM PARA CÃES
                    </p>
                    <h3 className="font-display text-2xl font-extrabold text-[#082F49]">
                      Sem canis, baias ou gaiolas: descanso junto da matilha
                    </h3>
                    <p className="text-sm sm:text-base text-[#355C73] leading-relaxed">
                      Durante a hospedagem, os cães continuam com interação e
                      atividades durante o dia. À noite, dormem juntos em nossa
                      sala de descanso adaptada, com caminhas e mantinhas para
                      garantir aconchego de verdade.
                    </p>

                    <div className="pt-2">
                      <h4 className="font-display text-base font-bold text-[#082F49] mb-3">
                        O que trazer para a hospedagem?
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {HOSTING_BRING_ITEMS.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm text-[#234B64]"
                          >
                            <Check
                              className="w-4 h-4 text-[#FF1E8E] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="text-xs text-[#355C73] mt-2.5">
                        Caminha, comedouro, bebedouro e brinquedos são
                        opcionais — já oferecemos estrutura completa no espaço.
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <div className="rounded-2xl overflow-hidden pink-card-frame bg-[#C6F2FC] aspect-[4/3]">
                      <img
                        src={PHOTO_SLEEPING_ROOM}
                        alt="Sala de descanso adaptada da Família Pet com caminhas e mantinhas confortáveis"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <p className="text-xs text-[#355C73] text-center mt-2">
                      Sala de descanso adaptada com caminhas individuais e
                      mantinhas
                    </p>
                  </div>
                </div>

                {/* Tabela de diárias + Check-in / Check-out */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-2 border-t border-[#00A6CE]/12">
                  <div className="rounded-2xl bg-[#F4FCFF] border border-[#00A6CE]/18 p-5 space-y-3">
                    <h4 className="font-display text-base font-bold text-[#082F49]">
                      Diárias — Não frequentadores do Day Care
                    </h4>
                    <dl className="divide-y divide-[#00A6CE]/12 text-sm tabular-nums">
                      {OVERNIGHT_RATES_REGULAR.map((row) => (
                        <div
                          key={row.size}
                          className="py-2.5 flex items-center justify-between"
                        >
                          <dt className="text-[#355C73]">{row.size}</dt>
                          <dd className="font-display font-bold text-[#082F49]">
                            {row.price}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="rounded-2xl bg-[#FFF4FA] border border-[#FF2E93]/22 p-5 space-y-3">
                    <h4 className="font-display text-base font-bold text-[#082F49]">
                      Diárias — Alunos do Day Care
                    </h4>
                    <dl className="divide-y divide-[#FF2E93]/12 text-sm tabular-nums">
                      {OVERNIGHT_RATES_DAYCARE_STUDENTS.map((row) => (
                        <div
                          key={row.size}
                          className="py-2.5 flex items-center justify-between"
                        >
                          <dt className="text-[#355C73]">{row.size}</dt>
                          <dd className="font-display font-bold text-[#FF1E8E]">
                            {row.price}
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <p className="text-xs text-[#355C73] pt-1">
                      Valores diferenciados exclusivos para cães ativos nos
                      planos mensais de Day Care.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white border border-[#00A6CE]/18 p-5 space-y-3 text-sm tabular-nums">
                    <div className="flex items-center gap-2 text-[#082F49]">
                      <Clock
                        className="w-4 h-4 text-[#0074A8]"
                        aria-hidden="true"
                      />
                      <h4 className="font-display text-base font-bold">
                        Check-in, Check-out e Reservas
                      </h4>
                    </div>
                    <ul className="space-y-2 text-[#355C73] text-xs sm:text-sm">
                      <li>
                        <strong className="text-[#082F49]">Check-in:</strong>{' '}
                        a partir das 13h (entrada antecipada: + R$ 25 meia
                        creche).
                      </li>
                      <li>
                        <strong className="text-[#082F49]">Check-out:</strong>{' '}
                        até às 11h (entre 11h30 e 19h: + R$ 25 meia creche).
                      </li>
                      <li>
                        <strong className="text-[#082F49]">
                          Finais de semana:
                        </strong>{' '}
                        mínimo de 3 diárias conforme disponibilidade.
                      </li>
                      <li>
                        <strong className="text-[#082F49]">Feriados:</strong>{' '}
                        acréscimo de 50% sobre a diária.
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#F4FCFF] border border-[#00A6CE]/15 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <CreditCard
                      className="w-5 h-5 text-[#0074A8] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="text-xs sm:text-sm text-[#234B64] space-y-1">
                      <p>
                        <strong className="text-[#082F49]">
                          Reserva e Pagamento:
                        </strong>{' '}
                        30% antecipado na reserva e restante no check-in via Pix,
                        dinheiro, débito ou crédito (taxas de cartão por conta do
                        cliente).
                      </p>
                      <p>
                        Cancelamento com menos de 7 dias de antecedência não
                        possui devolução do sinal antecipado.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenWhatsAppFilter(
                        'Gostaria de consultar disponibilidade e reservar hospedagem no Hotelzinho.',
                      )
                    }
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full pink-glow-btn text-white text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Reservar Hotelzinho</span>
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'requisitos' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-6 space-y-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#FF1E8E]">
                    SEGURANÇA E SAÚDE DA MATILHA
                  </p>
                  <h3 className="font-display text-2xl font-extrabold text-[#082F49]">
                    Requisitos obrigatórios para frequentar
                  </h3>
                  <ul className="space-y-2.5">
                    {MANDATORY_REQUIREMENTS.map((req) => (
                      <li
                        key={req}
                        className="flex items-start gap-2.5 text-sm text-[#234B64] bg-[#F7FDFF] border border-[#00A6CE]/12 rounded-xl p-3.5"
                      >
                        <ShieldCheck
                          className="w-4 h-4 text-[#0074A8] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-6 space-y-5">
                  <div className="rounded-2xl bg-[#FFF4FA] border border-[#FF2E93]/20 p-6 space-y-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#FF1E8E]">
                        PRIMEIRO PASSO
                      </p>
                      <h4 className="font-display text-xl font-extrabold text-[#082F49] mt-0.5">
                        Avaliação Comportamental Gratuita (~2h)
                      </h4>
                      <p className="text-sm text-[#355C73] mt-1.5 leading-relaxed">
                        Realizada durante a semana com agendamento prévio para
                        observarmos como seu cão se sente em nosso espaço:
                      </p>
                    </div>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#234B64]">
                      {EVALUATION_ASPECTS.map((aspect) => (
                        <li key={aspect} className="flex items-center gap-2">
                          <Check
                            className="w-4 h-4 text-[#FF1E8E] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{aspect}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="rounded-xl bg-white border border-[#FF2E93]/15 p-3.5 text-xs sm:text-sm text-[#234B64]">
                      <strong className="text-[#082F49]">
                        Visitas para conhecer o espaço:
                      </strong>{' '}
                      somente aos sábados e domingos, conforme disponibilidade,
                      com agendamento mínimo de 48h de antecedência.
                    </div>

                    <div className="flex flex-wrap gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          onOpenWhatsAppFilter(
                            'Gostaria de agendar a Avaliação Comportamental Gratuita (~2h) para o meu cão.',
                          )
                        }
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-full pink-glow-btn text-white text-sm font-semibold cursor-pointer"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Agendar avaliação gratuita</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          onConsultService('Avaliação Comportamental Gratuita')
                        }
                        className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-white border border-[#00A6CE]/25 text-[#0074A8] hover:text-[#FF1E8E] text-sm font-semibold cursor-pointer"
                      >
                        <span>Tirar dúvidas com a IA</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
