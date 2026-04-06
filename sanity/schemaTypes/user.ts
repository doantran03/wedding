import { defineField, defineType } from 'sanity'

export const UserType = defineType({
  name: 'user',
  title: 'Người dùng',
  type: 'document',
  fields: [
    defineField({
      name: 'avatar',
      title: 'Ảnh đại diện',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'firstName',
      title: 'Họ',
      type: 'string',
      validation: (Rule) =>
        Rule.regex(/^[a-zA-ZÀ-ỹ\s]+$/u).error('Họ không được chứa số hoặc ký tự đặc biệt'),
    }),
    defineField({
      name: 'LastName',
      title: 'Tên',
      type: 'string',
      validation: (Rule) =>
        Rule.regex(/^[a-zA-ZÀ-ỹ\s]+$/u).error('Tên không được chứa số hoặc ký tự đặc biệt'),
    }),
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
      validation: (Rule) => 
        Rule.required()
            .email()
            .error('Email là bắt buộc và phải đúng định dạng'),
    }),
    defineField({
      name: 'phone',
      title: 'Số điện thoại',
      type: 'string',
      validation: (Rule) =>
        Rule.custom((value) => {
        if (!value) return true 

        const phoneRegex = /^(0|\+84)[3|5|7|8|9][0-9]{8}$/

        return phoneRegex.test(value) 
            ? true 
            : 'Số điện thoại không hợp lệ (Ví dụ: 090... hoặc +8490...)'
        }),
    }),
    defineField({
      name: 'password',
      title: 'Mật khẩu',
      type: 'string',
      validation: (Rule) => Rule.min(8).error('Mật khẩu phải ít nhất 8 ký tự'),
    }),
  ],

  preview: {
    select: {
      title: 'email',
      firstName: 'firstName',
      lastName: 'LastName',
      media: 'avatar',
    },
    prepare({ title, firstName, lastName, media }) {
      return {
        title,
        subtitle: `${firstName ?? ''} ${lastName ?? ''}`.trim() || '',
        media,
      }
    },
  },
})