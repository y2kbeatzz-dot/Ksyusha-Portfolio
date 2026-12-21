(() => {
  'use strict';
  const dialog = document.getElementById('kxWelcome');
  const opener = document.getElementById('kxWelcomeOpen');
  if (!dialog?.showModal || !opener) return;
  const seenKey = 'ksyusha-welcome-v1';
  const open = () => { if (!dialog.open && !document.querySelector('dialog[open]')) dialog.showModal(); };
  opener.addEventListener('click', open);
  dialog.querySelectorAll('[data-welcome-close],a[href^="#"]').forEach(control => {
    control.addEventListener('click', () => dialog.close());
  });
  dialog.querySelector('[data-welcome-settings]').addEventListener('click', () => {
    dialog.close();
    document.querySelector('.appearance-open')?.click();
  });
  dialog.addEventListener('close', () => {
    try { localStorage.setItem(seenKey, '1'); } catch {}
  });
  function firstVisit() {
    if (location.hash && location.hash !== '#home') return;
    try { if (localStorage.getItem(seenKey)) return; } catch {}
    if (document.documentElement.classList.contains('kx-intro-lock')) {
      const observer = new MutationObserver(() => {
        if (document.documentElement.classList.contains('kx-intro-lock')) return;
        observer.disconnect();
        open();
      });
      observer.observe(document.documentElement, {attributes:true, attributeFilter:['class']});
      return;
    }
    open();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', firstVisit, {once:true});
  else firstVisit();
})();
