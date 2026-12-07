/* ==========================================================================
   FONTES E REFERÊNCIAS
   Cada fonte tem uma chave (usada em Portal.cite('chave')). Todos os números
   do portal vêm daqui. Para atualizar um dado, troque o texto na seção e,
   se a fonte mudou, o registro correspondente abaixo.
   tipo: 'oficial' (governo/ONU/OMS), 'pesquisa' (ONG/instituto técnico),
         'imprensa' (reportagem que reproduz o dado da fonte original).
   ========================================================================== */
const R = (chave, dados) => window.Portal.registrarFonte(chave, dados);

/* --- Recursos hídricos, usos e clima --- */
R('ana-conjuntura', {
  orgao: 'ANA', tipo: 'imprensa', ano: 2026,
  titulo: 'Conjuntura dos Recursos Hídricos no Brasil 2025 (Relatório Síntese, ano-base 2024) — dados na cobertura da CNN Brasil',
  url: 'https://www.cnnbrasil.com.br/nacional/brasil/irrigacao-corresponde-a-50-do-uso-da-agua-no-brasil-diz-relatorio-da-ana/',
  nota: 'Relatório oficial da ANA: gov.br/ana/pt-br/centrais-de-conteudos/publicacoes/conjuntura-dos-recursos-hidricos'
});
R('ana-12pct', {
  orgao: 'ANA', tipo: 'imprensa', ano: 2012,
  titulo: 'Brasil detém 12% da água do planeta, mas recurso está mal distribuído (Jornal do Brasil, citando a ANA)',
  url: 'https://www.jb.com.br/ambiental/noticias/2012/06/04/amp/brasil-detem-12-da-agua-do-planeta-mas-recurso-esta-mal-distribuido-diz-ana.html'
});
R('usgs', {
  orgao: 'USGS', tipo: 'oficial', ano: 2024,
  titulo: 'Where is Earth’s water? (Water Science School)',
  url: 'https://www.usgs.gov/special-topic/water-science-school/science/where-earths-water?page=1'
});
R('mapbiomas', {
  orgao: 'MapBiomas', tipo: 'pesquisa', ano: 2025,
  titulo: 'Monitoramento da superfície de água no Brasil, coleção 2025 (resumo na Agência Brasil)',
  url: 'https://agenciabrasil.ebc.com.br/en/meio-ambiente/noticia/2025-03/brazil-lost-2-its-water-coverage-2024',
  nota: 'Resumo executivo (PDF): brasil.mapbiomas.org/wp-content/uploads/sites/4/2025/03/Factsheet_Agua_20.03_v5.pdf'
});
R('epe-ben', {
  orgao: 'EPE', tipo: 'imprensa', ano: 2025,
  titulo: 'Matriz elétrica fechou 2024 com 88% de participação renovável, mostra Balanço da EPE (Eixos)',
  url: 'https://eixos.com.br/energias-renovaveis/matriz-eletrica-fechou-2024-com-88-de-participacao-renovavel-mostra-balanco-da-epe/',
  nota: 'Dados do Balanço Energético Nacional 2025 (ano-base 2024), Empresa de Pesquisa Energética.'
});
R('wfn', {
  orgao: 'Water Footprint Network / UNCCD', tipo: 'pesquisa', ano: 2021,
  titulo: 'Which foods need the most water to produce?',
  url: 'https://www.unccd.int/resources/unccd-library/which-foods-need-most-water-produce'
});

