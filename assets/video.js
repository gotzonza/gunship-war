// Mejora opcional: reproduce cada vídeo mientras se ve, salvo con «reducir movimiento» o ahorro de datos. Sin esto, quedan los controles.
(() => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return;
  const stopped = new WeakSet();
  const io = new IntersectionObserver(entries => entries.forEach(({ target: v, isIntersecting }) => {
    if (isIntersecting) { if (!stopped.has(v)) v.play().catch(() => {}); }
    else if (!v.paused) { v.dataset.auto = '1'; v.pause(); }
  }), { threshold: 0.5 });
  document.querySelectorAll('video').forEach(v => {
    v.addEventListener('pause', () => { if (v.dataset.auto) delete v.dataset.auto; else stopped.add(v); });
    v.addEventListener('play', () => stopped.delete(v));
    io.observe(v);
  });
})();
