// Conditional Popover polyfill only when native support is missing
if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
  import('@oddbird/popover-polyfill');
}

/* ============================================================
   1. RESPONSIVE SITE NAVIGATION & POPOVER SYNC (navbar guide)
============================================================ */
const header = document.getElementById('site-header');
const headerInner = header?.querySelector('.header-inner');
const menuButton = header?.querySelector('.menu-button');
const siteMenu = document.getElementById('site-menu');

let lastCollapsedWidth = 0;

function syncNavigationLayout() {
  if (!header || !headerInner || !siteMenu) return;

  const isCurrentlyWide = header.classList.contains('is-wide');
  const currentWidth = header.clientWidth;

  // Avoid layout thrashing while collapsed unless width increased
  if (!isCurrentlyWide && currentWidth <= lastCollapsedWidth && lastCollapsedWidth !== 0) {
    return;
  }

  let wasPopoverOpen = false;
  try {
    wasPopoverOpen = siteMenu.matches(':popover-open');
  } catch {
    wasPopoverOpen = siteMenu.classList.contains(':popover-open');
  }

  header.classList.add('is-measuring');
  header.classList.add('is-wide');
  siteMenu.removeAttribute('popover');

  const fitsInline = headerInner.scrollWidth <= headerInner.clientWidth + 1;

  if (fitsInline) {
    header.classList.add('is-wide');
    siteMenu.removeAttribute('popover');
    menuButton?.setAttribute('aria-expanded', 'false');
    lastCollapsedWidth = 0;
  } else {
    header.classList.remove('is-wide');
    siteMenu.setAttribute('popover', 'auto');
    lastCollapsedWidth = currentWidth;

    if (wasPopoverOpen && typeof siteMenu.showPopover === 'function') {
      try {
        siteMenu.showPopover();
      } catch {
        // Ignore if popover state changed concurrently
      }
    }
  }

  requestAnimationFrame(() => {
    header.classList.remove('is-measuring');
  });
}

if (header && headerInner && siteMenu) {
  syncNavigationLayout();

  const ro = new ResizeObserver(() => {
    syncNavigationLayout();
  });
  ro.observe(header);
  ro.observe(siteMenu);

  siteMenu.addEventListener('toggle', (event) => {
    const isOpen = event.newState === 'open';
    menuButton?.setAttribute('aria-expanded', String(isOpen));
  });

  // Close mobile popover when a nav link is selected
  siteMenu.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (link && !header.classList.contains('is-wide') && typeof siteMenu.hidePopover === 'function') {
      try {
        siteMenu.hidePopover();
      } catch {
        // Ignore
      }
    }
  });
}

/* ============================================================
   2. SCROLLSPY ACTIVE NAV HIGHLIGHTING (scrollspy guide)
============================================================ */
const navLinks = Array.from(document.querySelectorAll('.site-menu a'));
const sections = Array.from(document.querySelectorAll('main > section[id]'));

if (CSS.supports('scroll-target-group: auto')) {
  const syncAriaCurrent = () => {
    const currentLink = document.querySelector('.site-menu a:target-current');
    navLinks.forEach((link) => {
      link.setAttribute('aria-current', link === currentLink ? 'true' : 'false');
    });
  };
  syncAriaCurrent();
  document.addEventListener('scrollend', syncAriaCurrent);
} else if (sections.length && navLinks.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            const isActive = link.getAttribute('href') === `#${id}`;
            link.classList.toggle('target-current', isActive);
            link.setAttribute('aria-current', String(isActive));
          });
        }
      });
    },
    { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
  );
  sections.forEach((sec) => observer.observe(sec));
}

/* ============================================================
   3. PACKAGE QUICK-SELECT PREFILL
============================================================ */
const serviceSelect = document.getElementById('quote-service');
document.querySelectorAll('[data-select-service]').forEach((cta) => {
  cta.addEventListener('click', () => {
    if (!serviceSelect) return;
    const desired = cta.getAttribute('data-select-service');
    if (desired) {
      serviceSelect.value = desired;
      serviceSelect.dispatchEvent(new Event('change', { bubbles: true }));
    }
  });
});

