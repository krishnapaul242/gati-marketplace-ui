import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';
import path from 'path';

export default defineConfig({
    plugins: [
        react(),
        federation({
            name: 'mfModules',
            filename: 'remoteEntry.js',
            exposes: {
                './App': './src/App',
                './routes': './src/routes',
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
        port: 5001,
        cors: true,
    },
    build: {
        target: 'esnext',
        minify: false,
        cssCodeSplit: false,
    },
});
