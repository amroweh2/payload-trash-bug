import type { CollectionConfig } from 'payload'

export const Writer: CollectionConfig = {
  slug: 'writer',
  trash: true,
  fields: [
    {
      name: 'name',
      type: 'text',
    },
  ]
}
