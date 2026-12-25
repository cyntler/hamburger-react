// Packs the library and uses it in real projects, because the unit tests only
// cover the source code. Run `npm run build` first.
import { execFile } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { promisify } from 'node:util';

const exec = promisify(execFile);
const root = resolve(import.meta.dirname, '..');
const temp = await mkdtemp(join(tmpdir(), 'hamburger-react-'));

const projects = {
  'Next.js (server component)': {
    dependencies: ['next', 'react', 'react-dom'],
    files: {
      'app/layout.jsx':
        'export default ({ children }) => <html><body>{children}</body></html>;',
      'app/page.jsx': `import Hamburger, { Turn } from 'hamburger-react';
        export default () => <><Hamburger label="a" /><Turn label="b" /></>;`,
    },
    command: ['next', 'build'],
    output: '.next/server/app/index.html',
  },
  Astro: {
    dependencies: ['astro', '@astrojs/react', 'react', 'react-dom'],
    files: {
      'astro.config.mjs': `import { defineConfig } from 'astro/config';
        import react from '@astrojs/react';
        export default defineConfig({ integrations: [react()] });`,
      'src/Menu.jsx': `import Hamburger, { Turn } from 'hamburger-react';
        export const Menu = () => <><Hamburger label="a" /><Turn label="b" /></>;`,
      'src/pages/index.astro':
        "---\nimport { Menu } from '../Menu.jsx';\n---\n<Menu client:load />",
    },
    command: ['astro', 'build'],
    output: 'dist/index.html',
  },
  'React 16.8 (require)': {
    dependencies: ['react@16.8', 'react-dom@16.8'],
    files: {
      'render.cjs': `const { createElement } = require('react');
        const { renderToString } = require('react-dom/server');
        const { default: Hamburger, Turn } = require('hamburger-react');
        const html = [Hamburger, Turn].map((icon) => renderToString(createElement(icon)));
        require('node:fs').writeFileSync('index.html', html.join(''));`,
    },
    command: ['node', 'render.cjs'],
    output: 'index.html',
  },
};

const test = async ([name, project], index, tarball) => {
  const cwd = join(temp, String(index));
  const files = { 'package.json': '{ "private": true }', ...project.files };

  for (const [path, content] of Object.entries(files)) {
    await mkdir(dirname(join(cwd, path)), { recursive: true });
    await writeFile(join(cwd, path), content);
  }

  const env = {
    ...process.env,
    ASTRO_TELEMETRY_DISABLED: '1',
    NEXT_TELEMETRY_DISABLED: '1',
  };
  await exec(
    'npm',
    ['install', '--no-audit', '--no-fund', tarball, ...project.dependencies],
    { cwd, env },
  );
  await exec('npx', ['--no-install', ...project.command], { cwd, env });

  const html = await readFile(join(cwd, project.output), 'utf8');
  const count = html.match(/<button[^>]*class="hamburger-react"/g)?.length ?? 0;
  if (count !== 2) throw new Error(`Expected 2 icons, but found ${count}.`);
  console.log(`✓ ${name}`);
};

try {
  const { stdout } = await exec(
    'npm',
    ['pack', '--ignore-scripts', '--pack-destination', temp],
    { cwd: root },
  );
  const tarball = join(temp, stdout.trim().split('\n').at(-1));
  const entries = Object.entries(projects);
  const results = await Promise.allSettled(
    entries.map((entry, index) => test(entry, index, tarball)),
  );

  results.forEach(({ reason, status }, index) => {
    if (status === 'fulfilled') return;
    process.exitCode = 1;
    console.error(`✗ ${entries[index][0]}\n${reason.stdout ?? ''}${reason}`);
  });
} finally {
  await rm(temp, { force: true, recursive: true });
}