/* ============================================================
   4. PRIVACY MODAL DIALOG & COPYRIGHT YEAR
============================================================ */
const privacyDialog = document.getElementById('privacy-dialog');
const openPrivacyBtns = [
  document.getElementById('open-privacy-modal'),
  document.getElementById('footer-privacy-btn')
].filter(Boolean);
const closePrivacyBtn = document.getElementById('close-privacy-modal');

openPrivacyBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    privacyDialog?.showModal();
  });
});

closePrivacyBtn?.addEventListener('click', () => {
  privacyDialog?.close();
});

const yearEl = document.getElementById('copyright-year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

/* ============================================================
   5. ACCESSIBLE FORM VALIDATION & QUOTE SUBMISSION
   (forms + validate-input-after-interaction guides)
============================================================ */
const quoteForm = document.getElementById('quote-form');
const renderedAtInput = document.getElementById('form-rendered-at');
const submitBtn = document.getElementById('quote-submit-btn');
const feedbackBox = document.getElementById('form-feedback');

if (renderedAtInput) {
  renderedAtInput.value = String(Date.now());
}

const linkError = (el, shown) => {
  const errorId = el.dataset.error;
  if (!errorId) return;
  const ids = (el.getAttribute('aria-describedby') || '')
    .split(/\s+/)
    .filter((id) => id && id !== errorId);
  if (shown) ids.push(errorId);
  if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
  else el.removeAttribute('aria-describedby');
};

const announcer = document.createElement('div');
announcer.setAttribute('aria-live', 'polite');
announcer.className = 'visually-hidden';
document.body.append(announcer);

let announceTimer;
let announcedField;

const spokenText = (node) => {
  const copy = node.cloneNode(true);
  copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
  copy
    .querySelectorAll('[role="img"][aria-label]')
    .forEach((n) => n.replaceWith(`${n.getAttribute('aria-label')}: `));
  return copy.textContent.replace(/\s+/g, ' ').trim();
};

const announceError = (el) => {
  const error = document.getElementById(el.dataset.error);
  if (!error) return;
  const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : '';
  clearTimeout(announceTimer);
  announcer.textContent = '';
  announcedField = el;
  announceTimer = setTimeout(() => {
    announcer.textContent = label + spokenText(error);
  }, 500);
};

// Fallback interaction tracker for browsers lacking :user-invalid
const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
const dirtyState = new WeakMap();

const updateFallbackClasses = (el, isInvalid) => {
  if (supportsUserInvalid) return;
  const state = dirtyState.get(el);
  if (!state?.hasBlurred) return;
  el.classList.toggle('user-invalid-fallback', isInvalid);
  el.classList.toggle('user-valid-fallback', !isInvalid);
};

const flagged = new WeakSet();
const announced = new WeakSet();

const syncAria = (el, announce = false) => {
  if (!el?.matches?.('input, select, textarea') || el.type === 'hidden') return;
  const invalid = supportsUserInvalid
    ? el.matches(':user-invalid')
    : Boolean(dirtyState.get(el)?.hasBlurred && !el.validity.valid);

  updateFallbackClasses(el, !el.validity.valid);

  if (invalid) {
    if (announce && !announced.has(el)) {
      announceError(el);
      announced.add(el);
    }
    el.setAttribute('aria-invalid', 'true');
    linkError(el, true);
    flagged.add(el);
  } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
    el.setAttribute('aria-invalid', 'false');
    linkError(el, false);
    flagged.delete(el);
    announced.delete(el);
    if (announcedField === el) {
      clearTimeout(announceTimer);
      announcer.textContent = '';
    }
  }
};

