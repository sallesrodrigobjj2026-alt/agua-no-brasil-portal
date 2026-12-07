/* Seção: consumo e simulador */
window.Portal.registrarSecao({
  id: 'div-page-consumo',
  ordem: 6,
  html: () => `
<section id="pagina-consumo" class="topic-open">
  <div class="topic-header">
    <span class="topic-tag">Usos da água</span>
    <h2 class="topic-title">Consumo de água e principais usos</h2>
  </div>
  <div class="content-grid">
    <div>
      <p>Em 2024, segundo a Agência Nacional de Águas (ANA), a <strong>irrigação respondeu por 50,3%</strong> da retirada de água no Brasil, o abastecimento humano urbano e rural por 22,3% e a indústria por 9,9% ${Portal.cite('ana-conjuntura')}.</p>
      <p>Dentro de casa, cada brasileiro atendido pela rede consumiu em média 180 litros por dia em 2024 ${Portal.cite('sinisa-agua')}. O banho costuma ser um dos maiores gastos da rotina: use o simulador para ver quanto a duração do chuveiro pesa na conta e no consumo.</p>
      <div class="section-media">
        <img src="https://images.unsplash.com/photo-1527018601619-a508a2be00cd?auto=format&fit=crop&w=900&q=80" alt="Água limpa corrente em torneira" loading="lazy">
        <div class="media-caption">Reduzir o tempo no chuveiro e fechar a torneira ao escovar os dentes geram economia imediata.</div>
      </div>
    </div>
    <div class="interactive-panel panel-sim">
      <h3>Simulador: consumo diário da casa</h3>
      <label for="rngS" class="sim-label">Tempo de banho por pessoa: <strong id="lblS">12 min</strong></label>
      <input type="range" id="rngS" class="calc-range" min="3" max="30" value="12">

      <label for="rngP" class="sim-label">Moradores na casa: <strong id="lblP">3 pessoas</strong></label>
      <input type="range" id="rngP" class="calc-range" min="1" max="8" value="3">

      <label for="rngFlow" class="sim-label">Vazão estimada do chuveiro: <strong id="lblFlow">9 L/min</strong></label>
      <input type="range" id="rngFlow" class="calc-range" min="5" max="15" value="9">

      <div class="calc-result" id="resLiters">459 L/dia na casa</div>
      <p id="resIndividual" class="small-note"></p>

      <div class="calc-row">
        <div class="calc-mini"><span class="small-note">Cenário atual</span><strong id="resScenario">459 L/dia</strong></div>
        <div class="calc-mini"><span class="small-note">Meta banho 5 min</span><strong id="resCompare">270 L/dia</strong></div>
      </div>

      <div class="compare-bars">
        <div class="compare-line"><span>Atual</span><div class="compare-track"><div class="compare-fill" id="barCurrent"></div></div><strong id="barCurrentLabel">459 L</strong></div>
        <div class="compare-line"><span>Banho 5 min</span><div class="compare-track"><div class="compare-fill" id="barShort"></div></div><strong id="barShortLabel">270 L</strong></div>
      </div>
      <p class="small-note">Estimativa educativa: considera 45 L por pessoa por dia em outros usos (descarga, pia, cozinha). A vazão varia com o tipo de chuveiro e a pressão da rede.</p>
    </div>
  </div>
</section>
`
});
