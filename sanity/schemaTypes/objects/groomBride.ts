import { defineField, defineType } from 'sanity'
import { UserIcon } from '@sanity/icons'

export const GroomBrideType = defineType({
  name: 'groomBride',
  title: 'Chú Rể & Cô Dâu',
  type: 'document',
  groups: [
    { name: 'groom', title: 'Chú Rể', icon: UserIcon, default: true },
    { name: 'bride', title: 'Cô Dâu', icon: UserIcon },
  ],
  fieldsets: [
    {
      name: 'groom_info',
      title: 'THÔNG TIN CHÍNH',
      options: { collapsible: true, collapsed: false }
    },
    {
      name: 'groom_social',
      title: 'THÔNG TIN MẠNG XÃ HỘI',
      options: { collapsible: true, collapsed: true }
    },
    {
      name: 'groom_parents',
      title: 'THÔNG TIN PHỤ HUYNH',
      options: { collapsible: true, collapsed: true }
    },
    {
      name: 'bride_info',
      title: 'THÔNG TIN CHÍNH',
      options: { collapsible: true, collapsed: false }
    },
    {
      name: 'bride_social',
      title: 'THÔNG TIN MẠNG XÃ HỘI',
      options: { collapsible: true, collapsed: true }
    },
    {
      name: 'bride_parents',
      title: 'THÔNG TIN PHỤ HUYNH',
      options: { collapsible: true, collapsed: true }
    },
  ],
  fields: [
    // Thông tin chính Chú Rể
    defineField({ 
        name: 'groom_image', 
        title: 'Ảnh chú rể', 
        type: 'image', 
        group: 'groom', 
        fieldset: 'groom_info',
        options: { hotspot: true } 
    }),
    defineField({ 
        name: 'groom_name', 
        title: 'Họ tên chú rể', 
        type: 'string', 
        group: 'groom', 
        fieldset: 'groom_info' 
    }),
    defineField({ 
        name: 'groom_dob', 
        title: 'Ngày sinh', 
        type: 'date', 
        group: 'groom', 
        fieldset: 'groom_info' 
    }),
    defineField({ 
        name: 'groom_bio', 
        title: 'Giới thiệu', 
        type: 'text', 
        rows: 3, 
        group: 'groom', 
        fieldset: 'groom_info' 
    }),
    defineField({ 
        name: 'groom_position', 
        title: 'Vị trí trong gia đình', 
        type: 'string', 
        group: 'groom', 
        fieldset: 'groom_info' 
    }),

    // Thông tin mạng xã hội Chú Rể
    defineField({
      name: 'groom_facebook',
      title: 'Facebook URL',
      type: 'url',
      group: 'groom',
      fieldset: 'groom_social'
    }),
    defineField({
      name: 'groom_instagram',
      title: 'Instagram URL',
      type: 'url',
      group: 'groom',
      fieldset: 'groom_social'
    }),

    // Thông tin phụ huynh Chú Rể
    defineField({ 
        name: 'groom_father_name', 
        title: 'Họ tên bố (Chú rể)', 
        type: 'string', 
        group: 'groom',
        fieldset: 'groom_parents'
    }),
    defineField({ 
        name: 'groom_mother_name', 
        title: 'Họ tên mẹ (Chú rể)', 
        type: 'string', 
        group: 'groom',
        fieldset: 'groom_parents'
    }),
    defineField({ 
        name: 'bride_image', 
        title: 'Ảnh cô dâu', 
        type: 'image', 
        group: 'bride', 
        fieldset: 'bride_info',
        options: { hotspot: true } 
    }),
    defineField({ 
        name: 'bride_name', 
        title: 'Họ tên cô dâu', 
        type: 'string', 
        group: 'bride',
        fieldset: 'bride_info' 
    }),
    defineField({ 
        name: 'bride_dob', 
        title: 'Ngày sinh', 
        type: 'date', 
        group: 'bride',
        fieldset: 'bride_info'
    }),
    defineField({ 
        name: 'bride_bio', 
        title: 'Giới thiệu', 
        type: 'text', 
        rows: 3, 
        group: 'bride',
        fieldset: 'bride_info'
    }),
    defineField({ 
        name: 'bride_position', 
        title: 'Vị trí trong gia đình', 
        type: 'string', 
        group: 'bride',
        fieldset: 'bride_info'
    }),

    // Thông tin mạng xã hội Cô Dâu
    defineField({
      name: 'bride_facebook',
      title: 'Facebook URL',
      type: 'url',
      group: 'bride',
      fieldset: 'bride_social'
    }),

    defineField({
      name: 'bride_instagram',
      title: 'Instagram URL',
      type: 'url',
      group: 'bride',
      fieldset: 'bride_social'
    }),

    // Thông tin phụ huynh Cô Dâu
    defineField({ 
        name: 'bride_father_name', 
        title: 'Họ tên bố (Cô dâu)', 
        type: 'string', 
        group: 'bride',
        fieldset: 'bride_parents'
    }),
    defineField({ 
        name: 'bride_mother_name', 
        title: 'Họ tên mẹ (Cô dâu)', 
        type: 'string', 
        group: 'bride',
        fieldset: 'bride_parents'
    }),
  ],
})