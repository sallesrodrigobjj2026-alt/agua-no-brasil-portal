/* Seção: escassez e vídeos */
window.Portal.registrarSecao({
  id: 'div-page-escassez',
  ordem: 3,
  html: () => `
<section id="pagina-escassez" class="topic-card-box">
  <div class="topic-header">
    <span class="topic-tag">Histórias reais e crises</span>
    <h2 class="topic-title">Escassez e segurança hídrica</h2>
  </div>
  <div class="content-grid">
    <div>
      <p>Segurança hídrica significa ter acesso contínuo à água em quantidade e qualidade adequadas. Quando a demanda supera a oferta ou a infraestrutura falha, instala-se a crise, e ela não é rara: só em 2024, mais de 10 milhões de brasileiros foram afetados por secas ${Portal.cite('ana-conjuntura')}.</p>
      <div class="inner-cards-grid">
        <div class="mini-card">
          <h4>Caso Sistema Cantareira (2014)</h4>
          <p class="small-note">O sistema começou 2014 com 27,2% da capacidade. Em maio, o nível útil zerou e a Sabesp passou a usar o volume morto; em novembro, entrou na segunda cota dessa reserva. O Cantareira abastece cerca de 6 milhões de pessoas na Grande São Paulo e outras 5 milhões nas bacias do Piracicaba, Capivari e Jundiaí ${Portal.cite('cantareira')}.</p>
        </div>
        <div class="mini-card">
          <h4>Os 3 pilares da segurança hídrica</h4>
          <p class="small-note"><strong>Clima:</strong> regularidade das chuvas.<br><strong>Demanda:</strong> consumo urbano e agrícola.<br><strong>Gestão:</strong> proteção de mananciais e redução de perdas.</p>
        </div>
        <div class="mini-card">
          <h4>Pantanal: o bioma que mais secou</h4>
          <p class="small-note">O Pantanal perdeu 61% da sua superfície de água desde 1985, a maior redução entre os biomas brasileiros ${Portal.cite('mapbiomas')}.</p>
        </div>
      </div>
    </div>
    <div class="section-media">
      <img src="https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=900&q=80" alt="Solo rachado pela seca em reservatório" loading="lazy">
      <div class="media-caption">Reservatórios rebaixados revelam o impacto combinado de estiagens prolongadas e alta demanda urbana.</div>
    </div>
  </div>

  <div id="videos" class="video-grid">
    <div class="video-card">
      <h3>Crise hídrica: o fim do mundo está próximo?</h3>
      <p class="small-note">Explicação em vídeo (Geobrasil) sobre a crise hídrica e seus desafios.</p>
      <div class="video-container">
        <video controls preload="metadata" playsinline aria-label="Crise Hídrica — Geobrasil">
          <source src="videos/crise-hidrica-geobrasil.mp4" type="video/mp4">
          Seu navegador não consegue reproduzir este vídeo.
        </video>
      </div>
      <p class="video-aviso" hidden>Vídeo não encontrado. Coloque o arquivo <em>crise-hidrica-geobrasil.mp4</em> na pasta <em>videos</em>, ao lado do index.html.</p>
    </div>
    <div class="video-card">
      <h3>Curta-metragem: escassez de água</h3>
      <p class="small-note">Uma visão audiovisual sobre a falta de água e seus impactos no cotidiano.</p>
      <div class="video-container">
        <video controls preload="metadata" playsinline aria-label="Curta-metragem Escassez de água">
          <source src="videos/curta-escassez-de-agua.mp4" type="video/mp4">
          Seu navegador não consegue reproduzir este vídeo.
        </video>
      </div>
      <p class="video-aviso" hidden>Vídeo não encontrado. Coloque o arquivo <em>curta-escassez-de-agua.mp4</em> na pasta <em>videos</em>, ao lado do index.html.</p>
    </div>
  </div>
</section>
`
});
