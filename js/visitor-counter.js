/**
 * BeautyOfBeaches — Persistent Demo Visitor Counter
 * Uses localStorage + sessionStorage so count increments once per browser session,
 * not on every SPA route change.
 */

const VISITOR_COUNT_KEY = 'bob_visitor_count_v1';
const VISITOR_SESSION_KEY = 'bob_visitor_session_counted_v1';
const BASELINE_DEMO_VISITS = 14820;

export function initVisitorCounter() {
  const countEl = document.getElementById('visitor-count-value');
  if (!countEl) return;

  let currentCount = BASELINE_DEMO_VISITS;

  try {
    const stored = localStorage.getItem(VISITOR_COUNT_KEY);
    if (stored !== null && !Number.isNaN(Number(stored))) {
      currentCount = Math.max(BASELINE_DEMO_VISITS, parseInt(stored, 10));
    }

    const alreadyCountedThisSession = sessionStorage.getItem(VISITOR_SESSION_KEY) === 'true';
    if (!alreadyCountedThisSession) {
      currentCount += 1;
      localStorage.setItem(VISITOR_COUNT_KEY, String(currentCount));
      sessionStorage.setItem(VISITOR_SESSION_KEY, 'true');
    } else if (stored === null) {
      localStorage.setItem(VISITOR_COUNT_KEY, String(currentCount));
    }
  } catch (err) {
    // Graceful fallback when storage is restricted in private browsing
    currentCount = BASELINE_DEMO_VISITS + 1;
  }

  countEl.textContent = currentCount.toLocaleString('en-US');
}
