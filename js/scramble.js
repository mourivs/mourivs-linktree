const ScrambleText = (() => {
  const CHARS  = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@._';
  const CYCLES_PER_CHAR = 6;
  const FRAME_MS = 40;

  function randomChar() {
    return CHARS[Math.floor(Math.random() * CHARS.length)];
  }

  function run(selector) {
    const el = document.querySelector(selector);
    if (!el) return;

    const original = el.dataset.text || el.textContent.trim();
    const length   = original.length;
    let   frame    = 0;
    let   timer;

    function tick() {
      const resolved = Math.floor(frame / CYCLES_PER_CHAR);
      let output = '';

      for (let i = 0; i < length; i++) {
        if (i < resolved) {
          output += original[i];
        } else {
          output += `<span class="scramble-char--random">${randomChar()}</span>`;
        }
      }

      el.innerHTML = output;
      frame++;

      if (resolved < length) {
        timer = setTimeout(tick, FRAME_MS);
      } else {
        el.textContent = original;
      }
    }

    clearTimeout(timer);
    frame = 0;
    tick();
  }

  return { run };
})();
