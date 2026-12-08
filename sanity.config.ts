'use client'

import { defineConfig } from 'sanity'
import { structureTool, type StructureResolver } from 'sanity/structure'
import { schemaTypes } from './src/sanity/schemaTypes'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || ''
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'

// Singletons first, then every other document type. This used to sit on a
// top-level `structure` key, which defineConfig does not read, so the studio
// ignored it and showed the default list.
const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Site Settings')
        .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
      S.listItem()
        .title('Consultation Page')
        .child(S.document().schemaType('consultation').documentId('consultation')),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (item) => !['siteSettings', 'consultation'].includes(item.getId() || '')
      ),
    ])

export default defineConfig({
  basePath: '/studio',
  projectId,
  dataset,
  plugins: [structureTool({ structure })],
  schema: { types: schemaTypes },
})
