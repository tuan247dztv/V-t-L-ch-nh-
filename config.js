    const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbx2R2LCJ2LxGD5_eWS6jY-vxzJta42QbPDDzIVwMz4IrhDM4UAZSL-YCOsQeKCJajx9zA/exec";
    const MAX_LIVES = 3;
    const TIME_PER_QUESTION = 5;
    const LETTERS = ["A", "B", "C", "D"];

/* Shared safe helpers (Phase 1) */
window.escapeHtmlSafe = function(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
};

window.showToast = function(message, type = 'info', durationMs = 3200) {
  let box = document.getElementById('vl-toast-container');
  if (!box) {
    box = document.createElement('div');
    box.id = 'vl-toast-container';
    box.setAttribute('role', 'status');
    box.setAttribute('aria-live', 'polite');
    document.body.appendChild(box);
  }
  const el = document.createElement('div');
  el.className = `vl-toast vl-toast-${type}`;
  el.textContent = String(message ?? '');
  box.appendChild(el);
  setTimeout(() => {
    el.classList.add('vl-toast-hide');
    setTimeout(() => el.remove(), 280);
  }, durationMs);
};
