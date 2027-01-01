(function () {
  'use strict';

  const mapContainer = document.getElementById('agno-street-map');
  if (!mapContainer) return;

  const AGNO_CENTER = [16.1161, 119.8028];
  let streetMap = null;

  function initStreetMap() {
    if (streetMap || typeof window.L === 'undefined') return;
    streetMap = window.L.map(mapContainer, { scrollWheelZoom: false }).setView(AGNO_CENTER, 13);
    window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(streetMap);

    const marker = window.L.marker(AGNO_CENTER).addTo(streetMap);
    const pop = document.createElement('div');
    const b = document.createElement('strong');
    b.textContent = 'Municipality of Agno, Pangasinan';
    const d = document.createElement('div');
    d.style.fontSize = '0.8rem';
    d.textContent = 'ZIP 2408 · 16.1161° N, 119.8028° E';
    pop.appendChild(b);
    pop.appendChild(d);
    marker.bindPopup(pop).openPopup();
  }

  window.initAgnoStreetMap = initStreetMap;
  initStreetMap();
})();
