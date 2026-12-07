/* Seção: soluções e Taubaté */
window.Portal.registrarSecao({
  id: 'div-page-solucoes',
  ordem: 9,
  html: () => `
<section id="pagina-solucoes" class="topic-card-box">
  <div class="topic-header">
    <span class="topic-tag">Caminhos possíveis e iniciativas locais</span>
    <h2 class="topic-title">Soluções: projetos em Taubaté e no Brasil</h2>
  </div>
  <p class="lead">Enfrentar a crise hídrica exige unir políticas públicas de saneamento, recuperação de nascentes e inovação. Veja como <strong>Taubaté (Vale do Paraíba, SP)</strong> se compara ao país e quais iniciativas já funcionam.</p>

  <div class="interactive-panel">
    <h3>Taubaté × Brasil</h3>
    <p class="small-note">Taubaté ficou em 10º lugar no Ranking do Saneamento 2026, do Instituto Trata Brasil, que usa dados do SINISA 2024 ${Portal.cite('tb-ranking26')}. O serviço é prestado pela Sabesp ${Portal.cite('sabesp-vale')}.</p>
    <div class="duo">
      <div class="duo-col">
        <p class="bars-title">Atendimento com água</p>
        ${Portal.barras([{ rotulo: 'Taubaté', valor: 95.61, tom: 'destaque' }, { rotulo: 'Brasil', valor: 84.1, tom: 'suave' }], { max: 100, casas: 1 })}
        <p class="bars-title">Coleta de esgoto</p>
        ${Portal.barras([{ rotulo: 'Taubaté', valor: 93.92, tom: 'destaque' }, { rotulo: 'Brasil', valor: 56.7, tom: 'suave' }], { max: 100, casas: 1 })}
      </div>
      <div class="duo-col">
        <p class="bars-title">Tratamento de esgoto</p>
        ${Portal.barras([{ rotulo: 'Taubaté', valor: 87.16, tom: 'destaque' }, { rotulo: 'Brasil (2023)', valor: 51.8, tom: 'suave' }], { max: 100, casas: 1 })}
        <p class="bars-title">Perdas na distribuição (quanto menor, melhor)</p>
        ${Portal.barras([{ rotulo: 'Taubaté', valor: 19.08, tom: 'destaque' }, { rotulo: 'Brasil', valor: 39.5, tom: 'alerta' }], { max: 100, casas: 1 })}
      </div>
    </div>
    <p class="small-note">O contrato da Sabesp no Vale do Paraíba e no Litoral Norte prevê R$ 18,6 bilhões até 2060 e metas de universalização até 2029: 100% de água, 98% de coleta e 99% de tratamento de esgoto. Em Taubaté, uma das obras citadas é a ampliação da elevatória de água bruta da captação no Rio Paraíba do Sul ${Portal.cite('sabesp-vale')}.</p>
  </div>

  <div class="projects-grid">
    <article class="project-card">
      <div class="project-img"><img src="https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?auto=format&fit=crop&w=800&q=80" alt="Nascentes e Mata Atlântica no Vale do Paraíba" loading="lazy"></div>
      <div class="project-body">
        <span class="project-badge local">Taubaté</span>
        <h4>Programa Municipal de Recuperação de Nascentes</h4>
        <p class="small-note">Criado pela Lei 4.340/2010, prevê demarcar, sinalizar e recuperar nascentes degradadas em propriedades rurais, com aceiros contra incêndio e controle de erosão. O proprietário assina um termo de compromisso e o município ajuda a manter as estradas internas do imóvel ${Portal.cite('lei-taubate')}.</p>
      </div>
    </article>
    <article class="project-card">
      <div class="project-img"><img src="https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=800&q=80" alt="Rio Paraíba do Sul e bacia hidrográfica" loading="lazy"></div>
      <div class="project-body">
        <span class="project-badge local">Vale do Paraíba • CEIVAP</span>
        <h4>Gestão da Bacia do Rio Paraíba do Sul</h4>
        <p class="small-note">O comitê da bacia reúne usuários, poder público e sociedade civil de 184 municípios de MG, RJ e SP, e a bacia abastece cerca de 14,5 milhões de pessoas. A cobrança pelo uso da água, em vigor desde 2003, é a principal fonte de recursos para investimentos na bacia ${Portal.cite('ceivap')}.</p>
      </div>
    </article>
    <article class="project-card">
      <div class="project-img"><img src="https://images.unsplash.com/photo-1584467541268-b040f83be3fd?auto=format&fit=crop&w=800&q=80" alt="Estação de tratamento de esgoto moderna" loading="lazy"></div>
      <div class="project-body">
        <span class="project-badge local">São Paulo • Estado</span>
        <h4>Programa Nascentes</h4>
        <p class="small-note">Lançado em 2015 pelo governo paulista, atingiu em março de 2020 a meta de 20 mil hectares de mata ciliar em restauração, em mais de 400 municípios, com mais de 33 milhões de mudas plantadas ${Portal.cite('nascentes-sp')}.</p>
      </div>
    </article>
    <article class="project-card">
      <div class="project-img"><img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80" alt="Agricultura sustentável e conservação de água no Brasil" loading="lazy"></div>
      <div class="project-body">
        <span class="project-badge">Brasil • ANA</span>
        <h4>Programa Produtor de Água</h4>
        <p class="small-note">Criado pela ANA em 2001, paga produtores rurais que adotam práticas de conservação do solo e da água. Reúne 76 projetos em 152 municípios de 15 estados e do DF, com 1.283 produtores, mais de 22 mil hectares de vegetação nativa conservados e R$ 24,2 milhões pagos em serviços ambientais ${Portal.cite('produtor-agua')}.</p>
      </div>
    </article>
    <article class="project-card">
      <div class="project-img"><img src="https://images.unsplash.com/photo-1594708767771-a7502209ff51?auto=format&fit=crop&w=800&q=80" alt="Captação de água no semiárido brasileiro" loading="lazy"></div>
      <div class="project-body">
        <span class="project-badge">Brasil • Semiárido</span>
        <h4>Programa Cisternas (P1MC)</h4>
        <p class="small-note">Tecnologia social que guarda água da chuva perto das casas. Desde 2003, foram mais de 1,3 milhão de cisternas em 1.546 municípios, beneficiando mais de 5,2 milhões de pessoas. A meta do Novo PAC é chegar a 220 mil equipamentos até o fim de 2026 ${Portal.cite('cisternas')}.</p>
      </div>
    </article>
    <article class="project-card">
      <div class="project-img"><img src="https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?auto=format&fit=crop&w=800&q=80" alt="Tubulações de distribuição de água" loading="lazy"></div>
      <div class="project-body">
        <span class="project-badge">Brasil • Eficiência</span>
        <h4>Controle de perdas: a "nova fonte" de água</h4>
        <p class="small-note">Reduzir as perdas para 25% em 2033 teria ganho líquido estimado em cerca de R$ 23,6 bilhões em dez anos e pouparia água para o consumo de cerca de 48 milhões de pessoas por ano ${Portal.cite('tb-perdas')}.</p>
      </div>
    </article>
  </div>

  <div class="interactive-panel">
    <h3>O que você pode fazer</h3>
    <ul class="checklist">
      <li><strong>Encurtar o banho.</strong> Teste no simulador de consumo quanto 5 minutos a menos economizam por dia.</li>
      <li><strong>Descartar o óleo de cozinha no lugar certo,</strong> em garrafa PET levada a um ponto de coleta.</li>
      <li><strong>Captar a chuva</strong> do telhado para lavar quintais e regar plantas.</li>
      <li><strong>Escolher o que se come:</strong> alimentos diferentes exigem quantidades muito diferentes de água para serem produzidos.</li>
      <li><strong>Cobrar o poder público</strong> por metas de saneamento e de redução de perdas na sua cidade.</li>
    </ul>
  </div>
</section>
`
});
