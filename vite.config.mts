import { defineConfig, type Plugin } from 'vitest/config';

/** The test IDs are only needed by the tests, so keep them out of the bundle. */
const removeTestIds = (): Plugin => ({
  name: 'remove-test-ids',
  apply: 'build',
  enforce: 'pre',
  transform: {
    filter: { id: /\.tsx$/ },
    handler: (code) => ({
      code: code.replace(/\s+data-testid="[^"]*"/g, ''),
      map: null,
    }),
  },
});

export default defineConfig({
  plugins: [removeTestIds()],
  // The classic runtime keeps React versions without `react/jsx-runtime` working.
  oxc: { jsx: { runtime: 'classic' } },
  build: {
    target: 'es2018',
    minify: false,
    lib: { entry: 'src/index.ts' },
    rolldownOptions: {
      external: ['react'],
      output: [
        { format: 'es', dir: 'dist-esm', entryFileNames: 'index.js' },
        {
          format: 'cjs',
          dir: 'dist-cjs',
          entryFileNames: 'index.js',
          exports: 'named',
        },
      ],
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['tests/**/*.test.tsx'],
    setupFiles: ['./vitest.setup.ts'],
  },
});
