import type { BusinessConfig, GalleryItem } from '../types/site';

export const OFFICIAL_LOGO_URL =
  '/assets/aistudio/137296467_144452320683272_7463800014224571192_n_be69992c.jpg';

export const HERO_POSTER_URL =
  '/assets/aistudio/Fam_lia_Pet__Cuidado_que_Encanta_af7fb34c.png';
export const HERO_VIDEO_URL =
  '/assets/aistudio/Cats_fur_moving_slightly_75ee83ab__1__ddf41b81.mp4';
export const PATIO_VIDEO_URL = '/assets/patio-familia-pet.mp4';

export const PHOTO_PATIO_WATER =
  '/assets/aistudio/SaveClip.App_622141242_18070107776424212_2872794597281801628_n_56e5c5d9.jpg';
export const PHOTO_DACHSHUND_SLIDE =
  '/assets/aistudio/SaveClip.App_472234360_18297126736233534_813780332236903137_n_d92fc493.jpg';
export const PHOTO_SCHNAUZER_FRIENDS =
  '/assets/aistudio/SaveClip.App_472231625_18297126877233534_3674438758156807571_n_777de6b3.jpg';
export const PHOTO_DECK_FRIENDS =
  '/assets/aistudio/SaveClip.App_436163682_18264254392233534_7464983841241571131_n_dedc70ea.jpg';
export const PHOTO_DACHSHUND_HAPPY =
  '/assets/aistudio/SaveClip.App_625775284_18097095347282305_5465160790778758833_n_01f373de.jpg';

export const PRESENTATION_IMAGE = PHOTO_DECK_FRIENDS;
export const DAYCARE_IMAGE = PHOTO_PATIO_WATER;
export const GROOMING_IMAGE =
  '/src/assets/images/service_grooming_1796391176459.jpg';
export const SPACE_REST_IMAGE = PHOTO_DACHSHUND_SLIDE;

export const DEFAULT_BUSINESS_CONFIG: BusinessConfig = {
  name: 'Família Pet',
  slogan: 'O cuidado que seu pet merece.',
  city: 'Curitiba – PR',
  phoneDigits: '4195432119',
  address: '',
  mapsUrl: '',
  instagramHandle: '',
  knowledgeBase:
    'Somos a Família Pet (Creche, Pousada, Estética e Pet Shop) em Curitiba – PR. Recebemos cães e gatos com respeito ao porte, rotina alimentar, horários de medicação e carteira de vacinação atualizada. Antes de confirmar no WhatsApp, gostamos de saber o nome do tutor, porte do pet, horários de remédios e situação das vacinas.',
  services: [
    {
      id: 'creche-pousada',
      title: 'Creche e Pousada com Socialização',
      subtitle: 'Pátio amplo, brincadeiras e descanso supervisionado',
      description:
        'Um ambiente alegre, seguro e acompanhado de perto, com recreação ao ar livre, áreas de descanso e rotina adaptada ao porte e à energia de cada pet na Família Pet.',
      priceNote: 'Diárias, pacotes de creche e hospedagem sob consulta',
      image: PHOTO_PATIO_WATER,
      icon: 'heart',
    },
    {
      id: 'estetica',
      title: 'Estética, Banho e Carinho Individual',
      subtitle: 'Atenção dedicada em cada momento',
      description:
        'Banho, tosa, hidratação e cuidados estéticos com manejo gentil, produtos suaves e tranquilidade para que seu companheiro se sinta acolhido desde a chegada.',
      priceNote: 'Valores por porte e pelagem informados pela equipe',
      image: GROOMING_IMAGE,
      icon: 'sparkles',
    },
    {
      id: 'atendimento',
      title: 'Cuidados com Horários, Remédios e Rotina',
      subtitle: 'Transparência e tranquilidade em Curitiba',
      description:
        'Acompanhamos horários de alimentação, administração de medicamentos prescritos e conferência de vacinas para garantir segurança total enquanto você está fora.',
      priceNote: 'Triagem rápida e agendamento direto pelo WhatsApp',
      image: PHOTO_SCHNAUZER_FRIENDS,
      icon: 'shield',
    },
  ],
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'patio-agua',
    title: 'Diversão refrescante no pátio',
    category: 'Creche Família Pet',
    alt: 'Golden retriever brincando alegremente na água com outros cães no pátio da Família Pet',
    image: PHOTO_PATIO_WATER,
    colSpanClass: 'md:col-span-5',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'deck-amigos',
    title: 'Convivência ao sol com a turma',
    category: 'Socialização · Curitiba',
    alt: 'Cães convivendo felizes no deck de madeira e pátio da Família Pet',
    image: PHOTO_DECK_FRIENDS,
    colSpanClass: 'md:col-span-7',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'dachshund-patio',
    title: 'Tranquilidade no pátio de recreação',
    category: 'Pequeno e Médio Porte',
    alt: 'Dachshund tranquilo descansando no pátio com escorregador azul e amigos ao fundo',
    image: PHOTO_DACHSHUND_SLIDE,
    colSpanClass: 'md:col-span-4',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'amiguinhos',
    title: 'Atenção e carinho em cada momento',
    category: 'Cuidado Individual',
    alt: 'Cães alegres e bem cuidados aproveitando o espaço aberto da Família Pet',
    image: PHOTO_SCHNAUZER_FRIENDS,
    colSpanClass: 'md:col-span-4',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'alegria-diaria',
    title: 'Alegria garantida todos os dias',
    category: 'Pousada e Creche',
    alt: 'Dachshund sorridente interagindo com a equipe no pátio da Família Pet',
    image: PHOTO_DACHSHUND_HAPPY,
    colSpanClass: 'md:col-span-4',
    aspectClass: 'aspect-[4/5]',
  },
];

export function formatBrazilianPhone(digits: string): string {
  const clean = digits.replace(/\D/g, '');
  if (clean.length === 10) {
    return `+55 ${clean.slice(0, 2)} ${clean.slice(2, 6)}-${clean.slice(6)}`;
  }
  if (clean.length === 11) {
    return `+55 ${clean.slice(0, 2)} ${clean.slice(2, 7)}-${clean.slice(7)}`;
  }
  if (clean.startsWith('55') && clean.length === 12) {
    return `+55 ${clean.slice(2, 4)} ${clean.slice(4, 8)}-${clean.slice(8)}`;
  }
  if (clean.startsWith('55') && clean.length === 13) {
    return `+55 ${clean.slice(2, 4)} ${clean.slice(4, 9)}-${clean.slice(9)}`;
  }
  return digits.startsWith('+') ? digits : `+55 ${digits}`;
}

export function buildWhatsAppUrl(digits: string, message?: string): string {
  const clean = digits.replace(/\D/g, '');
  const fullNumber = clean.startsWith('55') ? clean : `55${clean}`;
  if (!message) {
    return `https://wa.me/${fullNumber}`;
  }
  return `https://wa.me/${fullNumber}?text=${encodeURIComponent(message)}`;
}
