/**
 * BeautyOfBeaches — Visitor Feedback (Rating + localStorage) & Separate Queries Module
 */

import { showToast } from './navigation.js';

const FEEDBACK_STORAGE_KEY = 'bob_visitor_feedback_v1';
const QUERIES_STORAGE_KEY = 'bob_visitor_queries_v1';

const DEFAULT_SEED_FEEDBACK = [
  {
    id: 'seed-1',
    name: 'Elena Lindqvist',
    rating: 5,
    message:
      'The seasonal tide tips for Luskentyre Sands and Reynisfjara sneaker-wave warnings were genuinely helpful when planning our North Atlantic itinerary.',
    date: 'Nov 2026'
  },
  {
    id: 'seed-2',
    name: 'Marcus Takahashi',
    rating: 5,
    message:
      'Downloaded the PDF travel dossier for Yonaha Maehama before flying to Miyakojima—clear, accurate, and easy to keep offline.',
    date: 'Nov 2026'
  }
];

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function escapeText(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function loadStorageList(key, fallback = []) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [...fallback];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...fallback];
  } catch {
    return [...fallback];
  }
}

function saveStorageList(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
    return true;
  } catch {
    return false;
  }
}

function renderFeedbackEntries() {
  const container = document.getElementById('feedback-entries-list');
  if (!container) return;
  const entries = loadStorageList(FEEDBACK_STORAGE_KEY, DEFAULT_SEED_FEEDBACK);

  container.innerHTML = entries
    .map(
      (entry) => `
      <article class="saved-entry-card">
        <div class="saved-entry-head">
          <strong>${escapeText(entry.name)}</strong>
          <span class="entry-rating-stars" aria-label="${entry.rating} out of 5 stars">
            ${'★'.repeat(entry.rating)}${'☆'.repeat(5 - entry.rating)}
          </span>
        </div>
        <p class="mb-1" style="font-size:0.9rem;color:var(--ink-secondary);">${escapeText(entry.message)}</p>
        <small class="text-muted">${escapeText(entry.date)}</small>
      </article>
    `
    )
    .join('');
}

function renderQueryEntries() {
  const container = document.getElementById('queries-entries-list');
  if (!container) return;
  const entries = loadStorageList(QUERIES_STORAGE_KEY, []);

  if (!entries.length) {
    container.innerHTML =
      '<p class="text-muted small mb-0">No visitor questions submitted in this browser yet. Use the form to ask a destination question.</p>';
    return;
  }

  container.innerHTML = entries
    .map(
      (q) => `
      <article class="saved-entry-card">
        <div class="saved-entry-head">
          <strong>${escapeText(q.topic)}</strong>
          <small class="text-muted">${escapeText(q.date)}</small>
        </div>
        <p class="mb-1" style="font-size:0.9rem;color:var(--ink-secondary);">${escapeText(q.question)}</p>
        <small class="text-muted">Asked by ${escapeText(q.name)} (${escapeText(q.email)})</small>
      </article>
    `
    )
    .join('');
}

function setFieldError(inputEl, errorId, msg) {
  const errEl = document.getElementById(errorId);
  if (inputEl) inputEl.classList.toggle('is-invalid', Boolean(msg));
  if (errEl) errEl.textContent = msg || '';
}

