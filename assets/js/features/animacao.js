/* Os gráficos de barras "enchem" uma vez, quando aparecem na tela.
   Sem IntersectionObserver ou com "reduzir movimento" ligado, as barras já aparecem prontas. */
window.Portal.registrarFuncionalidade(() => {
  const listas = document.querySelectorAll('.barras');
  const reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!listas.length || !('IntersectionObserver' in window) || reduz) return;

  document.documentElement.classList.add('anima');
  const obs = new IntersectionObserver(entradas => {
    entradas.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); } });
  }, { threshold: 0.2 });
  listas.forEach(l => obs.observe(l));
});
