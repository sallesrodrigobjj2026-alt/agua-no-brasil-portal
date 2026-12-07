/* Menu do cabeçalho: abre/fecha no celular e destaca a seção que está na tela. */
window.Portal.registrarFuncionalidade(() => {
  const botao = document.getElementById('navToggle');
  const menu = document.getElementById('menuPrincipal');
  const rotulo = document.getElementById('navAtual');
  const header = document.getElementById('siteHeader');
  if (!botao || !menu || !header) return;

  const links = Array.from(menu.querySelectorAll('a[href^="#"]'));
  const secoes = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);

  /* --- abrir / fechar --- */
  function definir(aberto) {
    botao.setAttribute('aria-expanded', String(aberto));
    menu.classList.toggle('aberto', aberto);
    document.body.classList.toggle('menu-aberto', aberto);
  }
  botao.addEventListener('click', () => definir(botao.getAttribute('aria-expanded') !== 'true'));
  links.forEach(a => a.addEventListener('click', () => definir(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { definir(false); botao.focus(); } });
  document.addEventListener('click', e => { if (!header.contains(e.target)) definir(false); });
  window.matchMedia('(min-width: 1180px)').addEventListener('change', () => definir(false));

  /* --- destaque da seção atual --- */
  let ativa = null;
  function marcar() {
    const linha = (header.offsetHeight || 60) + window.innerHeight * 0.25;
    let atual = null;
    secoes.forEach((s, i) => { if (s.getBoundingClientRect().top <= linha) atual = i; });
    const fim = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (fim) atual = secoes.length - 1;
    if (atual === ativa) return;
    ativa = atual;
    links.forEach((a, i) => {
      const e = i === atual;
      a.classList.toggle('active', e);
      if (e) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
    if (rotulo) rotulo.textContent = atual === null ? 'Menu' : links[atual].textContent;
  }
  let esperando = false;
  window.addEventListener('scroll', () => {
    if (!esperando) { esperando = true; requestAnimationFrame(() => { esperando = false; marcar(); }); }
  }, { passive: true });
  window.addEventListener('resize', marcar);
  marcar();
});
