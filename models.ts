// models.ts
import { DocumentField, DocumentModel } from '@stackbit/types';

export type FieldType = 'string' | 'richText';

export const allModels: Record<string, DocumentModel> = {
  page: {
    type: 'document',
    fields: [
      { type: 'string', name: 'title' },
      { type: 'richText', name: 'content' },
    ],
  },
};
