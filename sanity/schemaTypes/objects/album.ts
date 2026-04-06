import { defineField, defineType } from 'sanity'

export const AlbumType = defineType({
  name: 'album',
  title: 'Album ảnh',
  type: 'document',
  fields: [
    defineField({
      name: 'images',
      title: 'Tải ảnh lên',
      type: 'array',
      of: [{ 
        type: 'image',
        options: { hotspot: true } 
      }],
      options: {
        layout: 'grid',
      },
    }),
  ],
})