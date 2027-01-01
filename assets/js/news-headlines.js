(function () {
  'use strict';

  const grid = document.getElementById('agno-news-grid');
  if (!grid) return;

  fetch('/data/news-headlines.json')
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      const list = data && Array.isArray(data.headlines) ? data.headlines : [];
      grid.textContent = '';

      if (list.length === 0) {
        const empty = document.createElement('p');
        empty.style.color = '#475569';
        empty.textContent = 'No recent news headlines synced yet. Check the official eLGU Agno portal for live announcements.';
        grid.appendChild(empty);
        return;
      }

      list.slice(0, 6).forEach((item) => {
        const card = document.createElement('article');
        card.className = 'card';
        card.style.display = 'flex';
        card.style.flexDirection = 'column';
        card.style.gap = '0.5rem';

        const meta = document.createElement('div');
        meta.style.fontSize = '0.76rem';
        meta.style.fontWeight = '700';
        meta.style.color = '#0032a0';
        meta.textContent = [item.source, item.date].filter(Boolean).join(' · ');

        const h3 = document.createElement('h3');
        h3.style.margin = '0';
        h3.style.fontSize = '0.98rem';
        h3.style.lineHeight = '1.35';
        h3.style.flex = '1';

        const a = document.createElement('a');
        a.href = /^https?:\/\//i.test(String(item.url || '')) ? item.url : '#';
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = String(item.title || '');
        a.style.color = 'inherit';

        h3.appendChild(a);
        card.appendChild(meta);
        card.appendChild(h3);
        grid.appendChild(card);
      });
    })
    .catch(() => {});
})();
