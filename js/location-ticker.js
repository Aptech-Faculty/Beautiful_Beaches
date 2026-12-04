/**
 * BeautyOfBeaches — Live Date, Time & Geolocation Ticker
 * Fixed bottom marquee showing real-time date/clock via Date + setInterval,
 * and visitor location only after explicit user explanation & permission.
 */

const GEO_PREF_KEY = 'bob_geo_location_cache_v1';

let locationText = 'Location unavailable (click "Share Location" to enable)';

function formatCurrentDateTime() {
  const now = new Date();
  const dateStr = now.toLocaleDateString(undefined, {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
  const timeStr = now.toLocaleTimeString(undefined, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
  return { dateStr, timeStr };
}

function updateTickerDom() {
  const { dateStr, timeStr } = formatCurrentDateTime();
  const track = document.getElementById('ticker-marquee-track');
  if (!track) return;

  const segmentMarkup = `
    <span class="ticker-segment">
      <strong>Date:</strong> ${escapeHtml(dateStr)}
    </span>
    <span class="ticker-sep" aria-hidden="true">&bull;</span>
    <span class="ticker-segment">
      <strong>Local Time:</strong> ${escapeHtml(timeStr)}
    </span>
    <span class="ticker-sep" aria-hidden="true">&bull;</span>
    <span class="ticker-segment">
      <strong>Your Location:</strong> ${escapeHtml(locationText)}
    </span>
    <span class="ticker-sep" aria-hidden="true">&bull;</span>
    <span class="ticker-segment">
      BeautyOfBeaches Coastal Atlas &mdash; 4 Global Zones &bull; 12 Curated Shores
    </span>
    <span class="ticker-sep" aria-hidden="true">&bull;</span>
  `;

  // Duplicate segment so marquee loops seamlessly
  track.innerHTML = segmentMarkup + segmentMarkup;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

async function resolveCoordinatesToPlace(lat, lon) {
  const coordFallback = `${lat.toFixed(2)}°, ${lon.toFixed(2)}°`;
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);
    const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(
      lat
    )}&lon=${encodeURIComponent(lon)}`;
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json' }
    });
    clearTimeout(timeoutId);

    if (!res.ok) return coordFallback;
    const data = await res.json();
    const addr = data.address || {};
    const city = addr.city || addr.town || addr.village || addr.state || '';
    const country = addr.country || '';
    if (city && country) return `${city}, ${country}`;
    if (country) return `${country} (${coordFallback})`;
    return coordFallback;
  } catch {
    return coordFallback;
  }
}

function requestBrowserGeolocation() {
  const btn = document.getElementById('ticker-location-btn');

  if (!('geolocation' in navigator)) {
    locationText = 'Location unavailable (Geolocation not supported)';
    updateTickerDom();
    return;
  }

  locationText = 'Locating…';
  updateTickerDom();

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const { latitude, longitude } = position.coords;
      const readable = await resolveCoordinatesToPlace(latitude, longitude);
      locationText = readable;
      try {
        localStorage.setItem(GEO_PREF_KEY, readable);
      } catch {
        // ignore storage errors
      }
      if (btn) btn.textContent = 'Update Location';
      updateTickerDom();
    },
    (err) => {
      if (err && err.code === err.PERMISSION_DENIED) {
        locationText = 'Location unavailable (permission declined)';
      } else {
        locationText = 'Location unavailable';
      }
      updateTickerDom();
    },
    { enableHighAccuracy: false, timeout: 8000, maximumAge: 300000 }
  );
}

export function initLocationTicker() {
  try {
    const cached = localStorage.getItem(GEO_PREF_KEY);
    if (cached) {
      locationText = cached;
      const btn = document.getElementById('ticker-location-btn');
      if (btn) btn.textContent = 'Update Location';
    }
  } catch {
    // ignore
  }

  updateTickerDom();
  setInterval(updateTickerDom, 1000);

  const openBtn = document.getElementById('ticker-location-btn');
  const modal = document.getElementById('geo-permission-modal');
  const allowBtn = document.getElementById('geo-allow-btn');
  const cancelBtn = document.getElementById('geo-cancel-btn');

  if (openBtn && modal) {
    openBtn.addEventListener('click', () => {
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
    });
  }

  if (cancelBtn && modal) {
    cancelBtn.addEventListener('click', () => {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    });
  }

  if (allowBtn && modal) {
    allowBtn.addEventListener('click', () => {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      requestBrowserGeolocation();
    });
  }
}
