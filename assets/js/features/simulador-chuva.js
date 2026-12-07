/* Simulador de captação de água da chuva (seção Secas e enchentes) */
window.Portal.registrarFuncionalidade(() => {
  const $ = id => document.getElementById(id);
  const sliders = ['rngTelhado', 'rngChuva'].map($);
  if (sliders.some(s => !s)) return;

  const COEFICIENTE_APROVEITAMENTO = 0.8;
  const LITROS_POR_CICLO_MAQUINA = 135;

  function calcular() {
    const area = Number($('rngTelhado').value);
    const chuvaMm = Number($('rngChuva').value);

    $('lblTelhado').innerText = area + ' m²';
    $('lblChuva').innerText = chuvaMm + ' mm/mês';

    const captado = area * chuvaMm * COEFICIENTE_APROVEITAMENTO;
    const ciclos = Math.floor(captado / LITROS_POR_CICLO_MAQUINA);

    $('resChuva').innerText = Math.round(captado).toLocaleString('pt-BR') + ' L/mês';
    $('chuvaMaquinas').innerText = ciclos + ' ciclos de máquina de lavar';
  }

  sliders.forEach(s => s.addEventListener('input', calcular));
  calcular();
});
