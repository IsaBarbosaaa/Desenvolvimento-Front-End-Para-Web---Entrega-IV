import './components.js';
import { Router } from './router.js';


document.addEventListener('DOMContentLoaded', () => {
  Router.init();


  document.querySelectorAll('nav a[href]').forEach(a => {
    const href = a.getAttribute('href');
    if (href && (href.endsWith('index.html') || href.endsWith('projetos.html') || href.endsWith('cadastro.html'))) {
      if (href.endsWith('index.html')) a.setAttribute('href', '#/');
      if (href.endsWith('projetos.html')) a.setAttribute('href', '#/projetos');
      if (href.endsWith('cadastro.html')) a.setAttribute('href', '#/cadastro');
    }
  });
});