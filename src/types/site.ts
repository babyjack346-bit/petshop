export type ServiceIconType = 'heart' | 'sparkles' | 'shield' | 'bath' | 'paw';

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  priceNote: string;
  image: string;
  icon: ServiceIconType;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  alt: string;
  image: string;
  colSpanClass: string;
  aspectClass: string;
}

export interface BusinessConfig {
  name: string;
  slogan: string;
  city: string;
  phoneDigits: string;
  address: string;
  mapsUrl: string;
  instagramHandle: string;
  knowledgeBase: string;
  services: ServiceItem[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}
