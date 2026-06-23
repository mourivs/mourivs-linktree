(() => {
  const canvas = document.getElementById('particles-canvas');
  const ctx    = canvas.getContext('2d');

  const CONFIG = {
    count:       55,
    speedMin:    0.08,
    speedMax:    0.28,
    radiusMin:   0.6,
    radiusMax:   2.2,
    opacityMin:  0.04,
    opacityMax:  0.22,
    color:       '245, 245, 245',
    mouse: {
      radius:    120,
      strength:  0.025,
    },
  };

  let W, H, particles, mouse = { x: -9999, y: -9999 }, raf;

  canvas.style.cssText = `
    position: fixed;
    inset: 0;
    z-index: 0;
    pointer-events: none;
  `;

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function createParticle() {
    return {
      x:  rand(0, W),
      y:  rand(0, H),
      r:  rand(CONFIG.radiusMin, CONFIG.radiusMax),
      vx: rand(-CONFIG.speedMax, CONFIG.speedMax),
      vy: rand(-CONFIG.speedMax, -CONFIG.speedMin),
      o:  rand(CONFIG.opacityMin, CONFIG.opacityMax),
    };
  }

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function init() {
    resize();
    particles = Array.from({ length: CONFIG.count }, createParticle);
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    for (const p of particles) {
      // repulsão suave do cursor
      const dx = p.x - mouse.x;
      const dy = p.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < CONFIG.mouse.radius) {
        const force = (1 - dist / CONFIG.mouse.radius) * CONFIG.mouse.strength;
        p.vx += dx * force;
        p.vy += dy * force;
      }

      // amortecimento (cap de velocidade)
      const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
      if (speed > CONFIG.speedMax * 2) {
        p.vx *= 0.95;
        p.vy *= 0.95;
      }

      p.x += p.vx;
      p.y += p.vy;

      // wrap
      if (p.x < -p.r)  p.x = W + p.r;
      if (p.x > W + p.r) p.x = -p.r;
      if (p.y < -p.r)  p.y = H + p.r;
      if (p.y > H + p.r) p.y = -p.r;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${CONFIG.color}, ${p.o})`;
      ctx.fill();
    }

    raf = requestAnimationFrame(draw);
  }

  window.addEventListener('resize', () => {
    resize();
  }, { passive: true });

  window.addEventListener('mousemove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }, { passive: true });

  window.addEventListener('mouseleave', () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  init();
  draw();
})();
