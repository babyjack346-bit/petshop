import type { BusinessConfig, GalleryItem } from '../types/site';

export const OFFICIAL_LOGO_URL =
  '/assets/aistudio/137296467_144452320683272_7463800014224571192_n_be69992c.jpg';

export const HERO_POSTER_URL =
  '/assets/aistudio/Fam_lia_Pet__Cuidado_que_Encanta_af7fb34c.png';
export const HERO_VIDEO_URL =
  '/assets/aistudio/Sem_dar_zoom_140a5155_2456f33f.mp4';
export const SLEEP_ROOM_VIDEO_URL =
  '/assets/aistudio/WhatsApp_Video_2026-12-16_at_11.06.48_d42766cc.mp4';

// Fotos reais atualizadas do Day Care e Hotelzinho
export const PHOTO_FRENCHIE_SEESAW =
  '/assets/aistudio/WhatsApp_Image_2026-12-16_at_11.06.50_eb09d135.jpeg';
export const PHOTO_GOLDEN_WET =
  '/assets/aistudio/WhatsApp_Image_2026-12-16_at_11.06.49__1__1825d558.jpeg';
export const PHOTO_HOSE_POOL =
  '/assets/aistudio/WhatsApp_Image_2026-12-16_at_11.06.49_6e1fe77f.jpeg';
export const PHOTO_PATIO_SLIDE_RUN =
  '/assets/aistudio/WhatsApp_Image_2026-12-16_at_11.06.48__1__815963e7.jpeg';
export const PHOTO_WATER_JUMP_DUO =
  '/assets/aistudio/WhatsApp_Image_2026-12-16_at_11.06.48_ceb7568c.jpeg';
export const PHOTO_GROUP_BLUE_PLATFORM =
  '/assets/aistudio/WhatsApp_Image_2026-12-16_at_11.06.47__4__3adfdbc7.jpeg';
export const PHOTO_SLEEPING_ROOM =
  '/assets/aistudio/WhatsApp_Image_2026-12-16_at_11.06.47__3__4ffa381e.jpeg';
export const PHOTO_WATER_LEAP_POOL =
  '/assets/aistudio/WhatsApp_Image_2026-12-16_at_11.06.47__2__96a331da.jpeg';
export const PHOTO_WHITE_FLUFFY_SEESAW =
  '/assets/aistudio/WhatsApp_Image_2026-12-16_at_11.06.47__1__b26d5ecd.jpeg';
export const PHOTO_SHADED_PATIO =
  '/assets/aistudio/WhatsApp_Image_2026-12-16_at_11.06.47_217f4254.jpeg';

export const PRESENTATION_IMAGE = PHOTO_GROUP_BLUE_PLATFORM;
export const DAYCARE_IMAGE = PHOTO_PATIO_SLIDE_RUN;
export const SPACE_REST_IMAGE = PHOTO_SLEEPING_ROOM;

export const FACEBOOK_PAGE_NAME = 'Família Pet Day Care';
export const INSTAGRAM_DEFAULT_HANDLE = '@familiapet_daycare';

export const DEFAULT_BUSINESS_CONFIG: BusinessConfig = {
  name: 'Família Pet',
  slogan: 'Muito mais que cuidado: um segundo lar para o seu melhor amigo!',
  city: 'Curitiba – PR',
  phoneDigits: '4195432119',
  address: '',
  mapsUrl: '',
  instagramHandle: INSTAGRAM_DEFAULT_HANDLE,
  knowledgeBase:
    'Day Care (Seg a Sex, 7h às 19h, entrada até 10h; apenas planos mensais e dias fixos, sem diária avulsa; tolerância 19h15; 19h15-19h40 R$ 25; >19h40 hospedagem; sáb/dom só hospedagem). Hotelzinho sem canis, baias ou gaiolas (sala adaptada com caminhas e mantinhas). Check-in 13h / Check-out 11h (antecipado/tardio meia creche R$ 25). Diárias não alunos: P R$ 75, M R$ 85, G R$ 100, GG R$ 120. Diárias alunos Day Care: P R$ 55, M R$ 65, G R$ 75. Reserva 30% antecipado + restante no check-in; feriados +50%; desistência <7 dias sem devolução; fds mínimo 3 diárias. Requisitos: castrado, V8/V10, antirrábica, gripe, giárdia, vermífugo, antipulgas e comportamento sociável. Avaliação comportamental gratuita (~2h na semana). Visitas sáb/dom com 48h de antecedência. Instagram @familiapet_daycare | Facebook Família Pet Day Care.',
  services: [
    {
      id: 'creche-pets',
      title: 'Day Care – Creche',
      subtitle: 'Planos mensais e dias fixos · Seg a Sex, 7h às 19h',
      description:
        'Enriquecimento ambiental, brincadeiras com brinquedos e cordas, lanche da tarde, socialização supervisionada e descanso.',
      priceNote: 'Planos mensais e dias fixos (sem diárias avulsas)',
      image: '',
      icon: 'paw',
    },
    {
      id: 'pousada-confortavel',
      title: 'Hotelzinho sem Canis',
      subtitle: 'Hospedagem acolhedora · Diárias a partir de R$ 55',
      description:
        'Nada de canis, baias ou gaiolas: os cães dormem juntos em sala adaptada com caminhas e mantinhas.',
      priceNote: 'Não alunos: R$ 75 a R$ 120 · Alunos: R$ 55 a R$ 75',
      image: '',
      icon: 'heart',
    },
    {
      id: 'avaliacao-gratuita',
      title: 'Avaliação Gratuita',
      subtitle: 'Duração aproximada de 2h durante a semana',
      description:
        'Observamos a interação com pessoas e cães no pátio e no descanso para garantir adaptação segura e feliz.',
      priceNote: 'Gratuita com agendamento prévio',
      image: '',
      icon: 'shield',
    },
    {
      id: 'grupo-whatsapp',
      title: 'Grupo no WhatsApp',
      subtitle: 'Fotos e vídeos dos pets durante todo o dia',
      description:
        'Compartilhamos registros reais no grupo e seguimos horários de ração e medicações com total carinho.',
      priceNote: 'Visitas sáb/dom com 48h de antecedência',
      image: '',
      icon: 'sparkles',
    },
  ],
};