if (quoteForm) {
  const controls = quoteForm.querySelectorAll('input:not([type="hidden"]), select, textarea');
  controls.forEach((el) => syncAria(el));

  quoteForm.addEventListener(
    'blur',
    (e) => {
      if (!supportsUserInvalid && e.target.matches?.('input, select, textarea')) {
        const s = dirtyState.get(e.target) || { hasInteracted: false, hasBlurred: false };
        s.hasBlurred = true;
        dirtyState.set(e.target, s);
      }
      syncAria(e.target, true);
    },
    true
  );

  quoteForm.addEventListener('input', (e) => {
    e.target.classList?.remove('server-invalid');
    if (!supportsUserInvalid && e.target.matches?.('input, select, textarea')) {
      const s = dirtyState.get(e.target) || { hasInteracted: false, hasBlurred: false };
      s.hasInteracted = true;
      dirtyState.set(e.target, s);
    }
    if (e.target.hasAttribute('aria-invalid')) {
      syncAria(e.target);
    }
  });

  quoteForm.addEventListener(
    'change',
    (e) => {
      e.target.classList?.remove('server-invalid');
      if (!supportsUserInvalid && e.target.matches?.('input, select, textarea')) {
        const s = dirtyState.get(e.target) || { hasInteracted: false, hasBlurred: false };
        s.hasInteracted = true;
        s.hasBlurred = true;
        dirtyState.set(e.target, s);
      }
      syncAria(e.target, true);
    },
    true
  );

  quoteForm.addEventListener(
    'invalid',
    (e) => {
      if (!supportsUserInvalid) {
        dirtyState.set(e.target, { hasInteracted: true, hasBlurred: true });
      }
      announced.add(e.target);
      syncAria(e.target);
    },
    true
  );

  quoteForm.addEventListener(
    'reset',
    () => {
      setTimeout(() => {
        controls.forEach((el) => {
          dirtyState.delete(el);
          el.classList.remove('user-invalid-fallback', 'user-valid-fallback', 'server-invalid');
          syncAria(el);
        });
      });
    },
    true
  );

  quoteForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (!quoteForm.checkValidity()) {
      const firstInvalid = quoteForm.querySelector(':invalid');
      quoteForm.reportValidity();
      firstInvalid?.focus();
      return;
    }

    if (feedbackBox) {
      feedbackBox.hidden = true;
      feedbackBox.className = 'form-feedback';
      feedbackBox.textContent = '';
    }

    const formData = new FormData(quoteForm);
    const payload = {
      name: String(formData.get('name') || '').trim(),
      email: String(formData.get('email') || '').trim(),
      phone: String(formData.get('phone') || '').trim(),
      service: String(formData.get('service') || '').trim(),
      budget: String(formData.get('budget') || '').trim(),
      message: String(formData.get('message') || '').trim(),
      consent: Boolean(formData.get('consent')),
      company_fax: String(formData.get('company_fax') || ''),
      _formRenderedAt: Number(formData.get('_formRenderedAt') || 0)
    };

    const btnLabel = submitBtn?.querySelector('.btn-label');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.setAttribute('aria-busy', 'true');
      if (btnLabel) btnLabel.textContent = 'Submitting Request…';
    }

    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (!response.ok || !result.ok) {
        if (result.errors && typeof result.errors === 'object') {
          let firstServerInvalid = null;
          Object.entries(result.errors).forEach(([fieldName, msg]) => {
            const fieldEl = quoteForm.elements.namedItem(fieldName);
            if (fieldEl instanceof HTMLElement) {
              if (!firstServerInvalid) firstServerInvalid = fieldEl;
              fieldEl.classList.add('server-invalid');
              fieldEl.setAttribute('aria-invalid', 'true');
              linkError(fieldEl, true);
              const errBox = document.getElementById(fieldEl.dataset.error || '');
              if (errBox) {
                errBox.innerHTML = '';
                const badge = document.createElement('span');
                badge.setAttribute('role', 'img');
                badge.setAttribute('aria-label', 'Error');
                badge.textContent = '!';
                errBox.append(badge, ` ${String(msg)}`);
              }
            }
          });
          firstServerInvalid?.focus();
        }

        if (feedbackBox) {
          feedbackBox.textContent = result.message || 'Unable to submit quote request. Please check your entries.';
          feedbackBox.className = 'form-feedback is-error';
          feedbackBox.hidden = false;
        }
        return;
      }

      if (feedbackBox) {
        feedbackBox.textContent = `${result.message} We will review your scope and follow up promptly.`;
        feedbackBox.className = 'form-feedback is-success';
        feedbackBox.hidden = false;
      }
      quoteForm.reset();
      if (renderedAtInput) {
        renderedAtInput.value = String(Date.now());
      }
    } catch {
      if (feedbackBox) {
        feedbackBox.textContent = 'Network error while reaching the quote server. Please verify your connection and retry.';
        feedbackBox.className = 'form-feedback is-error';
        feedbackBox.hidden = false;
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.removeAttribute('aria-busy');
        if (btnLabel) btnLabel.textContent = 'Request a Quote';
      }
    }
  });
}
