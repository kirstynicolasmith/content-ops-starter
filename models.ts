// models.ts
import { DocumentField, DocumentModel } from '@stackbit/types';

export type FieldType = 'string' | 'richText';

export const pageModel: DocumentModel = {
  name: 'Page',
  type: 'document',
  fields: [
    { name: 'title', type: 'string' },
    { name: 'content', type: 'richText' }
  ]
};
