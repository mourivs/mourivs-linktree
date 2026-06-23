/* ════════════════════════════════════════════
   PARTICLES
   Canvas global, fixo atrás de tudo.
   turbulence > 1 acelera durante a transição.
═════════════════════════════════════════════ */
const Particles = (() => {
  const canvas = document.getElementById('particles-canvas');
  const ctx    = canvas.getContext('2d');

  let W, H, particles;
  let mouse      = { x: -9999, y: -9999 };
  let turbulence = 1;

  const CFG = {
    count:        55,
    speedBase:    0.16,
    radiusMin:    0.5,
    radiusMax:    2.1,
    opacityMin:   0.04,
    opacityMax:   0.2,
    mouseRadius:  120,
    mouseForce:   0.025,
  };

  const rand = (a, b) => a + Math.random() * (b - a);

  function mkParticle() {
    return {
      x:  rand(0, W),
      y:  rand(0, H),
      r:  rand(CFG.radiusMin, CFG.radiusMax),
      vx: rand(-CFG.speedBase, CFG.speedBase),
      vy: rand(-CFG.speedBase, -0.04),
      o:  rand(CFG.opacityMin, CFG.opacityMax),
    };
  }

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    for (const p of particles) {
      // repulsão suave do mouse
      const dx   = p.x - mouse.x;
      const dy   = p.y - mouse.y;
      const dist = Math.hypot(dx, dy);
      if (dist < CFG.mouseRadius && dist > 0) {
        const f = (1 - dist / CFG.mouseRadius) * CFG.mouseForce;
        p.vx += dx * f;
        p.vy += dy * f;
      }

      // cap de velocidade (ampliado pelo turbulence durante a transição)
      const speed = Math.hypot(p.vx, p.vy);
      const cap   = CFG.speedBase * 2 * turbulence;
      if (speed > cap) { p.vx *= 0.95; p.vy *= 0.95; }

      p.x += p.vx * turbulence;
      p.y += p.vy * turbulence;

      // wrap
      if (p.x < -p.r)    p.x = W + p.r;
      if (p.x > W + p.r) p.x = -p.r;
      if (p.y < -p.r)    p.y = H + p.r;
      if (p.y > H + p.r) p.y = -p.r;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(245,245,245,${p.o})`;
      ctx.fill();
    }

    requestAnimationFrame(draw);
  }

  resize();
  particles = Array.from({ length: CFG.count }, mkParticle);
  draw();

  window.addEventListener('resize',     resize,                        { passive: true });
  window.addEventListener('mousemove',  e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
  window.addEventListener('mouseleave', () => { mouse.x = -9999; mouse.y = -9999; });

  return {
    // acelera temporariamente as partículas (usado na transição de entrada)
    burst(factor = 2.5, ms = 800) {
      turbulence = factor;
      setTimeout(() => { turbulence = 1; }, ms);
    },
  };
})();

/* ════════════════════════════════════════════
   SCRAMBLE TEXT
═════════════════════════════════════════════ */
const Scramble = (() => {
  const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@._';

  function run(el, onDone) {
    if (!el) return;
    const original = el.dataset.text || el.textContent.trim();
    const len      = original.length;
    let   frame    = 0;

    (function tick() {
      const resolved = Math.floor(frame / 6);
      let   html     = '';

      for (let i = 0; i < len; i++) {
        if (i < resolved) {
          html += original[i];
        } else {
          html += `<span class="scramble-random">${CHARS[Math.floor(Math.random() * CHARS.length)]}</span>`;
        }
      }

      el.innerHTML = html;
      frame++;

      if (resolved < len) setTimeout(tick, 40);
      else {
        el.textContent = original;
        if (onDone) onDone();
      }
    })();
  }

  return { run };
})();

/* ════════════════════════════════════════════
   CURSOR CUSTOMIZADO
   Anel que segue o mouse com lerp.
   Ao hover nos portais: expande + exibe texto.
═════════════════════════════════════════════ */
const Cursor = (() => {
  const el    = document.getElementById('cursor');
  if (!el) return { setHover() {}, clearHover() {} };

  const ring  = el.querySelector('.cursor__ring');
  const label = el.querySelector('.cursor__label');

  let cx = 0, cy = 0, tx = 0, ty = 0, init = false;

  // apenas registra o alvo — mover só o ring, não o el container
  window.addEventListener('mousemove', e => {
    tx = e.clientX;
    ty = e.clientY;
    if (!init) { cx = tx; cy = ty; init = true; }
  }, { passive: true });

  // anel segue com lerp; translate relativo à origem (0,0) do fixed container
  ;(function loop() {
    cx += (tx - cx) * 0.12;
    cy += (ty - cy) * 0.12;
    ring.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  })();

  function setHover(text) {
    document.body.classList.add('cursor-hover');
    label.textContent = text || '';
  }

  function clearHover() {
    document.body.classList.remove('cursor-hover');
    label.textContent = '';
  }

  return { setHover, clearHover };
})();

/* ════════════════════════════════════════════
   PRELOADER → ENTRADA
═════════════════════════════════════════════ */
;(() => {
  const preloader = document.getElementById('preloader');
  const nameEl    = document.querySelector('.entrance__name');
  const taglineEl = document.querySelector('.entrance__tagline');
  const btnEl     = document.querySelector('.entrance__btn');

  setTimeout(() => {
    preloader.classList.add('done');
    // Destrava scroll — agora o usuário pode rolar imediatamente
    document.body.classList.remove('body--locked');

    // double rAF garante que a transição CSS capture o estado inicial
    requestAnimationFrame(() => requestAnimationFrame(() => {
      nameEl.classList.add('visible');
      taglineEl.classList.add('visible');
      btnEl.classList.add('visible');
      Scramble.run(document.getElementById('scramble-title'), () => {
        document.getElementById('scroll-indicator')?.classList.add('visible');
        setTimeout(() => {
          document.getElementById('credentials-line')?.classList.add('visible');
        }, 400);
      });
    }));
  }, 1000);
})();

/* ════════════════════════════════════════════
   VIDEO FALLBACK
   Se o vídeo não iniciar em 3s, exibe gradiente CSS.
═════════════════════════════════════════════ */
;(() => {
  const video    = document.getElementById('entrance-video');
  const fallback = document.querySelector('.entrance__fallback');
  if (!video || !fallback) return;

  function showFallback() {
    video.style.display    = 'none';
    fallback.style.display = 'block';
  }

  video.addEventListener('error', showFallback, { once: true });

  const timer = setTimeout(() => {
    if (video.readyState < 2) showFallback();
  }, 3000);

  video.addEventListener('playing', () => clearTimeout(timer), { once: true });
})();

/* ════════════════════════════════════════════
   BOTÃO ENTRAR — smooth scroll + burst
═════════════════════════════════════════════ */
;(() => {
  const btn     = document.getElementById('enter-btn');
  const portals = document.getElementById('portals');
  if (!btn || !portals) return;

  btn.addEventListener('click', () => {
    Particles.burst(2.5, 900);
    portals.scrollIntoView({ behavior: 'smooth' });
  });
})();

/* ════════════════════════════════════════════
   SCROLL REVEAL — IntersectionObserver nos cards
═════════════════════════════════════════════ */
;(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll('.portal').forEach(card => observer.observe(card));
})();

/* ════════════════════════════════════════════
   SCROLL — fade do vídeo + parallax + indicador
   O video-wrap é fixed (z=1): aparece atrás de
   tudo e desaparece gradualmente enquanto o
   usuário rola em direção aos portais.
═════════════════════════════════════════════ */
;(() => {
  const scrollIndicator  = document.getElementById('scroll-indicator');
  const credentialsLine  = document.getElementById('credentials-line');
  const videoEl          = document.getElementById('entrance-video');
  const videoWrap        = document.querySelector('.entrance__video-wrap');
  let   indicatorHidden  = false;
  let   rafPending       = false;

  function onScroll() {
    if (rafPending) return;
    rafPending = true;

    requestAnimationFrame(() => {
      rafPending = false;
      const scrollY = window.scrollY;
      const vH      = window.innerHeight;

      // Indicador e credenciais somem ao primeiro movimento de scroll
      if (!indicatorHidden && scrollY > 20) {
        indicatorHidden = true;
        scrollIndicator?.classList.remove('visible');
        credentialsLine?.classList.remove('visible');
      }

      // Fade do vídeo: opacity 1→0 ao longo de 80% do viewport height
      if (videoWrap) {
        const t = Math.min(scrollY / (vH * 0.8), 1);
        videoWrap.style.opacity = (1 - t).toFixed(3);
      }

      // Parallax: vídeo sobe suavemente (movimento mais lento que o scroll)
      if (videoEl && videoEl.style.display !== 'none') {
        videoEl.style.transform = `translateY(${(-scrollY * 0.12).toFixed(1)}px)`;
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
})();

/* ════════════════════════════════════════════
   3D TILT — apenas em dispositivos com hover real
═════════════════════════════════════════════ */
;(() => {
  // sem tilt em touch
  if (!window.matchMedia('(hover: hover)').matches) return;

  const MAX_TILT   = 8;    // graus
  const PERSPECTIVE = 1000; // px

  document.querySelectorAll('.portal').forEach(portal => {
    const cursorText = portal.dataset.cursorText;

    portal.addEventListener('mousemove', e => {
      const rect = portal.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5; // -0.5 → 0.5
      const y = (e.clientY - rect.top)  / rect.height - 0.5;

      portal.style.transform = [
        `perspective(${PERSPECTIVE}px)`,
        `rotateX(${(-y * MAX_TILT).toFixed(2)}deg)`,
        `rotateY(${( x * MAX_TILT).toFixed(2)}deg)`,
      ].join(' ');
    }, { passive: true });

    portal.addEventListener('mouseleave', () => {
      portal.style.transform = '';
    });

    portal.addEventListener('mouseenter', () => {
      if (cursorText) Cursor.setHover(cursorText);
    });

    portal.addEventListener('mouseleave', () => {
      Cursor.clearHover();
    });
  });
})();

/* ════════════════════════════════════════════
   CARROSSEL (card PORTFÓLIO)
   Auto-avança a cada 3s.
   Suporte a dots + swipe touch.
═════════════════════════════════════════════ */
;(() => {
  const track = document.querySelector('.carousel__track');
  const dots  = [...document.querySelectorAll('.carousel__dot')];
  if (!track || !dots.length) return;

  const total = dots.length;
  let current = 0;
  let timer;

  function goTo(idx) {
    current = ((idx % total) + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('carousel__dot--active', i === current));
  }

  function startAuto() {
    timer = setInterval(() => goTo(current + 1), 3000);
  }

  function resetAuto() {
    clearInterval(timer);
    startAuto();
  }

  // dots clicáveis
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { goTo(i); resetAuto(); });
  });

  // swipe touch
  let touchStart = 0;
  track.addEventListener('touchstart', e => {
    touchStart = e.touches[0].clientX;
  }, { passive: true });

  track.addEventListener('touchend', e => {
    const diff = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      goTo(current + (diff > 0 ? 1 : -1));
      resetAuto();
    }
  }, { passive: true });

  goTo(0);
  startAuto();
})();

/* ════════════════════════════════════════════
   FIREFLY OVERLAY — produto antes do Hotmart
   Intercepta cliques no card Firefly e mostra
   overlay de produto; o CTA interno vai ao Hotmart.
═════════════════════════════════════════════ */
;(() => {
  const ffPortal  = document.querySelector('.portal--firefly');
  const overlay   = document.getElementById('firefly-overlay');
  const backBtn   = document.getElementById('ff-back');
  const flash     = document.getElementById('pf-flash');
  const entrance  = document.getElementById('entrance');
  const portals   = document.getElementById('portals');

  if (!ffPortal || !overlay) return;

  let isOpen = false;

  function doFlash() {
    if (!flash) return;
    flash.style.transition = 'none';
    flash.style.opacity    = '1';
    flash.getBoundingClientRect();
    flash.style.transition = 'opacity 200ms ease';
    flash.style.opacity    = '0';
  }

  function open() {
    if (isOpen) return;
    isOpen = true;
    if (typeof Particles !== 'undefined') Particles.burst(2.0, 400);
    entrance?.classList.add('pf-exit');
    portals?.classList.add('pf-exit');
    document.body.style.overflow = 'hidden';
    setTimeout(doFlash, 80);
    setTimeout(() => overlay.classList.add('ff-visible'), 200);
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    overlay.classList.remove('ff-visible');
    setTimeout(() => {
      entrance?.classList.remove('pf-exit');
      portals?.classList.remove('pf-exit');
      document.body.style.overflow = '';
    }, 400);
  }

  ffPortal.addEventListener('click', e => {
    e.preventDefault();
    window.open('https://gabrielpvpmoura.hotmart.host/master-prompting', '_blank', 'noopener,noreferrer');
  });
  ffPortal.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      window.open('https://gabrielpvpmoura.hotmart.host/master-prompting', '_blank', 'noopener,noreferrer');
    }
  });

  backBtn?.addEventListener('click', close);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isOpen) close();
  });
})();

/* ════════════════════════════════════════════
   CONTRATAR — animação de carta + WhatsApp
   Fluxo:
   1. Click no card ou no botão → fade leve
   2. Envelope aparece → flap abre → bilhete sobe
   3. WhatsApp abre com mensagem
   4. Reset após saída
═════════════════════════════════════════════ */
;(() => {
  const hirePortal  = document.getElementById('hire-portal');
  const sendBtn     = document.getElementById('hire-send-btn');
  const envScreen   = document.getElementById('hire-envelope-screen');
  const envWrap     = document.getElementById('henv-wrap');
  const envBody     = document.getElementById('henv-body');
  const envLetter   = document.getElementById('henv-letter');
  const envMsg      = document.getElementById('henv-msg');

  const WHATSAPP_URL = `https://wa.me/5545998248304?text=${encodeURIComponent('Olá Gabriel! Vi seu site mourivs.mp4 e quero conversar sobre um projeto.')}`;

  if (!hirePortal) return;

  let busy = false;

  function runEnvelope() {
    if (busy) return;
    busy = true;

    envScreen.classList.add('env-active');

    setTimeout(() => {
      envBody.classList.add('open');
      envLetter?.classList.add('open');
      envMsg.classList.add('visible');
    }, 350);

    setTimeout(() => {
      envWrap.classList.add('exit');
    }, 1300);

    setTimeout(() => {
      window.open(WHATSAPP_URL, '_blank', 'noopener,noreferrer');
    }, 1600);

    setTimeout(() => {
      envScreen.classList.remove('env-active');
      setTimeout(() => {
        envBody.classList.remove('open');
        envLetter?.classList.remove('open');
        envWrap.classList.remove('exit');
        envMsg.classList.remove('visible');
        busy = false;
      }, 400);
    }, 2400);
  }

  sendBtn?.addEventListener('click', e => {
    e.stopPropagation();
    runEnvelope();
  });

  hirePortal.addEventListener('click', runEnvelope);
  hirePortal.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); runEnvelope(); }
  });
})();
