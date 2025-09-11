// stackbit.config.ts
import { GitContentSource } from '@stackbit/content-types';
import { allModels } from './models';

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