/* --- Saneamento, perdas e desigualdade --- */
R('sinisa-agua', {
  orgao: 'Ministério das Cidades', tipo: 'oficial', ano: 2025,
  titulo: 'SINISA — Relatório Abastecimento de Água 2025 (ano de referência 2024)',
  url: 'https://www.gov.br/cidades/pt-br/acesso-a-informacao/acoes-e-programas/saneamento/sinisa/resultados-sinisa/RELATORIO_SINISA_ABASTECIMENTO_AGUA_2025.pdf'
});
R('tb-perdas', {
  orgao: 'Instituto Trata Brasil', tipo: 'pesquisa', ano: 2026,
  titulo: 'Estudo Perdas de Água 2026 (base: SINISA 2024)',
  url: 'https://tratabrasil.org.br/wp-content/uploads/2026/06/Release-Perdas-de-Agua-2026_final-revGO.pdf'
});
R('tb-ranking26', {
  orgao: 'Instituto Trata Brasil', tipo: 'pesquisa', ano: 2026,
  titulo: 'Ranking do Saneamento 2026 (base: SINISA 2024)',
  url: 'https://tratabrasil.org.br/wp-content/uploads/2026/03/Release-Ranking-2026_vf.pdf'
});
R('tb-ranking25', {
  orgao: 'Instituto Trata Brasil', tipo: 'pesquisa', ano: 2025,
  titulo: 'Ranking do Saneamento 2025 — Resumo executivo (base: SINISA 2023)',
  url: 'https://tratabrasil.org.br/wp-content/uploads/2025/08/Resumo-Executivo_Ranking-Saneamento-2025_V5.pdf'
});
R('abr-marco', {
  orgao: 'Agência Brasil', tipo: 'imprensa', ano: 2025,
  titulo: 'Estudo aponta estagnação no saneamento 5 anos após novo marco legal',
  url: 'https://agenciabrasil.ebc.com.br/direitos-humanos/noticia/2025-08/estudo-aponta-estagnacao-no-saneamento-5-anos-apos-novo-marco-legal'
});
R('lei-14026', {
  orgao: 'Presidência da República', tipo: 'oficial', ano: 2020,
  titulo: 'Lei nº 14.026/2020 — Novo Marco Legal do Saneamento Básico',
  url: 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/lei/l14026.htm'
});
R('ibge-censo', {
  orgao: 'IBGE', tipo: 'oficial', ano: 2024,
  titulo: 'Censo 2022: rede de esgoto alcança 62,5% da população, mas desigualdades regionais persistem (Agência Gov)',
  url: 'https://agenciagov.ebc.com.br/noticias/202402/censo-2022-rede-de-esgoto-alcanca-62-5-da-populacao-mas-desigualdades-regionais-e-por-cor-e-raca-persistem-1',
  nota: 'Pesquisa original: IBGE, Censo Demográfico 2022 — características dos domicílios.'
});
R('un-roi', {
  orgao: 'ONU / OMS', tipo: 'oficial', ano: 2014,
  titulo: 'Every dollar invested in water, sanitation brings four-fold return in costs',
  url: 'https://news.un.org/en/story/2014/11/484032',
  nota: 'Relatório da OMS para a UN-Water (2014): US$ 1 investido retorna cerca de US$ 4,30 em custos de saúde evitados.'
});
R('jmp', {
  orgao: 'OMS / UNICEF', tipo: 'oficial', ano: 2025,
  titulo: 'JMP 2025: 1 in 4 people globally still lack access to safe drinking water',
  url: 'https://www.who.int/news/item/26-08-2025-1-in-4-people-globally-still-lack-access-to-safe-drinking-water---who--unicef'
});
R('oleo', {
  orgao: 'Sabesp', tipo: 'imprensa', ano: 2025,
  titulo: 'Água: 1 litro de óleo pode poluir até 25 mil litros de água (Brasil 61, citando a Sabesp)',
  url: 'https://brasil61.com/n/agua-1-litro-de-oleo-pode-poluir-ate-25-mil-litros-de-agua-saiba-como-descartar-corretamente-bras2513672'
});

/* --- Crises e eventos extremos --- */
R('cantareira', {
  orgao: 'Agência Brasil', tipo: 'imprensa', ano: 2014,
  titulo: 'São Paulo sofreu pior crise de água da sua história em 2014',
  url: 'https://agenciabrasil.ebc.com.br/geral/noticia/2014-12/sao-paulo-sofreu-pior-crise-de-agua-da-sua-historia-em-2014'
});
R('rs-2024', {
  orgao: 'Governo do RS — Defesa Civil', tipo: 'oficial', ano: 2024,
  titulo: 'Defesa Civil atualiza balanço das enchentes no RS (24/06/2024, 18h)',
  url: 'https://estado.rs.gov.br/defesa-civil-atualiza-balanco-das-enchentes-no-rs-24-6-18h'
});
R('rio-negro', {
  orgao: 'CNN Brasil', tipo: 'imprensa', ano: 2024,
  titulo: 'Rio Negro atinge a maior seca de sua história',
  url: 'https://www.cnnbrasil.com.br/nacional/rio-negro-atinge-a-maior-seca-de-sua-historia/'
});

/* --- Soluções e Taubaté --- */
R('sabesp-vale', {
  orgao: 'SEMIL-SP', tipo: 'oficial', ano: 2024,
  titulo: 'Com capital privado, Sabesp prevê aporte de R$ 18,6 bilhões no Vale do Paraíba até 2060',
  url: 'https://semil.sp.gov.br/2024/02/com-capital-privado-sabesp-preve-aporte-de-r-186-bilhoes-no-vale-do-paraiba-ate-2060/'
});
R('nascentes-sp', {
  orgao: 'SIMA-SP', tipo: 'oficial', ano: 2020,
  titulo: 'Programa Nascentes completa 5 anos e vira livro',
  url: 'https://semil.sp.gov.br/2020/06/programa-nascentes-completa-5-anos-e-vira-livro/'
});
R('lei-taubate', {
  orgao: 'Prefeitura de Taubaté', tipo: 'oficial', ano: 2010,
  titulo: 'Lei Municipal nº 4.340/2010 — Programa Municipal de Recuperação de Nascentes',
  url: 'https://taubate.sp.gov.br/anexos/leis/2010/4340.PDF'
});
R('ceivap', {
  orgao: 'CEIVAP', tipo: 'oficial', ano: 2018,
  titulo: 'Folder institucional do Comitê de Integração da Bacia do Rio Paraíba do Sul',
  url: 'https://www.ceivap.org.br/downloads/folder-2018.pdf'
});
R('cisternas', {
  orgao: 'MDS / Agência Gov', tipo: 'oficial', ano: 2025,
  titulo: 'MDS firma parceria para a contratação de 52,5 mil cisternas no Semiárido',
  url: 'https://agenciagov.ebc.com.br/noticias/202506/mds-firma-parceria-para-a-contratacao-de-52-5-mil-cisternas-no-semiarido'
});
R('produtor-agua', {
  orgao: 'ANA', tipo: 'imprensa', ano: 2025,
  titulo: 'Programa Produtor de Água amplia alcance no Brasil (Revista Cultivar, dados da ANA)',
  url: 'https://revistacultivar.com.br/noticias/programa-produtor-de-agua-amplia-alcance-no-brasil'
});
