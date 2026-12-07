/* ==========================================================================
   GRÁFICOS DE BARRAS (HTML + CSS, sem biblioteca: funciona offline)
   Portal.barras([{ rotulo, valor, tom?, texto?, meta? }], { max, sufixo, casas, classe })
     tom:   'destaque' (areia) | 'alerta' (terracota) | 'suave' (apagada)
     texto: substitui o valor impresso (ex.: '≈ 17,5%')
     meta:  marca uma meta no trilho (mesmo eixo do valor)
   ========================================================================== */
window.Portal.barras = (itens, opcoes = {}) => {
  const { sufixo = '%', casas = 1, classe = '' } = opcoes;
  const max = opcoes.max || Math.max(...itens.map(i => i.valor));
  const fmt = v => v.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });
  const linhas = itens.map(i => `
    <li class="barra ${i.tom || ''}">
      <span class="barra-rotulo">${i.rotulo}</span>
      <span class="barra-trilho">
        <span class="barra-fill" style="--v:${(i.valor / max * 100).toFixed(2)}%"></span>
        ${i.meta != null ? `<span class="barra-meta" style="left:${(i.meta / max * 100).toFixed(2)}%" title="Meta"></span>` : ''}
      </span>
      <span class="barra-valor">${i.texto || fmt(i.valor) + sufixo}</span>
    </li>`).join('');
  return `<ul class="barras ${classe}" role="list">${linhas}</ul>`;
};
