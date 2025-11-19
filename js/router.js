import { Templates } from './templates.js';
import { Storage } from './storage.js';
import { mountCadastro } from './validators.js';

export const Router = (() => {
  const routes = {
    '/': Templates.Home,
    '/projetos': () => Templates.Projetos(sampleProjects),
    '/cadastro': Templates.Cadastro,
  };

  const sampleProjects = [
    { titulo:'Apoio Escolar', local:'Belo Horizonte', ano:'2025', desc:'Ref ref ref ref. Reforço educacional para crianças.',
      tags:[{label:'Educação', color:'indigo'}, {label:'Municipal', color:'orange'}] },
    { titulo:'Cesta Básica', local:'Contagem', ano:'2025', desc:'Doação de alimentos a famílias em vulnerabilidade.',
      tags:[{label:'Solidariedade', color:'pink'}, {label:'Urgente', color:'red'}] },
    { titulo:'Mutirão de Limpeza', local:'Betim', ano:'2025', desc:'Ação ambiental e reciclagem.',
      tags:[{label:'Meio Ambiente', color:'teal'}, {label:'Voluntariado', color:'lime'}] },
  ];

  function parseHash(){
    const h = location.hash.replace(/^#/, '');
    return h || '/';
  }

  function render(){
    const root = document.getElementById('app');
    if (!root) return;
    const path = parseHash();
    const tpl = routes[path] || routes['/'];
    root.innerHTML = typeof tpl === 'function' ? tpl() : tpl;

    
    if (path === '/cadastro') {
      mountCadastro();
    }
  
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function init(){
    window.addEventListener('hashchange', render);
    render();
  }

  return { init };
})();