/**
 * BeautyOfBeaches — Photography Gallery & Accessible Lightbox
 * Supports category filtering (All, Tropical, Island, Sunset, Adventure, Coastal)
 * and Previous / Next / Keyboard lightbox navigation.
 */

import { BEACHES, EXTRA_GALLERY_ITEMS, ZONES, attachImageFallback } from './destinations.js';

const GALLERY_CATEGORIES = ['All', 'Tropical', 'Island', 'Sunset', 'Adventure', 'Coastal'];

let currentCategory = 'All';
let filteredItems = [];
let activeLightboxIndex = 0;

function buildGalleryDataset() {
  const fromBeaches = BEACHES.map((b) => ({
    id: `gal-${b.id}`,
    beachId: b.id,
    title: b.name,
    location: `${b.region}, ${b.country} (${ZONES[b.zone]?.name || b.zone})`,
    category: b.category,
    image: b.image,
    caption: b.summary
  }));
  return [...fromBeaches, ...EXTRA_GALLERY_ITEMS];
}

const ALL_GALLERY_ITEMS = buildGalleryDataset();

function renderFilterButtons() {
  const container = document.getElementById('gallery-filter-buttons');
  if (!container) return;

  container.innerHTML = GALLERY_CATEGORIES.map(
    (cat) => `
      <button
        type="button"
        class="gallery-filter-btn ${cat === currentCategory ? 'is-active' : ''}"
        data-gallery-cat="${cat}"
        aria-pressed="${cat === currentCategory}"
      >
        ${cat}
      </button>
    `
  ).join('');
}

function renderGalleryGrid() {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;

  filteredItems =
    currentCategory === 'All'
      ? ALL_GALLERY_ITEMS
      : ALL_GALLERY_ITEMS.filter((item) => item.category === currentCategory);

  grid.innerHTML = filteredItems
    .map(
      (item, index) => `
      <figure class="gallery-item" tabindex="0" role="button" aria-label="Open ${item.title} in lightbox" data-lightbox-index="${index}">
        <img src="${item.image}" alt="${item.title} — ${item.location}" loading="lazy" />
        <figcaption class="gallery-caption-overlay">
          <span class="gallery-cat-label">${item.category}</span>
          <h4>${item.title}</h4>
          <p>${item.location}</p>
        </figcaption>
      </figure>
    `
    )
    .join('');

  grid.querySelectorAll('img').forEach(attachImageFallback);
}

function openLightbox(index) {
  if (!filteredItems.length) return;
  activeLightboxIndex = (index + filteredItems.length) % filteredItems.length;
  updateLightboxView();

  const modal = document.getElementById('gallery-lightbox');
  if (modal) {
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
}

function closeLightbox() {
  const modal = document.getElementById('gallery-lightbox');
  if (modal && modal.classList.contains('is-open')) {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
}

function updateLightboxView() {
  const item = filteredItems[activeLightboxIndex];
  if (!item) return;

  const imgEl = document.getElementById('lightbox-img');
  const titleEl = document.getElementById('lightbox-title');
  const captionEl = document.getElementById('lightbox-caption');
  const counterEl = document.getElementById('lightbox-counter');

  if (imgEl) {
    imgEl.src = item.image;
    imgEl.alt = `${item.title} — ${item.location}`;
    attachImageFallback(imgEl);
  }
  if (titleEl) titleEl.textContent = `${item.title} — ${item.location}`;
  if (captionEl) captionEl.textContent = item.caption;
  if (counterEl) counterEl.textContent = `${activeLightboxIndex + 1} / ${filteredItems.length}`;
}

export function initGallery() {
  renderFilterButtons();
  renderGalleryGrid();

  const filterBar = document.getElementById('gallery-filter-buttons');
  if (filterBar) {
    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-gallery-cat]');
      if (!btn) return;
      currentCategory = btn.getAttribute('data-gallery-cat');
      renderFilterButtons();
      renderGalleryGrid();
    });
  }

  const grid = document.getElementById('gallery-grid');
  if (grid) {
    grid.addEventListener('click', (e) => {
      const card = e.target.closest('[data-lightbox-index]');
      if (!card) return;
      openLightbox(Number(card.getAttribute('data-lightbox-index')));
    });

    grid.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('[data-lightbox-index]');
        if (!card) return;
        e.preventDefault();
        openLightbox(Number(card.getAttribute('data-lightbox-index')));
      }
    });
  }

  const prevBtn = document.getElementById('lightbox-prev-btn');
  const nextBtn = document.getElementById('lightbox-next-btn');
  const closeBtn = document.getElementById('lightbox-close-btn');
  const modal = document.getElementById('gallery-lightbox');

  if (prevBtn) prevBtn.addEventListener('click', () => openLightbox(activeLightboxIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => openLightbox(activeLightboxIndex + 1));
  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!modal || !modal.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') openLightbox(activeLightboxIndex - 1);
    if (e.key === 'ArrowRight') openLightbox(activeLightboxIndex + 1);
  });
}
