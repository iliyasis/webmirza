import { build, context } from 'esbuild';
import { cp, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const watch = process.argv.includes('--watch');

const options = {
  entryPoints: [resolve(root, 'resources/js/app.js')],
  outfile: resolve(root, 'public/assets/js/app.js'),
  bundle: true,
  minify: true,
  sourcemap: false,
  format: 'esm',
  target: ['es2020'],
  legalComments: 'none',
  logLevel: 'info',
};

async function copyStatic() {
  await mkdir(resolve(root, 'public/assets/js'), { recursive: true });
  await cp(resolve(root, 'resources/js/admin.js'), resolve(root, 'public/assets/js/admin.js'), { force: true });

  // Public CSS is authored in ordered parts (resources/css/site-*.css) and
  // concatenated into a single cache-friendly stylesheet.
  const cssDir = resolve(root, 'resources/css');
  const parts = (await readdir(cssDir)).filter((f) => /^site-\d+-.*\.css$/.test(f)).sort();
  const css = (await Promise.all(parts.map((f) => readFile(resolve(cssDir, f), 'utf8')))).join('\n');
  await mkdir(resolve(root, 'public/assets/css'), { recursive: true });
  await writeFile(resolve(root, 'public/assets/css/site.css'), css, 'utf8');
  console.log(`site.css <- ${parts.length} parts (${(css.length / 1024).toFixed(1)} kB)`);

  // Admin CSS follows the same part-file pattern (resources/css/admin-*.css).
  const adminParts = (await readdir(cssDir)).filter((f) => /^admin-\d+-.*\.css$/.test(f)).sort();
  const adminCss = (await Promise.all(adminParts.map((f) => readFile(resolve(cssDir, f), 'utf8')))).join('\n');
  await writeFile(resolve(root, 'public/assets/css/admin.css'), adminCss, 'utf8');
  console.log(`admin.css <- ${adminParts.length} parts (${(adminCss.length / 1024).toFixed(1)} kB)`);
}

await copyStatic();

if (watch) {
  const ctx = await context(options);
  await ctx.watch();
  console.log('Watching resources/js ...');
} else {
  await build(options);
}
