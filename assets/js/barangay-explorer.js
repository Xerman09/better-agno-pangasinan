(function () {
  'use strict';

  const svg = document.getElementById('agno-barangay-svg');
  const selectEl = document.getElementById('barangay-select');
  const detailName = document.getElementById('brgy-detail-name');
  const detailPsgc = document.getElementById('brgy-detail-psgc');
  const detailPop2024 = document.getElementById('brgy-detail-pop2024');
  const detailPop2020 = document.getElementById('brgy-detail-pop2020');
  const detailVoters = document.getElementById('brgy-detail-voters');
  const detailNotes = document.getElementById('brgy-detail-notes');
  const detailDir = document.getElementById('brgy-detail-dir');

  if (!svg) return;

  const SVG_NS = 'http://www.w3.org/2000/svg';
  let barangays = [];
  const polyMap = {};

  function selectBarangay(name) {
    const b = barangays.find((x) => x.name === name) || barangays[0];
    if (!b) return;

    Object.entries(polyMap).forEach(([k, poly]) => {
      poly.classList.toggle('active', k === b.name);
    });

    if (selectEl && selectEl.value !== b.name) selectEl.value = b.name;
    if (detailName) detailName.textContent = 'Barangay ' + b.name;
    if (detailPsgc) detailPsgc.textContent = 'PSGC: ' + b.psgc + ' · ZIP 2408';
    if (detailPop2024) detailPop2024.textContent = b.pop2024.toLocaleString();
    if (detailPop2020) detailPop2020.textContent = b.pop2020.toLocaleString();
    if (detailVoters) detailVoters.textContent = b.voters2025.toLocaleString();
    if (detailNotes) detailNotes.textContent = b.notes;
    if (detailDir) detailDir.href = b.directionsUrl;
  }

  window.selectAgnoBarangay = selectBarangay;

  fetch('/data/agno-barangays-map.json')
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (!data || !Array.isArray(data.barangays)) return;
      barangays = data.barangays;
      svg.setAttribute('viewBox', data.viewBox || '0 0 420 520');
      svg.textContent = '';

      if (selectEl) {
        selectEl.textContent = '';
        barangays.forEach((b) => {
          const opt = document.createElement('option');
          opt.value = b.name;
          opt.textContent = `${b.name} (${b.pop2024.toLocaleString()})`;
          selectEl.appendChild(opt);
        });
        selectEl.addEventListener('change', () => selectBarangay(selectEl.value));
      }

      barangays.forEach((b) => {
        const g = document.createElementNS(SVG_NS, 'g');
        const poly = document.createElementNS(SVG_NS, 'polygon');
        poly.setAttribute('points', b.svgPoints);
        poly.setAttribute('class', 'barangay-poly');
        poly.setAttribute('tabindex', '0');
        poly.setAttribute('role', 'button');
        poly.setAttribute('aria-label', `Barangay ${b.name}, 2024 population ${b.pop2024}`);

        poly.addEventListener('click', () => selectBarangay(b.name));
        poly.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            selectBarangay(b.name);
          }
        });

        const label = document.createElementNS(SVG_NS, 'text');
        label.setAttribute('x', String(b.labelX));
        label.setAttribute('y', String(b.labelY));
        label.setAttribute('class', 'barangay-label');
        label.textContent = b.name.replace('Poblacion ', 'Pob. ');

        g.appendChild(poly);
        g.appendChild(label);
        svg.appendChild(g);
        polyMap[b.name] = poly;
      });

      selectBarangay('Poblacion East');
    })
    .catch(() => {});
})();
