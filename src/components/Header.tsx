import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  brandName: string;
  onOpenReception: () => void;
}

const NAV_ITEMS = [
  { href: '#apresentacao', label: 'Apresentação' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#espaco', label: 'O Espaço' },
  { href: '#galeria', label: 'Galeria' },
  { href: '#contato', label: 'Contato' },
];

export function Header({ brandName, onOpenReception }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-40 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
      <div className="bg-[#F6FCFC]/88 backdrop-blur-md border-b border-[#008E97]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#inicio"
            className="whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008E97] rounded-lg"
            aria-label={`${brandName} - Voltar ao topo`}
          >
            <BrandMark wordmark={brandName} />
          </a>

          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#18484D]"
            aria-label="Navegação principal"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#008E97] transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#008E97] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008E97] rounded"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenReception}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-[#008E97] to-[#00A7B2] rounded-full hover:brightness-105 active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#008E97]"
            >
              Atendimento 24h
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-[#075B62] hover:bg-[#008E97]/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008E97]"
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
        <div className="md:hidden bg-[#F6FCFC]/95 backdrop-blur-md border-b border-[#008E97]/15 px-5 py-4 space-y-2 shadow-lg">
          <nav className="flex flex-col gap-1" aria-label="Menu móvel">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-xl text-base font-medium text-[#18484D] hover:bg-[#008E97]/10 hover:text-[#008E97] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-2 border-t border-[#008E97]/10">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenReception();
              }}
              className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-white bg-gradient-to-r from-[#008E97] to-[#00A7B2] rounded-full hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
            >
              Atendimento 24h
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
