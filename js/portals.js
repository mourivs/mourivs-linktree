(() => {
  // ── Cursor customizado ──────────────────────────────────────────
  const cursor      = document.getElementById('cursor');
  const cursorRing  = cursor.querySelector('.cursor__ring');
  const cursorDot   = cursor.querySelector('.cursor__dot');

  let cursorLabel;
  {
    const el = document.createElement('div');
    el.id = 'cursor-label';
    document.body.appendChild(el);
    cursorLabel = el;
  }

  let cx = 0, cy = 0;
  let tx = 0, ty = 0;

  window.addEventListener('mousemove', e => {
    tx = e.clientX;
    ty = e.clientY;
    cursorDot.style.transform  = `translate(${tx}px, ${ty}px) translate(-50%, -50%)`;
    cursorLabel.style.left = tx + 'px';
    cursorLabel.style.top  = (ty - 40) + 'px';
  }, { passive: true });

  // anel segue com lerp (sensação fluida)
  function animateCursor() {
    cx += (tx - cx) * 0.14;
    cy += (ty - cy) * 0.14;
    cursorRing.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // ── Portais ─────────────────────────────────────────────────────
  const portals = document.querySelectorAll('.portal');

  const LINKS = {
    instagram: 'https://www.instagram.com/mourivs.mp4/',
    youtube:   'https://www.youtube.com/@mourivs',
    tiktok:    'https://www.tiktok.com/@gbmvs',
  };

  const TILT = { max: 10, perspective: 900 };

  portals.forEach(portal => {
    const face   = portal.querySelector('.portal__face');
    const glow   = portal.querySelector('.portal__glow');
    const target = portal.dataset.portal;
    const label  = portal.dataset.cursor;

    // ── IntersectionObserver: animação de entrada ──
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          portal.classList.add('portal--visible');
          io.unobserve(portal);
        }
      });
    }, { threshold: 0.15 });
    io.observe(portal);

    // ── 3D tilt ──
    portal.addEventListener('mousemove', e => {
      const rect = portal.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;  // -0.5 → 0.5
      const y = (e.clientY - rect.top)  / rect.height - 0.5;

      const rotX = -y * TILT.max;
      const rotY =  x * TILT.max;

      portal.style.transform = `
        perspective(${TILT.perspective}px)
        rotateX(${rotX}deg)
        rotateY(${rotY}deg)
        translateZ(4px)
      `;

      // glow segue cursor dentro do card
      const gx = ((e.clientX - rect.left) / rect.width)  * 100;
      const gy = ((e.clientY - rect.top)  / rect.height) * 100;
      glow.style.setProperty('--glow-x', gx + '%');
      glow.style.setProperty('--glow-y', gy + '%');
    }, { passive: true });

    portal.addEventListener('mouseleave', () => {
      portal.style.transform = '';
    });

    // ── Cursor contextual ──
    portal.addEventListener('mouseenter', () => {
      document.body.classList.add('cursor--hovering');
      if (label) {
        cursorLabel.textContent = label;
        cursorLabel.classList.add('cursor-label--visible');
      }
    });

    portal.addEventListener('mouseleave', () => {
      document.body.classList.remove('cursor--hovering');
      cursorLabel.classList.remove('cursor-label--visible');
    });

    // ── Navegação ──
    function navigate() {
      const url = LINKS[target];
      if (url) window.open(url, '_blank', 'noopener,noreferrer');
    }

    portal.addEventListener('click', navigate);
    portal.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        navigate();
      }
    });
  });

  // ── IntersectionObserver: seção hire ────────────────────────────
  const hireSection = document.getElementById('hire');
  if (hireSection) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          hireSection.classList.add('hire--visible');
          io.unobserve(hireSection);
        }
      });
    }, { threshold: 0.2 });
    io.observe(hireSection);
  }
})();
