/* Seção: desigualdade */
window.Portal.registrarSecao({
  id: 'div-page-desigualdade',
  ordem: 8,
  html: () => `
<section id="pagina-desigualdade" class="topic-open">
  <div class="topic-header">
    <span class="topic-tag">Justiça climática e social</span>
    <h2 class="topic-title">Desigualdade no acesso à água</h2>
  </div>
  <div class="content-grid">
    <div>
      <p>Mais de 30 milhões de brasileiros ainda não têm acesso à água tratada e cerca de 90 milhões não contam com coleta de esgoto ${Portal.cite('tb-ranking26')}. O campo é o mais afetado: só 22,9% da população rural tem ligação à rede de água, contra 92,3% na área urbana ${Portal.cite('sinisa-agua')}.</p>
      <p>O Censo 2022 também mostrou que pessoas pretas, pardas e indígenas têm menos acesso a saneamento do que pessoas brancas e amarelas, em parte porque esses grupos se concentram no Norte e no Nordeste ${Portal.cite('ibge-censo')}.</p>
      <p>O problema é global: em 2024, 2,1 bilhões de pessoas não tinham água potável gerenciada com segurança, 3,4 bilhões não tinham saneamento seguro e 1,7 bilhão não tinha serviços básicos de higiene em casa ${Portal.cite('jmp')}.</p>
    </div>
    <div class="section-media">
      <img src="https://images.unsplash.com/photo-1538300342682-cf57afb97285?auto=format&fit=crop&w=900&q=80" alt="Acesso à água potável em comunidade" loading="lazy">
      <div class="media-caption">Universalizar o saneamento é condição essencial para reduzir desigualdades sociais e de saúde no Brasil.</div>
    </div>
  </div>

  <div class="interactive-panel">
    <h3>Onde estamos e onde o Marco Legal quer chegar</h3>
    <p class="small-note">A Lei 14.026/2020 fixou, até 2033, a meta de 99% da população com água potável e 90% com coleta e tratamento de esgoto ${Portal.cite('lei-14026', 'abr-marco')}. A marca vertical indica a meta.</p>
    ${Portal.barras([
      { rotulo: 'Atendimento com água (2024)', valor: 84.1, meta: 99, tom: 'destaque' },
      { rotulo: 'Coleta de esgoto (2024)', valor: 56.7, meta: 90, tom: 'destaque' },
      { rotulo: 'Esgoto tratado (2023)', valor: 51.8, meta: 90, tom: 'destaque' }
    ], { max: 100 })}
    <p class="small-note">Entre 2019 e 2023, o atendimento com água recuou de 83,6% para 83,1%, enquanto a coleta de esgoto subiu de 53,2% para 55,2% ${Portal.cite('abr-marco')}. Fontes: SINISA 2024 ${Portal.cite('sinisa-agua')} e Trata Brasil ${Portal.cite('tb-ranking26')}.</p>
  </div>
</section>
`
});
