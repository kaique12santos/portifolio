import { profile, terminal } from '../content/profile.js';
import { projects } from '../content/projects.js';
import { numbers, stack, levels, experience, badges, courses } from '../content/sections.js';
import { esc, lang, pick, t, toggleLanguage, translatePage, tx } from './i18n.js';
import { execute, focusShell, renderShell, startShell, unlock } from './terminal.js';

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);
const html = (list, template) => list.map(template).join('');
const chips = (items) => html(items, (item) => `<li class="chip">${tx(item)}</li>`);

const icons = {
  code: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
  database: 'M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4',
  screen: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
  check: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
  cloud: 'M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z',
  design: 'M15.232 5.232l3.536 3.536M4 20l1-4.5L16.732 3.732a2.5 2.5 0 013.536 3.536L8.5 19 4 20z',
};

const state = { route: 'profile', filter: 'all' };

/* Seções */

function renderSections() {
  $('#numbers').innerHTML = html(numbers, (n) => `
    <div class="card p-5 sm:p-6 flex flex-col-reverse justify-end">
      <dt class="text-sm muted mt-1">${tx(n.label)}</dt>
      <dd class="text-3xl font-extrabold font-mono text-node-700 dark:text-node-400">${esc(n.value)}</dd>
    </div>`);

  $('#stack-list').innerHTML = html(stack, (group) => `
    <div class="card p-6">
      <div class="w-10 h-10 rounded-xl bg-node-500/10 text-node-700 dark:text-node-400 flex items-center justify-center mb-4">
        <svg class="w-5 h-5" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="${icons[group.icon]}"/></svg>
      </div>
      <h3 class="font-bold text-lg mb-3">${tx(group.name)}</h3>
      <ul class="flex flex-wrap gap-2">${chips(group.items)}</ul>
    </div>`);

  $('#levels').innerHTML = html(levels, (level) => `
    <div>
      <h4 class="text-sm font-semibold text-node-700 dark:text-node-400 mb-3">${tx(level.name)}</h4>
      <ul class="flex flex-wrap gap-2">${chips(level.items)}</ul>
    </div>`);

  $('#experience-list').innerHTML = html(experience, (item) => `
    <li class="relative pl-8">
      <span class="absolute -left-[9px] top-7 w-4 h-4 rounded-full ${item.current ? 'bg-ts-500' : 'bg-node-500'} ring-4 ring-slate-50 dark:ring-slate-950" aria-hidden="true"></span>
      <div class="card p-6">
        <div class="flex flex-wrap items-start justify-between gap-2 mb-1">
          <h3 class="text-lg font-bold">${tx(item.title)}</h3>
          <span class="${item.current ? 'badge badge-ts' : 'chip'}">${tx(item.period)}</span>
        </div>
        <p class="text-sm font-medium text-node-700 dark:text-node-400">${tx(item.place)}</p>
        ${item.text ? `<p class="text-sm muted leading-relaxed mt-3">${tx(item.text)}</p>` : ''}
      </div>
    </li>`);

  const course = (c) => `<li><span class="font-medium">${esc(c.name)}</span><br><span class="muted">${esc(c.by)}</span></li>`;
  $('#badges').innerHTML = html(badges, course);
  $('#courses').innerHTML = html(courses, course);
}

/* Editor e terminal */

// Monta "interface" e "const" em TypeScript a partir dos dados de content/profile.js.
const typeOf = (value) => (Array.isArray(value) ? 'string[]' : 'string');
const literal = (value) => (Array.isArray(value) ? `[${value.map(literal).join(', ')}]` : JSON.stringify(pick(value)));

function sourceCode(route) {
  const data = terminal[route];
  if (Array.isArray(data)) return [`const ${route}: string[] = [`, ...data.map((item) => `  ${literal(item)},`), '];'];
  const type = route[0].toUpperCase() + route.slice(1);
  const name = route === 'profile' ? 'kaique' : route;
  return [
    `interface ${type} {`, ...Object.entries(data).map(([key, value]) => `  ${key}: ${typeOf(value)};`), '}', '',
    `const ${name}: ${type} = {`, ...Object.entries(data).map(([key, value]) => `  ${key}: ${literal(value)},`), '};',
  ];
}

