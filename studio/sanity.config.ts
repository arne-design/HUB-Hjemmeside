import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './schemaTypes';

export default defineConfig({
  title: 'The Nordic HUB',
  projectId: process.env.SANITY_STUDIO_PROJECT_ID!,
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  basePath: process.env.SANITY_STUDIO_BASE_PATH || '/',
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Innhold')
          .items([
            S.documentTypeListItem('page').title('Sider'),
            S.listItem()
              .title('Innstillinger')
              .id('settings')
              .child(S.document().schemaType('settings').documentId('settings')),
          ]),
    }),
  ],
  schema: {
    types: schemaTypes,
    // Det skal bare finnes ett sett med innstillinger.
    templates: (templates) => templates.filter((t) => t.schemaType !== 'settings'),
  },
  document: {
    actions: (actions, { schemaType }) =>
      schemaType === 'settings'
        ? actions.filter(({ action }) => action !== 'delete' && action !== 'duplicate' && action !== 'unpublish')
        : actions,
  },
});
