import { build } from 'esbuild';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';

await mkdir('dist', { recursive: true });
const { name: packageName, version: packageVersion } = JSON.parse((await import('node:fs')).readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const banner = { js: `/*! ${packageName} v${packageVersion} | MIT License | https://akshittiwari.cv */` };
const shared = { banner, bundle: true, target: 'es2020', logLevel: 'warning', legalComments: 'none' };

await build({ ...shared, entryPoints: ['src/index.js'], format: 'esm', outfile: 'dist/decoupage.js' });
await build({ ...shared, entryPoints: ['src/index.js'], format: 'esm', minify: true, outfile: 'dist/decoupage.min.js' });
await build({ ...shared, entryPoints: ['src/index.js'], format: 'iife', globalName: 'Decoupage', minify: true, outfile: 'dist/decoupage.global.js' });
await build({ ...shared, entryPoints: ['src/react.js'], format: 'esm', external: ['react', './index.js'], outfile: 'dist/react.js' });
// dist/react.js sits beside the main bundle, so point its import there.
await writeFile('dist/react.js', (await readFile('dist/react.js', 'utf8')).replace(/(['"])\.\/index\.js\1/, '$1./decoupage.js$1'));

// Machine-readable docs for editors, generated from the same data the types use.
const { GROUPS, ELEMENTS, COMMON, CATALOGUE, TAGS, COUNTS } = await import('../src/meta.js');
// dist/meta.js is plain data, so importing it never registers an element twice.
const data = { GROUPS, COMMON, ELEMENTS, TAGS, CATALOGUE, COUNTS };
await writeFile('dist/meta.js', banner.js + '\n' + Object.entries(data).map(([k, v]) => `export const ${k} = ${JSON.stringify(v)};`).join('\n') + '\n');
const attrDoc = (a) => ({
  name: a.name,
  description: a.about,
  type: { text: a.values ? a.values.map((v) => `'${v}'`).join(' | ') : a.type === 'boolean' ? 'boolean' : 'string' },
  default: a.type === 'boolean' ? 'false' : JSON.stringify(a.default ?? ''),
});
const manifest = {
  schemaVersion: '1.0.0',
  readme: 'README.md',
  modules: [
    {
      kind: 'javascript-module',
      path: 'dist/decoupage.js',
      declarations: ELEMENTS.map((e) => ({
        kind: 'class', name: e.className, tagName: e.tag, customElement: true, description: e.about,
        attributes: [...e.attrs, ...COMMON].map(attrDoc),
        slots: (e.slots || []).map(([name, description]) => ({ name, description })),
        events: (e.events || []).map(([name, description]) => ({ name, description, type: { text: 'CustomEvent' } })),
        members: (e.methods || []).map(([name, description]) => ({ kind: 'method', name: name.replace(/\(.*/, ''), description })),
      })),
      exports: ELEMENTS.map((e) => ({ kind: 'custom-element-definition', name: e.tag, declaration: { name: e.className } })),
    },
  ],
};
await writeFile('custom-elements.json', JSON.stringify(manifest, null, 2) + '\n');
const htmlData = {
  version: 1.1,
  tags: ELEMENTS.map((e) => ({
    name: e.tag,
    description: e.about,
    attributes: [...e.attrs, ...COMMON].map((a) => ({
      name: a.name, description: a.about,
      ...(a.type === 'boolean' ? { valueSet: 'v' } : a.values ? { values: a.values.map((name) => ({ name })) } : {}),
    })),
  })),
};
await writeFile('html-data.json', JSON.stringify(htmlData, null, 2) + '\n');
await writeFile('dist/catalogue.json', JSON.stringify(CATALOGUE.map(({ id, name, group, html }) => ({ id, name, group, html })), null, 2) + '\n');

const min = await readFile('dist/decoupage.min.js');
console.log(`decoupage.min.js ${(min.length / 1024).toFixed(1)} kB, ${(gzipSync(min).length / 1024).toFixed(1)} kB gzipped, ${CATALOGUE.length} pieces, ${ELEMENTS.length} elements`);
await import('./types.mjs');
