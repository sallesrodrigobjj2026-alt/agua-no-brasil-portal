/* Abas de regiões (seção Disponibilidade): mostra um painel por vez.
   Os textos já estão na página (sections/02) para que as citações [n] entrem na lista de fontes. */
window.Portal.registrarFuncionalidade(() => {
  const abas = document.querySelectorAll('.region-tab');
  const paineis = document.querySelectorAll('.region-panel');
  if (!abas.length || !paineis.length) return;

  abas.forEach(btn => btn.addEventListener('click', () => {
    abas.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    paineis.forEach(p => { p.hidden = p.dataset.panel !== btn.dataset.region; });
  }));
});
