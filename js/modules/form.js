// Formulaire de proposition : validation native du navigateur + enregistrement local + confirmation.
import { load, save } from './storage.js';
export function initForm() {
  const form = document.getElementById('suggest-form');
  if (!form) return;
  const status = document.getElementById('form-status');
  const boxes = [...form.querySelectorAll('input[name="materials"]')];
  const checkGroup = () => boxes[0].setCustomValidity(boxes.some((b) => b.checked) ? '' : 'Choisissez au moins une matière.');
  boxes.forEach((b) => b.addEventListener('change', checkGroup));
  checkGroup();
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    checkGroup();
    if (!form.reportValidity()) return;
    const fd = new FormData(form);
    const item = { id: Date.now(), name: fd.get('name'), city: fd.get('city'), area: fd.get('area'), materials: fd.getAll('materials'), description: fd.get('description'), author: fd.get('author'), date: new Date().toISOString() };
    let list = [];
    try { list = JSON.parse(load('suggestions')) || []; } catch { list = []; }
    list.push(item);
    const ok = save('suggestions', JSON.stringify(list));
    status.className = ok ? 'alert alert--success' : 'alert alert--error';
    status.textContent = ok ? 'Enregistré localement sur votre appareil. Non transmis à une organisation.' : "Le stockage local est indisponible dans ce navigateur : la proposition n'a pas pu être enregistrée.";
    if (ok) { form.reset(); checkGroup(); }
    });

  form.hidden = false;
}
