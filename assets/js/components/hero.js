/* Abertura do portal */
window.Portal.registrarComponente('hero', () => `
  <section class="hero" id="abertura" aria-labelledby="hero-title">
    <div class="hero-panel">
      <span class="hero-kicker">Água • Sociedade • Futuro</span>
      <h1 id="hero-title">Crise hídrica: quando a água não chega a todos</h1>
      <p class="hero-lead">O Brasil tem cerca de 12% da água doce do planeta ${Portal.cite('ana-12pct')}, mas mais de 30 milhões de pessoas ainda vivem sem água tratada e cerca de 90 milhões, sem coleta de esgoto ${Portal.cite('tb-ranking26')}. Veja os dados, teste dois simuladores e conheça projetos de conservação em Taubaté e no país.</p>
      <div class="hero-actions">
        <a href="#pagina-numeros">Ver os números</a>
        <a href="#pagina-solucoes" class="secondary">Projetos em Taubaté e no Brasil</a>
      </div>
      <div class="takeaway"><strong>O desafio:</strong> garantir água limpa, acessível e segura para todos, unindo preservação ambiental e saneamento.</div>
    </div>
    <svg class="hero-onda" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d="M0 40 C 240 90 480 0 720 36 S 1200 82 1440 28 L1440 80 L0 80 Z" fill="#0B192C" fill-opacity=".55"/>
      <path d="M0 58 C 300 20 560 86 840 52 S 1260 30 1440 60 L1440 80 L0 80 Z" fill="#0B192C" fill-opacity=".9"/>
    </svg>
  </section>
`);
