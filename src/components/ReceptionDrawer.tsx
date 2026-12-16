import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  MessageCircle,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { BrandMark } from './BrandMark';
import { formatBrazilianPhone } from '../data/defaultConfig';
import type { BusinessConfig, ChatMessage } from '../types/site';

interface ReceptionDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  config: BusinessConfig;
  seedQuestion: string | null;
  onConsumeSeed: () => void;
  onOpenWhatsAppFilter: (prefillNotes?: string) => void;
}

const QUICK_PROMPTS = [
  'Quais são os valores do Hotelzinho por porte?',
  'Como funciona a Avaliação Comportamental Gratuita?',
  'Quais vacinas e requisitos vocês pedem para Day Care?',
];

function createWelcomeMessage(brandName: string, city: string): ChatMessage {
  return {
    id: 'welcome',
    role: 'model',
    text: `Olá! Seja bem-vindo(a) à recepção 24h da ${brandName} em ${city}. Como posso ajudar você e seu pet hoje?`,
  };
}

export function ReceptionDrawer({
  isOpen,
  onClose,
  config,
  seedQuestion,
  onConsumeSeed,
  onOpenWhatsAppFilter,
}: ReceptionDrawerProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    createWelcomeMessage(config.name, config.city),
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const scrollEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 150);
    return () => window.clearTimeout(timer);
  }, [isOpen, messages.length]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const handleResetChat = () => {
    if (isLoading) return;
    setMessages([createWelcomeMessage(config.name, config.city)]);
    setInput('');
    setErrorMsg(null);
    inputRef.current?.focus();
  };

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setErrorMsg(null);
    setIsLoading(true);

    try {
      const response = await fetch('/api/reception/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextHistory
            .filter((m) => m.id !== 'welcome')
            .map((m) => ({ role: m.role, text: m.text })),
          businessContext: {
            name: config.name,
            phone: formatBrazilianPhone(config.phoneDigits),
            city: config.city,
            address: config.address,
            instagram: config.instagramHandle,
            knowledgeBase: config.knowledgeBase,
            services: config.services.map((s) => ({
              title: s.title,
              subtitle: s.subtitle,
              description: s.description,
              priceNote: s.priceNote,
            })),
          },
        }),
      });

      const data = (await response.json()) as {
        reply?: string;
        error?: string;
      };

      if (!response.ok || !data.reply) {
        setErrorMsg(
          data.error ||
            'Não foi possível responder agora. Você também pode falar direto no nosso WhatsApp.',
        );
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `model-${Date.now()}`,
          role: 'model',
          text: data.reply!,
        },
      ]);
    } catch {
      setErrorMsg(
        'Erro de conexão com a recepção virtual. Tente novamente ou fale pelo WhatsApp.',
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && seedQuestion) {
      const q = seedQuestion;
      onConsumeSeed();
      void sendMessage(q);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, seedQuestion]);

  if (!isOpen) return null;

  const lastUserMessage = [...messages]
    .reverse()
    .find((m) => m.role === 'user')?.text;

  const handleOpenFilteredWhatsApp = () => {
    onClose();
    onOpenWhatsAppFilter(lastUserMessage);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#042A2E]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={`Recepção virtual 24h da ${config.name}`}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md h-full bg-[#F6FCFC] text-[#0D2B2E] shadow-2xl flex flex-col border-l border-[#008E97]/15"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 bg-white border-b border-[#008E97]/12 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <BrandMark wordmark={`${config.name} · 24h`} />
            <p className="text-xs text-[#2C6166] mt-1 truncate">
              Recepção virtual integrada ao WhatsApp
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleResetChat}
              disabled={isLoading}
              title="Reiniciar conversa"
              aria-label="Reiniciar conversa da IA"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold text-[#075B62] bg-[#EBF9FA] hover:bg-[#DDF4F6] disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reiniciar</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar recepção virtual"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full text-[#075B62] hover:bg-[#008E97]/10 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${
                msg.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'pink-glow-btn text-white rounded-br-sm'
                    : 'bg-white text-[#082F49] border border-[#00A6CE]/15 rounded-bl-sm'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white border border-[#008E97]/12 rounded-2xl rounded-bl-sm px-4 py-3 text-sm text-[#2C6166]">
                Respondendo...
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="rounded-2xl bg-[#FFF5F5] border border-[#E12D39]/25 p-3.5 text-xs text-[#8E1B24] flex items-start gap-2.5">
              <AlertCircle
                className="w-4 h-4 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="space-y-1.5">
                <p>{errorMsg}</p>
                <button
                  type="button"
                  onClick={handleOpenFilteredWhatsApp}
                  className="inline-flex items-center gap-1 font-semibold underline cursor-pointer"
                >
                  <span>
                    Chamar no WhatsApp {formatBrazilianPhone(config.phoneDigits)}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {messages.length <= 1 && !isLoading && (
            <div className="pt-2 space-y-2">
              <p className="text-xs font-medium text-[#2C6166]">
                Sugestões rápidas:
              </p>
              <div className="flex flex-col gap-2">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendMessage(prompt)}
                    className="text-left text-xs sm:text-sm px-3.5 py-2.5 rounded-xl bg-white border border-[#008E97]/18 text-[#075B62] hover:bg-[#EBF9FA] transition-colors cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div ref={scrollEndRef} />
        </div>

        <div className="p-4 bg-white border-t border-[#008E97]/12 space-y-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage(input);
            }}
            className="flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Digite sua dúvida sobre creche, pousada, banho..."
              disabled={isLoading}
              className="flex-1 px-4 py-2.5 rounded-full bg-[#F6FCFC] border border-[#008E97]/25 text-sm text-[#0D2B2E] placeholder:text-[#2C6166]/60 focus:outline-none focus:ring-2 focus:ring-[#008E97]"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              aria-label="Enviar mensagem"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full pink-glow-btn text-white disabled:opacity-45 transition-all cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>

          <button
            type="button"
            onClick={handleOpenFilteredWhatsApp}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#E5F9FE] hover:bg-[#D4F3FC] border border-[#FF2E93]/25 text-[#082F49] text-xs font-semibold transition-colors cursor-pointer"
          >
            <MessageCircle
              className="w-4 h-4 text-[#FF1E8E]"
              aria-hidden="true"
            />
            <span>
              Continuar no WhatsApp ({formatBrazilianPhone(config.phoneDigits)})
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
