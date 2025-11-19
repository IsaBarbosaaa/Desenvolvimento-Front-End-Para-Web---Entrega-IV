if (typeof showToast !== 'function') {
  window.showToast = function(msg){
    let wrap = document.getElementById('toasts');
    if (!wrap){
      wrap = document.createElement('div');
      wrap.id = 'toasts'; wrap.className = 'toast-container';
      document.body.appendChild(wrap);
    }
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    wrap.appendChild(t);
    setTimeout(()=> t.remove(), 4000);
  };
}
if (typeof openModal !== 'function') {
  window.openModal = function(){
    document.getElementById('modal')?.classList.add('open');
  };
}
if (typeof closeModal !== 'function') {
  window.closeModal = function(){
    document.getElementById('modal')?.classList.remove('open');
  };
}