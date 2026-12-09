// Menu mobile : bouton avec aria-expanded, fermeture avec Échap (le focus revient au bouton).
export function initNav() {
  const btn = document.querySelector('[data-nav-toggle]');
  const nav = document.getElementById('nav');
  if (!btn || !nav) return;
  const set = (open) => { nav.toggleAttribute('data-open', open); btn.setAttribute('aria-expanded', String(open)); };
  btn.addEventListener('click', () => set(!nav.hasAttribute('data-open')));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.hasAttribute('data-open')) { set(false); btn.focus(); }
  });
}
