/* Dados das regiões brasileiras (usados na seção Disponibilidade).
   Cada texto é uma função, para que as citações [n] sejam numeradas
   quando a seção é montada (veja core/portal.js). */
window.Portal.dados = window.Portal.dados || {};
window.Portal.dados.regioes = {
  norte: () => `
    <strong>Norte.</strong> A região hidrográfica Amazônica concentra mais de 80% da água superficial do país ${Portal.cite('ana-12pct')}, mas a abundância não chega às torneiras: Pará (57,3%), Roraima (66,0%) e Acre (56,5%) estão entre os estados com maiores perdas na distribuição ${Portal.cite('tb-perdas')}.
    A seca também castiga: em outubro de 2024, o Rio Negro chegou a 12,66 m em Manaus, o menor nível em mais de 120 anos de medição, e 62 municípios do Amazonas entraram em emergência ${Portal.cite('rio-negro')}.`,
  nordeste: () => `
    <strong>Nordeste.</strong> Chuvas irregulares e evaporação alta fazem do armazenamento a chave no Semiárido. Desde 2003, o Programa Cisternas entregou mais de 1,3 milhão de tecnologias sociais, beneficiando mais de 5,2 milhões de pessoas ${Portal.cite('cisternas')}.
    As redes urbanas também perdem muita água: Alagoas (66,9%), Maranhão (56,7%) e Sergipe (55,1%) figuram entre os maiores índices do país ${Portal.cite('tb-perdas')}.`,
  centro: () => `
    <strong>Centro-Oeste.</strong> Abriga nascentes de bacias que abastecem o país inteiro. No Cerrado, a água natural caiu de 62% para 40% da superfície de água do bioma desde 1985, enquanto represas e reservatórios subiram de 37% para 60%. O Pantanal perdeu 61% da sua superfície de água no mesmo período ${Portal.cite('mapbiomas')}.
    Goiás (27,1%) e Mato Grosso do Sul (30,6%) têm perdas abaixo da média nacional ${Portal.cite('tb-perdas')}.`,
  sudeste: () => `
    <strong>Sudeste.</strong> Concentra população e indústria e depende de poucos sistemas. A bacia do Paraíba do Sul abastece cerca de 14,5 milhões de pessoas, entre elas 7,8 milhões na região metropolitana do Rio de Janeiro ${Portal.cite('ceivap')}.
    São Paulo tem perdas de 32,2% na distribuição, abaixo da média nacional de 39,5% ${Portal.cite('tb-perdas')}; a crise do Cantareira, em 2014, mostrou o custo de depender de um único grande manancial ${Portal.cite('cantareira')}.`,
  sul: () => `
    <strong>Sul.</strong> Alterna estiagem e excesso de chuva. Em maio de 2024, as enchentes no Rio Grande do Sul atingiram 478 municípios e mais de 2,3 milhões de pessoas; a Defesa Civil confirmou 178 mortes até 24 de junho ${Portal.cite('rs-2024')}.
    O Paraná registra perdas de 33,4% na distribuição ${Portal.cite('tb-perdas')}: a água que falta em um ano seco também pode vazar pela rede.`
};
