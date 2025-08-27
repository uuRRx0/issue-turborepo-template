import { defineConfig, rspack } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import path from 'path';
import InjectedDepsSyncPlugin from './plugins/InjectedDepsSyncPlugin';

export default defineConfig({
  tools: {
    rspack: {
      watchOptions: {
        ignored: /[\\/](?:\.git|node_modules)[\\/](?!@repo|\.pnpm)/,
      },
    },
  },
  dev: {
    // watchFiles: [{
    //   type: 'reload-server',
    //   paths: ['node_modules/@repo/**/dist/**'],
    // }],
  },
  plugins: [pluginReact()],
  resolve: {
    alias: {
      // react: path.dirname(require.resolve('./node_modules/react')),
    },
  },
});
