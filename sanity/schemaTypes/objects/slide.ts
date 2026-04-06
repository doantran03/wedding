import { defineField, defineType } from 'sanity'

export const SlideType = defineType({
  name: 'slide',
  title: 'Slide ảnh',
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
    }),
  ],
})