function colorize(line) {
  return line.split(/("(?:\\.|[^"\\])*"|\b(?:interface|const)\b|\b(?:string|Profile|Stack)\b)/).map((part, i) => {
    if (i % 2 === 0) return esc(part);
    const color = part.startsWith('"') ? 'text-node-400' : /^(interface|const)$/.test(part) ? 'text-pink-400' : 'text-ts-400';
    return `<span class="${color}">${esc(part)}</span>`;
  }).join('');
}

function renderEditor() {
  $$('#routes button').forEach((button) => button.setAttribute('aria-pressed', button.dataset.route === state.route));
  const shell = state.route === 'terminal';
  $('#shell').hidden = !shell;
  $('#editor').hidden = shell;
  $('#file-icon').classList.toggle('hidden', shell);
  $('#file-name').textContent = shell ? '>_ bash' : `${state.route === 'profile' ? 'kaique' : state.route}.ts`;
  if (!shell) $('#terminal').innerHTML = html(sourceCode(state.route), (line) => `<span class="code-line"><span>${colorize(line) || ' '}</span></span>`);
}

function openRoute(route) {
  state.route = route;
  renderEditor();
  if (route === 'stack' || route === 'projects') unlock('inspector');
  if (route === 'terminal') focusShell();
}

/* Projetos */

function renderProjects() {
  $('#filters').innerHTML = html(['all', 'systems', 'apis', 'studies'], (id) =>
    `<button type="button" class="filter" data-filter="${id}" aria-pressed="${id === state.filter}">${esc(t(`filter.${id}`))}</button>`);
  renderProjectList();
}

function renderProjectList() {
  const visible = projects.filter((p) => state.filter === 'all' || p.category === state.filter);
  $('#project-list').innerHTML = html(visible, (p) => `
    <article class="card p-6 flex flex-col">
      <div><span class="badge">${tx(p.badge)}</span></div>
      <h3 class="text-xl font-bold mt-4">${tx(p.name)}</h3>
      <p class="text-sm muted mt-2 mb-5 leading-relaxed">${tx(p.summary)}</p>
      <ul class="flex flex-wrap gap-2 mt-auto">${chips(p.stack)}</ul>
      <div class="flex flex-wrap items-center gap-x-6 mt-5 pt-3 border-t border-slate-200 dark:border-slate-800 text-sm font-semibold text-node-700 dark:text-node-400">
        <button type="button" class="min-h-11 hover:underline" data-project="${p.id}" aria-haspopup="dialog" aria-label="${esc(t('projects.architecture'))}: ${tx(p.name)}">${esc(t('projects.architecture'))}</button>
        <a class="min-h-11 inline-flex items-center hover:underline" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(t('projects.code'))}: ${tx(p.name)}">${esc(t('projects.code'))} ↗</a>
      </div>
    </article>`);
}

function openProject(id) {
  const p = projects.find((project) => project.id === id);
  const dialog = $('#project-dialog');
  dialog.innerHTML = `
    <div class="flex items-start justify-between gap-4">
      <span class="badge">${tx(p.badge)}</span>
      <button type="button" class="icon-btn shrink-0 -mt-2 -mr-2 text-xs font-medium" data-close>${esc(t('modal.close'))}</button>
    </div>
    <h3 id="dialog-title" class="text-2xl font-bold mt-3">${tx(p.name)}</h3>
    <p class="text-sm muted mt-2 leading-relaxed">${tx(p.summary)}</p>
    <h4 class="font-semibold mt-6 mb-3">${esc(t('modal.flow'))}</h4>
    <ol class="flex flex-wrap items-center gap-2 p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
      ${html(p.flow, (step) => `<li class="chip not-last:after:content-['→'] not-last:after:ml-2 not-last:after:text-node-600">${tx(step)}</li>`)}
    </ol>
    <h4 class="font-semibold mt-6 mb-3">${esc(t('modal.decisions'))}</h4>
    <ul class="space-y-2.5 text-sm muted list-disc pl-5 marker:text-node-500">${html(p.decisions, (d) => `<li>${tx(d)}</li>`)}</ul>
    <div class="mt-8 pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
      <ul class="flex flex-wrap gap-2">${chips(p.stack)}</ul>
      <a class="btn btn-main px-4 py-3" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(t('projects.code'))} ↗</a>
    </div>`;
  dialog.showModal();
  dialog.scrollTop = 0;
  document.body.style.overflow = 'hidden';
  unlock('architect');
}

