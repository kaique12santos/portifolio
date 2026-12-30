// Terminal simulado: comandos, histórico, missões e XP. Nada é executado de verdade.
import { profile } from '../content/profile.js';
import { projects } from '../content/projects.js';
import { experience } from '../content/sections.js';
import { help, quests, ranks, shortcuts, tests, whoami } from '../content/shell.js';
import { esc, t, tx } from './i18n.js';

const $ = (selector) => document.querySelector(selector);
const output = $('#shell-output');
const input = $('#shell-input');

const done = new Set();
const typed = []; // comandos digitados, para as setas
let cursor = 0;
let log = []; // o que está na tela, para refazer ao trocar o idioma
let welcome = true;
let notify = () => {};

/* Peças de texto */

const green = (text) => `<span class="text-node-400">${text}</span>`;
const blue = (text) => `<span class="text-ts-400">${text}</span>`;
const soft = (text) => `<span class="text-slate-400">${text}</span>`;
const line = (content) => `<div>${content}</div>`;
const run = (cmd, label = cmd) => `<button type="button" class="shell-link" data-cmd="${esc(cmd)}">${esc(label)}</button>`;
const link = (url) => `<a class="shell-link break-all" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(url.replace('https://', ''))}</a>`;

/* Arquivos abertos com cat */

const current = experience.find((item) => item.current);
const files = [
  ...projects.map((p) => ({
    id: p.id,
    folder: true,
    project: true,
    title: () => tx(p.name),
    body: () => [
      tx(p.summary),
      `${blue(esc(t('shell.flow')))} ${p.flow.map(tx).join(' → ')}`,
      `${blue(esc(t('shell.stack')))} ${p.stack.map(tx).join(', ')}`,
      ...p.decisions.map((d) => `• ${tx(d)}`),
      link(p.url),
    ],
  })),
  { id: 'ia-lab', folder: true, title: () => `IA-LAB: ${esc(t('next.title'))}`, body: () => [esc(t('next.text')), link(profile.aiNotes)] },
  ...(current ? [{ id: 'estagio', title: () => tx(current.title), body: () => [`${tx(current.place)} · ${tx(current.period)}`, tx(current.text)] }] : []),
  { id: 'artigo-engetec', title: () => esc(t('paper.title')), body: () => [esc(t('paper.badge')), esc(t('paper.text')), link(profile.paper)] },
  { id: 'artigo-tattooflow', title: () => esc(t('paper2.title')), body: () => [esc(t('paper2.badge')), esc(t('paper2.text')), link(profile.tattooflow)] },
];

