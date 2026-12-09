// Point d'entrée : chaque module ne fait rien si ses éléments sont absents de la page.
import { initTheme } from './modules/theme.js';
import { initNav } from './modules/nav.js';
import { initFilters } from './modules/filters.js';
import { initDetails } from './modules/details.js';
import { initForm } from './modules/form.js';
import { initGuide } from './modules/guide.js';
document.documentElement.classList.add('js');
[initTheme, initNav, initFilters, initDetails, initForm, initGuide].forEach((f) => f());
