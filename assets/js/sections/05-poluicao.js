/* Seção: poluição */
window.Portal.registrarSecao({
  id: 'div-page-poluicao',
  ordem: 5,
  html: () => `
<section id="pagina-poluicao" class="topic-open">
  <div class="topic-header">
    <span class="topic-tag">A degradação dos mananciais</span>
    <h2 class="topic-title">Poluição e contaminação dos recursos hídricos</h2>
  </div>
  <div class="content-grid reverse">
    <div>
      <p>Esgoto doméstico sem tratamento, efluentes industriais, lixo sólido e o escoamento de agrotóxicos comprometem rios como o Paraíba do Sul e o Tietê. Como apenas 51,8% do esgoto gerado no país é tratado ${Portal.cite('abr-marco')}, o restante segue sem tratamento. Quanto mais poluído o rio, mais caro e complexo fica o tratamento para torná-lo potável.</p>
      <p>No ambiente doméstico, o descarte incorreto de <strong>1 litro de óleo de cozinha</strong> no ralo pode contaminar até 25 mil litros de água, segundo estimativa da Sabesp ${Portal.cite('oleo')}. O óleo forma uma película que dificulta a oxigenação da água e se acumula nos canos, causando entupimentos.</p>
      <div class="inner-cards-grid">
        <div class="mini-card">
          <h4>Como descartar o óleo</h4>
          <p class="small-note">Deixe esfriar, guarde em garrafa PET bem fechada e leve a um ponto de entrega voluntária, onde ele é reciclado em biodiesel ou sabão ${Portal.cite('oleo')}.</p>
        </div>
        <div class="mini-card">
          <h4>O que não fazer</h4>
          <p class="small-note">Não jogue óleo na pia, no vaso ou no ralo, nem lixo em bueiros e córregos: tudo isso chega aos rios.</p>
        </div>
      </div>
    </div>
    <div class="section-media">
      <img src="https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=900&q=80" alt="Resíduos plásticos próximos a curso d'água" loading="lazy">
      <div class="media-caption">Resíduos sólidos e efluentes lançados irregularmente chegam diretamente aos córregos e rios urbanos.</div>
    </div>
  </div>
</section>
`
});
