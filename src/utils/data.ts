import es from '../data/es.json';
import en from '../data/en.json';

export interface Artwork {
  id: number;
  title: string;
  image: string;
  description: string;
  year: number;
  tags: string[];
}

export interface GalleryData {
  title: string;
  subtitle: string;
  items: Artwork[];
}

const data: Record<string, GalleryData> = { es: es as GalleryData, en: en as GalleryData };

export function getData(locale: string): GalleryData {
  const d = data[locale];
  if (!d) throw new Error(`Locale "${locale}" not found`);
  return d;
}

export function imageUrl(path: string): string {
  const base = import.meta.env.PUBLIC_CLOUDFLARE_R2_URL || '';
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized}`;
}
