(() => {
  const btn       = document.getElementById('hire-btn');
  const inner     = document.querySelector('.hire__inner');
  const envelope  = document.getElementById('hire-envelope');

  // substitua pelo seu número (formato: 5511999999999)
  const WHATSAPP_NUMBER = '5545998248304';
  const WHATSAPP_MSG    = encodeURIComponent('Oi mourivs! Vi seu portfólio e quero conversar sobre um projeto.');

  if (!btn) return;

  btn.addEventListener('click', () => {
    // 1. blur no conteúdo
    inner.classList.add('hire__inner--sending');

    // 2. mostrar envelope
    envelope.style.opacity = '1';
    envelope.classList.add('hire__envelope--active');

    // 3. abrir flap + sair carta (micro-delay 300ms)
    setTimeout(() => {
      envelope.classList.add('hire__envelope--open');
    }, 300);

    // 4. carta voa para a direita + abre WhatsApp
    setTimeout(() => {
      envelope.classList.add('hire__envelope--exit');

      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    }, 1100);

    // 5. reset (caso usuário volte)
    setTimeout(() => {
      envelope.style.opacity  = '';
      envelope.classList.remove('hire__envelope--active', 'hire__envelope--open', 'hire__envelope--exit');
      inner.classList.remove('hire__inner--sending');
    }, 2000);
  });
})();
