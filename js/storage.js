const NAMESPACE = 'ongconecta';

function getKey(key){ return `${NAMESPACE}:${key}`; }

function saveDraft(formKey, data){
  localStorage.setItem(getKey(`draft:${formKey}`), JSON.stringify(data));
}

function getDraft(formKey){
  const raw = localStorage.getItem(getKey(`draft:${formKey}`));
  try { return raw ? JSON.parse(raw) : null; } catch { return null; }
}

function clearDraft(formKey){
  localStorage.removeItem(getKey(`draft:${formKey}`));
}

function push(listKey, item){
  const raw = localStorage.getItem(getKey(listKey));
  const arr = raw ? JSON.parse(raw) : [];
  arr.push({ ...item, _ts: Date.now() });
  localStorage.setItem(getKey(listKey), JSON.stringify(arr));
}

function all(listKey){
  const raw = localStorage.getItem(getKey(listKey));
  try { return raw ? JSON.parse(raw) : []; } catch { return []; }
}

export const Storage = { saveDraft, getDraft, clearDraft, push, all };