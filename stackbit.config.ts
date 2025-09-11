// stackbit.config.ts
import { allModels } from './models';
import { GitContentSource } from '@stackbit/content-types';

export default {
  contentSources: [
    new GitContentSource({
      contentDirs: ['content'],
      models: Object.values(allModels),
      assetsConfig: {
        referenceType: 'static',
        staticDir: 'public',
      },
    }),
  ],
};
