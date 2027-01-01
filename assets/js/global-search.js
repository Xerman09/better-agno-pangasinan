(function () {
  'use strict';

  const SEARCH_INDEX = [
    // All 17 Official Barangays of Agno, Pangasinan (PSA 2020: 29,947 | PSA 2024: 29,270 | COMELEC 2025: 21,085)
    { title: 'Brgy. Allabon', category: 'Barangay', meta: '2024 Pop: 718 · 2020: 854 · 2025 Voters: 679', href: '#explore-by-barangay', brgy: 'Allabon' },
    { title: 'Brgy. Aloleng', category: 'Barangay', meta: '2024 Pop: 3,200 · 2020: 3,122 · 2025 Voters: 2,071', href: '#explore-by-barangay', brgy: 'Aloleng' },
    { title: 'Brgy. Bangan-Oda', category: 'Barangay', meta: '2024 Pop: 3,660 · 2020: 3,609 · 2025 Voters: 2,416', href: '#explore-by-barangay', brgy: 'Bangan-Oda' },
    { title: 'Brgy. Baruan', category: 'Barangay', meta: '2024 Pop: 1,773 · 2020: 1,806 · 2025 Voters: 1,167', href: '#explore-by-barangay', brgy: 'Baruan' },
    { title: 'Brgy. Boboy', category: 'Barangay', meta: '2024 Pop: 3,662 · 2020: 3,679 · 2025 Voters: 2,358 · Umbrella Rocks', href: '#explore-by-barangay', brgy: 'Boboy' },
    { title: 'Brgy. Cayungnan', category: 'Barangay', meta: '2024 Pop: 1,860 · 2020: 1,969 · 2025 Voters: 1,457', href: '#explore-by-barangay', brgy: 'Cayungnan' },
    { title: 'Brgy. Dangley', category: 'Barangay', meta: '2024 Pop: 577 · 2020: 572 · 2025 Voters: 539', href: '#explore-by-barangay', brgy: 'Dangley' },
    { title: 'Brgy. Gayusan', category: 'Barangay', meta: '2024 Pop: 1,495 · 2020: 1,318 · 2025 Voters: 1,007', href: '#explore-by-barangay', brgy: 'Gayusan' },
    { title: 'Brgy. Macaboboni', category: 'Barangay', meta: '2024 Pop: 2,660 · 2020: 2,664 · 2025 Voters: 2,080 · Abagatanen Beach', href: '#explore-by-barangay', brgy: 'Macaboboni' },
    { title: 'Brgy. Magsaysay', category: 'Barangay', meta: '2024 Pop: 1,302 · 2020: 1,548 · 2025 Voters: 1,011', href: '#explore-by-barangay', brgy: 'Magsaysay' },
    { title: 'Brgy. Namatucan', category: 'Barangay', meta: '2024 Pop: 1,116 · 2020: 1,248 · 2025 Voters: 824 · Dalayap Cave', href: '#explore-by-barangay', brgy: 'Namatucan' },
    { title: 'Brgy. Patar', category: 'Barangay', meta: '2024 Pop: 947 · 2020: 1,064 · 2025 Voters: 758', href: '#explore-by-barangay', brgy: 'Patar' },
    { title: 'Brgy. Poblacion East', category: 'Barangay', meta: '2024 Pop: 1,389 · 2020: 1,531 · 2025 Voters: 1,225 · Municipal Hall & Parish', href: '#explore-by-barangay', brgy: 'Poblacion East' },
    { title: 'Brgy. Poblacion West', category: 'Barangay', meta: '2024 Pop: 1,190 · 2020: 1,214 · 2025 Voters: 958 · Agno NHS', href: '#explore-by-barangay', brgy: 'Poblacion West' },
    { title: 'Brgy. San Juan', category: 'Barangay', meta: '2024 Pop: 1,147 · 2020: 1,192 · 2025 Voters: 863', href: '#explore-by-barangay', brgy: 'San Juan' },
    { title: 'Brgy. Tupa', category: 'Barangay', meta: '2024 Pop: 1,276 · 2020: 1,242 · 2025 Voters: 955', href: '#explore-by-barangay', brgy: 'Tupa' },
    { title: 'Brgy. Viga', category: 'Barangay', meta: '2024 Pop: 1,298 · 2020: 1,315 · 2025 Voters: 717', href: '#explore-by-barangay', brgy: 'Viga' },

    // 2025–2028 Elected Officials
    { title: 'Hon. John N. Celeste', category: 'Official', meta: 'Municipal Mayor (2025–2028, NPC · 10,293 votes)', href: '#leadership' },
    { title: 'Hon. Jonathan G. Doromal', category: 'Official', meta: 'Municipal Vice Mayor (2025–2028, API · 9,174 votes)', href: '#leadership' },
    { title: 'Hon. Jefferlyn "Lyn" P. Dela Concha', category: 'Official', meta: 'Sangguniang Bayan Member (API · 10,475 votes)', href: '#leadership' },
    { title: 'Hon. Jhon Lester "Onyok" N. Navidad', category: 'Official', meta: 'Sangguniang Bayan Member (API · 9,651 votes)', href: '#leadership' },
    { title: 'Hon. Kristine N. Feble', category: 'Official', meta: 'Sangguniang Bayan Member (API · 9,063 votes)', href: '#leadership' },
    { title: 'Hon. Larry P. Sagun', category: 'Official', meta: 'Sangguniang Bayan Member (API · 8,389 votes)', href: '#leadership' },
    { title: 'Hon. Edilberto "Elmer" C. Manalastas', category: 'Official', meta: 'Sangguniang Bayan Member (API · 7,972 votes)', href: '#leadership' },
    { title: 'Hon. Atty. Micah Alvin "Mike" S. Gimelo', category: 'Official', meta: 'Sangguniang Bayan Member (API · 7,964 votes)', href: '#leadership' },
    { title: 'Hon. Lorna N. Nivera', category: 'Official', meta: 'Sangguniang Bayan Member (API · 7,528 votes)', href: '#leadership' },
    { title: 'Hon. Obed N. Sison', category: 'Official', meta: 'Sangguniang Bayan Member (NPC · 6,662 votes)', href: '#leadership' },
    { title: 'Hon. Jose N. Pajeta Jr.', category: 'Official', meta: 'Ex-Officio SB Member · Liga ng mga Barangay (ABC) President', href: '#leadership' },
    { title: 'Hon. Kimberlyn E. Sagana', category: 'Official', meta: 'Ex-Officio SB Member · SK Municipal Federation President', href: '#leadership' },

    // Services & Offices
    { title: 'Civil Registry (Birth, Marriage, Death)', category: 'Service', meta: 'Office of the Municipal Civil Registrar · Municipal Hall, Brgy. Poblacion East', href: '#municipal-services-gateway' },
    { title: 'Business Permits & Licensing (BPLO)', category: 'Service', meta: 'New & renewal Mayor’s Permit · Municipal Hall', href: '#municipal-services-gateway' },
    { title: 'Real Property Tax & Treasury (MTO)', category: 'Service', meta: 'RPT assessment & payment · Municipal Treasurer’s Office', href: '#municipal-services-gateway' },
    { title: 'Agno Rural Health Unit (RHU)', category: 'Health', meta: 'PhilHealth Accredited · Hotline: 0998-546-8409', href: '#hotlines' },
    { title: 'MSWDO Social Services', category: 'Service', meta: 'Senior Citizen, PWD, Solo Parent & AICS assistance', href: '#municipal-services-gateway' },
    { title: 'CY 2026 Budget & DPWH Transparency', category: 'Transparency', meta: '₱234.50M CY 2026 Annual Budget · BLGF CY 2024 · DPWH 1st DEO', href: '#transparency' },

    // Verified Landmarks & Schools
    { title: 'Umbrella Rocks (Sitio Sabangan Norte)', category: 'Landmark', meta: 'Brgy. Boboy, Agno, Pangasinan · Iconic mushroom rock formations', href: '#landmarks' },
    { title: 'St. Catherine of Alexandria Parish Church', category: 'Landmark', meta: 'Brgy. Poblacion East · Diocese of Alaminos', href: '#landmarks' },
    { title: 'Agno Municipal Hall (Presidencia) & Town Plaza', category: 'Landmark', meta: 'Rizal St. cor. Regidor St., Brgy. Poblacion East', href: '#landmarks' },
    { title: 'Abagatanen Beach', category: 'Landmark', meta: 'Sitio Abagatanen, Brgy. Macaboboni, Agno, Pangasinan · West Philippine Sea coastline', href: '#landmarks' },
    { title: 'Agno National High School (ID: 300154)', category: 'School', meta: 'Mabini St., Brgy. Poblacion West · 1,697 learners SY 2024–25', href: '#gis-directory' },
    { title: 'Don Aurelio Evangelista MES (ID: 101139)', category: 'School', meta: 'Brgy. Bangan-Oda · DPWH 25AG0249SVP', href: '#gis-directory' },
    { title: 'Agno Central School', category: 'School', meta: 'Brgy. Poblacion West · DepEd SDO Pangasinan I', href: '#gis-directory' },

    // Verified Emergency Hotlines
    { title: 'Agno MDRRMO Rescue Hotline', category: 'Hotline', meta: '0956-350-9731 / 0928-449-0288 · Disaster Response', href: '#hotlines' },
    { title: 'Agno Municipal Police Station (PNP)', category: 'Hotline', meta: '0998-598-5153 / 0915-857-4117 · 24/7 Police Assistance', href: '#hotlines' },
    { title: 'Agno Fire Station (BFP)', category: 'Hotline', meta: '0917-184-5611 · Fire & Rescue', href: '#hotlines' },
    { title: 'PANELCO I North Area Sub Office (Bani/Agno)', category: 'Hotline', meta: '0999-990-5173 / 0947-890-9967 · Main: (075) 553-2200', href: '#hotlines' },
    { title: 'Pangasinan PDRRMO', category: 'Hotline', meta: '(075) 600-0692 · Provincial Disaster Operations', href: '#hotlines' }
  ];

  const overlay = document.getElementById('search-modal-overlay');
  const input = document.getElementById('global-search-input');
  const resultsEl = document.getElementById('global-search-results');
  const openBtn = document.getElementById('open-search-btn');
  const closeBtn = document.getElementById('close-search-btn');
  const heroForm = document.getElementById('hero-search-form');
  const heroInput = document.getElementById('hero-search-input');

  function openModal(initialQuery) {
    if (!overlay || !input) return;
    overlay.hidden = false;
    input.value = initialQuery || '';
    renderResults(input.value);
    setTimeout(() => input.focus(), 10);
  }

  function closeModal() {
    if (!overlay) return;
    overlay.hidden = true;
  }

  function renderResults(query) {
    if (!resultsEl) return;
    const q = String(query || '').trim().toLowerCase();
    const matches = q
      ? SEARCH_INDEX.filter(
          (item) =>
            item.title.toLowerCase().includes(q) ||
            item.category.toLowerCase().includes(q) ||
            item.meta.toLowerCase().includes(q)
        )
      : SEARCH_INDEX.slice(0, 10);

    resultsEl.textContent = '';
    if (matches.length === 0) {
      const empty = document.createElement('p');
      empty.style.padding = '1rem';
      empty.style.color = '#64748b';
      empty.style.margin = '0';
      empty.textContent = 'No verified Agno records matched "' + query + '".';
      resultsEl.appendChild(empty);
      return;
    }

    matches.slice(0, 18).forEach((item) => {
      const a = document.createElement('a');
      a.className = 'search-result-item';
      a.href = item.href;

      const left = document.createElement('div');
      const strong = document.createElement('strong');
      strong.textContent = item.title;
      strong.style.display = 'block';
      strong.style.fontSize = '0.92rem';

      const sub = document.createElement('span');
      sub.textContent = item.meta;
      sub.style.fontSize = '0.78rem';
      sub.style.color = '#64748b';

      left.appendChild(strong);
      left.appendChild(sub);

      const badge = document.createElement('span');
      badge.className = 'search-result-cat';
      badge.textContent = item.category;

      a.appendChild(left);
      a.appendChild(badge);

      a.addEventListener('click', () => {
        closeModal();
        if (item.brgy && typeof window.selectAgnoBarangay === 'function') {
          window.selectAgnoBarangay(item.brgy);
        }
      });

      resultsEl.appendChild(a);
    });
  }

  if (openBtn) openBtn.addEventListener('click', () => openModal(''));
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });
  }
  if (input) {
    input.addEventListener('input', () => renderResults(input.value));
  }
  if (heroForm && heroInput) {
    heroForm.addEventListener('submit', (e) => {
      e.preventDefault();
      openModal(heroInput.value);
    });
  }

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (overlay && overlay.hidden) openModal('');
      else closeModal();
    } else if (e.key === 'Escape' && overlay && !overlay.hidden) {
      closeModal();
    }
  });

  // Mobile nav toggle
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mainNav = document.getElementById('main-nav');
  if (menuBtn && mainNav) {
    menuBtn.addEventListener('click', () => {
      const open = mainNav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }
})();
