import { defineField, defineType } from 'sanity'

export const WeddingEventType = defineType({
  name: 'weddingEvent',
  title: 'Sự kiện cưới',
  type: 'document',
  fields: [
    defineField({
      name: 'events',
      title: 'Các sự kiện',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'event_item',
          title: 'Sự kiện',
          fields: [
            defineField({ 
              name: 'event_image', 
              title: 'Hình ảnh sự kiện', 
              type: 'image', 
              options: { hotspot: true } 
            }),
            defineField({ 
              name: 'event_date', 
              title: 'Ngày diễn ra', 
              type: 'datetime',
            }),
            defineField({ 
              name: 'event_title', 
              title: 'Tiêu địa điểm tổ chức sự kiện', 
              type: 'string',
            }),
            defineField({ 
              name: 'event_description', 
              title: 'Mô tả sự kiện', 
              type: 'text',
            }),
            defineField({ 
              name: 'event_address', 
              title: 'Địa điểm tổ chức sự kiện', 
              type: 'string',
            }),
            defineField({ 
              name: 'event_address_url', 
              title: 'Liên kết bản đồ',
              type: 'url',
            }),
          ],
        },
      ],
    }),
  ],
})