export const DAYCARE_ROUTINE_ITEMS = [
  'Enriquecimento ambiental e estímulos sensoriais.',
  'Brincadeiras e interação supervisionada entre os cães.',
  'Atividades com brinquedos, cordas, galhos e outros elementos.',
  'Momentos de alimentação e lanche da tarde.',
  'Socialização respeitando o ritmo e o perfil de cada pet.',
  'Momentos de descanso e relaxamento durante o dia.',
];

export const HOSTING_BRING_ITEMS = [
  'Carteirinha de vacinação atualizada (pode ser enviada por foto).',
  'Ração suficiente para todo o período da estadia.',
  'Uma peça de roupa com o cheirinho do tutor.',
  'Manta ou cobertor favorito do pet, caso tenha.',
];

export const MANDATORY_REQUIREMENTS = [
  'Estar castrado(a).',
  'Vacinação em dia: V8 ou V10, antirrábica, gripe e giárdia.',
  'Vermifugação atualizada.',
  'Proteção contra pulgas e carrapatos em dia.',
  'Ser sociável e possuir comportamento adequado para convivência em grupo (não recebemos cães agressivos ou antissociais).',
];

export const EVALUATION_ASPECTS = [
  'Interação com pessoas',
  'Interação com outros cães',
  'Comportamento individual',
  'Comportamento no pátio e ambiente externo',
  'Comportamento no espaço de descanso',
];

export const OVERNIGHT_RATES_REGULAR = [
  { size: 'Porte Pequeno', price: 'R$ 75' },
  { size: 'Porte Médio', price: 'R$ 85' },
  { size: 'Porte Grande', price: 'R$ 100' },
  { size: 'Porte GG', price: 'R$ 120' },
];

export const OVERNIGHT_RATES_DAYCARE_STUDENTS = [
  { size: 'Porte Pequeno', price: 'R$ 55' },
  { size: 'Porte Médio', price: 'R$ 65' },
  { size: 'Porte Grande', price: 'R$ 75' },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gangorra-frenchie',
    title: 'Estímulos e enriquecimento no pátio',
    category: 'Day Care',
    alt: 'Buldogue francês sorridente sobre gangorra colorida no pátio da Família Pet',
    image: PHOTO_FRENCHIE_SEESAW,
    colSpanClass: '',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'golden-agua',
    title: 'Muita alegria ao ar livre',
    category: 'Brincadeiras',
    alt: 'Golden retriever feliz e refrescado após brincar com água no pátio',
    image: PHOTO_GOLDEN_WET,
    colSpanClass: '',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'piscina-mangueira',
    title: 'Diversão na piscina nos dias quentes',
    category: 'Enriquecimento Sensorial',
    alt: 'Cães brincando juntos em volta da piscina azul com jato de água',
    image: PHOTO_HOSE_POOL,
    colSpanClass: '',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'patio-corrida',
    title: 'Pátio amplo para gastar energia',
    category: 'Socialização',
    alt: 'Cães correndo livremente pelo pátio amplo com escorregador e piscina',
    image: PHOTO_PATIO_SLIDE_RUN,
    colSpanClass: '',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'salto-agua',
    title: 'Energia positiva e interação',
    category: 'Atividades Guiadas',
    alt: 'Cães saltando em sincronia para brincar com a água no pátio',
    image: PHOTO_WATER_JUMP_DUO,
    colSpanClass: '',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'piscina-pulo',
    title: 'Momentos registrados para o grupo',
    category: 'Grupo WhatsApp',
    alt: 'Cão branco saltando com alegria ao lado da piscina no pátio verde',
    image: PHOTO_WATER_LEAP_POOL,
    colSpanClass: '',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'dupla-gangorra',
    title: 'Amizades de todos os portes',
    category: 'Convivência Segura',
    alt: 'Cão branco peludo sobre gangorra ao lado de um golden retriever no pátio',
    image: PHOTO_WHITE_FLUFFY_SEESAW,
    colSpanClass: '',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'sombra-arvores',
    title: 'Área arborizada para descanso',
    category: 'Conforto e Sombra',
    alt: 'Cães relaxando à sombra das árvores e em caminhas suspensas no pátio',
    image: PHOTO_SHADED_PATIO,
    colSpanClass: '',
    aspectClass: 'aspect-[4/3]',
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  initials: string;
  quote: string;
  petInfo: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'juliana',
    name: 'Juliana S.',
    initials: 'JS',
    quote:
      'Lugar incrível! Meu cachorro volta sempre feliz, calmo e super bem cuidado.',
    petInfo: 'Tutora em Curitiba',
  },
  {
    id: 'carlos',
    name: 'Carlos M.',
    initials: 'CM',
    quote:
      'Equipe atenciosa e recebo fotos e vídeos no grupo o dia todo. Sem canis, dorme igual em casa!',
    petInfo: 'Tutor em Curitiba',
  },
  {
    id: 'fernanda',
    name: 'Fernanda A.',
    initials: 'FA',
    quote:
      'Super recomendo! A avaliação gratuita deu muita segurança e meu pet ama ficar na Família Pet!',
    petInfo: 'Tutora em Curitiba',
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
