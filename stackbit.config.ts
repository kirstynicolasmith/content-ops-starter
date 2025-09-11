import { allModels } from './models';
import { GitContentSource } from '@stackbit/content-types';

export default {
  // Use GitContentSource without 'gitUrl'
  content: new GitContentSource({
    contentDirs: ['content'],
    models: Object.values(allModels),
    assetsConfig: {
      referenceType: 'static',
      staticDir: 'public',
    },
  }),
};

