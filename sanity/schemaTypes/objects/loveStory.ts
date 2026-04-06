import { defineField, defineType } from 'sanity'

export const LoveStoryType = defineType({
  name: 'loveStory',
  title: 'Câu chuyện tình yêu',
  type: 'document',
  fields: [
    defineField({
      name: 'stories',
      title: 'Các cột mốc kỷ niệm',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'story_item',
          title: 'Sự kiện',
          fields: [
            defineField({ 
              name: 'story_image', 
              title: 'Hình ảnh kỷ niệm', 
              type: 'image', 
              options: { hotspot: true } 
            }),
            defineField({ 
              name: 'story_date', 
              title: 'Thời gian', 
              type: 'date',
            }),
            defineField({ 
              name: 'story_title', 
              title: 'Tiêu đề', 
              type: 'string',
            }),
            defineField({ 
              name: 'story_description', 
              title: 'Nội dung câu chuyện', 
              type: 'text', 
              rows: 3 
            }),
          ],
        },
      ],
    }),
  ],
})