(function () {
  'use strict';

  const AGNO_LAT = 16.1161;
  const AGNO_LON = 119.8028;

  const clockEl = document.getElementById('info-pht-clock');
  const weatherEl = document.getElementById('info-weather');
  const fxEl = document.getElementById('info-fx');

  function updateClock() {
    if (!clockEl) return;
    try {
      const fmt = new Intl.DateTimeFormat('en-PH', {
        timeZone: 'Asia/Manila',
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      });
      clockEl.textContent = fmt.format(new Date()) + ' PHT';
    } catch (_) {
      clockEl.textContent = new Date().toLocaleTimeString() + ' PHT';
    }
  }

  updateClock();
  setInterval(updateClock, 1000);

  const WMO_LABEL = {
    0: 'Clear',
    1: 'Mainly Clear',
    2: 'Partly Cloudy',
    3: 'Overcast',
    45: 'Fog',
    51: 'Light Drizzle',
    61: 'Light Rain',
    63: 'Moderate Rain',
    65: 'Heavy Rain',
    80: 'Rain Showers',
    95: 'Thunderstorm'
  };

  if (weatherEl) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${AGNO_LAT}&longitude=${AGNO_LON}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=Asia%2FManila`;
    fetch(url)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data || !data.current) return;
        const t = Math.round(data.current.temperature_2m);
        const h = Math.round(data.current.relative_humidity_2m);
        const w = Math.round(data.current.wind_speed_10m);
        const cond = WMO_LABEL[data.current.weather_code] || 'Coastal Weather';
        weatherEl.textContent = `Agno: ${t}°C · ${cond} · ${h}% RH · ${w} km/h`;
        // Share with weather-map section if present
        const cardTemp = document.getElementById('weather-card-temp');
        const cardCond = document.getElementById('weather-card-cond');
        const cardMeta = document.getElementById('weather-card-meta');
        if (cardTemp) cardTemp.textContent = `${t}°C`;
        if (cardCond) cardCond.textContent = cond;
        if (cardMeta) cardMeta.textContent = `Humidity ${h}% · Wind ${w} km/h · 16.1161°N, 119.8028°E`;
      })
      .catch(() => {
        weatherEl.textContent = 'Agno Weather: 16.1161°N, 119.8028°E';
      });
  }

  if (fxEl) {
    fetch('https://open.er-api.com/v6/latest/PHP')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data || !data.rates || !data.rates.USD) return;
        const phpPerUsd = (1 / data.rates.USD).toFixed(2);
        fxEl.textContent = `1 USD ≈ ₱${phpPerUsd}`;
      })
      .catch(() => {
        fxEl.textContent = 'FX: PHP live feed unavailable';
      });
  }
})();
