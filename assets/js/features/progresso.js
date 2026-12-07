/* Barra de progresso de leitura + estado do cabeçalho ao rolar + botão "voltar ao topo" */
window.Portal.registrarFuncionalidade(() => {
  const barra = document.getElementById('progressBar');
  const header = document.getElementById('siteHeader');
  const topo = document.getElementById('voltarTopo');
  let esperando = false;

  function atualizar() {
    esperando = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const y = window.scrollY;
    if (barra) barra.style.width = (max > 0 ? Math.min(100, (y / max) * 100) : 0) + '%';
    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (topo) topo.classList.toggle('visivel', y > 700);
  }
  function agendar() { if (!esperando) { esperando = true; requestAnimationFrame(atualizar); } }

  window.addEventListener('scroll', agendar, { passive: true });
  window.addEventListener('resize', agendar);
  atualizar();
});
