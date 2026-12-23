import { defineConfig } from 'vite';

// `--mode single` puts every asset inside the bundle, so tools/build-standalone.js can make the root index.html.
export default defineConfig(({ mode }) => {
  const single = mode === 'single';
  return {
    root: 'src',
    publicDir: '../public',
    build: {
      target: 'es2022',
      outDir: single ? '../build' : '../dist',
      emptyOutDir: true,
      assetsInlineLimit: single ? Infinity : 0,
      rolldownOptions: {
        output: {
          codeSplitting: false,
          entryFileNames: 'index.js',
          assetFileNames: ({ names }) => (names[0]?.endsWith('.css') ? 'index.css' : 'assets/[name]-[hash][extname]'),
        },
      },
    },
    server: { port: 3000, open: true },
  };
});
