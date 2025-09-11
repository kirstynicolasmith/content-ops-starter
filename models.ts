// models.ts
import { DocumentModel } from '@stackbit/types';

export const allModels: Record<string, DocumentModel> = {
  page: {
    name: 'Page',
    type: 'document',
    filePathPattern: 'content/pages/{slug}.md',
    fields: [
      { name: 'title', type: 'string' },
      { name: 'body', type: 'markdown' },
    ],
  },
};
