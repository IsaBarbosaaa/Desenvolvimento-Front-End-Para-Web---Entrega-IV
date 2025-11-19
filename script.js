
/* Acessibilidade: pular para conteúdo */
document.addEventListener('DOMContentLoaded', () => {
  const skip = document.getElementById('skip-to-content');
  if (skip) {
    skip.addEventListener('click', (e) => {
      const main = document.querySelector('main');
      if (main) { main.setAttribute('tabindex','-1'); main.focus(); }
    });
  }
});

/* Máscaras simples (sem dependências) */
function maskCPF(value){
  return value
    .replace(/\D/g,'')
    .replace(/(\d{3})(\d)/,'$1.$2')
    .replace(/(\d{3})(\d)/,'$1.$2')
    .replace(/(\d{3})(\d{1,2})$/,'$1-$2')
    .slice(0,14);
}
function maskPhone(value){
  return value
    .replace(/\D/g,'')
    .replace(/(\d{2})(\d)/,'($1) $2')
    .replace(/(\d{4,5})(\d{4})$/,'$1-$2')
    .slice(0, 15);
}
function maskCEP(value){
  return value
    .replace(/\D/g,'')
    .replace(/(\d{5})(\d{1,3}).*/,'$1-$2')
    .slice(0,9);
}
function applyMask(el, fn){
  el.addEventListener('input', () => el.value = fn(el.value));
}

/* Validação de formulário: reforça validação nativa e mensagens amigáveis */
function setupFormValidation(form){
  form.addEventListener('submit', (e) => {
    if(!form.checkValidity()){
      e.preventDefault();
      form.reportValidity();
    }
  }, false);
}

/* Inicialização da página de cadastro */
document.addEventListener('DOMContentLoaded', () => {
  const cpf = document.getElementById('cpf');
  const phone = document.getElementById('telefone');
  const cep = document.getElementById('cep');
  if(cpf) applyMask(cpf, maskCPF);
  if(phone) applyMask(phone, maskPhone);
  if(cep) applyMask(cep, maskCEP);
  const form = document.getElementById('form-cadastro');
  if(form) setupFormValidation(form);
});


/* Tema: claro, escuro e alto contraste com persistência */
function applyTheme(theme){
  const root = document.documentElement;
  const valid = ["light","dark","high-contrast"];
  if(!valid.includes(theme)){ theme = "light"; }
  root.removeAttribute("data-theme");
  if(theme !== "light"){
    root.setAttribute("data-theme", theme === "dark" ? "dark" : "high-contrast");
  }
  localStorage.setItem("theme", theme);
  const toggle = document.querySelector(".theme-toggle");
  if(toggle){
    let label = "Tema padrão";
    if(theme === "dark") label = "Tema escuro";
    if(theme === "high-contrast") label = "Alto contraste";
    toggle.textContent = label;
    toggle.setAttribute("aria-label", "Alternar tema de cor. Tema atual: " + label);
  }
}

function setupThemeToggle(){
  const saved = localStorage.getItem("theme") || "light";
  applyTheme(saved);
  const toggle = document.querySelector(".theme-toggle");
  if(!toggle) return;
  toggle.addEventListener("click", () => {
    const current = localStorage.getItem("theme") || "light";
    const next = current === "light" ? "dark" : (current === "dark" ? "high-contrast" : "light");
    applyTheme(next);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setupThemeToggle();
});

