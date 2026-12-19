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

  // 4. Resources Category Filter + Live Search (Niyam Rang & /hi/resources)
  var filterBtns = document.querySelectorAll('.filter-btn[data-filter]');
  var resourceCards = document.querySelectorAll('.resource-item[data-category]');
  var searchInput = document.querySelector('[data-resource-search]');
  var resourceCount = document.querySelector('[data-resource-count]');
  var resourceEmpty = document.querySelector('[data-resource-empty]');
  var activeResourceCat = 'all';

  function filterResources() {
    if (!resourceCards.length) return;
    var q = searchInput ? searchInput.value.trim().toLowerCase() : '';
    var shown = 0;
    resourceCards.forEach(function (card) {
      var cardCat = card.getAttribute('data-category');
      var matchesCat = activeResourceCat === 'all' || cardCat === activeResourceCat;
      var matchesQuery = !q || card.textContent.toLowerCase().indexOf(q) !== -1;
      var visible = matchesCat && matchesQuery;
      card.hidden = !visible;
      if (visible) shown += 1;
    });
    if (resourceCount) {
      var isHi = document.documentElement.lang === 'hi';
      resourceCount.textContent = isHi
        ? resourceCards.length + ' में से ' + shown + ' गाइड'
        : 'Showing ' + shown + ' of ' + resourceCards.length + ' guides';
    }
    if (resourceEmpty) resourceEmpty.hidden = shown > 0;
  }

  if (resourceCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeResourceCat = btn.getAttribute('data-filter') || 'all';
        filterBtns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        filterResources();
      });
    });
    if (searchInput) searchInput.addEventListener('input', filterResources);
    filterResources();
  }

  // 5. Latest Stories / Resources Filter by Rang (Home page, data-driven from stories.json)
  var storyBtns = document.querySelectorAll('[data-story-filter]');
  var storyCards = document.querySelectorAll('[data-story-rang]');
  var storyCount = document.querySelector('[data-story-count]');
  var activeStoryRang = 'all';

  function updateStoryFilter() {
    if (!storyCards.length) return;
    var shown = 0;
    storyCards.forEach(function (card) {
      var visible = activeStoryRang === 'all' || card.getAttribute('data-story-rang') === activeStoryRang;
      card.hidden = !visible;
      if (visible) shown += 1;
    });
    if (storyCount) {
      var isHi = document.documentElement.lang === 'hi';
      storyCount.textContent = isHi
        ? shown + ' पहल प्रदर्शित'
        : 'Showing ' + shown + ' active track' + (shown === 1 ? '' : 's');
    }
  }

  if (storyBtns.length && storyCards.length) {
    storyBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeStoryRang = btn.getAttribute('data-story-filter') || 'all';
        storyBtns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        updateStoryFilter();
      });
    });
    updateStoryFilter();
  }

  // 6. Interactive Rang Chakra Mandala Explorer (Home page)
  var CHAKRA_DATA = {
    'gyaan-rang': {
      color: '#C2185B',
      badgeEn: 'ज्ञान रंग · Gyaan Rang',
      badgeHi: 'ज्ञान रंग · Gyaan Rang',
      meaningEn: 'The color of knowledge',
      meaningHi: 'ज्ञान और कौशल का रंग',
      motto: 'हुनर से हौसला — गाँव से डिजिटल दुनिया तक',
      titleEn: 'Digital Marketing & Rural Journalism Training',
      titleHi: 'डिजिटल मार्केटिंग और ग्रामीण पत्रकारिता प्रशिक्षण',
      descEn: 'Hands-on workshops teaching Rajasthan’s students and rural youth writing, reporting, media literacy, and practical digital skills.',
      descHi: 'राजस्थान के छात्रों और ग्रामीण युवाओं को लेखन, रिपोर्टिंग, मीडिया साक्षरता और व्यावहारिक डिजिटल कौशल सिखाने की पहल।',
      pointsEn: [
        'Practical reporting & storytelling in Hindi and English',
        'Digital marketing basics tailored for local opportunities',
        'Direct pathway to join upcoming Rajasthan cohorts'
      ],
      pointsHi: [
        'हिन्दी और अंग्रेजी में व्यावहारिक रिपोर्टिंग और लेखन',
        'स्थानीय अवसरों के अनुरूप डिजिटल मार्केटिंग कौशल',
        'आगामी राजस्थान प्रशिक्षण बैच में सीधे जुड़ने का अवसर'
      ],
      cta1LabelEn: 'Apply as a Student →',
      cta1LabelHi: 'छात्र आवेदन करें →',
      cta1Href: 'get-involved.html?tab=student',
      cta2LabelEn: 'Explore Gyaan Rang',
      cta2LabelHi: 'ज्ञान रंग देखें',
      cta2Href: 'gyaan-rang.html'
    },
    'vyapaar-rang': {
      color: '#F59E0B',
      badgeEn: 'व्यापार रंग · Vyapaar Rang',
      badgeHi: 'व्यापार रंग · Vyapaar Rang',
      meaningEn: 'The color of enterprise',
      meaningHi: 'स्थानीय उद्यम और शिल्प का रंग',
      motto: 'स्थानीय हुनर को मिले प्रदेश भर की पहचान',
      titleEn: 'Local Business, Artisan & ODOP Spotlights',
      titleHi: 'स्थानीय व्यवसाय, कारीगर और ODOP प्रोत्साहन',
      descEn: 'Helping Jaipur’s craft clusters, local shops, and MSMEs gain digital visibility and discover district product schemes.',
      descHi: 'जयपुर के शिल्पकारों, स्थानीय दुकानदारों और MSME उद्यमियों को डिजिटल पहचान और ODOP योजनाओं से जोड़ना।',
      pointsEn: [
        'Feature your products on Rang Rajasthani digital channels',
        'Spotlight on Jaipur Blue Pottery & Sanganeri crafts (ODOP)',
        'Udyam registration & official MSME portal awareness'
      ],
      pointsHi: [
        'रंग राजस्थानी के डिजिटल चैनलों पर उत्पादों का प्रचार',
        'जयपुर ब्लू पॉटरी और सांगानेरी शिल्प (ODOP) का प्रोत्साहन',
        'उद्यम पंजीकरण और आधिकारिक MSME योजनाओं की जानकारी'
      ],
      cta1LabelEn: 'Feature Your Business →',
      cta1LabelHi: 'व्यापार नामांकित करें →',
      cta1Href: 'get-involved.html?tab=vendor',
      cta2LabelEn: 'Explore Vyapaar Rang',
      cta2LabelHi: 'व्यापार रंग देखें',
      cta2Href: 'vyapaar-rang.html'
    },
    'niyam-rang': {
      color: '#173563',
      badgeEn: 'नियम रंग · Niyam Rang',
      badgeHi: 'नियम रंग · Niyam Rang',
      meaningEn: 'The color of governance',
      meaningHi: 'संविधान और सुशासन का रंग',
      motto: 'सरल भाषा में अधिकार, नियम और योजनाओं की सही जानकारी',
      titleEn: 'Plain-Language Civic, RTI & Scheme Literacy',
      titleHi: 'सरल भाषा में संविधान, RTI और योजना जानकारी',
      descEn: 'Neutral, fact-checked guides explaining citizen rights, eligibility rules, and how to apply safely on official .gov.in portals.',
      descHi: 'नागरिक अधिकारों, पात्रता नियमों और आधिकारिक .gov.in पोर्टल से सुरक्षित आवेदन प्रक्रिया की निष्पक्ष मार्गदर्शिका।',
      pointsEn: [
        'Constitutional Rights, Panchayati Raj & Gram Sabha basics',
        'Step-by-step RTI & Rajasthan portal walkthroughs',
        'Available in both English and dedicated /hi/ SEO guides'
      ],
      pointsHi: [
        'मौलिक अधिकार, पंचायती राज और ग्राम सभा की सरल समझ',
        'RTI और राजस्थान के आधिकारिक पोर्टलों की चरणबद्ध जानकारी',
        'अंग्रेजी और समर्पित हिन्दी (/hi/) दोनों में उपलब्ध'
      ],
      cta1LabelEn: 'Open Civic Guides →',
      cta1LabelHi: 'नागरिक गाइड खोलें →',
      cta1Href: 'resources.html',
      cta2LabelEn: 'Explore Niyam Rang',
      cta2LabelHi: 'नियम रंग देखें',
      cta2Href: 'niyam-rang.html'
    },
    'sanskar-rang': {
      color: '#B8532F',
      badgeEn: 'संस्कार रंग · Sanskar Rang',
      badgeHi: 'संस्कार रंग · Sanskar Rang',
      meaningEn: 'The color of culture & values',
      meaningHi: 'संस्कृति और सामुदायिक जड़ों का रंग',
      motto: 'अपनी संस्कृति, अपना विश्वास — सतत बदलाव की नींव',
      titleEn: 'Cultural Roots, Volunteering & CSR Partnerships',
      titleHi: 'सांस्कृतिक विरासत, स्वयंसेवा और CSR साझेदारी',
      descEn: 'Connecting Rajasthani folk heritage, regional trust, volunteers, and CSR partners to sustain community impact for the long run.',
      descHi: 'राजस्थानी लोक संस्कृति, सामुदायिक विश्वास, स्वयंसेवकों और CSR साझेदारों को दीर्घकालिक सामाजिक प्रभाव से जोड़ना।',
      pointsEn: [
        'Built alongside sister newsroom Live Sach since 2020',
        'District volunteering, workshops & cultural documentation',
        'Transparent CSR & institutional sponsorship tracks'
      ],
      pointsHi: [
        '2020 से कार्यरत सहयोगी न्यूज़ एजेंसी लाइव सच के साथ संचालित',
        'जिला स्तर पर स्वयंसेवा, कार्यशालाएं और सांस्कृतिक संरक्षण',
        'पारदर्शी CSR और संस्थागत साझेदारी के अवसर'
      ],
      cta1LabelEn: 'Partner / Volunteer →',
      cta1LabelHi: 'साझेदार / स्वयंसेवक बनें →',
      cta1Href: 'get-involved.html?tab=partner',
      cta2LabelEn: 'Explore Sanskar Rang',
      cta2LabelHi: 'संस्कार रंग देखें',
      cta2Href: 'sanskar-rang.html'
    }
  };

  var activeChakraKey = 'gyaan-rang';
  var chakraPanel = document.getElementById('chakra-panel');

  function renderChakra(key) {
    if (!chakraPanel || !CHAKRA_DATA[key]) return;
    activeChakraKey = key;
    var item = CHAKRA_DATA[key];
    var isHi = document.documentElement.lang === 'hi';

    document.querySelectorAll('[data-chakra-select]').forEach(function (el) {
      el.classList.toggle('is-active', el.getAttribute('data-chakra-select') === key);
    });
    document.querySelectorAll('[data-chakra-role]').forEach(function (btn) {
      btn.setAttribute('aria-selected', String(btn.getAttribute('data-chakra-role') === key));
    });

    var hubRing = document.getElementById('chakra-hub-ring');
    if (hubRing) hubRing.setAttribute('stroke', item.color);
    chakraPanel.style.setProperty('--panel-accent', item.color);

    var badge = document.getElementById('chakra-badge');
    var meaning = document.getElementById('chakra-meaning');
    var motto = document.getElementById('chakra-motto');
    var title = document.getElementById('chakra-title');
    var desc = document.getElementById('chakra-desc');
    var points = document.getElementById('chakra-points');
    var cta1 = document.getElementById('chakra-primary-cta');
    var cta2 = document.getElementById('chakra-secondary-cta');

    if (badge) {
      badge.textContent = isHi ? item.badgeHi : item.badgeEn;
      badge.style.setProperty('--chip', item.color);
    }
    if (meaning) meaning.textContent = isHi ? item.meaningHi : item.meaningEn;
    if (motto) motto.textContent = item.motto;
    if (title) title.textContent = isHi ? item.titleHi : item.titleEn;
    if (desc) desc.textContent = isHi ? item.descHi : item.descEn;
    if (points) {
      var list = isHi ? item.pointsHi : item.pointsEn;
      points.innerHTML = '';
      list.forEach(function (text) {
        var li = document.createElement('li');
        li.textContent = text;
        points.appendChild(li);
      });
    }
    if (cta1) {
      cta1.textContent = isHi ? item.cta1LabelHi : item.cta1LabelEn;
      cta1.href = (isHi && item.cta1Href === 'resources.html') ? 'hi/resources.html' : item.cta1Href;
    }
    if (cta2) {
      cta2.textContent = isHi ? item.cta2LabelHi : item.cta2LabelEn;
      cta2.href = (isHi && item.cta2Href === 'niyam-rang.html') ? 'hi/niyam-rang.html' : item.cta2Href;
    }
  }

  if (chakraPanel) {
    document.querySelectorAll('[data-chakra-select]').forEach(function (el) {
      el.addEventListener('click', function () {
        renderChakra(el.getAttribute('data-chakra-select'));
      });
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          renderChakra(el.getAttribute('data-chakra-select'));
        }
      });
    });
    document.querySelectorAll('[data-chakra-role]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        renderChakra(btn.getAttribute('data-chakra-role'));
      });
    });
    renderChakra(activeChakraKey);
  }

  // 7. Interactive Jharokha Gallery Lightbox (Home & Impact pages)
  var galleryItems = Array.prototype.slice.call(document.querySelectorAll('[data-gallery-item]'));
  if (galleryItems.length) {
    var lb = document.createElement('div');
    lb.className = 'rr-lightbox';
    lb.hidden = true;
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Image preview');
    lb.innerHTML =
      '<div class="rr-lightbox__dialog">' +
        '<img class="rr-lightbox__img" src="" alt="">' +
        '<p class="rr-lightbox__caption"></p>' +
        '<div class="rr-lightbox__bar">' +
          '<div class="rr-lightbox__nav">' +
            '<button type="button" class="rr-lightbox__btn" data-lb-prev aria-label="Previous image">&larr;</button>' +
            '<button type="button" class="rr-lightbox__btn" data-lb-next aria-label="Next image">&rarr;</button>' +
          '</div>' +
          '<span class="rr-filter-count" data-lb-index></span>' +
          '<button type="button" class="rr-lightbox__btn" data-lb-close>Close &times;</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(lb);

    var lbImg = lb.querySelector('.rr-lightbox__img');
    var lbCap = lb.querySelector('.rr-lightbox__caption');
    var lbIndex = lb.querySelector('[data-lb-index]');
    var lbClose = lb.querySelector('[data-lb-close]');
    var currentLb = 0;
    var lastTrigger = null;

    function showLightbox(index) {
      currentLb = (index + galleryItems.length) % galleryItems.length;
      var fig = galleryItems[currentLb];
      var img = fig.querySelector('img');
      var cap = fig.querySelector('figcaption');
      if (img) {
        lbImg.src = img.currentSrc || img.src;
        lbImg.alt = img.alt || '';
      }
      if (cap) lbCap.textContent = cap.textContent.trim();
      lbIndex.textContent = (currentLb + 1) + ' / ' + galleryItems.length;
      lb.hidden = false;
      lbClose.focus();
    }

    function closeLightbox() {
      lb.hidden = true;
      if (lastTrigger) lastTrigger.focus();
    }

    galleryItems.forEach(function (fig, idx) {
      fig.addEventListener('click', function () {
        lastTrigger = fig;
        showLightbox(idx);
      });
      fig.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          lastTrigger = fig;
          showLightbox(idx);
        }
      });
    });

    lbClose.addEventListener('click', closeLightbox);
    lb.querySelector('[data-lb-prev]').addEventListener('click', function () { showLightbox(currentLb - 1); });
    lb.querySelector('[data-lb-next]').addEventListener('click', function () { showLightbox(currentLb + 1); });
    lb.addEventListener('click', function (e) {
      if (e.target === lb) closeLightbox();
    });
    document.addEventListener('keydown', function (e) {
      if (lb.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') showLightbox(currentLb - 1);
      else if (e.key === 'ArrowRight') showLightbox(currentLb + 1);
    });
  }

  // 8. Scroll Progress Ribbon, Section Reveals & Stat Counter Animation
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js-ready');

  var scrollScheduled = false;
  function updateScrollBar() {
    scrollScheduled = false;
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    doc.style.setProperty('--rr-scroll', ratio.toFixed(4));
  }
  window.addEventListener('scroll', function () {
    if (!scrollScheduled) {
      scrollScheduled = true;
      window.requestAnimationFrame(updateScrollBar);
    }
  }, { passive: true });
  updateScrollBar();

  var reveals = document.querySelectorAll('.rr-reveal');
  if (reveals.length && !reducedMotion && 'IntersectionObserver' in window) {
    var revObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    reveals.forEach(function (el) { revObs.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  var statGrid = document.querySelector('[data-stats-grid]');
  function animateStatValue(el) {
    var full = el.textContent.trim();
    var m = full.match(/^(\d+(?:\.\d+)?)(.*)$/);
    if (!m || reducedMotion) return;
    var target = parseFloat(m[1]);
    var decimals = (m[1].split('.')[1] || '').length;
    var suffix = m[2] || '';
    var duration = 700;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min(1, (ts - start) / duration);
      var eased = 1 - Math.pow(1 - p, 3);
      var current = (target * eased).toFixed(decimals);
      el.textContent = current + suffix;
      if (p < 1) window.requestAnimationFrame(step);
      else el.textContent = full;
    }
    window.requestAnimationFrame(step);
  }

  if (statGrid && !reducedMotion && 'IntersectionObserver' in window) {
    var statObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          statGrid.querySelectorAll('.stat-card__value').forEach(animateStatValue);
          statObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });
    statObs.observe(statGrid);
  }

  // 9. Bilingual sync for data-driven Stats, Stories, Chakra, Filters & Search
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
    renderChakra(activeChakraKey);
    updateStoryFilter();
    filterResources();
    if (lb && !lb.hidden) showLightbox(currentLb);
  }

  window.addEventListener('rr:langchange', function (e) {
    if (e && e.detail && e.detail.lang) syncDataLang(e.detail.lang);
  });
  if (document.documentElement.lang === 'hi') {
    syncDataLang('hi');
  }
})();
