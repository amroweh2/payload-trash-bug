import type { CollectionConfig } from 'payload'

export const Article: CollectionConfig = {
  slug: 'article',
  fields: [
    {
      name: 'title',
      type: 'text',
    },
    {
        name: 'writers',
        type: 'relationship',
        relationTo: 'writer',
        hasMany: true
    }
  ],
}
