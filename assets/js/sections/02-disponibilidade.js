/* Seção: disponibilidade */
window.Portal.registrarSecao({
  id: 'div-page-disponibilidade',
  ordem: 2,
  html: () => {
    const r = window.Portal.dados.regioes;
    const abas = [['norte', 'Norte'], ['nordeste', 'Nordeste'], ['centro', 'Centro-Oeste'], ['sudeste', 'Sudeste'], ['sul', 'Sul']];
    return `
<section id="pagina-disponibilidade" class="topic-open">
  <div class="topic-header">
    <span class="topic-tag">Onde está a água</span>
    <h2 class="topic-title">Distribuição e disponibilidade de água</h2>
  </div>
  <div class="content-grid reverse">
    <div>
      <p>O Brasil detém cerca de 12% da água doce do planeta ${Portal.cite('ana-12pct')}, mas ela está mal distribuída: mais de 80% da disponibilidade hídrica superficial está na região hidrográfica Amazônica, de baixa densidade populacional ${Portal.cite('ana-12pct')}. Nas regiões mais populosas, a oferta por habitante é bem menor.</p>
      <p>Em 2024, choveram cerca de 13,3 trilhões de m³ no território brasileiro e cerca de 8,7 trilhões de m³ voltaram à atmosfera por evapotranspiração. Os rios escoaram cerca de 7 trilhões de m³, dos quais 2,1 trilhões vieram de outros países amazônicos ${Portal.cite('ana-conjuntura')}.</p>
      <p>A superfície de água do país também encolheu: em 2024, ela caiu 2% (cerca de 400 mil hectares) em relação a 2023, e 63% das 47 sub-bacias monitoradas ficaram abaixo da média histórica ${Portal.cite('mapbiomas')}.</p>
    </div>
    <div class="section-media">
      <img src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=80" alt="Rio preservado cercado por mata ciliar" loading="lazy">
      <div class="media-caption">Florestas e matas ciliares funcionam como esponjas naturais que recarregam os lençóis freáticos.</div>
    </div>
  </div>

  <div class="interactive-panel">
    <h3>Quanta água do planeta é doce e acessível?</h3>
    <p class="small-note">Distribuição da água da Terra ${Portal.cite('usgs')}.</p>
    <p class="bars-title">Do total da água do planeta</p>
    ${Portal.barras([
      { rotulo: 'Água salgada', valor: 97.5, tom: 'suave' },
      { rotulo: 'Água doce', valor: 2.5, tom: 'destaque' }
    ], { max: 100 })}
    <p class="bars-title">Dentro da água doce</p>
    ${Portal.barras([
      { rotulo: 'Geleiras e neve', valor: 68.7, tom: 'suave' },
      { rotulo: 'Água subterrânea', valor: 30.1 },
      { rotulo: 'Lagos e rios', valor: 1.2, tom: 'destaque' }
    ], { max: 100 })}
    <p class="small-note">Ou seja: a água de rios e lagos, a mais usada pelas cidades, é uma fração mínima do total.</p>
  </div>

  <div class="interactive-panel">
    <h3>Explore as diferenças regionais no Brasil</h3>
    <p class="small-note">Selecione uma região para ver como a disponibilidade natural e os desafios de acesso mudam pelo país:</p>
    <div class="region-tabs" role="group" aria-label="Selecionar região brasileira">
      ${abas.map(([k, nome], i) => `<button type="button" class="tab-btn region-tab" data-region="${k}" aria-pressed="${i === 0}">${nome}</button>`).join('')}
    </div>
    <div class="interactive-copy" id="regionInfo" aria-live="polite">
      ${abas.map(([k], i) => `<div class="region-panel" data-panel="${k}"${i ? ' hidden' : ''}>${r[k]()}</div>`).join('')}
    </div>
  </div>
</section>
`;
  }
});
