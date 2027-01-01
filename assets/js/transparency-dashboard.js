(function () {
  'use strict';

  // Guardrail G1: Strictly Agno-verified DPWH Pangasinan 1st DEO contracts only
  const DPWH_CONTRACTS = [
    {
      id: '25AG0249SVP',
      title: 'Repair/Rehabilitation/Reconstruction of Don Aurelio Evangelista Memorial Elementary School (School ID: 101139)',
      barangay: 'Brgy. Bangan-Oda, Agno, Pangasinan',
      deo: 'DPWH Pangasinan 1st DEO (Alaminos City)',
      contractor: 'SZCON Builders Inc.',
      status: 'Notice to Proceed: Nov. 9, 2026',
      lat: 16.10831,
      lon: 119.83071
    },
    {
      id: '21AG0004',
      title: 'Asset Preservation – Rehabilitation/Reconstruction of Roads with Slips/Slope Collapse and Landslide – Bani–Agno Road K0345+000 – K0345+935',
      barangay: 'Bani–Agno Road Corridor, Agno, Pangasinan',
      deo: 'DPWH Pangasinan 1st DEO (Alaminos City)',
      contractor: 'Solid Star Builders and Construction Supply',
      status: 'Awarded / Implemented',
      lat: 16.1342,
      lon: 119.8115
    }
  ];

  let dpwhMap = null;
  const markers = {};

  function initDpwhMap() {
    const mapEl = document.getElementById('dpwh-leaflet-map');
    if (!mapEl || typeof window.L === 'undefined') return;
    if (dpwhMap) {
      setTimeout(() => dpwhMap.invalidateSize(), 60);
      return;
    }

    dpwhMap = window.L.map(mapEl, { scrollWheelZoom: false }).setView([16.1161, 119.8028], 12);
    window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(dpwhMap);

    DPWH_CONTRACTS.forEach((c) => {
      const m = window.L.marker([c.lat, c.lon]).addTo(dpwhMap);
      const popup = document.createElement('div');
      const strong = document.createElement('strong');
      strong.textContent = c.id + ' — ' + c.barangay;
      const p1 = document.createElement('p');
      p1.style.margin = '0.35rem 0';
      p1.style.fontSize = '0.82rem';
      p1.textContent = c.title;
      const p2 = document.createElement('p');
      p2.style.margin = '0';
      p2.style.fontSize = '0.76rem';
      p2.style.color = '#475569';
      p2.textContent = 'Contractor: ' + c.contractor + ' · ' + c.status;
      popup.appendChild(strong);
      popup.appendChild(p1);
      popup.appendChild(p2);
      m.bindPopup(popup);
      markers[c.id] = m;
    });
  }

  function renderDpwhList() {
    const listEl = document.getElementById('dpwh-contract-list');
    if (!listEl) return;
    listEl.textContent = '';

    DPWH_CONTRACTS.forEach((c, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dpwh-card' + (idx === 0 ? ' active' : '');

      const idSpan = document.createElement('span');
      idSpan.className = 'dpwh-id';
      idSpan.textContent = c.id;

      const titleEl = document.createElement('div');
      titleEl.style.fontWeight = '700';
      titleEl.style.fontSize = '0.9rem';
      titleEl.style.marginTop = '0.45rem';
      titleEl.textContent = c.title;

      const metaEl = document.createElement('div');
      metaEl.style.fontSize = '0.78rem';
      metaEl.style.color = '#475569';
      metaEl.style.marginTop = '0.35rem';
      metaEl.textContent = `${c.barangay} · ${c.contractor} · ${c.status}`;

      btn.appendChild(idSpan);
      btn.appendChild(titleEl);
      btn.appendChild(metaEl);

      btn.addEventListener('click', () => {
        listEl.querySelectorAll('.dpwh-card').forEach((el) => el.classList.remove('active'));
        btn.classList.add('active');
        initDpwhMap();
        if (dpwhMap && markers[c.id]) {
          dpwhMap.setView([c.lat, c.lon], 14, { animate: true });
          markers[c.id].openPopup();
        }
      });

      listEl.appendChild(btn);
    });
  }

  const tabs = document.querySelectorAll('[data-transparency-tab]');
  const panels = document.querySelectorAll('[data-transparency-panel]');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-transparency-tab');
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      panels.forEach((p) => {
        const match = p.getAttribute('data-transparency-panel') === target;
        p.hidden = !match;
      });
      if (target === 'dpwh') {
        initDpwhMap();
      }
    });
  });

  renderDpwhList();
})();
