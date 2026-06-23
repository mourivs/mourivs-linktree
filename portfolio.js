/* ════════════════════════════════════════════
   PORTFOLIO_DATA
   Tipos detectados pelo src:
   • Imagem  : .jpg .png .webp .gif
   • Vídeo   : .mp4
   • Embed   : youtube.com / youtu.be / vimeo.com
   PROJETOS usa formato próprio: { title, icon, repo, desc, images }
═════════════════════════════════════════════ */
const PORTFOLIO_DATA = {
  'edicao': [
    { src: 'https://www.youtube.com/embed/aoY4Uwr0D3Y', title: 'Garten of Banban' },
    { src: 'https://www.youtube.com/embed/0DKFQ_YlJ3Y', title: 'FNAF — Secret of the Mimic' },
    { src: 'https://www.youtube.com/embed/47SRBveR8b8', title: 'The Black Truth Just Keep Growing Deeper' },
    { src: 'assets/video/canencavideoai.mp4',    title: 'Caneça Video AI' },
    { src: 'assets/video/reidecopasvideoai.mp4', title: 'Rei de Copas Video AI' },
    { src: 'assets/video/pokeervideoia.mp4',     title: 'Poker Video AI' },
    { src: 'assets/video/video.mp4',             title: 'Motion AI' },
    { src: 'assets/video/entrada.mp4', title: 'Firefly — Cassino Premium' },
  ],
  'design': [
    { src: 'assets/images/Hossy.jpg',                          title: 'Hossy' },
    { src: 'assets/images/folder%20design.jpg',                title: 'Folder Design' },
    { src: 'assets/images/VENTRUS%20CAPA%20INFOPRODUTO.png',   title: 'Ventrus Infoproduto' },
    { src: 'assets/images/STORY%20INSTAGRAM.png',              title: 'Story Instagram' },
    { src: 'assets/images/1.jpg',                              title: 'Design 01' },
    { src: 'assets/images/2.jpg',                              title: 'Design 02' },
  ],
  'projetos': [
    {
      title:  'Zastek — Painel',
      label:  'Zastek',
      glyph:  '▣',
      number: '01',
      image:  'assets/images/Zastek-Contorl-Painel.png',
      desc:   'Painel administrativo completo para gestão de operações da Zastek. Interface com métricas em tempo real, controle de usuários e relatórios analíticos para suporte a decisões estratégicas.',
      tags:   ['Dashboard', 'SaaS', 'UI/UX'],
    },
    {
      title:  'Landing Médico',
      label:  'Médico',
      glyph:  '✦',
      number: '02',
      image:  'assets/images/landing-page-medico.png',
      desc:   'Landing page de alta conversão para clínicas e consultórios. Design focado em captação de pacientes, agendamento integrado e elementos de prova social estratégicos.',
      tags:   ['Conversão', 'Saúde', 'Lead Gen'],
    },
    {
      title:  'FavSite',
      label:  'FavSite',
      glyph:  '◉',
      number: '03',
      image:  'assets/images/favsite.png',
      desc:   'Site pessoal e portfólio com design premium para apresentação de marca, serviços e cases. Otimizado para SEO e conversão com experiência impecável em qualquer dispositivo.',
      tags:   ['Portfólio', 'SEO', 'Branding'],
    },
    {
      title:  'FavSol — Solana',
      label:  'FavSol',
      glyph:  '◎',
      number: '04',
      image:  'assets/images/favsol.png',
      desc:   'Landing page para projeto no ecossistema Solana com foco em comunidade Web3. Design futurístico alinhado com identidade crypto para maximizar engajamento e conversões.',
      tags:   ['Web3', 'Solana', 'Crypto'],
    },
  ],
};

