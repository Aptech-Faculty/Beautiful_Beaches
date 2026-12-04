/**
 * BeautyOfBeaches — Main SPA Application Controller
 * Coordinates views, renders Home, Zone Pages, Beach Details, Travel Ads, and Site Map.
 */

import {
  MEDIA_ASSETS,
  ZONES,
  BEACHES,
  getBeachesByZone,
  getBeachById,
  attachImageFallback
} from './destinations.js';
import { initNavigation, navigateTo } from './navigation.js';
import { initSearch, buildBeachCardMarkup } from './search.js';
import { initGallery } from './gallery.js';
import { initFeedbackAndQueries } from './feedback.js';
import { initContactForm } from './contact.js';
import { initVisitorCounter } from './visitor-counter.js';
import { initLocationTicker } from './location-ticker.js';
import { downloadBeachAsPDF, downloadBeachAsDOC } from './downloads.js';

const ZONE_ORDER = ['north', 'south', 'east', 'west'];
let lastListContextRoute = 'explore';

function renderHomeSections() {
  // Featured beaches (4 curated picks, one from each zone)
  const featuredContainer = document.getElementById('home-featured-grid');
  if (featuredContainer) {
    const featured = BEACHES.filter((b) => b.featured);
    featuredContainer.innerHTML = featured.map(buildBeachCardMarkup).join('');
    featuredContainer.querySelectorAll('img').forEach(attachImageFallback);
  }

  // Four Geographical Zone Previews
  const zonePreviewsContainer = document.getElementById('home-zones-grid');
  if (zonePreviewsContainer) {
    zonePreviewsContainer.innerHTML = ZONE_ORDER.map((zKey) => {
      const zone = ZONES[zKey];
      const count = getBeachesByZone(zKey).length;
      return `
        <article class="zone-preview-card reveal-on-scroll" data-route="zone/${zone.id}" tabindex="0" role="button" aria-label="Explore ${zone.name}">
          <img src="${zone.coverImage}" alt="${zone.coverAlt}" loading="lazy" />
          <div class="zone-preview-overlay">
            <span class="zone-preview-tag">${zone.name} &bull; ${count} Destinations</span>
            <h3>${zone.name}</h3>
            <p>${zone.subtitle}</p>
            <span class="zone-explore-link">
              Explore ${zone.name} <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </span>
          </div>
        </article>
      `;
    }).join('');
    zonePreviewsContainer.querySelectorAll('img').forEach(attachImageFallback);

    // Keyboard accessibility for zone preview cards
    zonePreviewsContainer.querySelectorAll('.zone-preview-card').forEach((card) => {
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          navigateTo(card.getAttribute('data-route'));
        }
      });
    });
  }

  // Popular destinations strip
  const popularContainer = document.getElementById('home-popular-grid');
  if (popularContainer) {
    const popular = BEACHES.filter((b) => b.popular).slice(0, 4);
    popularContainer.innerHTML = popular
      .map(
        (b) => `
      <article class="popular-mini-card reveal-on-scroll" data-route="beach/${b.id}" tabindex="0" role="button" aria-label="View ${b.name}">
        <img src="${b.image}" alt="${b.imageAlt}" loading="lazy" />
        <div class="popular-mini-body">
          <span>${ZONES[b.zone].name} &bull; ${b.country}</span>
          <h4>${b.name}</h4>
          <p>${b.bestTime.split('(')[0].trim()}</p>
        </div>
      </article>
    `
      )
      .join('');
    popularContainer.querySelectorAll('img').forEach(attachImageFallback);
    popularContainer.querySelectorAll('.popular-mini-card').forEach((card) => {
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          navigateTo(card.getAttribute('data-route'));
        }
      });
    });
  }
}

