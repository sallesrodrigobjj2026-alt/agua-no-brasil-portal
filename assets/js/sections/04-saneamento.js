/* Seção: saneamento e perdas */
window.Portal.registrarSecao({
  id: 'div-page-saneamento',
  ordem: 4,
  html: () => `
<section id="pagina-saneamento" class="topic-open">
  <div class="topic-header">
    <span class="topic-tag">Saúde pública e infraestrutura</span>
    <h2 class="topic-title">Água, saneamento básico e perdas na rede</h2>
  </div>
  <div class="content-grid">
    <div>
      <p>Sem coleta e tratamento de esgoto, rios urbanos se transformam em canais poluídos e aumentam as doenças de veiculação hídrica. Pelo Censo 2022, 24,3% da população (cerca de 49 milhões de pessoas) vivia sem esgotamento adequado ${Portal.cite('ibge-censo')}.</p>
      <p>Há ainda o desperdício antes da torneira: em 2024, o país perdeu 39,5% da água que produziu ${Portal.cite('sinisa-agua')}, o equivalente a 349 litros por ligação por dia ${Portal.cite('tb-perdas')}. As perdas físicas, causadas por vazamentos, somaram cerca de 4,4 bilhões de m³, volume suficiente para abastecer 77 milhões de pessoas por um ano ${Portal.cite('tb-perdas')}.</p>
      <p>O avanço é lento: o índice nacional era de 40,14% em 2020. Entre as capitais, apenas Goiânia, São Paulo, Campo Grande e Teresina estão abaixo de 25% ${Portal.cite('tb-perdas')}.</p>
      <div class="editorial-quote quote-alerta">
        <strong>Retorno em saúde:</strong> a Organização Mundial da Saúde estimou, em 2014, que cada US$ 1 investido em água e saneamento retorna cerca de US$ 4,30 em custos de saúde evitados ${Portal.cite('un-roi')}.
      </div>
    </div>
    <div class="section-media">
      <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=80" alt="Estação de tratamento e tubulações de água" loading="lazy">
      <div class="media-caption">Estações de tratamento e manutenção de tubulações evitam perdas e garantem água potável segura.</div>
    </div>
  </div>

  <div class="interactive-panel">
    <h3>Perdas de água na distribuição, por estado (2024)</h3>
    <p class="small-note">Os seis estados com maiores e menores perdas. A média nacional é de 39,5% ${Portal.cite('tb-perdas')}.</p>
    <p class="bars-title">Maiores perdas</p>
    ${Portal.barras([
      { rotulo: 'Alagoas', valor: 66.90, tom: 'alerta' },
      { rotulo: 'Roraima', valor: 65.97, tom: 'alerta' },
      { rotulo: 'Pará', valor: 57.33, tom: 'alerta' },
      { rotulo: 'Maranhão', valor: 56.68, tom: 'alerta' },
      { rotulo: 'Acre', valor: 56.48, tom: 'alerta' },
      { rotulo: 'Sergipe', valor: 55.10, tom: 'alerta' }
    ], { max: 70, casas: 1 })}
    <p class="bars-title">Menores perdas</p>
    ${Portal.barras([
      { rotulo: 'Piauí', valor: 24.61 },
      { rotulo: 'Goiás', valor: 27.13 },
      { rotulo: 'Mato Grosso do Sul', valor: 30.60 },
      { rotulo: 'Distrito Federal', valor: 31.55 },
      { rotulo: 'Tocantins', valor: 31.58 },
      { rotulo: 'São Paulo', valor: 32.15 }
    ], { max: 70, casas: 1 })}
    <p class="small-note">Reduzir as perdas a 25% economizaria cerca de 2,8 bilhões de m³ por ano, o consumo médio de cerca de 48 milhões de brasileiros ${Portal.cite('tb-perdas')}.</p>
  </div>
</section>
`
});
