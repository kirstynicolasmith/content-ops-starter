// models.ts
import { DocumentField } from '@stackbit/types';

type SimpleModel = {
  name: string;
  type: 'document';
  fields: DocumentField[]; // <-- generic removed
};

export const allModels: Record<string, SimpleModel> = {
  page: {
    name: 'page',
    type: 'document',
    fields: [
      {
        name: 'title',
        type: 'string',
      },
      {
        name: 'content',
        type: 'richText',
      },
    ],
  },
};