/* Contato */

let toastTimer;
function toast(message) {
  const el = $('#toast');
  el.textContent = message;
  el.classList.remove('opacity-0');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('opacity-0'), 5000);
}

/* Página */

function render() {
  translatePage();
  $('#language').textContent = lang === 'pt' ? 'EN' : 'PT';
  const message = encodeURIComponent(t('contact.whatsappMessage'));
  $$('[data-whatsapp]').forEach((a) => { a.href = `https://wa.me/${profile.whatsapp}?text=${message}`; });
  $('#hero-text').innerHTML = esc(t('hero.text'))
    .replace('Node.js', '<strong class="font-semibold text-node-700 dark:text-node-400">Node.js</strong>')
    .replace('TypeScript', '<strong class="font-semibold text-ts-700 dark:text-ts-400">TypeScript</strong>');
  renderSections();
  renderEditor();
  renderShell();
  renderProjects();
}

function setMenu(open) {
  $('#menu').hidden = !open;
  $('#menu-button').setAttribute('aria-expanded', open);
}

$$('[data-link]').forEach((a) => {
  const url = profile[a.dataset.link];
  if (!url) { a.hidden = true; return; }
  a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
});
$$('[data-whatsapp]').forEach((a) => { a.target = '_blank'; a.rel = 'noopener noreferrer'; });
$$('[data-email]').forEach((a) => { a.href = `mailto:${profile.email}`; a.textContent = profile.email; });
$$('[data-resume]').forEach((a) => { if (profile.resume) { a.href = profile.resume; a.hidden = false; } });
$('#year').textContent = new Date().getFullYear();
$('#routes').innerHTML = html(Object.keys(terminal), (route) => `<button type="button" class="route" data-route="${route}"><span class="text-node-400">GET</span> /${route}</button>`)
  + '<button type="button" class="route" data-route="terminal"><span class="text-ts-400">&gt;_</span> terminal</button>';

$('#language').addEventListener('click', () => { toggleLanguage(); render(); });
$('#theme').addEventListener('click', () => {
  const dark = document.documentElement.classList.toggle('dark');
  try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch { /* sem armazenamento */ }
});
$('#menu-button').addEventListener('click', () => setMenu($('#menu').hidden));
$('#menu').addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !$('#menu').hidden) { setMenu(false); $('#menu-button').focus(); }
});
$('#routes').addEventListener('click', (e) => {
  const button = e.target.closest('[data-route]');
  if (button) openRoute(button.dataset.route);
});
$('#open-shell').addEventListener('click', () => openRoute('terminal'));
$('#xp').addEventListener('click', () => { openRoute('terminal'); execute('quests'); });
$('#filters').addEventListener('click', (e) => {
  const button = e.target.closest('[data-filter]');
  if (!button) return;
  state.filter = button.dataset.filter;
  $$('#filters button').forEach((b) => b.setAttribute('aria-pressed', b === button));
  renderProjectList();
});
$('#project-list').addEventListener('click', (e) => {
  const button = e.target.closest('[data-project]');
  if (button) openProject(button.dataset.project);
});
$('#project-dialog').addEventListener('click', (e) => {
  if (e.target === e.currentTarget || e.target.closest('[data-close]')) e.currentTarget.close();
});
$('#project-dialog').addEventListener('close', () => { document.body.style.overflow = ''; });
$('#copy-email').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(profile.email); unlock('recruiter'); toast(t('contact.copied')); } catch { toast(t('contact.copyFailed')); }
});

startShell(toast);
render();