// Aceita "sislab", "SisLab/", "./sislab.md" e começos de nome, como "steam".
const aliases = { 'api-eventos': 'events-api', 'sgpi-2.0': 'sgpi', 'sgpi2.0': 'sgpi', internship: 'estagio' };
function findFile(name) {
  const clean = name.replace(/^\.\//, '').replace(/(\/|\.md)$/, '');
  const id = aliases[clean] ?? clean;
  const exact = files.find((f) => f.id === id);
  const partial = id ? files.filter((f) => f.id.startsWith(id)) : [];
  return exact ?? (partial.length === 1 ? partial[0] : undefined);
}

/* Comandos: cada um devolve o HTML da resposta */

function listFiles() {
  const items = files.map((f) => `<li><span aria-hidden="true">${f.folder ? '📁' : '📄'}</span> ${run(`cat ${f.id}`, f.id + (f.folder ? '/' : '.md'))}</li>`);
  return `<ul class="grid sm:grid-cols-2 gap-x-4">${items.join('')}</ul>${line(soft(esc(t('shell.lsTip'))))}`;
}

function cat(name) {
  if (!name) return line(esc(t('shell.catUsage'))) + listFiles();
  const file = findFile(name);
  if (!file) return line(`<span class="text-rose-400">cat: ${esc(name)}: ${esc(t('shell.noFile'))}</span>`) + listFiles();
  return line(`<span class="text-node-400 font-semibold"># ${file.title()}</span>`) + file.body().map(line).join('');
}

function listQuests() {
  const { level, rank, xp, total } = progress();
  const items = Object.entries(quests).map(([id, q]) => {
    const ok = done.has(id);
    return `<li class="${ok ? 'text-node-400' : 'text-slate-400'}"><span aria-hidden="true">${ok ? '✔' : '○'}</span> <span class="sr-only">${esc(t(ok ? 'shell.done' : 'shell.pending'))}</span> <strong>${tx(q.title)}</strong> (${q.xp} XP): ${tx(q.text)}</li>`;
  });
  return line(blue(`${tx(rank.name)} · LVL ${level} · ${xp}/${total} XP`)) + `<ul>${items.join('')}</ul>`;
}

const commands = {
  help: () => `<ul>${help.map((h) => `<li>${run(h.cmd)} ${soft(tx(h.text))}</li>`).join('')}</ul>`,
  whoami: () => line(`<strong class="text-ts-400">Kaique Caitano dos Santos</strong>`) + whoami.map((w) => line(tx(w))).join(''),
  ls: listFiles,
  'npm test': () => line(soft(esc(t('shell.testsNote')))) + tests.map((item) => line(`${green('✔')} ${run(`cat ${item.name}`, item.name)} ${tx(item.text)}`)).join(''),
  'curl /hire': () => line(`${green('HTTP/1.1 200 OK')} ${soft('application/json')}`)
    + `<div class="whitespace-pre-wrap">{\n  "status": ${green('"AVAILABLE_FOR_HIRE"')},\n  "roles": ${green(`"${esc(t('shell.roles'))}"`)},\n  "email": <a class="shell-link break-all" href="mailto:${profile.email}">"${profile.email}"</a>\n}</div>`,
  quests: listQuests,
};
const shortNames = { hire: 'curl /hire', jest: 'npm test', 'npm run test': 'npm test', xp: 'quests', achievements: 'quests', 'ls projects': 'ls', cls: 'clear' };
const questOf = { whoami: 'recon', ls: 'recon', 'npm test': 'tests', 'curl /hire': 'recruiter' };

const normalize = (raw) => {
  const cmd = raw.trim().toLowerCase().replace(/\s+/g, ' ');
  return Object.hasOwn(shortNames, cmd) ? shortNames[cmd] : cmd;
};

function answer(raw) {
  const cmd = normalize(raw);
  if (Object.hasOwn(commands, cmd)) return commands[cmd]();
  if (cmd === 'cat' || cmd.startsWith('cat ')) return cat(cmd.slice(4));
  if (/^sudo\b/.test(cmd)) return line(`<span class="text-amber-400">${esc(t('shell.sudo'))}</span>`);
  return line(`<span class="text-rose-400">bash: ${esc(raw.trim())}: ${esc(t('shell.notFound'))}</span> ${run('help')}`);
}

function questFor(raw) {
  const cmd = normalize(raw);
  if (cmd.startsWith('cat ')) return findFile(cmd.slice(4))?.project ? 'architect' : undefined;
  if (/^sudo\b/.test(cmd)) return 'security';
  return Object.hasOwn(questOf, cmd) ? questOf[cmd] : undefined;
}

/* Tela */

const entry = (raw) => `<div class="space-y-1"><div><span class="text-node-400 font-semibold">kaique@dev:~$</span> ${esc(raw)}</div>${answer(raw)}</div>`;

export function execute(raw) {
  if (!raw.trim()) return;
  typed.push(raw.trim());
  cursor = typed.length;
  if (normalize(raw) === 'clear') {
    log = [];
    welcome = false;
    output.innerHTML = '';
    return;
  }
  unlock(questFor(raw)); // antes da resposta, para "quests" já mostrar o total certo
  log.push(raw);
  output.insertAdjacentHTML('beforeend', entry(raw));
  // Mostra o começo da resposta; em respostas longas, o fim esconderia o comando.
  output.scrollTop += output.lastElementChild.getBoundingClientRect().top - output.getBoundingClientRect().top - 12;
}

export function renderShell() {
  $('#shell-shortcuts').innerHTML = shortcuts.map((cmd) => `<button type="button" class="shell-key" data-cmd="${cmd}">${cmd}</button>`).join('');
  output.innerHTML = (welcome ? `<div>${line(green('KaiqueOS (Node.js + TypeScript)'))}${line(soft(esc(t('shell.welcome'))))}</div>` : '') + log.map(entry).join('');
  output.scrollTop = output.scrollHeight;
  renderXp();
}

/* Missões */

function progress() {
  const total = Object.values(quests).reduce((sum, q) => sum + q.xp, 0);
  const xp = [...done].reduce((sum, id) => sum + quests[id].xp, 0);
  const level = ranks.filter((r) => xp >= r.xp).length;
  return { total, xp, level, rank: ranks[level - 1] };
}

function renderXp() {
  const { level, xp, total } = progress();
  $('#xp-level').textContent = `LVL ${level}`;
  $('#xp-text').textContent = `${xp}/${total} XP`;
  $('#xp-bar').style.width = `${(xp / total) * 100}%`;
}

export function unlock(id) {
  if (!id || done.has(id)) return;
  const before = progress().level;
  done.add(id);
  const { level, rank } = progress();
  renderXp();
  const text = level > before ? `${t('shell.levelUp')} ${level}: ${tx(rank.name)}` : `${t('shell.quest')}: ${tx(quests[id].title)}`;
  notify(`${text} (+${quests[id].xp} XP)`);
}

/* Eventos */

function complete(value) {
  const options = [...Object.keys(commands), 'clear', ...files.map((f) => `cat ${f.id}`)].filter((o) => o.startsWith(value.toLowerCase()));
  if (!value || !options.length) return value;
  let shared = options[0];
  for (const option of options) while (!option.startsWith(shared)) shared = shared.slice(0, -1);
  return shared;
}

export function startShell(showMessage) {
  notify = showMessage;
  $('#shell-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const raw = input.value;
    input.value = '';
    execute(raw);
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      cursor = Math.min(typed.length, Math.max(0, cursor + (e.key === 'ArrowUp' ? -1 : 1)));
      input.value = typed[cursor] ?? '';
    } else if (e.key === 'Tab' && !e.shiftKey) {
      // Completa o comando. Sem nada a completar, Tab segue para o próximo item da página.
      const next = complete(input.value);
      if (next.length > input.value.length) { e.preventDefault(); input.value = next; }
    }
  });
  $('#shell').addEventListener('click', (e) => {
    const button = e.target.closest('[data-cmd]');
    if (button) execute(button.dataset.cmd);
  });
}

// No celular, focar o campo abriria o teclado por cima do terminal.
export function focusShell() {
  if (matchMedia('(hover: hover)').matches) input.focus({ preventScroll: true });
}
