// models.ts

// Define your own interface for models
export interface Model {
  type: 'document';
  name: string;
  fields: {
    name: string;
    type: string;
    required?: boolean;
  }[];
}

export type FieldType = 'string' | 'richText';

// Post model
export const Post: Model = {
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
export const Page: Model = {
  type: 'document',
  name: 'page',
  fields: [
    { name: 'title', type: 'string', required: true },
    { name: 'body', type: 'richText' },
  ],
};

// Export all models
export const models: Model[] = [Post, Page];
