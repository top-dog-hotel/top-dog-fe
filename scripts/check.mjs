// Проверка перед публикацией: одинаковый набор текстов на трёх языках, все файлы и ссылки на месте.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';

const errors = [];
for (const f of ['app.js', 'i18n.js', 'content.js', 'meta.js', 'lazy.js']) execFileSync(process.execPath, ['--check', 'site/' + f]);
const window = {};
for (const f of ['content.js', 'meta.js']) vm.runInNewContext(fs.readFileSync('site/' + f, 'utf8'), { window });
const shape = (v) => v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, shape(v[k])])) : typeof v;
for (const [name, set] of Object.entries(window)) for (const l of ['hy', 'en'])
  if (JSON.stringify(shape(set[l])) !== JSON.stringify(shape(set.ru))) errors.push(`${name}: набор текстов ${l} отличается от ru`);

execFileSync(process.execPath, ['scripts/build.mjs'], { stdio: 'inherit' });
const files = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? files(path.join(d, e.name)) : [path.join(d, e.name)]);
const all = files('out');
const exists = (base, ref) => {
  const clean = decodeURIComponent(ref.split(/[?#]/)[0]);
  if (!clean) return true;
  const f = clean.startsWith('/') ? path.join('out', clean) : path.join(path.dirname(base), clean);
  return fs.existsSync(clean.endsWith('/') ? path.join(f, 'index.html') : f);
};
for (const f of all.filter((x) => /\.(html|css)$/.test(x))) {
  const text = fs.readFileSync(f, 'utf8');
  const refs = f.endsWith('.css') ? [...text.matchAll(/url\(["']?([^"')]+)/g)] : [...text.matchAll(/\b(?:src|href)="([^"]+)"/g)];
  for (const [, ref] of refs) if (!/^(https?:|tel:|mailto:|data:|#|%23|blob:)/.test(ref) && !exists(f, ref)) errors.push(`${f}: нет файла ${ref}`);
}
for (const f of JSON.parse(fs.readFileSync('out/lazy.js', 'utf8').match(/TopDogBackgrounds=(\[.*?\]);/)[1])) if (!fs.existsSync('out/' + f)) errors.push(`lazy.js: нет ${f}`);
const app = fs.readFileSync('site/app.js', 'utf8') + fs.readFileSync('site/content.js', 'utf8');
for (const [, ref] of app.matchAll(/['"`]((?:walk|gallery|service-|room-)[\w/-]*\.(?:webp|png|svg))['"`]/g))
  if (!fs.existsSync('site/assets/' + ref)) errors.push(`app.js: нет assets/${ref}`);
if (errors.length) { console.error([...new Set(errors)].join('\n')); process.exit(1); }
console.log(`Проверка пройдена: ${all.length} файлов`);