/* ════════════════════════════════════════════
   PORTFOLIO OVERLAY
═════════════════════════════════════════════ */
const PortfolioOverlay = (() => {

  /* ── Referências de DOM ── */
  const overlay   = document.getElementById('portfolio-overlay');
  const flash     = document.getElementById('pf-flash');
  const grid      = document.getElementById('pf-grid');
  const backBtn   = document.getElementById('pf-back');
  const catLabel  = document.getElementById('pf-category-label');
  const lightbox  = document.getElementById('pf-lightbox');
  const lbClose   = document.getElementById('pf-lightbox-close');
  const lbMedia   = document.getElementById('pf-lightbox-media');
  const entrance  = document.getElementById('entrance');
  const portals   = document.getElementById('portals');

  const NAMES = {
    'edicao':   'EDIÇÃO',
    'design':   'DESIGN',
    'projetos': 'PROJETOS',
  };

  const TAGS = {
    'edicao':   '[ CUT ]',
    'design':   '[ DSG ]',
    'projetos': null,
  };

  let currentCat = 'edicao';
  let isOpen     = false;

  /* ── Detecta tipo de mídia pelo src ── */
  function mediaType(src) {
    if (!src) return 'placeholder';
    if (/\.(jpg|jpeg|png|webp|gif|svg)$/i.test(src)) return 'image';
    if (/\.mp4$/i.test(src))                          return 'video-file';
    if (/youtube\.com|youtu\.be|vimeo\.com/i.test(src)) return 'video-embed';
    return 'placeholder';
  }

  /* ── Converte URL de YouTube/Vimeo para embed ── */
  function toEmbedUrl(src) {
    return src
      .replace(/(?:https?:\/\/)?(?:www\.)?youtu\.be\/([^?&]+)/i,
               'https://www.youtube.com/embed/$1')
      .replace(/(?:https?:\/\/)?(?:www\.)?youtube\.com\/watch\?v=([^&]+)/i,
               'https://www.youtube.com/embed/$1')
      .replace(/(?:https?:\/\/)?(?:www\.)?vimeo\.com\/(\d+)/i,
               'https://player.vimeo.com/video/$1');
  }

  /* ── Cria um card ── */
  function createCard(item, idx, cat) {
    const type = mediaType(item.src);
    const card = document.createElement('article');
    card.className = `pf-card pf-card--${cat}`;

    if (type === 'placeholder') {
      card.classList.add('pf-card--placeholder');
      card.setAttribute('aria-hidden', 'true');
      card.innerHTML = `<p class="pf-placeholder-text">[ PROJETO ${idx + 1}<br>— adicione src aqui ]</p>`;
      return card;
    }

    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', item.title || `Projeto ${idx + 1}`);

    /* Tag textual */
    const tagText = TAGS[cat];
    if (tagText) {
      const tag = document.createElement('span');
      tag.className = 'pf-tag';
      tag.textContent = tagText;
      tag.setAttribute('aria-hidden', 'true');
      card.appendChild(tag);
    }

    /* Código no canto para PROJETOS */
    if (cat === 'projetos') {
      const corner = document.createElement('span');
      corner.className = 'pf-code-corner';
      corner.textContent = '< >';
      corner.setAttribute('aria-hidden', 'true');
      card.appendChild(corner);
    }

    /* Mídia */
    if (type === 'image') {
      const img = document.createElement('img');
      img.src     = item.src;
      img.alt     = item.title || '';
      img.loading = 'eager';
      card.appendChild(img);

    } else if (type === 'video-file') {
      const vid = document.createElement('video');
      vid.src       = item.src;
      vid.autoplay  = true;
      vid.muted     = true;
      vid.loop      = true;
      vid.playsInline = true;
      if (item.poster) vid.poster = item.poster;
      card.appendChild(vid);

    } else if (type === 'video-embed') {
      const ifr = document.createElement('iframe');
      ifr.src   = toEmbedUrl(item.src);
      ifr.title = item.title || `Projeto ${idx + 1}`;
      ifr.setAttribute('allow', 'autoplay; encrypted-media');
      card.appendChild(ifr);
    }

    /* Click → lightbox */
    function openIt() { openLightbox(item, type); }
    card.addEventListener('click', openIt);
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openIt(); }
    });

    return card;
  }

  /* ── Renderiza grid ── */
  function renderGrid(cat, animated = true) {
    const items = PORTFOLIO_DATA[cat] || [];

    const build = () => {
      grid.innerHTML = '';
      if (cat === 'projetos') {
        grid.className = 'pf-grid pj-wrapper';
        buildProjetos();
      } else {
        grid.className = `pf-grid pf-grid--${cat}`;
        items.forEach((item, i) => grid.appendChild(createCard(item, i, cat)));
        if (window.matchMedia('(hover: hover)').matches) setupTilt();
      }
    };

    if (animated) {
      grid.classList.add('pf-grid--fading');
      setTimeout(() => {
        build();
        requestAnimationFrame(() =>
          requestAnimationFrame(() => grid.classList.remove('pf-grid--fading'))
        );
      }, 260);
    } else {
      build();
    }
  }

  /* ── Constrói ícones de PROJETOS ── */
  function buildProjetos() {
    const data = PORTFOLIO_DATA['projetos'] || [];

    const row = document.createElement('div');
    row.className = 'pj-icons-row';

    data.forEach(proj => {
      const card = document.createElement('article');
      card.className = 'pj-card';
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-label', proj.title);

      const iconWrap = document.createElement('div');
      iconWrap.className = 'pj-icon-inner';
      const glyph = document.createElement('span');
      glyph.className = 'pj-icon-glyph';
      glyph.textContent = proj.glyph || '◈';
      iconWrap.appendChild(glyph);

      const lbl = document.createElement('span');
      lbl.className = 'pj-icon-label';
      lbl.textContent = proj.label || proj.title;

      card.appendChild(iconWrap);
      card.appendChild(lbl);

      const openFn = () => openDetail(proj, row);
      card.addEventListener('click', openFn);
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openFn(); }
      });

      row.appendChild(card);
    });

    grid.appendChild(row);
  }

  /* ── Transição: ícones → detalhe ── */
  function openDetail(proj, row) {
    row.classList.add('pj-icons-row--exit');
    setTimeout(() => {
      row.style.display = 'none';
      const detail = buildDetail(proj, row);
      grid.appendChild(detail);
      requestAnimationFrame(() => requestAnimationFrame(() => {
        detail.classList.add('pj-detail--visible');
      }));
    }, 300);
  }

  /* ── Monta painel de detalhe 3D ── */
  function buildDetail(proj, row) {
    const detail = document.createElement('div');
    detail.className = 'pj-detail';

    /* Botão voltar */
    const backBtn = document.createElement('button');
    backBtn.className = 'pj-detail-back';
    backBtn.textContent = '← PROJETOS';
    backBtn.addEventListener('click', () => {
      detail.classList.remove('pj-detail--visible');
      setTimeout(() => {
        detail.remove();
        row.style.display = '';
        row.classList.remove('pj-icons-row--exit');
        row.style.opacity = '0';
        row.style.transform = 'translateY(6px)';
        requestAnimationFrame(() => requestAnimationFrame(() => {
          row.style.transition = 'opacity 0.32s ease, transform 0.32s ease';
          row.style.opacity = '1';
          row.style.transform = '';
          setTimeout(() => { row.style.transition = ''; }, 340);
        }));
      }, 300);
    });
    detail.appendChild(backBtn);

    const inner = document.createElement('div');
    inner.className = 'pj-detail-inner';

    /* ── Cena 3D */
    const scene = document.createElement('div');
    scene.className = 'pj-3d-scene';

    const card3d = document.createElement('div');
    card3d.className = 'pj-3d-card';

    const img = document.createElement('img');
    img.src     = proj.image || '';
    img.alt     = proj.title;
    img.loading = 'lazy';
    card3d.appendChild(img);

    const shine = document.createElement('div');
    shine.className = 'pj-3d-shine';
    card3d.appendChild(shine);

    scene.appendChild(card3d);

    if (window.matchMedia('(hover: hover)').matches) {
      scene.addEventListener('mousemove', e => {
        const r = scene.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width  - 0.5;
        const y = (e.clientY - r.top)  / r.height - 0.5;
        card3d.style.transform = `rotateX(${(-y * 18).toFixed(2)}deg) rotateY(${(x * 18).toFixed(2)}deg)`;
        shine.style.background = `radial-gradient(circle at ${((x + .5) * 100).toFixed(1)}% ${((y + .5) * 100).toFixed(1)}%, rgba(255,255,255,0.18) 0%, transparent 65%)`;
      }, { passive: true });

      scene.addEventListener('mouseleave', () => {
        card3d.style.transform = '';
        shine.style.background = '';
      });
    }

    inner.appendChild(scene);

    /* ── Info box */
    const info = document.createElement('div');
    info.className = 'pj-info-box';

    if (proj.number) {
      const num = document.createElement('span');
      num.className = 'pj-info-num';
      num.textContent = proj.number;
      info.appendChild(num);
    }

    const titleEl = document.createElement('h3');
    titleEl.className = 'pj-info-title';
    titleEl.textContent = proj.title;
    info.appendChild(titleEl);

    const descEl = document.createElement('p');
    descEl.className = 'pj-info-desc';
    descEl.textContent = proj.desc || '';
    info.appendChild(descEl);

    if (proj.tags && proj.tags.length) {
      const tagsWrap = document.createElement('div');
      tagsWrap.className = 'pj-info-tags';
      proj.tags.forEach(tag => {
        const t = document.createElement('span');
        t.className = 'pj-info-tag';
        t.textContent = tag;
        tagsWrap.appendChild(t);
      });
      info.appendChild(tagsWrap);
    }

    inner.appendChild(info);
    detail.appendChild(inner);
    return detail;
  }

  /* ── Tilt 3D nos cards ── */
  function setupTilt() {
    const MAX  = window.matchMedia('(max-width: 1024px)').matches ? 2 : 4;
    const PERSP = 900;

    document.querySelectorAll('.pf-card:not(.pf-card--placeholder)').forEach(c => {
      c.addEventListener('mousemove', e => {
        const r = c.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width  - 0.5;
        const y = (e.clientY - r.top)  / r.height - 0.5;
        c.style.transform = [
          `perspective(${PERSP}px)`,
          `rotateX(${(-y * MAX).toFixed(2)}deg)`,
          `rotateY(${( x * MAX).toFixed(2)}deg)`,
        ].join(' ');
      }, { passive: true });

      c.addEventListener('mouseleave', () => { c.style.transform = ''; });
    });
  }

  /* ── Flash branco ── */
  function triggerFlash() {
    flash.style.transition = 'none';
    flash.style.opacity    = '1';
    flash.getBoundingClientRect(); // força reflow
    flash.style.transition = 'opacity 200ms ease';
    flash.style.opacity    = '0';
  }

  /* ── Troca de tab ── */
  function switchTab(cat) {
    if (cat === currentCat) return;
    currentCat = cat;
    document.querySelectorAll('.pf-tab').forEach(t => {
      const active = t.dataset.tab === cat;
      t.classList.toggle('pf-tab--active', active);
      t.setAttribute('aria-selected', active);
    });
    catLabel.textContent = NAMES[cat] || cat.toUpperCase();
    renderGrid(cat, true);
  }

  /* ── Lightbox ── */
  function openLightbox(item, type) {
    lbMedia.innerHTML = '';

    if (type === 'image') {
      const img = document.createElement('img');
      img.src = item.src;
      img.alt = item.title || '';

      if (currentCat === 'design') {
        img.classList.add('lb-colorizing');
        lbMedia.appendChild(img);
        requestAnimationFrame(() => requestAnimationFrame(() => {
          img.classList.add('lb-colorized');
        }));
      } else {
        lbMedia.appendChild(img);
      }

    } else if (type === 'video-file') {
      const vid = document.createElement('video');
      vid.src      = item.src;
      vid.controls = true;
      vid.autoplay = true;
      if (item.poster) vid.poster = item.poster;
      lbMedia.appendChild(vid);

    } else if (type === 'video-embed') {
      const ifr = document.createElement('iframe');
      const base = toEmbedUrl(item.src);
      ifr.src   = base + (base.includes('?') ? '&' : '?') + 'autoplay=1';
      ifr.title = item.title || '';
      ifr.setAttribute('allow', 'autoplay; encrypted-media; fullscreen');
      lbMedia.appendChild(ifr);
    }

    lightbox.classList.add('pf-lightbox--visible');
  }

  function closeLightbox() {
    if (!lightbox.classList.contains('pf-lightbox--visible')) return;
    lightbox.classList.remove('pf-lightbox--visible');
    setTimeout(() => { lbMedia.innerHTML = ''; }, 380);
  }

  /* ── Abre overlay ── */
  function open() {
    if (isOpen || !overlay) return;
    isOpen = true;

    /* Partículas aceleram */
    if (typeof Particles !== 'undefined') Particles.burst(2.0, 400);

    /* Zoom + blur no conteúdo por trás */
    entrance?.classList.add('pf-exit');
    portals?.classList.add('pf-exit');
    document.body.style.overflow = 'hidden';

    /* Flash */
    setTimeout(triggerFlash, 80);

    /* Overlay entra */
    setTimeout(() => {
      renderGrid(currentCat, false);
      overlay.classList.add('pf-visible');
    }, 200);
  }

  /* ── Fecha overlay ── */
  function close() {
    if (!isOpen || !overlay) return;
    isOpen = false;

    closeLightbox();
    overlay.classList.remove('pf-visible');

    setTimeout(() => {
      entrance?.classList.remove('pf-exit');
      portals?.classList.remove('pf-exit');
      document.body.style.overflow = '';
    }, 400);
  }

  /* ── Teclado global ── */
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (lightbox.classList.contains('pf-lightbox--visible')) closeLightbox();
    else if (isOpen) close();
  });

  /* ── Init ── */
  function init() {
    if (!overlay) return;

    /* Trigger: clique no card PORTFÓLIO */
    const trigger = document.querySelector('.portal[aria-label*="Portfólio"]');
    if (trigger) {
      trigger.addEventListener('click', open);
      trigger.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
      });
    }

    /* Botão voltar */
    backBtn?.addEventListener('click', close);

    /* Tabs */
    document.querySelectorAll('.pf-tab').forEach(tab => {
      tab.addEventListener('click', () => switchTab(tab.dataset.tab));
    });

    /* Lightbox — fechar */
    lbClose?.addEventListener('click', closeLightbox);
    lightbox?.addEventListener('click', e => {
      if (e.target === lightbox) closeLightbox();
    });

  }

  init();
  return { open, close };

})();
