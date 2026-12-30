// Confere se todo texto tem PT e EN e se toda chave usada na página existe.
import { readFileSync } from 'node:fs';
import { texts } from '../content/texts.js';
import * as sections from '../content/sections.js';
import { projects } from '../content/projects.js';
import * as shell from '../content/shell.js';

const errors = [];
const walk = (value, path) => {
  if (!value || typeof value !== 'object') return;
  if ('pt' in value || 'en' in value) {
    for (const lang of ['pt', 'en']) if (!value[lang]?.trim?.()) errors.push(`${path}: falta ${lang}`);
    return;
  }
  for (const [key, child] of Object.entries(value)) walk(child, `${path}.${key}`);
};
walk(texts, 'texts');
walk({ ...sections }, 'sections');
walk(projects, 'projects');
walk({ ...shell }, 'shell');
for (const { name } of shell.tests) if (!projects.some((p) => p.id === name)) errors.push(`shell.tests: ${name} não existe em projects.js`);

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
const page = read('index.html');
const script = read('js/main.js') + read('js/terminal.js') + read('js/i18n.js');
const used = new Set([
  ...[...page.matchAll(/data-t(?:-label|-placeholder)?="([^"]+)"/g)].map((m) => m[1]),
  ...[...script.matchAll(/'((?:meta|nav|hero|shell|projects|filter|modal|contact)\.[\w.]+)'/g)].map((m) => m[1]),
  ...['all', ...new Set(projects.map((p) => p.category))].map((id) => `filter.${id}`),
]);
for (const key of used) if (!texts[key]) errors.push(`${key}: usada na página, mas não existe em texts.js`);
for (const key of Object.keys(texts)) if (!used.has(key)) errors.push(`${key}: existe em texts.js, mas não é usada`);

if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`Conteúdo certo: ${Object.keys(texts).length} textos e ${projects.length} projetos em PT e EN.`);
