/* Seção: panorama em números */
window.Portal.registrarSecao({
  id: 'div-page-numeros',
  ordem: 0,
  html: () => `
<section id="pagina-numeros" class="topic-open">
  <div class="topic-header">
    <span class="topic-tag">Panorama</span>
    <h2 class="topic-title">O Brasil em números</h2>
  </div>
  <p class="lead">Antes de falar de causas e soluções, vale ver onde o país está. Os números abaixo vêm do Ministério das Cidades (SINISA), da ANA e do Instituto Trata Brasil. O ano-base aparece junto de cada dado, porque nem todos os levantamentos cobrem o mesmo período.</p>

  <dl class="ledger">
    <div class="ledger-row">
      <dt>84,1%</dt>
      <dd><strong>da população recebe água por rede</strong> (2024). Na área urbana são 92,3%; na rural, só 22,9% têm ligação à rede, e o restante depende de outras fontes ${Portal.cite('sinisa-agua')}.</dd>
    </div>
    <div class="ledger-row">
      <dt>56,7%</dt>
      <dd><strong>tem coleta de esgoto</strong> (2024). Cerca de 90 milhões de pessoas ficam de fora ${Portal.cite('tb-ranking26')}.</dd>
    </div>
    <div class="ledger-row">
      <dt>51,8%</dt>
      <dd><strong>do esgoto gerado é tratado</strong> (2023), contra 46,3% em 2019. O resto segue sem tratamento ${Portal.cite('abr-marco')}.</dd>
    </div>
    <div class="ledger-row">
      <dt>39,5%</dt>
      <dd><strong>da água produzida se perde antes de chegar à torneira</strong> (2024) ${Portal.cite('sinisa-agua')}. A meta do Marco Legal é chegar a 25% a partir de 2033 ${Portal.cite('tb-perdas')}.</dd>
    </div>
    <div class="ledger-row">
      <dt>180 L</dt>
      <dd><strong>é o consumo médio por habitante, por dia</strong> (2024) ${Portal.cite('sinisa-agua')}.</dd>
    </div>
    <div class="ledger-row">
      <dt>2.098,7 m³/s</dt>
      <dd><strong>é a retirada total de água</strong> de rios, lagos e aquíferos (2024). No mesmo ano, mais de 10 milhões de pessoas foram afetadas por secas e 11,95 milhões por cheias ${Portal.cite('ana-conjuntura')}.</dd>
    </div>
  </dl>

  <div class="interactive-panel">
    <h3>Para onde vai a água retirada dos rios</h3>
    <p class="small-note">Participação de cada uso na retirada total de água do Brasil em 2024 ${Portal.cite('ana-conjuntura')}.</p>
    ${Portal.barras([
      { rotulo: 'Irrigação', valor: 50.3, tom: 'destaque' },
      { rotulo: 'Abastecimento humano (urbano e rural)', valor: 22.3 },
      { rotulo: 'Indústria', valor: 9.9 },
      { rotulo: 'Outros usos', valor: 17.5, tom: 'suave', texto: '≈ 17,5%' }
    ], { max: 60 })}
    <p class="small-note">"Outros usos" é a diferença para 100%, calculada a partir dos três usos principais.</p>
  </div>
</section>
`
});
