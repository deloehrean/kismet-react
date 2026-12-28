import dns from 'node:dns';
import path from 'node:path';

import react from '@vitejs/plugin-react-swc';
import { defineConfig, loadEnv } from 'vite';
import checker from 'vite-plugin-checker';
import svgr from 'vite-plugin-svgr';

import imageSizes from './image-sizes';

// Open localhost instead of 127.0.0.1
dns.setDefaultResultOrder('verbatim');

const resolvePath = (dir: string) => path.resolve(__dirname, dir);

const config = defineConfig(({ mode }) => {
  process.env = { ...process.env, ...loadEnv(mode, process.cwd()) };

  const isSourcemapEnabled = process.env.VITE_APP_SOURCEMAP_ENABLED === 'true';

  return {
    base: '/',
    plugins: [
      react(),
      svgr(),
      imageSizes(resolvePath('src/assets/images')),
      checker({ typescript: true, enableBuild: false }),
    ],
    build: {
      sourcemap: isSourcemapEnabled,
      commonjsOptions: {
        sourceMap: isSourcemapEnabled,
      },
      outDir: resolvePath('build'),
      assetsInlineLimit: 0,
    },
    resolve: {
      alias: {
        src: resolvePath('src'),
      },
    },
    server: {
      port: 3000,
      open: true,
    },
    preview: {
      port: 4000,
    },
    css: {
      modules: {
        generateScopedName: '[folder]_[local]_[hash:base64:5]',
      },
    },
  };
});

export default config;
