// Idioma atual e tradução dos elementos marcados no HTML.
import { texts } from '../content/texts.js';

const read = () => { try { return localStorage.getItem('lang'); } catch { return null; } };
const save = (value) => { try { localStorage.setItem('lang', value); } catch { /* sem armazenamento */ } };

// Escolha salva primeiro; na primeira visita, o idioma do navegador.
const saved = read();
export let lang = saved === 'pt' || saved === 'en' ? saved : navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en';

// Aceita { pt, en } ou uma string igual nos dois idiomas.
export const pick = (value) => (typeof value === 'object' && value !== null ? value[lang] : value);
export const t = (key) => pick(texts[key]);

// Para montar HTML com segurança.
export const esc = (value) => String(value).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const tx = (value) => esc(pick(value));

export function translatePage() {
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  document.title = t('meta.title');
  document.querySelector('meta[name="description"]').content = t('meta.description');
  document.querySelectorAll('[data-t]').forEach((el) => { el.textContent = t(el.dataset.t); });
  document.querySelectorAll('[data-t-label]').forEach((el) => { el.setAttribute('aria-label', t(el.dataset.tLabel)); });
  document.querySelectorAll('[data-t-placeholder]').forEach((el) => { el.placeholder = t(el.dataset.tPlaceholder); });
}

export function toggleLanguage() {
  lang = lang === 'pt' ? 'en' : 'pt';
  save(lang);
}
