// Проверяет, что в hy/ru/en одинаковый набор ключей и нет пустых строк.
import { readFileSync } from 'node:fs';

const load = (l) => JSON.parse(readFileSync(new URL(`../messages/${l}.json`, import.meta.url), 'utf8'));
const flat = (o, p = '') =>
  Object.entries(o).flatMap(([k, v]) => (v && typeof v === 'object' ? flat(v, `${p}${k}.`) : [[`${p}${k}`, v]]));

const base = new Map(flat(load('ru')));
let errors = 0;
for (const l of ['hy', 'en']) {
  const m = new Map(flat(load(l)));
  for (const k of base.keys()) if (!m.has(k)) { console.error(`[${l}] нет ключа ${k}`); errors++; }
  for (const k of m.keys()) if (!base.has(k)) { console.error(`[${l}] лишний ключ ${k}`); errors++; }
  for (const [k, v] of m) if (typeof v === 'string' && !v.trim()) { console.error(`[${l}] пусто: ${k}`); errors++; }
}
if (errors) process.exit(1);
console.log('Переводы hy/ru/en: ключи совпадают ✔');
