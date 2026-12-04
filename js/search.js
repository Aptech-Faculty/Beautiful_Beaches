/**
 * BeautyOfBeaches — Destination Search & Multi-Facet Filtering
 * Filters beaches by Beach Name, Country, Zone, and Category.
 */

import { BEACHES, ZONES, attachImageFallback } from './destinations.js';
import { navigateTo } from './navigation.js';

export function buildBeachCardMarkup(beach) {
  const zoneInfo = ZONES[beach.zone];
  return `
    <article class="beach-card reveal-on-scroll">
      <div class="beach-card-media">
        <img src="${beach.image}" alt="${beach.imageAlt}" loading="lazy" />
        <span class="zone-badge">${zoneInfo ? zoneInfo.name : beach.zone}</span>
        <span class="category-badge">${beach.category}</span>
      </div>
      <div class="beach-card-body">
        <div class="beach-location-line">
          <i class="fa-solid fa-location-dot" aria-hidden="true"></i>
          <span>${beach.country} &bull; ${beach.region}</span>
        </div>
        <h3 class="beach-card-title">${beach.name}</h3>
        <p class="beach-card-excerpt">${beach.summary}</p>
        <div class="beach-meta-row">
          <span class="meta-pill"><i class="fa-regular fa-calendar" aria-hidden="true"></i> ${beach.bestTime.split('(')[0].trim()}</span>
          <span class="meta-pill">${beach.activities[0]}</span>
        </div>
        <div class="beach-card-footer">
          <button type="button" class="btn-editorial btn-primary-ocean btn-sm" data-route="beach/${beach.id}">
            View Details <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
          </button>
          <span class="text-muted small">${beach.coordinates}</span>
        </div>
      </div>
    </article>
  `;
}

export function renderExploreResults(query = '', zoneFilter = 'all', categoryFilter = 'all') {
  const grid = document.getElementById('explore-results-grid');
  const countEl = document.getElementById('explore-results-count');
  if (!grid) return;

  const q = query.trim().toLowerCase();

  const matches = BEACHES.filter((beach) => {
    const matchesZone = zoneFilter === 'all' || beach.zone === zoneFilter;
    const matchesCat = categoryFilter === 'all' || beach.category.toLowerCase() === categoryFilter.toLowerCase();
    const zoneName = ZONES[beach.zone]?.name.toLowerCase() || '';
    const matchesQuery =
      !q ||
      beach.name.toLowerCase().includes(q) ||
      beach.country.toLowerCase().includes(q) ||
      beach.region.toLowerCase().includes(q) ||
      beach.category.toLowerCase().includes(q) ||
      zoneName.includes(q);

    return matchesZone && matchesCat && matchesQuery;
  });

  if (countEl) {
    countEl.textContent = `Showing ${matches.length} of ${BEACHES.length} destinations`;
  }

  if (matches.length === 0) {
    grid.innerHTML = `
      <div class="empty-search-state" style="grid-column: 1 / -1;">
        <h3>No matching beaches found</h3>
        <p class="text-muted mb-3">
          No shorelines matched "${query.replace(/</g, '&lt;')}" with the selected filters.
          Try clearing filters or searching by country, zone (North, South, East, West), or category.
        </p>
        <button type="button" id="reset-explore-filters-btn" class="btn-editorial btn-aqua btn-sm">
          Reset Search & Filters
        </button>
      </div>
    `;
    const resetBtn = document.getElementById('reset-explore-filters-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        const searchInput = document.getElementById('explore-search-input');
        const zoneSelect = document.getElementById('explore-zone-select');
        const catSelect = document.getElementById('explore-category-select');
        if (searchInput) searchInput.value = '';
        if (zoneSelect) zoneSelect.value = 'all';
        if (catSelect) catSelect.value = 'all';
        renderExploreResults('', 'all', 'all');
      });
    }
    return;
  }

  grid.innerHTML = matches.map(buildBeachCardMarkup).join('');
  grid.querySelectorAll('img').forEach(attachImageFallback);
  grid.querySelectorAll('.reveal-on-scroll').forEach((el) => el.classList.add('is-revealed'));
}

export function initSearch() {
  const heroForm = document.getElementById('hero-search-form');
  const heroInput = document.getElementById('hero-search-input');
  const heroZone = document.getElementById('hero-zone-select');

  const exploreInput = document.getElementById('explore-search-input');
  const exploreZone = document.getElementById('explore-zone-select');
  const exploreCat = document.getElementById('explore-category-select');
  const clearBtn = document.getElementById('explore-clear-btn');

  if (heroForm) {
    heroForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = heroInput ? heroInput.value.trim() : '';
      const z = heroZone ? heroZone.value : 'all';

      if (exploreInput) exploreInput.value = q;
      if (exploreZone) exploreZone.value = z;
      if (exploreCat) exploreCat.value = 'all';

      navigateTo('explore');
      renderExploreResults(q, z, 'all');
    });
  }

  const syncExplore = () => {
    renderExploreResults(
      exploreInput ? exploreInput.value : '',
      exploreZone ? exploreZone.value : 'all',
      exploreCat ? exploreCat.value : 'all'
    );
  };

  if (exploreInput) exploreInput.addEventListener('input', syncExplore);
  if (exploreZone) exploreZone.addEventListener('change', syncExplore);
  if (exploreCat) exploreCat.addEventListener('change', syncExplore);

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      if (exploreInput) exploreInput.value = '';
      if (exploreZone) exploreZone.value = 'all';
      if (exploreCat) exploreCat.value = 'all';
      renderExploreResults('', 'all', 'all');
    });
  }

  renderExploreResults('', 'all', 'all');
}
