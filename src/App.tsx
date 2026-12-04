import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PresentationSection } from './components/PresentationSection';
import { ReceptionDrawer } from './components/ReceptionDrawer';
import { ServicesSection } from './components/ServicesSection';
import { SettingsModal, type SettingsTab } from './components/SettingsModal';
import { SpaceSection } from './components/SpaceSection';
import { WhatsAppPreFilterModal } from './components/WhatsAppPreFilterModal';
import { DEFAULT_BUSINESS_CONFIG } from './data/defaultConfig';
import type { BusinessConfig } from './types/site';

const STORAGE_KEY = 'familia_pet_business_config_v3';

function loadStoredConfig(): BusinessConfig {
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ||
      window.localStorage.getItem('familia_pet_business_config_v2');
    if (!raw) return DEFAULT_BUSINESS_CONFIG;
    const parsed = JSON.parse(raw) as Partial<BusinessConfig>;
    const services =
      Array.isArray(parsed.services) && parsed.services.length > 0
        ? parsed.services.map((s) =>
            s.id === 'creche-pousada' ? { ...s, image: '' } : s,
          )
        : DEFAULT_BUSINESS_CONFIG.services;
    return {
      ...DEFAULT_BUSINESS_CONFIG,
      ...parsed,
      services,
    };
  } catch {
    return DEFAULT_BUSINESS_CONFIG;
  }
}

export default function App() {
  const [config, setConfig] = useState<BusinessConfig>(() => loadStoredConfig());
  const [receptionOpen, setReceptionOpen] = useState(false);
  const [seedQuestion, setSeedQuestion] = useState<string | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settingsTab, setSettingsTab] = useState<SettingsTab>('services');
  const [whatsAppModalOpen, setWhatsAppModalOpen] = useState(false);
  const [whatsAppPrefillNotes, setWhatsAppPrefillNotes] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota issues
    }
  }, [config]);

  const openReceptionWithPrompt = (prompt?: string) => {
    setSeedQuestion(prompt ?? null);
    setReceptionOpen(true);
  };

  const openSettingsOn = (tab: SettingsTab) => {
    setSettingsTab(tab);
    setSettingsOpen(true);
  };

  const openWhatsAppFilter = (prefillNotes?: string) => {
    setWhatsAppPrefillNotes(prefillNotes ?? '');
    setWhatsAppModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F6FCFC] text-[#0D2B2E]">
      <Header
        brandName={config.name}
        onOpenReception={() => openReceptionWithPrompt()}
      />

      <main>
        <HeroSection brandName={config.name} />

        <PresentationSection
          brandName={config.name}
          slogan={config.slogan}
          city={config.city}
          onOpenReception={() => openReceptionWithPrompt()}
          onOpenWhatsAppFilter={() => openWhatsAppFilter()}
        />

        <ServicesSection
          services={config.services}
          onOpenSettings={() => openSettingsOn('services')}
          onConsultService={(title) =>
            openReceptionWithPrompt(
              `Gostaria de saber mais detalhes e valores sobre "${title}" na ${config.name}.`,
            )
          }
        />

        <SpaceSection
          brandName={config.name}
          city={config.city}
          onConsultOnboarding={() =>
            openReceptionWithPrompt(
              `Como funciona o acolhimento e adaptação do meu pet na ${config.name}?`,
            )
          }
        />

        <GallerySection />

        <ContactSection
          brandName={config.name}
          city={config.city}
          phoneDigits={config.phoneDigits}
          address={config.address}
          mapsUrl={config.mapsUrl}
          onOpenReception={() => openReceptionWithPrompt()}
          onOpenWhatsAppFilter={() => openWhatsAppFilter()}
          onOpenLocationSettings={() => openSettingsOn('contact')}
        />
      </main>

      <Footer
        brandName={config.name}
        slogan={config.slogan}
        city={config.city}
        phoneDigits={config.phoneDigits}
        instagramHandle={config.instagramHandle}
        onOpenWhatsAppFilter={() => openWhatsAppFilter()}
        onOpenSettings={() => openSettingsOn('ai')}
        onOpenSocialSettings={() => openSettingsOn('contact')}
      />

      <button
        type="button"
        onClick={() => openReceptionWithPrompt()}
        aria-label={`Abrir atendimento 24 horas da ${config.name}`}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-3 h-12 sm:h-13 px-4 sm:px-5 rounded-full bg-gradient-to-r from-[#008E97] to-[#00A7B2] text-white font-semibold text-sm shadow-lg shadow-[#05454B]/20 hover:brightness-105 active:scale-[0.97] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#008E97]"
      >
        <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline whitespace-nowrap">
          Recepção 24h
        </span>
      </button>

      <ReceptionDrawer
        isOpen={receptionOpen}
        onClose={() => setReceptionOpen(false)}
        config={config}
        seedQuestion={seedQuestion}
        onConsumeSeed={() => setSeedQuestion(null)}
        onOpenWhatsAppFilter={(note) => openWhatsAppFilter(note)}
      />

      <WhatsAppPreFilterModal
        isOpen={whatsAppModalOpen}
        onClose={() => setWhatsAppModalOpen(false)}
        brandName={config.name}
        phoneDigits={config.phoneDigits}
        initialNotes={whatsAppPrefillNotes}
      />

      <SettingsModal
        isOpen={settingsOpen}
        initialTab={settingsTab}
        config={config}
        onSave={setConfig}
        onClose={() => setSettingsOpen(false)}
      />
    </div>
  );
}
