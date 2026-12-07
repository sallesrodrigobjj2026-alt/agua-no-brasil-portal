/* Simulador de consumo diário residencial (seção Consumo) */
window.Portal.registrarFuncionalidade(() => {
  const $ = id => document.getElementById(id);
  const sliders = ['rngS', 'rngP', 'rngFlow'].map($);
  if (sliders.some(s => !s)) return;

  const OUTROS_USOS_POR_PESSOA = 45; // L/dia
  const fmt = n => Math.round(n).toLocaleString('pt-BR') + ' L';

  function calcular() {
    const minutos = Number($('rngS').value);
    const moradores = Number($('rngP').value);
    const vazao = Number($('rngFlow').value);

    $('lblS').innerText = minutos + ' min';
    $('lblP').innerText = moradores + (moradores === 1 ? ' pessoa' : ' pessoas');
    $('lblFlow').innerText = vazao + ' L/min';

    const individual = minutos * vazao + OUTROS_USOS_POR_PESSOA;
    const atual = individual * moradores;
    const curto = (5 * vazao + OUTROS_USOS_POR_PESSOA) * moradores;

    $('resLiters').innerText = fmt(atual) + '/dia na casa';
    $('resIndividual').innerText = fmt(individual) + ' por pessoa/dia (estimativa)';
    $('resScenario').innerText = fmt(atual) + '/dia';
    $('resCompare').innerText = fmt(curto) + '/dia';
    $('barCurrentLabel').innerText = fmt(atual);
    $('barShortLabel').innerText = fmt(curto);

    const max = Math.max(atual, curto, 1);
    $('barCurrent').style.width = (atual / max * 100) + '%';
    $('barShort').style.width = (curto / max * 100) + '%';
  }

  sliders.forEach(s => s.addEventListener('input', calcular));
  calcular();
});
