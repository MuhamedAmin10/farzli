// Filtrage des cartes statiques (recherche texte + ville + matière). Le HTML reste utilisable sans JS.
// Minuscules et sans accents : « medina » trouve « Médina »
const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export function initFilters() {
  const form = document.getElementById('filters');
  if (!form) return;
  const cards = [...document.querySelectorAll('[data-point]')];
  const count = document.getElementById('result-count');
  const empty = document.getElementById('empty-state');
  const apply = () => {
    const q = norm(form.q.value.trim());
    let shown = 0;
    for (const c of cards) {
      const ok = (!q || norm(c.textContent).includes(q))
        && (!form.city.value || c.dataset.city === form.city.value)
        && (!form.material.value || c.dataset.materials.split(' ').includes(form.material.value));
      c.hidden = !ok;
      if (ok) shown++;
    }
    count.textContent = shown === 1 ? '1 point trouvé' : `${shown} points trouvés`;
    empty.hidden = shown > 0;
  };
  form.addEventListener('input', apply);
  form.addEventListener('submit', (e) => e.preventDefault());
  form.addEventListener('reset', () => setTimeout(apply));
  apply();
}
