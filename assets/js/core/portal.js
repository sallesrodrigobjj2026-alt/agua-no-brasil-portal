/* ==========================================================================
   NÚCLEO DO PORTAL
   O index.html já tem a estrutura em <div>s. Cada módulo JS registra o seu
   conteúdo e este núcleo preenche a div correspondente (pelo id).
   Usa <script> comum (sem fetch/import): funciona com duplo clique.

   CITAÇÕES: as fontes ficam em data/fontes.js. Nos textos, use
   ${Portal.cite('chave')} e o número [n] é gerado sozinho, na ordem em que
   aparece na página. A seção "Fontes" lista só o que foi citado.
   ========================================================================== */
window.Portal = (() => {
  const componentes = {};   // nome -> html
  const secoes = [];        // { id, html }
  const funcionalidades = [];
  const fontes = {};        // chave -> { titulo, orgao, ano, url, nota }
  const citadas = [];       // chaves, na ordem da primeira citação

  function preencher(id, html) {
    const alvo = document.getElementById(id);
    if (!alvo) { console.warn('Div não encontrada no index.html:', id); return; }
    alvo.innerHTML = html;
  }

  return {
    registrarComponente(nome, html) { componentes[nome] = html; },
    registrarSecao(secao) { secoes.push(secao); },
    registrarFuncionalidade(fn) { funcionalidades.push(fn); },

    registrarFonte(chave, dados) { fontes[chave] = dados; },

    /* Devolve o índice [n] clicável. Aceita várias chaves: cite('a', 'b') */
    cite(...chaves) {
      const links = chaves.map(chave => {
        if (!fontes[chave]) { console.warn('Fonte não cadastrada:', chave); return '?'; }
        if (citadas.indexOf(chave) === -1) citadas.push(chave);
        const n = citadas.indexOf(chave) + 1;
        return `<a href="#fonte-${chave}" title="${fontes[chave].orgao}: ${fontes[chave].titulo}">${n}</a>`;
      });
      return `<sup class="cite">[${links.join(', ')}]</sup>`;
    },

    /* Fontes citadas, na ordem de citação (usado por sections/10-fontes.js) */
    fontesCitadas() {
      return citadas.map((chave, i) => Object.assign({ chave, n: i + 1 }, fontes[chave]));
    },

    montar() {
      // Componentes fixos: cada um vai para a sua div (ex.: #componente-header)
      Object.entries(componentes).forEach(([nome, html]) => preencher('componente-' + nome, typeof html === 'function' ? html() : html));

      // Seções: cada uma vai para a sua div (ex.: #div-page-consumo)
      // (html pode ser texto ou função; função é chamada aqui, na ordem das seções,
      //  e é assim que a numeração das citações segue a ordem da página)
      secoes.forEach(s => preencher(s.id, typeof s.html === 'function' ? s.html() : s.html));

      // Funcionalidades interativas, depois que todo o HTML existe.
      // Se uma falhar, as outras continuam (o erro aparece no painel de diagnóstico).
      funcionalidades.forEach(iniciar => {
        try { iniciar(); } catch (erro) { setTimeout(() => { throw erro; }); }
      });

      if (location.hash) {
        try {
          const alvo = document.querySelector(location.hash);
          if (alvo) alvo.scrollIntoView();
        } catch (erro) { /* hash que não é um id válido: ignora */ }
      }

      window.Portal.montado = true;
    }
  };
})();
