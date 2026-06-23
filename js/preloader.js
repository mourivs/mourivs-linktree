(() => {
  const preloader   = document.getElementById('preloader');
  const mainContent = document.getElementById('main-content');
  const entrance    = document.getElementById('entrance');

  const PRELOAD_MS = 1000;

  function reveal() {
    preloader.classList.add('preloader--done');
    mainContent.classList.remove('main--hidden');

    // pequeno delay para o CSS de transição do entrance entrar em cena
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        entrance.classList.add('entrance--visible');
        triggerScramble();
      });
    });
  }

  function triggerScramble() {
    if (typeof ScrambleText !== 'undefined') {
      ScrambleText.run('#scramble-title');
    }
  }

  setTimeout(reveal, PRELOAD_MS);
})();