export function initFeedbackAndQueries() {
  // Rating widget state
  let selectedRating = 0;
  const starButtons = document.querySelectorAll('.star-btn');
  const ratingValueInput = document.getElementById('feedback-rating-value');

  const paintStars = (val) => {
    starButtons.forEach((btn) => {
      const btnVal = Number(btn.getAttribute('data-rating'));
      btn.classList.toggle('is-selected', btnVal <= val);
      btn.setAttribute('aria-checked', String(btnVal === val));
    });
  };

  starButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedRating = Number(btn.getAttribute('data-rating'));
      if (ratingValueInput) ratingValueInput.value = String(selectedRating);
      paintStars(selectedRating);
      setFieldError(null, 'feedback-rating-error', '');
    });
  });

  // Feedback form submission
  const feedbackForm = document.getElementById('feedback-form');
  if (feedbackForm) {
    feedbackForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('feedback-name');
      const emailInput = document.getElementById('feedback-email');
      const msgInput = document.getElementById('feedback-message');
      const statusBox = document.getElementById('feedback-form-status');

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const msgVal = msgInput.value.trim();
      let valid = true;

      if (nameVal.length < 2) {
        setFieldError(nameInput, 'feedback-name-error', 'Please enter your name (at least 2 characters).');
        valid = false;
      } else {
        setFieldError(nameInput, 'feedback-name-error', '');
      }

      if (!isValidEmail(emailVal)) {
        setFieldError(emailInput, 'feedback-email-error', 'Please enter a valid email address.');
        valid = false;
      } else {
        setFieldError(emailInput, 'feedback-email-error', '');
      }

      if (selectedRating < 1 || selectedRating > 5) {
        setFieldError(null, 'feedback-rating-error', 'Please select a star rating from 1 to 5.');
        valid = false;
      } else {
        setFieldError(null, 'feedback-rating-error', '');
      }

      if (msgVal.length < 10) {
        setFieldError(msgInput, 'feedback-message-error', 'Please share at least 10 characters of feedback.');
        valid = false;
      } else {
        setFieldError(msgInput, 'feedback-message-error', '');
      }

      if (!valid) {
        if (statusBox) {
          statusBox.className = 'form-status-banner is-error';
          statusBox.textContent = 'Please correct the highlighted fields before submitting.';
        }
        return;
      }

      const existing = loadStorageList(FEEDBACK_STORAGE_KEY, DEFAULT_SEED_FEEDBACK);
      const newEntry = {
        id: `fb-${Date.now()}`,
        name: nameVal,
        rating: selectedRating,
        message: msgVal,
        date: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
      };

      const saved = saveStorageList(FEEDBACK_STORAGE_KEY, [newEntry, ...existing]);
      if (!saved) {
        if (statusBox) {
          statusBox.className = 'form-status-banner is-error';
          statusBox.textContent = 'Browser storage is unavailable, so your feedback could not be saved.';
        }
        return;
      }

      feedbackForm.reset();
      selectedRating = 0;
      if (ratingValueInput) ratingValueInput.value = '0';
      paintStars(0);
      renderFeedbackEntries();

      if (statusBox) {
        statusBox.className = 'form-status-banner is-success';
        statusBox.textContent = 'Thank you! Your feedback has been saved to this browser and published below.';
      }
      showToast('Feedback submitted and saved.');
    });
  }

  // Separate Queries form submission
  const queriesForm = document.getElementById('queries-form');
  if (queriesForm) {
    queriesForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('query-name');
      const emailInput = document.getElementById('query-email');
      const topicInput = document.getElementById('query-topic');
      const questionInput = document.getElementById('query-question');
      const statusBox = document.getElementById('queries-form-status');

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const topicVal = topicInput.value.trim();
      const questionVal = questionInput.value.trim();
      let valid = true;

      if (nameVal.length < 2) {
        setFieldError(nameInput, 'query-name-error', 'Please enter your name.');
        valid = false;
      } else {
        setFieldError(nameInput, 'query-name-error', '');
      }

      if (!isValidEmail(emailVal)) {
        setFieldError(emailInput, 'query-email-error', 'Please enter a valid email address.');
        valid = false;
      } else {
        setFieldError(emailInput, 'query-email-error', '');
      }

      if (topicVal.length < 3) {
        setFieldError(topicInput, 'query-topic-error', 'Please enter a beach or travel topic.');
        valid = false;
      } else {
        setFieldError(topicInput, 'query-topic-error', '');
      }

      if (questionVal.length < 10) {
        setFieldError(questionInput, 'query-question-error', 'Please enter a detailed question (at least 10 characters).');
        valid = false;
      } else {
        setFieldError(questionInput, 'query-question-error', '');
      }

      if (!valid) {
        if (statusBox) {
          statusBox.className = 'form-status-banner is-error';
          statusBox.textContent = 'Please complete all required query fields.';
        }
        return;
      }

      const existingQueries = loadStorageList(QUERIES_STORAGE_KEY, []);
      const newQuery = {
        id: `q-${Date.now()}`,
        name: nameVal,
        email: emailVal,
        topic: topicVal,
        question: questionVal,
        date: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
      };

      const saved = saveStorageList(QUERIES_STORAGE_KEY, [newQuery, ...existingQueries]);
      if (!saved) {
        if (statusBox) {
          statusBox.className = 'form-status-banner is-error';
          statusBox.textContent = 'Could not save your query because browser storage is unavailable.';
        }
        return;
      }

      queriesForm.reset();
      renderQueryEntries();

      if (statusBox) {
        statusBox.className = 'form-status-banner is-success';
        statusBox.textContent =
          'Your travel question has been logged in this demo browser session. Our editorial desk responds to real inquiries via our Contact channel.';
      }
      showToast('Travel query saved.');
    });
  }

  renderFeedbackEntries();
  renderQueryEntries();
}
