import { useEffect, useState } from 'react';
import { Check, Plus, RotateCcw, Trash2, X } from 'lucide-react';
import {
  DAYCARE_IMAGE,
  DEFAULT_BUSINESS_CONFIG,
} from '../data/defaultConfig';
import type { BusinessConfig, ServiceItem } from '../types/site';

export type SettingsTab = 'services' | 'contact' | 'ai';

interface SettingsModalProps {
  isOpen: boolean;
  initialTab: SettingsTab;
  config: BusinessConfig;
  onSave: (next: BusinessConfig) => void;
  onClose: () => void;
}

export function SettingsModal({
  isOpen,
  initialTab,
  config,
  onSave,
  onClose,
}: SettingsModalProps) {
  const [tab, setTab] = useState<SettingsTab>(initialTab);
  const [draft, setDraft] = useState<BusinessConfig>(config);
  const [savedNotice, setSavedNotice] = useState(false);
  const [githubInfo, setGithubInfo] = useState<{
    repoConfigured: boolean;
    repoName: string | null;
    webhookUrl: string;
  } | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTab(initialTab);
      setDraft(config);
      setSavedNotice(false);
      fetch('/api/github/status')
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (data) setGithubInfo(data);
        })
        .catch(() => {});
    }
  }, [isOpen, initialTab, config]);

  useEffect(() => {
    if (!isOpen) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const updateService = (
    idx: number,
    field: keyof ServiceItem,
    value: string,
  ) => {
    setDraft((prev) => ({
      ...prev,
      services: prev.services.map((item, i) =>
        i === idx ? { ...item, [field]: value } : item,
      ),
    }));
  };

  const addService = () => {
    setDraft((prev) => ({
      ...prev,
      services: [
        ...prev.services,
        {
          id: `custom-${Date.now()}`,
          title: 'Novo Serviço Família Pet',
          subtitle: 'Atendimento dedicado para cães e gatos',
          description:
            'Descreva os detalhes, diferenciais e cuidados oferecidos neste atendimento.',
          priceNote: 'Detalhes e valores sob consulta',
          image: DAYCARE_IMAGE,
          icon: 'paw',
        },
      ],
    }));
  };

  const removeService = (idx: number) => {
    if (draft.services.length <= 1) return;
    setDraft((prev) => ({
      ...prev,
      services: prev.services.filter((_, i) => i !== idx),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(draft);
    setSavedNotice(true);
    window.setTimeout(() => {
      setSavedNotice(false);
      onClose();
    }, 650);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#042A2E]/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Personalizar serviços e informações"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] bg-[#F6FCFC] text-[#0D2B2E] rounded-[1.75rem] shadow-2xl border border-[#008E97]/15 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 bg-white border-b border-[#008E97]/12 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-[#073A40]">
              Personalizar {draft.name}
            </h2>
            <p className="text-xs text-[#2C6166] mt-0.5">
              As alterações atualizam as informações exibidas no site.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar configurações"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full text-[#075B62] hover:bg-[#008E97]/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="px-6 pt-3 bg-white border-b border-[#008E97]/10 flex items-center gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => setTab('services')}
            className={`px-4 py-2 text-sm font-medium rounded-t-xl border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              tab === 'services'
                ? 'border-[#008E97] text-[#008E97]'
                : 'border-transparent text-[#2C6166] hover:text-[#073A40]'
            }`}
          >
            Serviços
          </button>
          <button
            type="button"
            onClick={() => setTab('contact')}
            className={`px-4 py-2 text-sm font-medium rounded-t-xl border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              tab === 'contact'
                ? 'border-[#008E97] text-[#008E97]'
                : 'border-transparent text-[#2C6166] hover:text-[#073A40]'
            }`}
          >
            Contato e Mapa
          </button>
          <button
            type="button"
            onClick={() => setTab('ai')}
            className={`px-4 py-2 text-sm font-medium rounded-t-xl border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              tab === 'ai'
                ? 'border-[#008E97] text-[#008E97]'
                : 'border-transparent text-[#2C6166] hover:text-[#073A40]'
            }`}
          >
            Automações GitHub
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto flex flex-col">
          <div className="p-6 space-y-6 flex-1">
            {tab === 'services' && (
              <div className="space-y-5">
                {draft.services.map((service, idx) => (
                  <div
                    key={service.id}
                    className="p-5 rounded-2xl bg-white border border-[#008E97]/12 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-semibold text-[#008E97] tabular-nums">
                        Serviço {String(idx + 1).padStart(2, '0')}
                      </span>
                      {draft.services.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeService(idx)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#8E1B24] hover:underline cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Remover</span>
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label className="block space-y-1">
                        <span className="text-xs font-medium text-[#1E4F54]">
                          Título do serviço
                        </span>
                        <input
                          type="text"
                          value={service.title}
                          onChange={(e) =>
                            updateService(idx, 'title', e.target.value)
                          }
                          required
                          className="w-full px-3.5 py-2 rounded-xl bg-[#F6FCFC] border border-[#008E97]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#008E97]"
                        />
                      </label>

                      <label className="block space-y-1">
                        <span className="text-xs font-medium text-[#1E4F54]">
                          Subtítulo curto
                        </span>
                        <input
                          type="text"
                          value={service.subtitle}
                          onChange={(e) =>
                            updateService(idx, 'subtitle', e.target.value)
                          }
                          className="w-full px-3.5 py-2 rounded-xl bg-[#F6FCFC] border border-[#008E97]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#008E97]"
                        />
                      </label>
                    </div>

                    <label className="block space-y-1">
                      <span className="text-xs font-medium text-[#1E4F54]">
                        Descrição
                      </span>
                      <textarea
                        rows={2}
                        value={service.description}
                        onChange={(e) =>
                          updateService(idx, 'description', e.target.value)
                        }
                        className="w-full px-3.5 py-2 rounded-xl bg-[#F6FCFC] border border-[#008E97]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#008E97]"
                      />
                    </label>

                    <label className="block space-y-1">
                      <span className="text-xs font-medium text-[#1E4F54]">
                        Nota de valores / disponibilidade
                      </span>
                      <input
                        type="text"
                        value={service.priceNote}
                        onChange={(e) =>
                          updateService(idx, 'priceNote', e.target.value)
                        }
                        className="w-full px-3.5 py-2 rounded-xl bg-[#F6FCFC] border border-[#008E97]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#008E97]"
                      />
                    </label>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={addService}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#008E97]/25 text-sm font-semibold text-[#075B62] hover:bg-[#EBF9FA] transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>Adicionar novo serviço</span>
                </button>
              </div>
            )}

            {tab === 'contact' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1">
                    <span className="text-xs font-medium text-[#1E4F54]">
                      Nome da empresa
                    </span>
                    <input
                      type="text"
                      value={draft.name}
                      onChange={(e) =>
                        setDraft((p) => ({ ...p, name: e.target.value }))
                      }
                      required
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#008E97]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#008E97]"
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="text-xs font-medium text-[#1E4F54]">
                      WhatsApp (DDD + número)
                    </span>
                    <input
                      type="text"
                      value={draft.phoneDigits}
                      onChange={(e) =>
                        setDraft((p) => ({ ...p, phoneDigits: e.target.value }))
                      }
                      placeholder="4195432119"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#008E97]/20 text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-[#008E97]"
                    />
                  </label>
                </div>

                <label className="block space-y-1">
                  <span className="text-xs font-medium text-[#1E4F54]">
                    Endereço completo
                  </span>
                  <input
                    type="text"
                    value={draft.address}
                    onChange={(e) =>
                      setDraft((p) => ({ ...p, address: e.target.value }))
                    }
                    placeholder="Ex.: Rua Exemplo, 123 – Bairro, Curitiba – PR"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#008E97]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#008E97]"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-medium text-[#1E4F54]">
                    Link do Google Maps
                  </span>
                  <input
                    type="url"
                    value={draft.mapsUrl}
                    onChange={(e) =>
                      setDraft((p) => ({ ...p, mapsUrl: e.target.value }))
                    }
                    placeholder="https://maps.google.com/..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#008E97]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#008E97]"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-medium text-[#1E4F54]">
                    Perfil oficial no Instagram
                  </span>
                  <input
                    type="text"
                    value={draft.instagramHandle}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        instagramHandle: e.target.value,
                      }))
                    }
                    placeholder="@familiapet_daycare"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#008E97]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#008E97]"
                  />
                </label>
              </div>
            )}

            {tab === 'ai' && (
              <div className="space-y-5">
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-[#1E4F54]">
                    Orientações e regras usadas pela Recepção 24h
                  </span>
                  <textarea
                    rows={6}
                    value={draft.knowledgeBase}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        knowledgeBase: e.target.value,
                      }))
                    }
                    placeholder="Informe horários presenciais, vacinas obrigatórias, preços médios de banho/tosa e diferenciais..."
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-[#008E97]/20 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#008E97]"
                  />
                </label>

                <div className="p-4 rounded-2xl bg-white border border-[#008E97]/15 space-y-2 text-xs text-[#1E4F54]">
                  <p className="font-display text-sm font-semibold text-[#073A40]">
                    Automação no repositório GitHub
                  </p>
                  <p className="leading-relaxed">
                    Este projeto já inclui o workflow{' '}
                    <code className="font-mono text-[#075B62]">
                      .github/workflows/familia-pet-ai-responder.yml
                    </code>{' '}
                    para que a IA responda automaticamente às Issues e comentários
                    no seu repositório GitHub usando a chave{' '}
                    <code className="font-mono text-[#075B62]">GEMINI_API_KEY</code>{' '}
                    nos Secrets do repositório.
                  </p>
                  {githubInfo && (
                    <p className="text-[#2C6166] pt-1">
                      Endpoint de webhook do servidor:{' '}
                      <code className="font-mono text-[#075B62] break-all">
                        {githubInfo.webhookUrl}
                      </code>
                      {githubInfo.repoConfigured && githubInfo.repoName
                        ? ` · Sincronização ativa com ${githubInfo.repoName}`
                        : ''}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="px-6 py-4 bg-white border-t border-[#008E97]/12 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setDraft(DEFAULT_BUSINESS_CONFIG)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2C6166] hover:text-[#073A40] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Restaurar padrão</span>
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-[#2C6166] hover:text-[#073A40] cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#008E97] to-[#00A7B2] text-white text-sm font-semibold hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
              >
                {savedNotice && <Check className="w-4 h-4" aria-hidden="true" />}
                <span>{savedNotice ? 'Salvo' : 'Salvar alterações'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
