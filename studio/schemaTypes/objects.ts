import { defineArrayMember, defineField, defineType } from 'sanity';

const heading = defineField({ name: 'heading', title: 'Overskrift', type: 'string' });
const link = defineField({ name: 'link', title: 'Knapp eller lenke', type: 'link' });
const image = defineField({ name: 'image', title: 'Bilde', type: 'picture' });

export const objects = [
  defineType({
    name: 'picture',
    title: 'Bilde',
    type: 'image',
    options: { hotspot: true },
    fields: [
      defineField({
        name: 'alt',
        title: 'Bildebeskrivelse',
        description: 'Leses opp for dem som ikke ser bildet. La stå tom hvis bildet bare er pynt.',
        type: 'string',
      }),
    ],
  }),
  defineType({
    name: 'link',
    title: 'Lenke',
    type: 'object',
    fields: [
      defineField({
        name: 'label',
        title: 'Tekst',
        type: 'string',
        validation: (rule) =>
          rule.custom((value, { parent }) => {
            const { page, url } = (parent ?? {}) as { page?: unknown; url?: string };
            return (page || url) && !value ? 'Skriv teksten som skal vises' : true;
          }),
      }),
      defineField({ name: 'page', title: 'Side på nettstedet', type: 'reference', to: [{ type: 'page' }] }),
      defineField({
        name: 'url',
        title: 'Eller ekstern adresse',
        type: 'url',
        hidden: ({ parent }) => Boolean(parent?.page),
        validation: (rule) => rule.uri({ scheme: ['https', 'http', 'mailto', 'tel'] }),
      }),
    ],
  }),
  defineType({
    name: 'richText',
    title: 'Tekst',
    type: 'array',
    of: [
      defineArrayMember({
        type: 'block',
        styles: [
          { title: 'Vanlig', value: 'normal' },
          { title: 'Overskrift', value: 'h2' },
          { title: 'Underoverskrift', value: 'h3' },
          { title: 'Sitat', value: 'blockquote' },
        ],
        marks: {
          annotations: [
            {
              name: 'link',
              title: 'Lenke',
              type: 'object',
              fields: [
                defineField({
                  name: 'href',
                  title: 'Adresse',
                  type: 'url',
                  validation: (rule) => rule.required().uri({ scheme: ['https', 'http', 'mailto', 'tel'] }),
                }),
              ],
            },
          ],
        },
      }),
    ],
  }),
  defineType({
    name: 'hero',
    title: 'Toppfelt',
    type: 'object',
    fields: [
      defineField({ ...heading, validation: (rule) => rule.required() }),
      defineField({ name: 'text', title: 'Tekst', type: 'text', rows: 3 }),
      image,
      link,
    ],
    preview: { select: { title: 'heading', media: 'image' }, prepare: (v) => ({ ...v, subtitle: 'Toppfelt' }) },
  }),
  defineType({
    name: 'textSection',
    title: 'Tekst',
    type: 'object',
    fields: [
      defineField({ name: 'body', title: 'Tekst', type: 'richText' }),
      defineField({
        name: 'background',
        title: 'Bakgrunn',
        type: 'string',
        initialValue: 'plain',
        options: {
          layout: 'radio',
          list: [
            { title: 'Hvit', value: 'plain' },
            { title: 'Farget', value: 'tinted' },
          ],
        },
      }),
    ],
    preview: { select: { title: 'body' }, prepare: ({ title }) => ({ title, subtitle: 'Tekst' }) },
  }),
  defineType({
    name: 'imageText',
    title: 'Bilde og tekst',
    type: 'object',
    fields: [
      heading,
      defineField({ name: 'body', title: 'Tekst', type: 'richText' }),
      image,
      defineField({
        name: 'imageSide',
        title: 'Bildets plassering',
        type: 'string',
        initialValue: 'left',
        options: {
          layout: 'radio',
          list: [
            { title: 'Venstre', value: 'left' },
            { title: 'Høyre', value: 'right' },
          ],
        },
      }),
      link,
    ],
    preview: { select: { title: 'heading', media: 'image' }, prepare: (v) => ({ ...v, subtitle: 'Bilde og tekst' }) },
  }),
  defineType({
    name: 'cards',
    title: 'Kort',
    type: 'object',
    fields: [
      heading,
      defineField({
        name: 'items',
        title: 'Kort',
        type: 'array',
        of: [
          defineArrayMember({
            name: 'card',
            title: 'Kort',
            type: 'object',
            fields: [
              defineField({ ...heading, validation: (rule) => rule.required() }),
              defineField({ name: 'text', title: 'Tekst', type: 'text', rows: 3 }),
              image,
              link,
            ],
            preview: { select: { title: 'heading', media: 'image' } },
          }),
        ],
      }),
    ],
    preview: { select: { title: 'heading' }, prepare: (v) => ({ ...v, subtitle: 'Kort' }) },
  }),
  defineType({
    name: 'gallery',
    title: 'Bildegalleri',
    type: 'object',
    fields: [
      heading,
      defineField({ name: 'images', title: 'Bilder', type: 'array', of: [defineArrayMember({ type: 'picture' })] }),
    ],
    preview: {
      select: { title: 'heading', media: 'images.0' },
      prepare: (v) => ({ ...v, subtitle: 'Bildegalleri' }),
    },
  }),
  defineType({
    name: 'video',
    title: 'Video',
    type: 'object',
    fields: [
      heading,
      defineField({
        name: 'url',
        title: 'Lenke til YouTube eller Vimeo',
        type: 'url',
        validation: (rule) => rule.required(),
      }),
    ],
    preview: { select: { title: 'heading', subtitle: 'url' } },
  }),
];
