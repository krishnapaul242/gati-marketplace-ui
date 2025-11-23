import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';
import path from 'path';

export default defineConfig({
    plugins: [
        react(),
        federation({
            name: 'shell',
            remotes: {
                mfModules: 'http://localhost:5001/assets/remoteEntry.js',
                mfPlugins: 'http://localhost:5002/assets/remoteEntry.js',
                mfModels: 'http://localhost:5003/assets/remoteEntry.js',
                mfAgents: 'http://localhost:5004/assets/remoteEntry.js',
                mfTemplates: 'http://localhost:5005/assets/remoteEntry.js',
                mfAssistants: 'http://localhost:5006/assets/remoteEntry.js',
                mfInsights: 'http://localhost:5007/assets/remoteEntry.js',
                mfDashboard: 'http://localhost:5010/assets/remoteEntry.js',
                mfModulesMgmt: 'http://localhost:5011/assets/remoteEntry.js',
                mfPluginsMgmt: 'http://localhost:5012/assets/remoteEntry.js',
                mfWorkflows: 'http://localhost:5013/assets/remoteEntry.js',
                mfTimescape: 'http://localhost:5014/assets/remoteEntry.js',
                mfLogs: 'http://localhost:5015/assets/remoteEntry.js',
                mfSettings: 'http://localhost:5016/assets/remoteEntry.js',
            },
            shared: {
                react: {
                    singleton: true,
                    requiredVersion: '^18.2.0',
                },
                'react-dom': {
                    singleton: true,
                    requiredVersion: '^18.2.0',
                },
                'react-router-dom': {
                    singleton: true,
                },
            },
        }),
    ],
    resolve: {
        alias: {
            '@gati/types': path.resolve(__dirname, '../shared/types/src'),
            '@gati/utils': path.resolve(__dirname, '../shared/utils/src'),
            '@gati/ui': path.resolve(__dirname, '../shared/ui/src'),
        },
    },
    server: {
        port: 5000,
        cors: true,
    },
    build: {
        target: 'esnext',
        minify: false,
        cssCodeSplit: false,
    },
});
