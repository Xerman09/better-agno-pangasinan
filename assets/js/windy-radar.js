(function () {
  'use strict';

  const btnStreet = document.getElementById('tab-street-map');
  const btnWindy = document.getElementById('tab-windy-radar');
  const panelStreet = document.getElementById('panel-street-map');
  const panelWindy = document.getElementById('panel-windy-radar');
  const windyFrame = document.getElementById('windy-radar-iframe');

  if (!btnStreet || !btnWindy || !panelStreet || !panelWindy) return;

  const WINDY_URL =
    'https://embed.windy.com/embed.html?type=map&location=coordinates&metricRain=mm&metricTemp=%C2%B0C&metricWind=km/h&zoom=9&overlay=wind&product=ecmwf&level=surface&lat=16.1161&lon=119.8028&detailLat=16.1161&detailLon=119.8028&marker=true';

  function switchView(mode) {
    const isWindy = mode === 'windy';
    btnStreet.classList.toggle('active', !isWindy);
    btnStreet.setAttribute('aria-selected', String(!isWindy));
    btnWindy.classList.toggle('active', isWindy);
    btnWindy.setAttribute('aria-selected', String(isWindy));
    panelStreet.hidden = isWindy;
    panelWindy.hidden = !isWindy;

    if (isWindy && windyFrame && !windyFrame.getAttribute('src')) {
      windyFrame.setAttribute('src', WINDY_URL);
    }
  }

  btnStreet.addEventListener('click', () => switchView('street'));
  btnWindy.addEventListener('click', () => switchView('windy'));
})();
