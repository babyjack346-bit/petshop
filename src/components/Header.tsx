import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  brandName: string;
  onOpenWhatsAppFilter: () => void;
}

const NAV_ITEMS = [
  { href: '#inicio', label: 'Início' },
  { href: '#apresentacao', label: 'Sobre Nós' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#espaco', label: 'Estrutura' },
  { href: '#depoimentos', label: 'Depoimentos' },
];

export function Header({ brandName, onOpenWhatsAppFilter }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-40">
      <div className="bg-gradient-to-r from-[#0074A8]/95 via-[#009CC9]/95 to-[#0074A8]/95 backdrop-blur-md border-b border-white/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#inicio"
            className="whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-full"
            aria-label={`${brandName} - Voltar ao topo`}
          >
            <BrandMark wordmark={brandName} tone="light" />
          </a>

          <nav
            className="hidden md:flex items-center gap-7 text-sm font-semibold text-white/95"
            aria-label="Navegação principal"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 whitespace-nowrap shrink-0 hover:text-white transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-[#FF3B9A] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenWhatsAppFilter}
              className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white pink-glow-btn rounded-full active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FF1E8E]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Fale Conosco</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-white hover:bg-white/15 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0074A8]/98 backdrop-blur-md border-b border-white/15 px-5 py-4 space-y-2 shadow-xl">
          <nav className="flex flex-col gap-1" aria-label="Menu móvel">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-xl text-base font-medium text-white hover:bg-white/15 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-2 border-t border-white/15">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenWhatsAppFilter();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white pink-glow-btn rounded-full active:scale-[0.98] transition-all cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Fale Conosco</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
