// Guide : sections ouvertes par défaut sur grand écran, repliées sur mobile.
// Un lien d'index (#g-verre) ouvre aussi la section ciblée.
export function initGuide() {
  const items = document.querySelectorAll('.accordion');
  if (!items.length) return;
  if (matchMedia('(min-width: 64rem)').matches) items.forEach((d) => d.setAttribute('open', ''));
  const openTarget = () => {
    const t = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (t && t.matches('.accordion')) { t.open = true; t.scrollIntoView(); }
  };
  addEventListener('hashchange', openTarget);
  openTarget();
}
