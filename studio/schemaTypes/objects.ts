import { defineArrayMember, defineField, defineType } from 'sanity';

/** Forhåndsvisningen i Studio krever ren tekst som tittel. */
function plainText(blocks?: { children?: { text?: string }[] }[]) {
  return blocks?.map((block) => block.children?.map((span) => span.text).join('')).join(' ');
}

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
    name: 'imageSection',
    title: 'Bilde',
    type: 'object',
    fields: [image],
    preview: { select: { title: 'image.alt', media: 'image' }, prepare: (v) => ({ ...v, subtitle: 'Bilde' }) },
  }),
  defineType({
    name: 'textSection',
    title: 'Tekst',
    type: 'object',
    fields: [
      defineField({ name: 'body', title: 'Tekst', type: 'richText' }),
    ],
    preview: {
      select: { body: 'body' },
      prepare: ({ body }) => ({ title: plainText(body), subtitle: 'Tekst' }),
    },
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
      defineField({
        name: 'imageSize',
        title: 'Bildets størrelse',
        type: 'string',
        initialValue: 'full',
        options: {
          layout: 'radio',
          list: [
            { title: 'Full', value: 'full' },
            { title: 'Halv', value: 'half' },
          ],
        },
      }),
      link,
    ],
    preview: { select: { title: 'heading', media: 'image' }, prepare: (v) => ({ ...v, subtitle: 'Bilde og tekst' }) },
  }),
  defineType({
    name: 'cards',
    title: 'Kolonner',
    type: 'object',
    fields: [
      heading,
      defineField({
        name: 'items',
        title: 'Kolonner',
        type: 'array',
        of: [
          defineArrayMember({
            name: 'card',
            title: 'Kolonne',
            type: 'object',
            fields: [
              defineField({ ...heading, validation: (rule) => rule.required() }),
              defineField({ name: 'body', title: 'Tekst', type: 'richText' }),
              image,
              link,
            ],
            preview: { select: { title: 'heading', media: 'image' } },
          }),
        ],
      }),
      link,
    ],
    preview: { select: { title: 'heading' }, prepare: (v) => ({ ...v, subtitle: 'Kolonner' }) },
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
  defineType({
    name: 'videos',
    title: 'Videooversikt',
    type: 'object',
    fields: [
      heading,
      defineField({
        name: 'items',
        title: 'Videoer',
        type: 'array',
        of: [
          defineArrayMember({
            name: 'videoItem',
            title: 'Video',
            type: 'object',
            fields: [
              defineField({ name: 'title', title: 'Tittel', type: 'string', validation: (rule) => rule.required() }),
              defineField({
                name: 'url',
                title: 'Lenke til YouTube',
                description: 'Bildet hentes automatisk fra YouTube.',
                type: 'url',
                validation: (rule) =>
                  rule.required().custom((value?: string) =>
                    !value || /youtu\.be\/|youtube\.com\/(watch|embed|shorts|live)/.test(value)
                      ? true
                      : 'Lim inn lenken til én video på YouTube',
                  ),
              }),
              defineField({ name: 'duration', title: 'Varighet', description: 'For eksempel 2:44', type: 'string' }),
              defineField({ name: 'description', title: 'Kort beskrivelse', type: 'text', rows: 2 }),
            ],
            preview: { select: { title: 'title', subtitle: 'duration' } },
          }),
        ],
      }),
      link,
    ],
    preview: { select: { title: 'heading' }, prepare: (v) => ({ ...v, subtitle: 'Videooversikt' }) },
  }),
];
