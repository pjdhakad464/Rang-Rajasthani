(function () {
  'use strict';

  // 1. Mobile Navigation Drawer (resets cleanly when resizing to desktop)
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('primary-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('is-open', !expanded);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024 && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 2. Get Involved 4-Form Tab Switcher (supports ?tab=student|vendor|volunteer|partner)
  var tabButtons = document.querySelectorAll('.tab-btn[data-tab]');
  var tabPanels = document.querySelectorAll('.tab-panel[data-panel]');

  function activateTab(tabName) {
    if (!tabButtons.length) return;
    var matched = false;
    tabButtons.forEach(function (btn) {
      var isTarget = btn.getAttribute('data-tab') === tabName;
      if (isTarget) matched = true;
      btn.setAttribute('aria-selected', String(isTarget));
    });
    if (!matched) {
      tabName = tabButtons[0].getAttribute('data-tab');
      tabButtons[0].setAttribute('aria-selected', 'true');
    }
    tabPanels.forEach(function (panel) {
      panel.hidden = panel.getAttribute('data-panel') !== tabName;
    });
  }

  if (tabButtons.length) {
    var params = new URLSearchParams(window.location.search);
    var requestedTab = params.get('tab') || (window.location.hash ? window.location.hash.slice(1) : 'student');
    activateTab(requestedTab);

    tabButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = btn.getAttribute('data-tab');
        activateTab(next);
        if (history.replaceState) {
          history.replaceState(null, '', '?tab=' + encodeURIComponent(next));
        }
      });
    });
  }

  // 3. Progressive Form Submission (Render backend backed by Supabase Postgres)
  var forms = document.querySelectorAll('form[data-rang-form]');
  forms.forEach(function (form) {
    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      var statusBox = form.querySelector('.form-status');
      var submitBtn = form.querySelector('button[type="submit"]');
      var endpoint = form.getAttribute('data-endpoint') || '/api/submit';

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var data = {};
      var formData = new FormData(form);
      formData.forEach(function (value, key) {
        data[key] = typeof value === 'string' ? value.trim() : value;
      });
      data.formType = form.getAttribute('data-rang-form');
      data.submittedAt = new Date().toISOString();

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.dataset.originalText = submitBtn.textContent;
        submitBtn.textContent = 'Submitting...';
      }
      if (statusBox) {
        statusBox.className = 'form-status';
        statusBox.textContent = '';
      }

      try {
        var response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });
        var result = await response.json().catch(function () { return {}; });
        if (!response.ok) {
          throw new Error(result.error || 'Submission failed. Please try again.');
        }

        if (statusBox) {
          statusBox.className = 'form-status form-status--success is-visible';
          statusBox.textContent =
            result.message ||
            'Thank you! Your submission has been received' +
              (result.referenceId ? ' (Reference: ' + result.referenceId + ').' : '.');
        }
        form.reset();
      } catch (err) {
        if (statusBox) {
          statusBox.className = 'form-status form-status--error is-visible';
          statusBox.textContent =
            (err && err.message ? err.message + ' ' : '') +
            'Please try again in a moment or reach us via our official social channels.';
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = submitBtn.dataset.originalText || 'Submit';
        }
      }
    });
  });

  // 4. Resources Category Filter (Niyam Rang page)
  var filterBtns = document.querySelectorAll('.filter-btn[data-filter]');
  var resourceCards = document.querySelectorAll('.resource-item[data-category]');
  if (filterBtns.length && resourceCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.getAttribute('data-filter');
        filterBtns.forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        resourceCards.forEach(function (card) {
          var cardCat = card.getAttribute('data-category');
          card.hidden = !(cat === 'all' || cardCat === cat);
        });
      });
    });
  }

  // 5. Latest Stories / Resources Filter by Rang (Home page, data-driven from stories.json)
  var storyBtns = document.querySelectorAll('[data-story-filter]');
  var storyCards = document.querySelectorAll('[data-story-rang]');
  if (storyBtns.length && storyCards.length) {
    storyBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var rang = btn.getAttribute('data-story-filter');
        storyBtns.forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        storyCards.forEach(function (card) {
          var cardRang = card.getAttribute('data-story-rang');
          card.hidden = !(rang === 'all' || cardRang === rang);
        });
      });
    });
  }

  // 6. Bilingual sync for data-driven Stats & Stories when language toggles
  function syncDataLang(lang) {
    var attr = lang === 'hi' ? 'hi' : 'en';
    var asOf = document.querySelector('[data-stats-asof]');
    if (asOf) {
      var val = asOf.getAttribute('data-asof-' + attr);
      if (val) asOf.textContent = val;
    }
    document.querySelectorAll('[data-stat-' + attr + ']').forEach(function (el) {
      var t = el.getAttribute('data-stat-' + attr);
      if (t) el.textContent = t;
    });
    document.querySelectorAll('[data-story-field]').forEach(function (el) {
      var t = el.getAttribute('data-' + attr);
      if (t) {
        el.textContent = el.getAttribute('data-story-field') === 'cta' ? t + ' \u2192' : t;
      }
    });
  }

  window.addEventListener('rr:langchange', function (e) {
    if (e && e.detail && e.detail.lang) syncDataLang(e.detail.lang);
  });
})();
