// models.ts
import { DocumentField } from '@stackbit/types';

export type FieldType = 'string' | 'richText';

export const allModels = {
  page: {
    type: 'document',
    fields: [
      { type: 'string', name: 'title' },
      { type: 'richText', name: 'content' },
    ] as DocumentField<FieldType>[],
  },
};
