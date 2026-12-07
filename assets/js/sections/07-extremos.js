/* Seção: secas, enchentes e simulador de chuva */
window.Portal.registrarSecao({
  id: 'div-page-extremos',
  ordem: 7,
  html: () => `
<section id="pagina-extremos" class="topic-open">
  <div class="topic-header">
    <span class="topic-tag">Mudanças climáticas e eventos extremos</span>
    <h2 class="topic-title">Secas, enchentes e eventos extremos</h2>
  </div>
  <div class="content-grid reverse">
    <div>
      <p>Secas e cheias são dois lados do mesmo problema. Em 2024, mais de 10 milhões de brasileiros foram afetados por secas e 11,95 milhões por cheias ${Portal.cite('ana-conjuntura')}.</p>
      <div class="inner-cards-grid">
        <div class="mini-card">
          <h4>Seca na Amazônia (2024)</h4>
          <p class="small-note">O Rio Negro baixou a 12,66 m em Manaus, o menor nível em mais de 120 anos de medição. Sessenta e dois municípios do Amazonas entraram em emergência, com quase 750 mil pessoas afetadas ${Portal.cite('rio-negro')}.</p>
        </div>
        <div class="mini-card">
          <h4>Enchentes no Rio Grande do Sul (2024)</h4>
          <p class="small-note">Foram 478 municípios atingidos e mais de 2,3 milhões de pessoas afetadas. A Defesa Civil confirmou 178 mortes e 34 desaparecidos até 24 de junho, além de 388 mil desalojados ${Portal.cite('rs-2024')}.</p>
        </div>
      </div>
      <p>A impermeabilização do solo urbano (asfalto e concreto sem áreas verdes) impede que a água da chuva infiltre no lençol freático e sobrecarrega córregos e bueiros.</p>
    </div>
    <div class="section-media">
      <img src="https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=900&q=80" alt="Área urbana alagada após chuva intensa" loading="lazy">
      <div class="media-caption">Cidades resilientes combinam drenagem urbana sustentável, parques lineares e captação de chuva.</div>
    </div>
  </div>

  <div class="interactive-panel panel-sim">
    <h3>Simulador: captação de água da chuva (cisterna)</h3>
    <p class="small-note">Calcule quanto de água não potável você pode aproveitar do telhado para lavar quintal, carro e regar plantas, ajudando também a conter enxurradas:</p>
    <label for="rngTelhado" class="sim-label">Área de captação do telhado: <strong id="lblTelhado">80 m²</strong></label>
    <input type="range" id="rngTelhado" class="calc-range" min="20" max="250" step="5" value="80">
    <label for="rngChuva" class="sim-label">Chuva no mês: <strong id="lblChuva">120 mm/mês</strong></label>
    <input type="range" id="rngChuva" class="calc-range" min="20" max="300" step="10" value="120">
    <p class="small-note">Referência: os 13,3 trilhões de m³ de chuva de 2024 ${Portal.cite('ana-conjuntura')} equivalem a cerca de 1.560 mm por ano, ou 130 mm por mês, em média no território nacional (cálculo deste portal, sobre 8,5 milhões de km²). Nas regiões secas, chove muito menos.</p>
    <div class="calc-result" id="resChuva">7.680 L/mês</div>
    <div class="calc-row">
      <div class="calc-mini"><span class="small-note">Economia na limpeza</span><strong id="chuvaMaquinas">56 ciclos de máquina de lavar</strong></div>
      <div class="calc-mini"><span class="small-note">Impacto urbano</span><strong class="calc-texto">Menos água escoando rápido para bueiros e córregos.</strong></div>
    </div>
    <p class="small-note">Estimativa educativa: aproveita 80% da chuva que cai no telhado e considera 135 L por ciclo de lavagem.</p>
  </div>
</section>
`
});
