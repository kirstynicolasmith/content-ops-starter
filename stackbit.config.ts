import * as allModels from './models';
import type { GitContentSourceOptions } from '@stackbit/cms-core';

export const contentSource: GitContentSourceOptions = {
    contentDirs: ['content'],
    models: Object.values(allModels),
    assetsConfig: {
        referenceType: 'static',
        staticDir: 'public',
    },
    repository: {
        type: 'git',
        url: 'https://github.com/kirstynicolasmith/content-ops-starter.git',
    },
};
