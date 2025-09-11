// models.ts
import { DocumentField, SimpleModel } from '@stackbit/types';

export type FieldType = 'string' | 'richText';

export type SimpleModel = {
  name: string;
  type: 'document';
  fields: Record<string, DocumentField>;
};

export const allModels: Record<string, SimpleModel> = {
  page: {
    name: 'page',
    type: 'document',
    fields: {
      title: { type: 'string' },
      content: { type: 'richText' },
    },
  },
};
