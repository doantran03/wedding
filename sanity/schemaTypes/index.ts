import { type SchemaTypeDefinition } from 'sanity'
import { UserType } from '@/sanity/schemaTypes/user'
import { WeddingType } from '@/sanity/schemaTypes/wedding'
import { GroomBrideType } from '@/sanity/schemaTypes/objects/groomBride'
import { AttendantType } from '@/sanity/schemaTypes/objects/attendants'
import { LoveStoryType } from '@/sanity/schemaTypes/objects/loveStory'
import { AlbumType } from '@/sanity/schemaTypes/objects/album'
import { WeddingEventType } from '@/sanity/schemaTypes/objects/weddingEvent'
import { SlideType } from '@/sanity/schemaTypes/objects/slide'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [UserType, WeddingType, SlideType, GroomBrideType, AttendantType, LoveStoryType, WeddingEventType, AlbumType],
}
