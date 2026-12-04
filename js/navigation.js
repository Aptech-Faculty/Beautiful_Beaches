/**
 * BeautyOfBeaches — Client-Side SPA Navigation & View Transitions
 * Manages routes, active menu highlighting, mobile drawer, scroll reveal, and toasts.
 */

let routeHandlerCallback = null;
let revealObserver = null;

export function showToast(message) {
  const toast = document.getElementById('toast-banner');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toast._hideTimer);
  toast._hideTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 3400);
}

export function triggerLoadingBar() {
  const bar = document.getElementById('view-loading-bar');
  if (!bar) return;
  bar.classList.remove('is-done');
  bar.classList.add('is-loading');
  setTimeout(() => {
    bar.classList.remove('is-loading');
    bar.classList.add('is-done');
  }, 240);
}

export function setupScrollReveal() {
  const targets = document.querySelectorAll('.reveal-on-scroll');
  if (!targets.length) return;

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  if (revealObserver) {
    revealObserver.disconnect();
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
  );

  targets.forEach((el) => {
    if (!el.classList.contains('is-revealed')) {
      revealObserver.observe(el);
    }
  });
}

export function closeMobileDrawer() {
  const drawer = document.getElementById('mobile-nav-drawer');
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  if (drawer && drawer.classList.contains('is-open')) {
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
  }
  if (toggleBtn) {
    toggleBtn.setAttribute('aria-expanded', 'false');
  }
}

export function navigateTo(route, options = { updateHash: true }) {
  const normalized = (route || 'home').replace(/^#/, '');
  if (options.updateHash && window.location.hash !== `#${normalized}`) {
    window.location.hash = `#${normalized}`;
    return;
  }

  triggerLoadingBar();
  closeMobileDrawer();

  if (typeof routeHandlerCallback === 'function') {
    routeHandlerCallback(normalized);
  }

  updateActiveNavHighlight(normalized);
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Re-bind scroll reveal for newly rendered view
  requestAnimationFrame(() => {
    setupScrollReveal();
  });
}

function updateActiveNavHighlight(route) {
  const baseSection = route.split('/')[0];
  const isZoneRoute = baseSection === 'zone' || baseSection === 'zones' || baseSection === 'beach';

  document.querySelectorAll('[data-nav-route]').forEach((el) => {
    const target = el.getAttribute('data-nav-route');
    const isMatch =
      target === route ||
      (target === 'explore' && (route === 'explore' || baseSection === 'beach')) ||
      (target === 'zones-menu' && isZoneRoute);

    el.classList.toggle('is-active', Boolean(isMatch));
  });

  document.querySelectorAll('[data-zone-link]').forEach((el) => {
    const z = el.getAttribute('data-zone-link');
    el.classList.toggle('is-active', route === `zone/${z}`);
  });
}

export function initNavigation(onRouteChange) {
  routeHandlerCallback = onRouteChange;

  // Header scroll elevation
  window.addEventListener('scroll', () => {
    const header = document.getElementById('site-header');
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 18);
    }
  });

  // Delegate clicks for all [data-route] links and buttons
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-route]');
    if (!trigger) return;

    e.preventDefault();
    const route = trigger.getAttribute('data-route');

    // Visual click feedback on nav buttons
    if (trigger.classList.contains('nav-link-btn')) {
      trigger.classList.remove('just-clicked');
      void trigger.offsetWidth;
      trigger.classList.add('just-clicked');
    }

    // Close zone dropdown if open
    const dropdown = document.getElementById('zones-dropdown-item');
    if (dropdown) dropdown.classList.remove('is-open');

    navigateTo(route);
  });

  // Zones dropdown toggle for keyboard & click accessibility
  const zonesBtn = document.getElementById('zones-dropdown-trigger');
  const zonesItem = document.getElementById('zones-dropdown-item');
  if (zonesBtn && zonesItem) {
    zonesBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !zonesItem.classList.contains('is-open');
      zonesItem.classList.toggle('is-open', willOpen);
      zonesBtn.setAttribute('aria-expanded', String(willOpen));
    });

    document.addEventListener('click', (e) => {
      if (!zonesItem.contains(e.target)) {
        zonesItem.classList.remove('is-open');
        zonesBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Mobile hamburger drawer toggle
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const opening = !mobileDrawer.classList.contains('is-open');
      mobileDrawer.classList.toggle('is-open', opening);
      mobileDrawer.setAttribute('aria-hidden', String(!opening));
      mobileToggle.setAttribute('aria-expanded', String(opening));
    });
  }

  // Browser back/forward hash routing
  window.addEventListener('hashchange', () => {
    const current = window.location.hash.replace(/^#/, '') || 'home';
    navigateTo(current, { updateHash: false });
  });

  // Initial route dispatch
  const initialRoute = window.location.hash.replace(/^#/, '') || 'home';
  navigateTo(initialRoute, { updateHash: false });
}
