(function () {
  'use strict';

  let scale = 100;
  const html = document.documentElement;

  function applyScale(next) {
    scale = Math.max(85, Math.min(125, next));
    html.style.fontSize = scale + '%';
    try {
      localStorage.setItem('betteragno_font_scale', String(scale));
    } catch (_) {}
  }

  const btnDec = document.getElementById('a11y-font-dec');
  const btnReset = document.getElementById('a11y-font-reset');
  const btnInc = document.getElementById('a11y-font-inc');
  const btnContrast = document.getElementById('a11y-contrast');

  if (btnDec) btnDec.addEventListener('click', () => applyScale(scale - 10));
  if (btnReset) btnReset.addEventListener('click', () => applyScale(100));
  if (btnInc) btnInc.addEventListener('click', () => applyScale(scale + 10));
  if (btnContrast) {
    btnContrast.addEventListener('click', () => {
      const active = document.body.classList.toggle('high-contrast');
      btnContrast.setAttribute('aria-pressed', String(active));
      try {
        localStorage.setItem('betteragno_contrast', active ? '1' : '0');
      } catch (_) {}
    });
  }

  try {
    const savedScale = Number(localStorage.getItem('betteragno_font_scale'));
    if (savedScale >= 85 && savedScale <= 125) applyScale(savedScale);
    if (localStorage.getItem('betteragno_contrast') === '1') {
      document.body.classList.add('high-contrast');
      if (btnContrast) btnContrast.setAttribute('aria-pressed', 'true');
    }
  } catch (_) {}
})();
