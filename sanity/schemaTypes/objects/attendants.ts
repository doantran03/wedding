import { defineField, defineType } from 'sanity'
import { UserIcon } from '@sanity/icons'

export const AttendantType = defineType({
  name: 'attendant',
  title: 'Phù rể & Phù dâu',
  type: 'document',
  groups: [
    { name: 'groom', title: 'Phù Rể', icon: UserIcon, default: true },
    { name: 'bride', title: 'Phù Dâu', icon: UserIcon },
  ],
  fields: [
    defineField({
      name: 'groomsmen',
      title: 'Danh sách Phù Rể',
      type: 'array',
      group: 'groom',
      of: [{
        type: 'object',
        name: 'person',
        fields: [
          defineField({ name: 'avatar', title: 'Ảnh đại diện', type: 'image', options: { hotspot: true } }),
          defineField({ name: 'full_name', title: 'Họ tên', type: 'string' }),
          defineField({ name: 'dob', title: 'Ngày sinh', type: 'date' }),
          defineField({ name: 'bio', title: 'Giới thiệu', type: 'text', rows: 3 }),
          defineField({ name: 'facebook', title: 'Facebook', type: 'url' }),
          defineField({ name: 'twitter', title: 'Twitter', type: 'url' }),
          defineField({ name: 'instagram', title: 'Instagram', type: 'url' }),
        ],
      }],
    }),

    defineField({
      name: 'bridesmaids',
      title: 'Danh sách Phù Dâu',
      type: 'array',
      group: 'bride',
      of: [{
        type: 'object',
        name: 'person',
        fields: [
          defineField({ name: 'avatar', title: 'Ảnh đại diện', type: 'image', options: { hotspot: true } }),
          defineField({ name: 'full_name', title: 'Họ tên', type: 'string' }),
          defineField({ name: 'dob', title: 'Ngày sinh', type: 'date' }),
          defineField({ name: 'bio', title: 'Giới thiệu', type: 'text', rows: 3 }),
          defineField({ name: 'facebook', title: 'Facebook', type: 'url' }),
          defineField({ name: 'twitter', title: 'Twitter', type: 'url' }),
          defineField({ name: 'instagram', title: 'Instagram', type: 'url' }),
        ],
      }],
    }),
  ],
})