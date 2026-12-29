import { defineArrayMember, defineField, defineType } from 'sanity';

export const documents = [
  defineType({
    name: 'page',
    title: 'Side',
    type: 'document',
    fields: [
      defineField({ name: 'title', title: 'Tittel', type: 'string', validation: (rule) => rule.required() }),
      defineField({
        name: 'heading',
        title: 'Overskrift på siden',
        description: 'Fyll ut bare hvis overskriften skal være en annen enn tittelen.',
        type: 'string',
      }),
      defineField({
        name: 'slug',
        title: 'Nettadresse',
        description: 'Siste del av adressen, for eksempel «om-oss».',
        type: 'slug',
        options: { source: 'title' },
        validation: (rule) => rule.required(),
      }),
      defineField({
        name: 'description',
        title: 'Kort beskrivelse',
        description: 'Vises i søkeresultater.',
        type: 'text',
        rows: 2,
      }),
      defineField({
        name: 'sections',
        title: 'Innhold på siden',
        description: 'Dra for å endre rekkefølgen.',
        type: 'array',
        of: ['textSection', 'imageSection', 'imageText', 'cards', 'gallery', 'video', 'videos'].map((type) =>
          defineArrayMember({ type }),
        ),
      }),
    ],
    preview: { select: { title: 'title', subtitle: 'slug.current' } },
  }),
  defineType({
    name: 'settings',
    title: 'Innstillinger',
    type: 'document',
    fields: [
      defineField({ name: 'title', title: 'Nettstedets navn', type: 'string', validation: (rule) => rule.required() }),
      defineField({ name: 'logo', title: 'Logo', type: 'image', options: { hotspot: true } }),
      defineField({
        name: 'homePage',
        title: 'Forside',
        type: 'reference',
        to: [{ type: 'page' }],
        validation: (rule) => rule.required(),
      }),
      defineField({ name: 'menu', title: 'Meny', type: 'array', of: [defineArrayMember({ type: 'link' })] }),
      defineField({ name: 'footer', title: 'Bunntekst', type: 'richText' }),
    ],
    preview: { prepare: () => ({ title: 'Innstillinger' }) },
  }),
];
