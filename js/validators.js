import { Storage } from './storage.js';


const onlyDigits = (str) => (str || '').replace(/\D+/g, '');

function isValidCPF(cpf){
  cpf = onlyDigits(cpf);
  if (!cpf || cpf.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(cpf)) return false;
  let sum = 0, rest;
  for (let i=1; i<=9; i++) sum += parseInt(cpf.substring(i-1, i)) * (11 - i);
  rest = (sum * 10) % 11;
  if (rest === 10 || rest === 11) rest = 0;
  if (rest !== parseInt(cpf.substring(9, 10))) return false;
  sum = 0;
  for (let i=1; i<=10; i++) sum += parseInt(cpf.substring(i-1, i)) * (12 - i);
  rest = (sum * 10) % 11;
  if (rest === 10 || rest === 11) rest = 0;
  return rest === parseInt(cpf.substring(10, 11));
}

function isAdult16(dateStr){
  if (!dateStr) return false;
  const d = new Date(dateStr);
  if (isNaN(d)) return false;
  const now = new Date();
  const min = new Date(now.getFullYear() - 16, now.getMonth(), now.getDate());
  return d <= min;
}

function isValidPhone(phone){
  const d = onlyDigits(phone);
  return d.length === 10 || d.length === 11;
}

function isValidEmail(email){
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email || '');
}

function showFieldError(input, msg){
  input.classList.add('input-error');
  let hint = input.parentElement.querySelector('.field-error');
  if (!hint){
    hint = document.createElement('div');
    hint.className = 'field-error';
    hint.style.cssText = "color:#b91c1c;font-size:.85rem;margin-top:6px";
    input.parentElement.appendChild(hint);
  }
  hint.textContent = msg;
}

function clearFieldError(input){
  input.classList.remove('input-error');
  const hint = input.parentElement.querySelector('.field-error');
  if (hint) hint.remove();
}

function attachLiveValidation(form){
  const fields = ['nome','email','telefone','cpf','nascimento','estado'];
  const validators = {
    nome: v => v && v.trim().length >= 3 || "Informe seu nome completo.",
    email: v => isValidEmail(v) || "E-mail inválido.",
    telefone: v => isValidPhone(v) || "Telefone deve ter 10 ou 11 dígitos.",
    cpf: v => isValidCPF(v) || "CPF inválido pelos dígitos verificadores.",
    nascimento: v => isAdult16(v) || "Mínimo de 16 anos.",
    estado: v => (v && v !== "") || "Selecione seu estado."
  };

  fields.forEach(id => {
    const input = form.querySelector('#'+id);
    if (!input) return;
    input.addEventListener('input', () => {
      const res = validators[id](input.value);
      if (res === true) clearFieldError(input); else showFieldError(input, res);
      // salvar rascunho
      Storage.saveDraft('cadastro', formToJSON(form));
    });
    input.addEventListener('blur', () => {
      const res = validators[id](input.value);
      if (res === true) clearFieldError(input); else showFieldError(input, res);
    });
  });

  form.addEventListener('reset', () => {
    setTimeout(() => {
      fields.forEach(id => {
        const el = form.querySelector('#'+id);
        if (el) clearFieldError(el);
      });
      Storage.clearDraft('cadastro');
    }, 0);
  });
}

function formToJSON(form){
  const data = new FormData(form);
  return Object.fromEntries(data.entries());
}

function restoreDraft(form){
  const draft = Storage.getDraft('cadastro');
  if (draft){
    Object.entries(draft).forEach(([k,v]) => {
      const el = form.querySelector('#'+k);
      if (el) el.value = v;
    });
  }
}

export function mountCadastro(){
  const form = document.getElementById('cadastroForm');
  if (!form) return;

  restoreDraft(form);
  attachLiveValidation(form);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = formToJSON(form);

    // validação final
    const checks = [
      ['nome', data.nome && data.nome.trim().length >= 3, "Informe seu nome completo."],
      ['email', isValidEmail(data.email), "E-mail inválido."],
      ['telefone', isValidPhone(data.telefone), "Telefone deve ter 10 ou 11 dígitos."],
      ['cpf', isValidCPF(data.cpf), "CPF inválido pelos dígitos verificadores."],
      ['nascimento', isAdult16(data.nascimento), "Mínimo de 16 anos."],
      ['estado', (data.estado && data.estado !== ""), "Selecione seu estado."],
    ];

    let ok = true;
    for (const [id, valid, msg] of checks){
      const el = form.querySelector('#'+id);
      if (!el) continue;
      if (!valid){ showFieldError(el, msg); ok = false; } else { clearFieldError(el); }
    }

        const email = String(data.email || '');
    if (/@gmail\.com$/i.test(email)) {
      const box = document.getElementById('formFeedback');
      if (box){
        box.innerHTML = `<div class="alert alert--warning"><span>⚠</span><div><div class="title">Dica</div>Prefira um e-mail institucional (ex.: @org.br) para comunicações oficiais.</div></div>`;
      }
    } else {
      document.getElementById('formFeedback').innerHTML = '';
    }

    if (!ok) {
      showToast?.("Revise os campos destacados.");
      return;
    }


    Storage.push('inscritos', data);
    Storage.clearDraft('cadastro');
    openModal?.();
  });


  document.querySelectorAll('[data-close]').forEach(btn => {
    btn.addEventListener('click', () => closeModal?.());
  });
}