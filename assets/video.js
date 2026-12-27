// El tráiler lleva sonido: nunca se reproduce solo. Este botón grande lo pone en marcha; sin JavaScript quedan los controles.
(() => {
  const v = document.getElementById('trailer-video');
  if (!v) return;
  const wrap = document.createElement('div'), b = document.createElement('button');
  wrap.className = 'play-wrap';
  b.type = 'button';
  b.className = 'play';
  b.setAttribute('aria-label', 'Play the trailer');
  v.replaceWith(wrap);
  wrap.append(v, b);
  b.addEventListener('click', () => { v.focus(); v.play().catch(() => {}); });
  v.addEventListener('play', () => b.remove(), { once: true });
})();
// Mejora opcional: reproduce cada vídeo mientras se ve, salvo con «reducir movimiento» o ahorro de datos. Sin esto, quedan los controles.
(() => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return;
  const stopped = new WeakSet();
  const io = new IntersectionObserver(entries => entries.forEach(({ target: v, isIntersecting }) => {
    if (isIntersecting) { if (!stopped.has(v)) v.play().catch(() => {}); }
    else if (!v.paused) { v.dataset.auto = '1'; v.pause(); }
  }), { threshold: 0.5 });
  document.querySelectorAll('video[muted]').forEach(v => {
    v.addEventListener('pause', () => { if (v.dataset.auto) delete v.dataset.auto; else stopped.add(v); });
    v.addEventListener('play', () => stopped.delete(v));
    io.observe(v);
  });
})();
