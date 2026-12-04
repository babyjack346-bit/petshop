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

type PetSize = 'Pequeno' | 'Médio' | 'Grande';
type PetSpecies = 'Cão' | 'Gato';
type VaccineStatus = 'Em dia (carteira atualizada)' | 'Em atualização / confirmar com a equipe';

const SERVICE_OPTIONS = [
  'Creche',
  'Pousada / Hospedagem',
  'Estética / Banho e Tosa',
  'Visita de adaptação',
];

const SCHEDULE_OPTIONS = [
  'Manhã',
  'Tarde',
  'Dia inteiro (Integral)',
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
  const [species, setSpecies] = useState<PetSpecies>('Cão');
  const [petSize, setPetSize] = useState<PetSize>('Médio');
  const [serviceChoice, setServiceChoice] = useState('Creche');
  const [schedulePeriod, setSchedulePeriod] = useState('Dia inteiro (Integral)');
  const [scheduleDetails, setScheduleDetails] = useState('');
  const [needsMedication, setNeedsMedication] = useState<'Não' | 'Sim'>('Não');
  const [medicationDetails, setMedicationDetails] = useState('');
  const [vaccines, setVaccines] = useState<VaccineStatus>(
    'Em dia (carteira atualizada)',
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
    `• Pet: ${petName.trim() ? `${petName.trim()} (${species})` : species}`,
    `• Porte do animal: ${petSize}`,
    `• Interesse: ${serviceChoice}`,
    `• Horário / Rotina: ${schedulePeriod}${scheduleDetails.trim() ? ` (${scheduleDetails.trim()})` : ''}`,
    `• Remédio / Medicação: ${
      needsMedication === 'Sim'
        ? medicationDetails.trim() || 'Sim (informar detalhes)'
        : 'Não toma medicação'
    }`,
    `• Vacinas: ${vaccines}`,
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
        'Informe qual remédio e o horário em que o pet precisa tomar.',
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
        species,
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
                Nome do pet (opcional)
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
                Espécie
              </span>
              <div className="grid grid-cols-2 gap-1.5 p-1 bg-white rounded-xl border border-[#008E97]/15">
                {(['Cão', 'Gato'] as PetSpecies[]).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSpecies(opt)}
                    className={`py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      species === opt
                        ? 'bg-[#008E97] text-white'
                        : 'text-[#1E4F54] hover:bg-[#EBF9FA]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="block text-xs font-semibold text-[#073A40]">
                Porte do animal *
              </span>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-white rounded-xl border border-[#008E97]/15">
                {(['Pequeno', 'Médio', 'Grande'] as PetSize[]).map((size) => (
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
              Horário preferido ou rotina
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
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
              placeholder="Ex.: Entrada às 08h30, ou horário da refeição"
              className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#008E97]/20 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#008E97]"
            />
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-semibold text-[#073A40]">
              Tem algum remédio para tomar?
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
              Vacinas em dia?
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {(
                [
                  'Em dia (carteira atualizada)',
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
              Observações adicionais (opcional)
            </span>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Algum cuidado especial, alergia ou comportamento?"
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
                ? 'bg-gradient-to-r from-[#008E97] to-[#00A7B2] hover:brightness-105 active:scale-[0.98]'
                : 'bg-[#008E97]/75 hover:bg-[#008E97]'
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
