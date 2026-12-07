/* Cabeçalho fixo (acompanha a rolagem), barra de progresso e menu.
   No celular o menu abre como painel; no desktop fica em uma linha.
   O destaque do item ativo é feito por features/navegacao.js. */
window.Portal.registrarComponente('header', `
  <header class="nav-header" id="siteHeader">
    <div class="nav-wrapper">
      <a href="#abertura" class="brand-logo" aria-label="Água no Brasil — voltar ao início">
        <span class="dot" aria-hidden="true"></span><span class="brand-text">Água no Brasil</span>
      </a>

      <button type="button" class="nav-toggle" id="navToggle" aria-expanded="false" aria-controls="menuPrincipal">
        <span class="nav-toggle-label" id="navAtual">Menu</span>
        <span class="nav-toggle-icon" aria-hidden="true"><i></i><i></i><i></i></span>
      </button>

      <nav class="nav-menu" id="menuPrincipal" aria-label="Navegação principal">
        <ul class="nav-links">
          <li><a href="#pagina-numeros">Em números</a></li>
          <li><a href="#pagina-estrategica">Estratégica</a></li>
          <li><a href="#pagina-disponibilidade">Disponibilidade</a></li>
          <li><a href="#pagina-escassez">Escassez</a></li>
          <li><a href="#pagina-saneamento">Saneamento</a></li>
          <li><a href="#pagina-poluicao">Poluição</a></li>
          <li><a href="#pagina-consumo">Consumo</a></li>
          <li><a href="#pagina-extremos">Extremos</a></li>
          <li><a href="#pagina-desigualdade">Desigualdade</a></li>
          <li><a href="#pagina-solucoes">Soluções</a></li>
          <li><a href="#pagina-fontes">Fontes</a></li>
        </ul>
      </nav>
    </div>
    <div class="top-progress" aria-hidden="true"><span id="progressBar"></span></div>
  </header>
`);
