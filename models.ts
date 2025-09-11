// models.ts
import { Document, Field, FieldType } from '@stackbit/types';

export const allModels: Record<string, Document> = {
  page: {
    name: 'page',
    label: 'Page',
    type: 'document',
    filePathPattern: 'content/pages/{slug}.md',
    fields: [
      {
        name: 'title',
        label: 'Title',
        type: 'string',
      } as Field,
      {
        name: 'body',
        label: 'Body',
        type: 'markdown',
      } as Field,
    ],
  },
};
