// Page de détail : lit ?id=, charge data/points.json et remplace le contenu de secours.
function el(tag, text, cls) { const n = document.createElement(tag); if (text) n.textContent = text; if (cls) n.className = cls; return n; }

export async function initDetails() {
  const box = document.getElementById('details');
  if (!box) return;
  const fallback = document.getElementById('details-fallback');
  const msg = document.getElementById('details-message');
  const id = new URLSearchParams(location.search).get('id');
  try {
    const res = await fetch('data/points.json');
    if (!res.ok) throw new Error(res.status);
    const data = await res.json();
    const p = data.points.find((x) => x.id === id);
    if (!p) {
      if (!id) { msg.className = 'alert'; msg.setAttribute('role', 'status'); }
      msg.textContent = id ? "Ce point n'existe pas. Choisissez un point de démonstration dans la liste ci-dessous." : 'Aucun point sélectionné. Choisissez un point de démonstration dans la liste ci-dessous.';
      msg.hidden = false;
      return;
    }
    document.title = `${p.name} | FARZLI`;
    document.getElementById('crumb-name').textContent = p.name;
    const badges = el('ul', '', 'badges');
    const labels = [['Données fictives', 'badge badge--fictif'], ...p.materials.map((m) => [data.materials[m] || m, 'badge'])];
    for (const [t, c] of labels) { const li = el('li'); li.append(el('span', t, c)); badges.append(li); }
    const info = el('dl', '', 'info');
    info.append(el('dt', 'Lieu'), el('dd', `${p.area}, ${p.city}`), el('dt', 'Horaires (fictifs)'), el('dd', p.hours), el('dt', 'Conseil'), el('dd', p.tips));
    const warn = el('p', 'Cette fiche est fictive : le lieu, les horaires et les services n’existent pas réellement. FARZLI est un prototype académique.', 'alert alert--warning');
    box.replaceChildren(el('h1', p.name), badges, el('p', p.description), info, warn);
    fallback.hidden = true;
  } catch {
    msg.textContent = 'Impossible de charger les données. Utilisez la liste ci-dessous ou ouvrez le site avec Live Server.';
    msg.hidden = false;
  }
}
