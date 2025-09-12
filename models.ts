// models.ts
import { SimpleModel } from '@stackbit/types';

export type FieldType = 'string' | 'richText';

// Post model
export const Post: SimpleModel = {
  type: 'document',
  name: 'post',
  fields: [
    { name: 'title', type: 'string', required: true },
    { name: 'content', type: 'richText' },
    { name: 'author', type: 'string' },
    { name: 'date', type: 'string' },
  ],
};

// Page model
export const Page: SimpleModel = {
  type: 'document',
  name: 'page',
  fields: [
    { name: 'title', type: 'string', required: true },
    { name: 'body', type: 'richText' },
  ],
};

// Export all models
export const models: SimpleModel[] = [Post, Page];
