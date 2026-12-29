import { readFile } from 'node:fs/promises';
import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';
import type { Link, Page, SanityImage, Settings } from './types';

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID;
const dataset = import.meta.env.PUBLIC_SANITY_DATASET || 'production';

const LINK = `{ label, url, "page": page->slug.current }`;
const QUERY = `{
  "settings": *[_id == "settings"][0]{
    title, logo, footer, "homePage": homePage->slug.current, menu[]{ _key, ...${LINK} }
  },
  "pages": *[_type == "page" && defined(slug.current)]{
    title, heading, description, "slug": slug.current,
    sections[]{
      ...,
      link ${LINK},
      items[]{ ..., link ${LINK} }
    }
  }
}`;

interface Content {
  settings: Settings;
  pages: Page[];
}

async function load(): Promise<Content> {
  // CONTENT_FILE brukes bare til testing uten et Sanity-prosjekt.
  if (process.env.CONTENT_FILE) {
    return JSON.parse(await readFile(process.env.CONTENT_FILE, 'utf8'));
  }
  if (!projectId) throw new Error('PUBLIC_SANITY_PROJECT_ID mangler. Se README.md.');
  const client = createClient({ projectId, dataset, apiVersion: '2026-01-01', useCdn: false });
  const content = await client.fetch<{ settings: Settings | null; pages: Page[] }>(QUERY);
  if (!content.settings) throw new Error('«Innstillinger» er ikke publisert i Sanity.');
  return content as Content;
}

let content: Promise<Content> | undefined;
export function getContent() {
  // I utviklingsmodus hentes innholdet på nytt ved hver sidelasting.
  if (import.meta.env.DEV) return load();
  return (content ??= load());
}

export function imageUrl(image: SanityImage, width: number) {
  return createImageUrlBuilder({ projectId: projectId || 'test', dataset })
    .image(image)
    .width(width)
    .fit('max')
    .auto('format')
    .url();
}

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const pageHref = (slug: string, home?: string) =>
  slug === home ? `${base}/` : `${base}/${slug}/`;

export function linkHref(link: Link | undefined, home?: string) {
  if (link?.page) return pageHref(link.page, home);
  return link?.url;
}

export function youtubeId(url: string) {
  return url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/)?.[1];
}

/** Gjør en vanlig YouTube- eller Vimeo-lenke om til en adresse som kan bygges inn. */
export function embedUrl(url: string) {
  const youtube = youtubeId(url);
  if (youtube) return `https://www.youtube-nocookie.com/embed/${youtube}`;
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  return vimeo ? `https://player.vimeo.com/video/${vimeo[1]}` : undefined;
}
