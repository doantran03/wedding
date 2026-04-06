import { defineField, defineType } from 'sanity'

export const WeddingType = defineType({
  name: 'wedding',
  title: 'Thiệp cưới',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Tiêu đề thiệp',
      type: 'string',
      validation: (Rule) => Rule.required().error('Bạn cần nhập tiêu đề cho thiệp cưới'),
    }),
    defineField({ 
        name: 'slides', 
        title: 'Slide ảnh', 
        type: 'reference', 
        to: [{ type: 'slide' }],
    }),
    defineField({ 
        name: 'groom_bride', 
        title: 'Chú rể & Cô dâu', 
        type: 'reference', 
        to: [{ type: 'groomBride' }],
    }),
    defineField({ 
        name: 'attendants', 
        title: 'Phù rể & Phù dâu', 
        type: 'reference',
        to: [{ type: 'attendant' }],
    }),
    defineField({ 
        name: 'love_story', 
        title: 'Câu chuyện tình yêu', 
        type: 'reference',
        to: [{ type: 'loveStory' }],
    }),
    defineField({ 
        name: 'wedding_events', 
        title: 'Sự kiện cưới', 
        type: 'reference',
        to: [{ type: 'weddingEvent' }],
    }),
     defineField({ 
        name: 'album', 
        title: 'Album ảnh', 
        type: 'reference',
        to: [{ type: 'loveStory' }],
    }),
  ],
})