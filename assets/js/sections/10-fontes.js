/* Seção: fontes e referências.
   Deve ser a ÚLTIMA seção registrada: lista só o que foi citado nas anteriores. */
window.Portal.registrarSecao({
  id: 'div-page-fontes',
  ordem: 10,
  html: () => {
    const rotulos = { oficial: 'Fonte oficial', pesquisa: 'Instituto de pesquisa', imprensa: 'Reportagem sobre dado oficial' };
    const itens = window.Portal.fontesCitadas().map(f => `
      <li id="fonte-${f.chave}" class="fonte">
        <span class="fonte-n">${f.n}</span>
        <div class="fonte-corpo">
          <p class="fonte-titulo">${f.titulo}</p>
          <p class="fonte-meta">${f.orgao}, ${f.ano} <span class="fonte-tipo tipo-${f.tipo}">${rotulos[f.tipo]}</span></p>
          ${f.nota ? `<p class="fonte-nota">${f.nota}</p>` : ''}
          <a class="fonte-link" href="${f.url}" target="_blank" rel="noopener noreferrer">${f.url.replace(/^https?:\/\/(www\.)?/, '')}</a>
        </div>
      </li>`).join('');

    return `
<section id="pagina-fontes" class="topic-card-box">
  <div class="topic-header">
    <span class="topic-tag">Transparência</span>
    <h2 class="topic-title">Fontes e referências</h2>
  </div>
  <p class="lead">Cada número do portal tem um índice [n] que leva a esta lista. Priorizamos órgãos oficiais (ANA, Ministério das Cidades, IBGE, OMS/UNICEF), institutos de pesquisa reconhecidos (Instituto Trata Brasil, MapBiomas) e, quando o relatório original não pôde ser lido na íntegra, reportagens que reproduzem o dado do órgão responsável. Consulta feita em 23/11/2026.</p>

  <ol class="fontes-lista">${itens}</ol>

  <div class="interactive-panel">
    <h3>Como ler os dados</h3>
    <ul class="checklist">
      <li><strong>Anos-base diferentes.</strong> Os números vão de 2022 (Censo) a 2025 (relatório da ANA divulgado em 2026). O ano aparece no texto sempre que importa. O tratamento de esgoto (51,8%) é de 2023; o restante do saneamento nacional é de 2024.</li>
      <li><strong>Reportagem não substitui o relatório.</strong> As fontes marcadas como "reportagem" reproduzem dados do órgão oficial; para citar em trabalhos, consulte o relatório original indicado na nota.</li>
      <li><strong>Cálculos do portal.</strong> A chuva média de cerca de 130 mm por mês e o grupo "outros usos" (≈ 17,5%) foram calculados a partir dos dados da ANA, e estão assim identificados no texto.</li>
      <li><strong>Simuladores são estimativas educativas.</strong> Usam premissas simples (45 L por pessoa por dia em outros usos, 80% de aproveitamento da chuva, 135 L por ciclo de lavagem) e não substituem medições reais.</li>
      <li><strong>Explicações gerais</strong> (ciclo da água, impermeabilização do solo, efeito das termelétricas na conta de luz) são conhecimento consolidado e não trazem número.</li>
    </ul>
  </div>

  <div class="interactive-panel">
    <h3>Para aprofundar</h3>
    <ul class="checklist links-extra">
      <li><a href="https://www.gov.br/ana/pt-br/centrais-de-conteudos/publicacoes/conjuntura-dos-recursos-hidricos" target="_blank" rel="noopener noreferrer">ANA: Conjuntura dos Recursos Hídricos no Brasil</a></li>
      <li><a href="https://tratabrasil.org.br" target="_blank" rel="noopener noreferrer">Instituto Trata Brasil: estudos e rankings de saneamento</a></li>
      <li><a href="https://brasil.mapbiomas.org" target="_blank" rel="noopener noreferrer">MapBiomas: monitoramento da superfície de água</a></li>
      <li><a href="https://www.ibge.gov.br" target="_blank" rel="noopener noreferrer">IBGE: Censo Demográfico 2022</a></li>
    </ul>
  </div>
</section>
`;
  }
});
