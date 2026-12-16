import { useEffect, useState } from 'react';
import { Check, MessageCircle, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  formatBrazilianPhone,
} from '../data/defaultConfig';

interface WhatsAppPreFilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  brandName: string;
  phoneDigits: string;
  initialNotes?: string;
}

type PetSize = 'Pequeno' | 'Médio' | 'Grande' | 'GG';
type NeuteredStatus = 'Sim, castrado(a)' | 'Ainda não / confirmar';
type VaccineStatus =
  | 'Em dia (V8/V10, antirrábica, gripe, giárdia + vermífugo/antipulgas)'
  | 'Em atualização / confirmar com a equipe';

const SERVICE_OPTIONS = [
  'Day Care (Planos Mensais)',
  'Hotelzinho (Hospedagem)',
  'Avaliação Gratuita (~2h)',
  'Visita ao Espaço (Sáb/Dom 48h)',
];

const SCHEDULE_OPTIONS = [
  'Seg a Sex (07h–19h)',
  'Hospedagem (Check-in 13h / Out 11h)',
  'Avaliação na semana',
  'Horário específico',
];

export function WhatsAppPreFilterModal({
  isOpen,
  onClose,
  brandName,
  phoneDigits,
  initialNotes = '',
}: WhatsAppPreFilterModalProps) {
  const [tutorName, setTutorName] = useState('');
  const [petName, setPetName] = useState('');
  const [neutered, setNeutered] = useState<NeuteredStatus>('Sim, castrado(a)');
  const [petSize, setPetSize] = useState<PetSize>('Médio');
  const [serviceChoice, setServiceChoice] = useState('Day Care (Planos Mensais)');
  const [schedulePeriod, setSchedulePeriod] = useState('Seg a Sex (07h–19h)');
  const [scheduleDetails, setScheduleDetails] = useState('');
  const [needsMedication, setNeedsMedication] = useState<'Não' | 'Sim'>('Não');
  const [medicationDetails, setMedicationDetails] = useState('');
  const [vaccines, setVaccines] = useState<VaccineStatus>(
    'Em dia (V8/V10, antirrábica, gripe, giárdia + vermífugo/antipulgas)',
  );
  const [notes, setNotes] = useState(initialNotes);
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setNotes(initialNotes);
      setValidationError(null);
    }
  }, [isOpen, initialNotes]);

  useEffect(() => {
    if (!isOpen) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const formattedMessage = [
    `Olá, ${brandName}! Gostaria de atendimento:`,
    ``,
    `• Tutor(a): ${tutorName.trim() || 'Não informado'}`,
    `• Cão: ${petName.trim() || 'Não informado'}`,
    `• Porte do animal: ${petSize}`,
    `• Castração: ${neutered}`,
    `• Interesse: ${serviceChoice}`,
    `• Horário / Rotina: ${schedulePeriod}${scheduleDetails.trim() ? ` (${scheduleDetails.trim()})` : ''}`,
    `• Remédio / Medicação: ${
      needsMedication === 'Sim'
        ? medicationDetails.trim() || 'Sim (informar detalhes)'
        : 'Não toma medicação'
    }`,
    `• Vacinas e Proteções: ${vaccines}`,
    notes.trim() ? `• Observações: ${notes.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappUrl = buildWhatsAppUrl(phoneDigits, formattedMessage);
  const canSubmit =
    tutorName.trim().length >= 2 &&
    (needsMedication === 'Não' || medicationDetails.trim().length > 0);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!tutorName.trim()) {
      e.preventDefault();
      setValidationError('Por favor, informe o seu nome antes de enviar.');
      return;
    }
    if (needsMedication === 'Sim' && !medicationDetails.trim()) {
      e.preventDefault();
      setValidationError(
        'Informe qual remédio e o horário em que o cão precisa tomar.',
      );
      return;
    }
    setValidationError(null);
    void fetch('/api/leads/github', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: true,
      body: JSON.stringify({
        tutorName,
        petName,
        species: 'Cão',
        neutered,
        petSize,
        serviceChoice,
        schedulePeriod,
        scheduleDetails,
        needsMedication,
        medicationDetails,
        vaccines,
        notes,
      }),
    }).catch(() => {});
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#042A2E]/65 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Pré-atendimento WhatsApp ${brandName}`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl max-h-[92vh] bg-[#F6FCFC] text-[#0D2B2E] rounded-[1.75rem] shadow-2xl border border-[#008E97]/15 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 bg-white border-b border-[#008E97]/12 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-[#073A40]">
              Antes de ir para o WhatsApp
            </h2>
            <p className="text-xs text-[#2C6166] mt-0.5">
              Preencha rápido para filtrarmos o atendimento para{' '}
              <span className="font-semibold text-[#075B62] tabular-nums">
                {formatBrazilianPhone(phoneDigits)}
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar formulário do WhatsApp"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full text-[#075B62] hover:bg-[#008E97]/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#073A40]">
                Seu nome *
              </span>
              <input
                type="text"
                value={tutorName}
                onChange={(e) => {
                  setTutorName(e.target.value);
                  if (validationError) setValidationError(null);
                }}
                placeholder="Ex.: Mariana Silva"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#008E97]/25 text-sm focus:outline-none focus:ring-2 focus:ring-[#008E97]"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#073A40]">
                Nome do cão (opcional)
              </span>
              <input
                type="text"
                value={petName}
                onChange={(e) => setPetName(e.target.value)}
                placeholder="Ex.: Thor"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#008E97]/25 text-sm focus:outline-none focus:ring-2 focus:ring-[#008E97]"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <span className="block text-xs font-semibold text-[#073A40]">
                Porte do animal *
              </span>
              <div className="grid grid-cols-4 gap-1 p-1 bg-white rounded-xl border border-[#008E97]/15">
                {(['Pequeno', 'Médio', 'Grande', 'GG'] as PetSize[]).map(
                  (size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setPetSize(size)}
                      className={`py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                        petSize === size
                          ? 'bg-[#008E97] text-white'
                          : 'text-[#1E4F54] hover:bg-[#EBF9FA]'
                      }`}
                    >
                      {size}
                    </button>
                  ),
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="block text-xs font-semibold text-[#073A40]">
                Cão castrado?
              </span>
              <div className="grid grid-cols-2 gap-1 p-1 bg-white rounded-xl border border-[#008E97]/15">
                {(
                  ['Sim, castrado(a)', 'Ainda não / confirmar'] as NeuteredStatus[]
                ).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setNeutered(opt)}
                    className={`py-2 px-1.5 text-[11px] font-semibold rounded-lg transition-colors cursor-pointer ${
                      neutered === opt
                        ? 'bg-[#008E97] text-white'
                        : 'text-[#1E4F54] hover:bg-[#EBF9FA]'
                    }`}
                  >
                    {opt === 'Sim, castrado(a)' ? 'Sim, castrado' : 'Confirmar'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="block text-xs font-semibold text-[#073A40]">
              O que você procura hoje?
            </span>
            <div className="grid grid-cols-2 gap-2">
              {SERVICE_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setServiceChoice(opt)}
                  className={`px-3 py-2 text-left text-xs font-medium rounded-xl border transition-colors cursor-pointer ${
                    serviceChoice === opt
                      ? 'bg-[#E0F5F7] border-[#008E97] text-[#073A40] font-semibold'
                      : 'bg-white border-[#008E97]/15 text-[#1E4F54] hover:bg-[#EBF9FA]'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-semibold text-[#073A40]">
              Horário ou período desejado
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {SCHEDULE_OPTIONS.map((period) => (
                <button
                  key={period}
                  type="button"
                  onClick={() => setSchedulePeriod(period)}
                  className={`px-2.5 py-2 text-xs font-medium rounded-xl border transition-colors cursor-pointer ${
                    schedulePeriod === period
                      ? 'bg-[#008E97] border-[#008E97] text-white'
                      : 'bg-white border-[#008E97]/15 text-[#1E4F54] hover:bg-[#EBF9FA]'
                  }`}
                >
                  {period}
                </button>
              ))}
            </div>
            <input
              type="text"
              value={scheduleDetails}
              onChange={(e) => setScheduleDetails(e.target.value)}
              placeholder="Ex.: Entrada às 08h30, datas da hospedagem ou dias fixos"
              className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#008E97]/20 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#008E97]"
            />
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-semibold text-[#073A40]">
              Tem algum remédio ou horário especial?
            </span>
            <div className="grid grid-cols-2 gap-2">
              {(['Não', 'Sim'] as const).map((choice) => (
                <button
                  key={choice}
                  type="button"
                  onClick={() => {
                    setNeedsMedication(choice);
                    setValidationError(null);
                  }}
                  className={`py-2 px-3 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
                    needsMedication === choice
                      ? 'bg-[#008E97] border-[#008E97] text-white'
                      : 'bg-white border-[#008E97]/15 text-[#1E4F54] hover:bg-[#EBF9FA]'
                  }`}
                >
                  {choice === 'Não'
                    ? 'Não toma medicação'
                    : 'Sim, toma medicação'}
                </button>
              ))}
            </div>

            {needsMedication === 'Sim' && (
              <input
                type="text"
                value={medicationDetails}
                onChange={(e) => {
                  setMedicationDetails(e.target.value);
                  if (validationError) setValidationError(null);
                }}
                placeholder="Informe o nome do remédio e o horário *"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#008E97]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#008E97]"
              />
            )}
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-semibold text-[#073A40]">
              Vacinas, vermífugo e antipulgas em dia?
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {(
                [
                  'Em dia (V8/V10, antirrábica, gripe, giárdia + vermífugo/antipulgas)',
                  'Em atualização / confirmar com a equipe',
                ] as VaccineStatus[]
              ).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setVaccines(status)}
                  className={`px-3 py-2.5 text-left text-xs font-medium rounded-xl border flex items-center gap-2 transition-colors cursor-pointer ${
                    vaccines === status
                      ? 'bg-[#E0F5F7] border-[#008E97] text-[#073A40] font-semibold'
                      : 'bg-white border-[#008E97]/15 text-[#1E4F54] hover:bg-[#EBF9FA]'
                  }`}
                >
                  <Check
                    className={`w-3.5 h-3.5 shrink-0 ${
                      vaccines === status ? 'text-[#008E97]' : 'opacity-25'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{status}</span>
                </button>
              ))}
            </div>
          </div>

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-[#073A40]">
              Observações sobre comportamento ou alimentação (opcional)
            </span>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ex.: É sociável com outros cães, come 2x ao dia..."
              className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#008E97]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#008E97]"
            />
          </label>

          {validationError && (
            <p className="text-xs font-medium text-[#8E1B24] bg-[#FFF5F5] border border-[#E12D39]/25 rounded-xl px-3.5 py-2.5">
              {validationError}
            </p>
          )}
        </div>

        <div className="px-6 py-4 bg-white border-t border-[#008E97]/12 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-[#2C6166] hover:text-[#073A40] cursor-pointer"
          >
            Voltar
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleLinkClick}
            aria-disabled={!canSubmit}
            className={`inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-sm font-semibold text-white transition-all ${
              canSubmit
                ? 'pink-glow-btn active:scale-[0.98]'
                : 'bg-[#FF1E8E]/75 hover:bg-[#FF1E8E]'
            }`}
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Enviar dados para o WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