function renderZoneView(zoneId) {
  const zone = ZONES[zoneId] || ZONES.north;
  const zoneBeaches = getBeachesByZone(zone.id);
  const container = document.getElementById('zone-detail-container');
  if (!container) return;

  lastListContextRoute = `zone/${zone.id}`;

  container.innerHTML = `
    <div class="zone-hero-banner">
      <img src="${zone.coverImage}" alt="${zone.coverAlt}" />
      <div class="zone-hero-scrim"></div>
      <div class="site-container zone-hero-content">
        <span class="eyebrow" style="color:#9ae3e8;">Geographical Zone Guide</span>
        <h1>${zone.name}</h1>
        <p class="lead mb-2" style="color:rgba(255,255,255,0.92);font-size:1.08rem;">${zone.introduction}</p>
        <p class="small mb-0" style="color:#a9e5ea;">
          <i class="fa-regular fa-compass" aria-hidden="true"></i> <strong>Seasonal Note:</strong> ${zone.climateNote}
        </p>
      </div>
    </div>

    <div class="zone-tabs-bar">
      <div class="site-container zone-tabs-flex">
        <div class="zone-tab-group" role="tablist" aria-label="Switch geographical zone">
          ${ZONE_ORDER.map(
            (key) => `
            <button
              type="button"
              class="zone-pill-btn ${key === zone.id ? 'is-active' : ''}"
              data-route="zone/${key}"
            >
              ${ZONES[key].name}
            </button>
          `
          ).join('')}
        </div>
        <button type="button" class="btn-editorial btn-outline-ocean btn-sm" data-route="explore">
          <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i> Search All Beaches
        </button>
      </div>
    </div>

    <section class="section-block">
      <div class="site-container">
        <div class="section-header-row">
          <div>
            <span class="eyebrow">${zone.name} Shoreline Collection</span>
            <h2 class="section-heading">${zone.subtitle}</h2>
          </div>
          <span class="text-muted fw-semibold">${zoneBeaches.length} Featured Shores</span>
        </div>

        <div class="beaches-grid">
          ${zoneBeaches.map(buildBeachCardMarkup).join('')}
        </div>
      </div>
    </section>
  `;

  container.querySelectorAll('img').forEach(attachImageFallback);
  container.querySelectorAll('.reveal-on-scroll').forEach((el) => el.classList.add('is-revealed'));
}

