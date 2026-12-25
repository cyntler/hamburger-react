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
    lib: { entry: 'src/index.ts', formats: ['es'], fileName: 'index' },
    rolldownOptions: {
      external: ['react'],
      // The icons use hooks, so React Server Components have to treat them as
      // client components.
      output: { banner: "'use client';" },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['tests/**/*.test.tsx'],
    setupFiles: ['./vitest.setup.ts'],
  },
});
