/* Seção: água estratégica */
window.Portal.registrarSecao({
  id: 'div-page-estrategica',
  ordem: 1,
  html: () => `
<section id="pagina-estrategica" class="topic-open">
  <div class="topic-header">
    <span class="topic-tag">Água e sociedade</span>
    <h2 class="topic-title">Por que a água é um recurso estratégico?</h2>
  </div>
  <div class="content-grid">
    <div>
      <p>A água sustenta a vida, a produção de alimentos, a indústria, a geração de energia e o funcionamento das cidades. Sem segurança hídrica, não há desenvolvimento econômico nem bem-estar social.</p>
      <p>Na agricultura, a irrigação responde por mais da metade (50,3%) da água retirada no país ${Portal.cite('ana-conjuntura')}. Na energia, as hidrelétricas responderam por cerca de 56% da oferta de eletricidade em 2024 ${Portal.cite('epe-ben')}. Quando os reservatórios baixam, entram em operação usinas termelétricas, que têm custo maior e encarecem a conta de luz.</p>
      <p>Os reservatórios também mudaram a paisagem: desde 1985, a área coberta por água artificial no país cresceu cerca de 1,5 milhão de hectares, sobretudo por causa de hidrelétricas e represas ${Portal.cite('mapbiomas')}.</p>
    </div>
    <div class="section-media">
      <img src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=900&q=80" alt="Usina hidrelétrica e reservatório de água" loading="lazy">
      <div class="media-caption">Reservatórios hidrelétricos e bacias hidrográficas conectam água, energia e produção agrícola.</div>
    </div>
  </div>

  <div class="interactive-panel">
    <h3>Água virtual: o que não se vê na torneira</h3>
    <p class="small-note">Grande parte da água que consumimos está embutida na produção de alimentos, roupas e bens industriais. Litros de água necessários para produzir 1 kg de cada alimento ${Portal.cite('wfn')}:</p>
    ${Portal.barras([
      { rotulo: 'Carne bovina', valor: 15415, tom: 'alerta' },
      { rotulo: 'Castanhas e nozes', valor: 9063, tom: 'destaque' },
      { rotulo: 'Frutas', valor: 962 },
      { rotulo: 'Hortaliças', valor: 322 }
    ], { sufixo: ' L', casas: 0 })}
    <p class="small-note">São médias mundiais; o valor real varia conforme o clima, o sistema de produção e a origem da água (chuva ou irrigação).</p>
  </div>
</section>
`
});
