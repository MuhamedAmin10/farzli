// Bouton clair/sombre. Le thème initial est posé par le petit script inline du <head>.
import { save } from './storage.js';
export function initTheme() {
  const btn = document.querySelector('[data-theme-toggle]');
  if (!btn) return;
  const root = document.documentElement;
  btn.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
  btn.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    btn.setAttribute('aria-pressed', String(next === 'dark'));
    save('theme', next);
  });
}
