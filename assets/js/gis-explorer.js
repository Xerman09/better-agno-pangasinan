(function () {
  'use strict';

  const mapEl = document.getElementById('gis-leaflet-map');
  const filterBar = document.getElementById('gis-filter-bar');
  const countEl = document.getElementById('gis-poi-count');
  if (!mapEl) return;

  const CAT_COLORS = {
    'Municipal Gov': '#0032a0',
    'Barangay': '#0f766e',
    'Health / Clinic': '#dc2626',
    'Schools': '#d97706',
    'Landmarks': '#7c3aed'
  };

  fetch('/data/agno-gis.json')
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (!data || !Array.isArray(data.pois) || typeof window.L === 'undefined') return;

      const map = window.L.map(mapEl, { scrollWheelZoom: false }).setView(data.center || [16.1161, 119.8028], 12);
      window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 18,
        attribution: '&copy; OpenStreetMap contributors'
      }).addTo(map);

      if (Array.isArray(data.boundary) && data.boundary.length > 2) {
        window.L.polygon(data.boundary, {
          color: '#0032a0',
          weight: 2,
          fillColor: '#0032a0',
          fillOpacity: 0.06,
          dashArray: '5 4'
        }).addTo(map);
      }

      const layerGroup = window.L.layerGroup().addTo(map);

      function renderMarkers(category) {
        layerGroup.clearLayers();
        const filtered =
          category === 'All' ? data.pois : data.pois.filter((p) => p.category === category);

        if (countEl) {
          countEl.textContent = `Showing ${filtered.length} of ${data.pois.length} verified POIs`;
        }

        filtered.forEach((p) => {
          const color = CAT_COLORS[p.category] || '#0032a0';
          const marker = window.L.circleMarker([p.lat, p.lon], {
            radius: 7,
            color: '#ffffff',
            weight: 2,
            fillColor: color,
            fillOpacity: 0.92
          }).addTo(layerGroup);

          const pop = document.createElement('div');
          const title = document.createElement('strong');
          title.textContent = p.name;
          const cat = document.createElement('div');
          cat.style.fontSize = '0.74rem';
          cat.style.fontWeight = '700';
          cat.style.color = color;
          cat.style.marginTop = '0.2rem';
          cat.textContent = `${p.category} · ${p.barangay}`;
          const addr = document.createElement('div');
          addr.style.fontSize = '0.78rem';
          addr.style.color = '#475569';
          addr.style.marginTop = '0.2rem';
          addr.textContent = p.address;

          pop.appendChild(title);
          pop.appendChild(cat);
          pop.appendChild(addr);
          marker.bindPopup(pop);
        });
      }

      if (filterBar) {
        const categories = ['All', 'Municipal Gov', 'Barangay', 'Health / Clinic', 'Schools', 'Landmarks'];
        filterBar.textContent = '';
        categories.forEach((cat, idx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'filter-pill' + (idx === 0 ? ' active' : '');
          btn.textContent = cat;
          btn.addEventListener('click', () => {
            filterBar.querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            renderMarkers(cat);
          });
          filterBar.appendChild(btn);
        });
      }

      renderMarkers('All');
    })
    .catch(() => {});
})();
