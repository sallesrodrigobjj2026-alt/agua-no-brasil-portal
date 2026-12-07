/* Ponto de entrada: monta o portal quando o DOM estiver pronto */
document.addEventListener('DOMContentLoaded', () => window.Portal.montar());

/* Imagem que não carregou (sem internet, link quebrado): mostra a textura de água no lugar,
   em vez de um espaço vazio (a caixa da imagem já tem a textura como fundo). O erro de imagem não "borbulha", por isso a captura (true). */
document.addEventListener('error', e => {
  const el = e.target;
  if (!el || !el.tagName) return;
  if (el.tagName === 'IMG') {
    /* esconde só a imagem quebrada (opacity), mantendo o tamanho: a página não "pula" e a textura aparece */
    el.style.opacity = '0';
  }
  /* Vídeo ausente: avisa onde colocar o arquivo */
  if (el.tagName === 'SOURCE') {
    const card = el.closest('.video-card');
    const aviso = card && card.querySelector('.video-aviso');
    if (aviso) aviso.hidden = false;
  }
}, true);
