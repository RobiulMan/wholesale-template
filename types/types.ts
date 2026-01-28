import { StaticImageData } from 'next/image';

export interface ImageData {
  src: string;
}

export interface CategoryItem {
  id: number | string;
  icon?: ImageData;
  name: string;
  href: string;
  image?: string | StaticImageData;
}
