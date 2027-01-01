(function () {
  'use strict';

  const DICT = {
    en: {
      'nav.about': 'About',
      'nav.services': 'Services',
      'nav.transparency': 'Transparency',
      'nav.barangays': 'Barangays',
      'nav.map': 'GIS Map',
      'nav.landmarks': 'Landmarks',
      'nav.news': 'News',
      'nav.leadership': 'Leadership',
      'nav.hotlines': 'Hotlines',
      'hero.eyebrow': 'Municipality of Agno · Western Pangasinan · 1st District',
      'hero.title': 'Welcome to Agno, Pangasinan',
      'hero.subtitle': 'Coastal heritage along the West Philippine Sea — open civic data, citizen service guides, 17 barangays, transparency records, and verified 24/7 emergency hotlines.',
      'hero.ctaServices': 'Explore Citizen Services',
      'hero.ctaTransparency': 'View Transparency Dashboard',
      'about.eyebrow': 'Municipal Profile',
      'about.title': 'About the Municipality of Agno',
      'mayors.title': 'Historical Mayors of Agno (2001–Present)',
      'services.title': 'Municipal Services & Citizen Guides',
      'transparency.title': 'Public Finance, DPWH & COA Transparency',
      'barangays.title': 'Explore Agno by Barangay',
      'gis.title': 'Municipal Geospatial Directory',
      'history.title': 'Brief History of Agno, Pangasinan',
      'landmarks.title': 'Verified Landmarks & Coastal Heritage',
      'news.title': 'Verified News Headlines',
      'leadership.title': '2025–2028 Municipal Leadership',
      'hotlines.title': 'Who to Call — Verified Emergency & Utility Hotlines'
    },
    fil: {
      'nav.about': 'Tungkol',
      'nav.services': 'Serbisyo',
      'nav.transparency': 'Transparensiya',
      'nav.barangays': 'Barangay',
      'nav.map': 'Mapa',
      'nav.landmarks': 'Pasyalan',
      'nav.news': 'Balita',
      'nav.leadership': 'Opisyal',
      'nav.hotlines': 'Hotline',
      'hero.eyebrow': 'Bayan ng Agno · Kanlurang Pangasinan · Unang Distrito',
      'hero.title': 'Maligayang Pagdating sa Agno, Pangasinan',
      'hero.subtitle': 'Pamanang baybayin sa West Philippine Sea — bukas na datos sibiko, gabay sa serbisyo ng mamamayan, 17 barangay, ulat pinansyal, at beripikadong 24/7 emergency hotlines.',
      'hero.ctaServices': 'Tingnan ang mga Serbisyo',
      'hero.ctaTransparency': 'Buksan ang Transparency Dashboard',
      'about.eyebrow': 'Profayl ng Bayan',
      'about.title': 'Tungkol sa Bayan ng Agno',
      'mayors.title': 'Mga Naging Alkalde ng Agno (2001–Kasalukuyan)',
      'services.title': 'Mga Serbisyong Munisipal at Gabay ng Mamamayan',
      'transparency.title': 'Pampublikong Pananalapi, DPWH at COA',
      'barangays.title': 'Tuklasin ang 17 Barangay ng Agno',
      'gis.title': 'Direktoryong Pangheograpiya (GIS)',
      'history.title': 'Maikling Kasaysayan ng Agno, Pangasinan',
      'landmarks.title': 'Mga Beripikadong Pasyalan at Pamana',
      'news.title': 'Mga Beripikadong Balita',
      'leadership.title': 'Mga Halalang Opisyal (2025–2028)',
      'hotlines.title': 'Sino ang Tatawagan — Mga Emergency Hotline'
    },
    ilo: {
      'nav.about': 'Maipapan',
      'nav.services': 'Serbisio',
      'nav.transparency': 'Transparency',
      'nav.barangays': 'Barbaranggay',
      'nav.map': 'Mapa',
      'nav.landmarks': 'Pasiaran',
      'nav.news': 'Damdamag',
      'nav.leadership': 'Opisyales',
      'nav.hotlines': 'Hotlines',
      'hero.eyebrow': 'Ili ti Agno · Makinlaud a Pangasinan · Umuna a Distrito',
      'hero.title': 'Naragsak nga Isasangbay iti Agno, Pangasinan',
      'hero.subtitle': 'Tawid iti igid ti West Philippine Sea — silulukat a datos sibiko, giya ti serbisio, 17 a barangay, rekord ti panagbadyet, ken beripikado a 24/7 emergency hotlines.',
      'hero.ctaServices': 'Kitaen dagiti Serbisio',
      'hero.ctaTransparency': 'Luktan ti Transparency Dashboard',
      'about.eyebrow': 'Pakasaritaan ti Ili',
      'about.title': 'Maipapan iti Ili ti Agno',
      'mayors.title': 'Dagiti Nag-Alkalde ti Agno (2001–Agdama)',
      'services.title': 'Serbisio Munisipal ken Giya dagiti Umili',
      'transparency.title': 'Pinansial a Rekord, DPWH ken COA',
      'barangays.title': 'Sukimaten dagiti 17 a Barangay ti Agno',
      'gis.title': 'Direktorio ti Mapa (GIS)',
      'history.title': 'Ababa a Pakasaritaan ti Agno, Pangasinan',
      'landmarks.title': 'Beripikado a Pasiaran ken Tawid',
      'news.title': 'Dagiti Beripikado a Damdamag',
      'leadership.title': 'Dagiti Napili nga Opisyales (2025–2028)',
      'hotlines.title': 'Asino ti Awagan — Emergency ken Utility Hotlines'
    }
  };

  function applyLang(lang) {
    const table = DICT[lang] || DICT.en;
    document.documentElement.lang = lang === 'fil' ? 'tl' : lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (table[key]) el.textContent = table[key];
    });
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    try {
      localStorage.setItem('betteragno_lang', lang);
    } catch (_) {}
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLang(btn.getAttribute('data-lang') || 'en');
    });
  });

  let saved = 'en';
  try {
    saved = localStorage.getItem('betteragno_lang') || 'en';
  } catch (_) {}
  if (DICT[saved]) applyLang(saved);
})();
