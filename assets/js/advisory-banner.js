(function () {
  'use strict';

  const banner = document.getElementById('advisory-banner');
  if (!banner) return;

  fetch('/data/advisories.json', { cache: 'no-store' })
    .then((res) => (res.ok ? res.json() : []))
    .then((items) => {
      if (!Array.isArray(items)) return;
      const active = items.find((item) => item && item.critical === true && item.message);
      if (!active) {
        banner.hidden = true;
        return;
      }

      const wrap = document.createElement('div');
      wrap.className = 'container advisory-inner';

      const badge = document.createElement('span');
      badge.className = 'advisory-badge';
      badge.textContent = active.source ? String(active.source) : 'CRITICAL ADVISORY';

      const msg = document.createElement('span');
      msg.className = 'advisory-text';
      msg.textContent = String(active.message);

      wrap.appendChild(badge);
      wrap.appendChild(msg);

      if (active.url && /^https?:\/\//i.test(String(active.url))) {
        const link = document.createElement('a');
        link.href = String(active.url);
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.className = 'advisory-link';
        link.textContent = 'Official Bulletin';
        wrap.appendChild(link);
      }

      banner.textContent = '';
      banner.appendChild(wrap);
      banner.hidden = false;
    })
    .catch(() => {
      banner.hidden = true;
    });
})();
