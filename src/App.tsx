import { useEffect, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PresentationSection } from './components/PresentationSection';
import { ServicesSection } from './components/ServicesSection';
import { SettingsModal, type SettingsTab } from './components/SettingsModal';
import { SpaceSection } from './components/SpaceSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhatsAppPreFilterModal } from './components/WhatsAppPreFilterModal';
import { DEFAULT_BUSINESS_CONFIG } from './data/defaultConfig';
import type { BusinessConfig } from './types/site';

const STORAGE_KEY = 'familia_pet_business_config_v5';

function loadStoredConfig(): BusinessConfig {
  try {
    const rawV5 = window.localStorage.getItem(STORAGE_KEY);
    if (rawV5) {
      const parsed = JSON.parse(rawV5) as Partial<BusinessConfig>;
      return {
        ...DEFAULT_BUSINESS_CONFIG,
        ...parsed,
        services:
          Array.isArray(parsed.services) && parsed.services.length > 0
            ? parsed.services
            : DEFAULT_BUSINESS_CONFIG.services,
      };
    }

    const rawPrev =
      window.localStorage.getItem('familia_pet_business_config_v4') ||
      window.localStorage.getItem('familia_pet_business_config_v3');
    if (rawPrev) {
      const parsed = JSON.parse(rawPrev) as Partial<BusinessConfig>;
      return {
        ...DEFAULT_BUSINESS_CONFIG,
        phoneDigits: parsed.phoneDigits || DEFAULT_BUSINESS_CONFIG.phoneDigits,
        address: parsed.address ?? '',
        mapsUrl: parsed.mapsUrl ?? '',
        instagramHandle:
          parsed.instagramHandle?.trim() || DEFAULT_BUSINESS_CONFIG.instagramHandle,
      };
    }

    return DEFAULT_BUSINESS_CONFIG;
  } catch {
    return DEFAULT_BUSINESS_CONFIG;
  }
}

export default function App() {
  const [config, setConfig] = useState<BusinessConfig>(() => loadStoredConfig());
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

  const openSettingsOn = (tab: SettingsTab) => {
    setSettingsTab(tab);
    setSettingsOpen(true);
  };

  const openWhatsAppFilter = (prefillNotes?: string) => {
    setWhatsAppPrefillNotes(prefillNotes ?? '');
    setWhatsAppModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#E5F9FE] text-[#082F49]">
      <Header
        brandName={config.name}
        onOpenWhatsAppFilter={() => openWhatsAppFilter()}
      />

      <main>
        <HeroSection brandName={config.name} />

        <ServicesSection
          services={config.services}
          onOpenSettings={() => openSettingsOn('services')}
          onOpenWhatsAppFilter={(note) => openWhatsAppFilter(note)}
        />

        <PresentationSection
          brandName={config.name}
          slogan={config.slogan}
          city={config.city}
          onOpenWhatsAppFilter={(note) => openWhatsAppFilter(note)}
        />

        <SpaceSection
          brandName={config.name}
          onConsultOnboarding={() =>
            openWhatsAppFilter(
              'Gostaria de agendar a Avaliação Comportamental Gratuita ou visita ao espaço (sáb/dom com 48h de antecedência).',
            )
          }
        />

        <TestimonialsSection />

        <ContactSection
          brandName={config.name}
          city={config.city}
          address={config.address}
          mapsUrl={config.mapsUrl}
          instagramHandle={config.instagramHandle}
          onOpenWhatsAppFilter={(note) => openWhatsAppFilter(note)}
          onOpenLocationSettings={() => openSettingsOn('contact')}
        />
      </main>

      <Footer
        brandName={config.name}
        city={config.city}
        phoneDigits={config.phoneDigits}
        instagramHandle={config.instagramHandle}
        onOpenWhatsAppFilter={() => openWhatsAppFilter()}
        onOpenSettings={() => openSettingsOn('services')}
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
