import type { PortableTextBlock } from '@portabletext/types';

export interface SanityImage {
  asset: { _ref: string };
  alt?: string;
  crop?: { top: number; bottom: number; left: number; right: number };
  hotspot?: { x: number; y: number; height: number; width: number };
}

export interface Link {
  label: string;
  /** Slug til en intern side. */
  page?: string;
  url?: string;
}

interface Base {
  _key: string;
}
export type Section =
  | (Base & { _type: 'imageSection'; image?: SanityImage })
  | (Base & { _type: 'textSection'; body: PortableTextBlock[] })
  | (Base & {
      _type: 'imageText';
      heading?: string;
      body?: PortableTextBlock[];
      image?: SanityImage;
      imageSide?: 'left' | 'right';
      imageSize?: 'full' | 'half';
      link?: Link;
    })
  | (Base & {
      _type: 'cards';
      heading?: string;
      link?: Link;
      items?: { _key: string; heading: string; body?: PortableTextBlock[]; image?: SanityImage; link?: Link }[];
    })
  | (Base & { _type: 'gallery'; heading?: string; images?: (SanityImage & { _key: string })[] })
  | (Base & { _type: 'video'; heading?: string; url: string })
  | (Base & {
      _type: 'videos';
      heading?: string;
      link?: Link;
      items?: { _key: string; title: string; url: string; duration?: string; description?: string }[];
    });

export interface Page {
  title: string;
  /** Overskriften øverst på siden, når den er en annen enn tittelen. */
  heading?: string;
  slug: string;
  description?: string;
  sections?: Section[];
}

export interface Settings {
  title: string;
  logo?: SanityImage;
  homePage?: string;
  menu?: (Link & { _key: string })[];
  footer?: PortableTextBlock[];
}
