(function () {
  'use strict';

  // Passive Web Crypto SHA-256 PoW anti-bot shield (zero intrusive CAPTCHA popup)
  async function runPassiveShield() {
    if (!window.crypto || !window.crypto.subtle) return;
    try {
      const seed = 'betteragno.org:' + new Date().toISOString().slice(0, 10);
      const enc = new TextEncoder();
      for (let nonce = 0; nonce < 4096; nonce++) {
        const hashBuf = await window.crypto.subtle.digest('SHA-256', enc.encode(seed + ':' + nonce));
        const bytes = new Uint8Array(hashBuf);
        if (bytes[0] === 0 && (bytes[1] & 0xf0) === 0) {
          document.documentElement.dataset.civicVerified = '1';
          try {
            sessionStorage.setItem('betteragno_shield', String(nonce));
          } catch (_) {}
          return;
        }
      }
    } catch (_) {}
  }

  runPassiveShield();

  // Register Offline-First Service Worker (betteragno-v1)
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    });
  }

  // Volunteer popup modal controls (#vol-popup-overlay)
  const volOverlay = document.getElementById('vol-popup-overlay');
  const volOpen = document.getElementById('open-vol-popup');
  const volClose = document.getElementById('close-vol-popup');
  if (volOpen && volOverlay) {
    volOpen.addEventListener('click', () => {
      volOverlay.hidden = false;
    });
  }
  if (volClose && volOverlay) {
    volClose.addEventListener('click', () => {
      volOverlay.hidden = true;
    });
  }
  if (volOverlay) {
    volOverlay.addEventListener('click', (e) => {
      if (e.target === volOverlay) volOverlay.hidden = true;
    });
  }
})();
