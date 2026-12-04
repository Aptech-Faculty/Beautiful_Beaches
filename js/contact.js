/**
 * BeautyOfBeaches — Contact Us Form Validation & Submission Handler
 */

import { showToast } from './navigation.js';

const CONTACT_LOG_KEY = 'bob_contact_submissions_v1';

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function setError(inputEl, errorId, message) {
  const errEl = document.getElementById(errorId);
  if (inputEl) inputEl.classList.toggle('is-invalid', Boolean(message));
  if (errEl) errEl.textContent = message || '';
}

export function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameEl = document.getElementById('contact-name');
    const emailEl = document.getElementById('contact-email');
    const subjectEl = document.getElementById('contact-subject');
    const msgEl = document.getElementById('contact-message');
    const statusBox = document.getElementById('contact-form-status');

    const name = nameEl.value.trim();
    const email = emailEl.value.trim();
    const subject = subjectEl.value.trim();
    const message = msgEl.value.trim();

    let isValid = true;

    if (name.length < 2) {
      setError(nameEl, 'contact-name-error', 'Please enter your full name.');
      isValid = false;
    } else {
      setError(nameEl, 'contact-name-error', '');
    }

    if (!isValidEmail(email)) {
      setError(emailEl, 'contact-email-error', 'Please provide a valid email address.');
      isValid = false;
    } else {
      setError(emailEl, 'contact-email-error', '');
    }

    if (subject.length < 3) {
      setError(subjectEl, 'contact-subject-error', 'Please include a short subject.');
      isValid = false;
    } else {
      setError(subjectEl, 'contact-subject-error', '');
    }

    if (message.length < 12) {
      setError(msgEl, 'contact-message-error', 'Please write a message of at least 12 characters.');
      isValid = false;
    } else {
      setError(msgEl, 'contact-message-error', '');
    }

    if (!isValid) {
      if (statusBox) {
        statusBox.className = 'form-status-banner is-error';
        statusBox.textContent = 'Please fix the validation errors above before sending.';
      }
      return;
    }

    try {
      const prev = JSON.parse(localStorage.getItem(CONTACT_LOG_KEY) || '[]');
      prev.unshift({
        name,
        email,
        subject,
        message,
        sentAt: new Date().toISOString()
      });
      localStorage.setItem(CONTACT_LOG_KEY, JSON.stringify(prev.slice(0, 10)));
    } catch {
      // Non-fatal if storage is blocked; validation still succeeded cleanly
    }

    form.reset();
    if (statusBox) {
      statusBox.className = 'form-status-banner is-success';
      statusBox.textContent = `Message received from ${name}. Thank you for reaching out to BeautyOfBeaches (demo form submission confirmed).`;
    }
    showToast('Contact message sent successfully.');
  });
}