function renderBeachDetailView(beachId) {
  const beach = getBeachById(beachId);
  const container = document.getElementById('beach-detail-container');
  if (!container) return;

  if (!beach) {
    container.innerHTML = `
      <div class="site-container section-block text-center">
        <h2>Destination Not Found</h2>
        <p class="text-muted mb-4">The requested shoreline could not be located in our atlas.</p>
        <button type="button" class="btn-editorial btn-primary-ocean" data-route="explore">
          Back to Destinations
        </button>
      </div>
    `;
    return;
  }

  const zone = ZONES[beach.zone];

  container.innerHTML = `
    <div class="detail-top-bar">
      <div class="site-container detail-breadcrumb-row">
        <button type="button" class="btn-editorial btn-outline-ocean btn-sm" data-route="${lastListContextRoute}">
          <i class="fa-solid fa-arrow-left" aria-hidden="true"></i> Back to Destinations
        </button>
        <div class="d-flex flex-wrap align-items-center gap-2 small text-muted">
          <a href="#home" data-route="home">Home</a>
          <span>/</span>
          <a href="#zone/${zone.id}" data-route="zone/${zone.id}">${zone.name}</a>
          <span>/</span>
          <strong style="color:var(--ocean-deep);">${beach.name}</strong>
        </div>
      </div>
    </div>

    <section class="section-block" style="padding-top:32px;">
      <div class="site-container">
        <span class="eyebrow">${zone.name} &bull; ${beach.category}</span>
        <h1 class="section-heading" style="font-size:clamp(2rem, 3.8vw, 3rem);margin-bottom:6px;">${beach.name}</h1>
        <p class="section-lead">${beach.country} &mdash; ${beach.region}</p>

        <div class="detail-hero-grid">
          <div class="detail-main-photo">
            <img src="${beach.image}" alt="${beach.imageAlt}" />
          </div>

          <aside class="detail-summary-card">
            <div>
              <h3 style="font-size:1.3rem;margin-bottom:4px;">Shoreline Snapshot</h3>
              <p class="small text-muted mb-0">${beach.summary}</p>
              <ul class="detail-facts-list">
                <li><strong>Country</strong><span>${beach.country}</span></li>
                <li><strong>Region</strong><span>${beach.region}</span></li>
                <li><strong>Geographic Zone</strong><span>${zone.name}</span></li>
                <li><strong>Category</strong><span>${beach.category}</span></li>
                <li><strong>Best Season</strong><span>${beach.bestTime}</span></li>
                <li><strong>Coordinates</strong><span>${beach.coordinates}</span></li>
              </ul>
            </div>

            <div class="download-actions-box">
              <span class="download-actions-label">
                <i class="fa-solid fa-file-arrow-down" aria-hidden="true"></i> Download Complete Guide
              </span>
              <div class="download-btn-row">
                <button type="button" id="download-pdf-btn" class="btn-editorial btn-primary-ocean btn-sm">
                  <i class="fa-regular fa-file-pdf" aria-hidden="true"></i> Download PDF
                </button>
                <button type="button" id="download-doc-btn" class="btn-editorial btn-aqua btn-sm">
                  <i class="fa-regular fa-file-word" aria-hidden="true"></i> Download DOC
                </button>
              </div>
            </div>
          </aside>
        </div>

        <div class="detail-editorial-grid">
          <div class="detail-prose-section">
            <h2>Introduction</h2>
            <p>${beach.introduction}</p>

            <h2>Location &amp; Surrounding Area</h2>
            <p>${beach.locationDetails}</p>

            <h2>Natural Beauty &amp; Special Attractions</h2>
            <p>${beach.naturalBeauty}</p>

            <h2>Best Visiting Season &amp; Recommendations</h2>
            <p><strong>Optimal Months:</strong> ${beach.bestTime}</p>
            <p>${beach.recommendations}</p>
          </div>

          <div class="detail-sidebar-stack">
            <div class="detail-info-panel">
              <h3>Activities &amp; Experiences</h3>
              <div class="tag-list">
                ${beach.activities.map((act) => `<span class="activity-chip">${act}</span>`).join('')}
              </div>
            </div>

            <div class="detail-info-panel">
              <h3>Nearby Attractions</h3>
              <ul class="tips-list">
                ${beach.nearbyAttractions.map((place) => `<li>${place}</li>`).join('')}
              </ul>
            </div>

            <div class="detail-info-panel">
              <h3>Essential Travel Tips</h3>
              <ul class="tips-list">
                ${beach.travelTips.map((tip) => `<li>${tip}</li>`).join('')}
              </ul>
            </div>

            <div class="detail-info-panel" style="background-color:var(--sand-warm);">
              <h3>Explore More in ${zone.name}</h3>
              <p class="small text-muted mb-3">Compare nearby shores or plan multi-stop coastal travel.</p>
              <div class="d-flex flex-wrap gap-2">
                <button type="button" class="btn-editorial btn-outline-ocean btn-sm" data-route="zone/${zone.id}">
                  All ${zone.name} Beaches
                </button>
                <button type="button" class="btn-editorial btn-coral btn-sm" data-route="travel">
                  View Travel Offers
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  container.querySelectorAll('img').forEach(attachImageFallback);

  const pdfBtn = document.getElementById('download-pdf-btn');
  const docBtn = document.getElementById('download-doc-btn');

  if (pdfBtn) {
    pdfBtn.addEventListener('click', async () => {
      pdfBtn.disabled = true;
      pdfBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Preparing PDF…';
      await downloadBeachAsPDF(beach);
      pdfBtn.disabled = false;
      pdfBtn.innerHTML = '<i class="fa-regular fa-file-pdf" aria-hidden="true"></i> Download PDF';
    });
  }

  if (docBtn) {
    docBtn.addEventListener('click', async () => {
      docBtn.disabled = true;
      docBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Preparing DOC…';
      await downloadBeachAsDOC(beach);
      docBtn.disabled = false;
      docBtn.innerHTML = '<i class="fa-regular fa-file-word" aria-hidden="true"></i> Download DOC';
    });
  }
}

function showActiveView(route) {
  const parts = route.split('/');
  const primary = parts[0] || 'home';
  const sub = parts[1] || '';

  const viewMap = {
    home: 'view-home',
    explore: 'view-explore',
    zones: 'view-zone',
    zone: 'view-zone',
    beach: 'view-beach-detail',
    gallery: 'view-gallery',
    about: 'view-about',
    contact: 'view-contact',
    feedback: 'view-feedback',
    queries: 'view-queries',
    travel: 'view-travel',
    sitemap: 'view-sitemap'
  };

  if (primary === 'explore') {
    lastListContextRoute = 'explore';
  }

  const targetViewId = viewMap[primary] || 'view-home';

  document.querySelectorAll('.spa-view').forEach((section) => {
    section.classList.toggle('is-active', section.id === targetViewId);
  });

  if (primary === 'zone' || primary === 'zones') {
    renderZoneView(sub || 'north');
  } else if (primary === 'beach') {
    renderBeachDetailView(sub);
  }
}

function hydrateStaticHeroMedia() {
  const heroImg = document.getElementById('hero-bg-image');
  if (heroImg) {
    heroImg.src = MEDIA_ASSETS.heroLagoon;
    attachImageFallback(heroImg);
  }

  const inspImg = document.getElementById('inspiration-feature-image');
  if (inspImg) {
    inspImg.src = MEDIA_ASSETS.inspirationCoast;
    attachImageFallback(inspImg);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  hydrateStaticHeroMedia();
  renderHomeSections();
  initSearch();
  initGallery();
  initFeedbackAndQueries();
  initContactForm();
  initVisitorCounter();
  initLocationTicker();
  initNavigation(showActiveView);
});
