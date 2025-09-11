import * as allModels from './models';

export const contentSource = {
    // Directories where your content lives
    contentDirs: ['content'],

    // Your Stackbit models
    models: Object.values(allModels),

    // Configure how assets are handled
    assetsConfig: {
        referenceType: 'static', // Use 'static' for public/static files
        staticDir: 'public',     // Folder where assets are stored
    },

    // Optional: set the repository if needed for Stackbit features
    repository: {
        type: 'git',
        url: 'https://github.com/kirstynicolasmith/content-ops-starter.git', 
    },
};
