/* zhuoyixie.com — theme, language, filters, progress, copy, reveal. No dependencies. */
(function () {
  'use strict';

  var root = document.documentElement;
  var THEME_KEY = 'zx-theme';
  var LANG_KEY = 'zx-lang';
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function storageGet(key) {
    try { return window.localStorage.getItem(key); } catch (err) { return null; }
  }

  function storageSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (err) { /* private mode */ }
  }

  /* ---------- Theme ---------- */
  var themeButton = document.querySelector('[data-theme-toggle]');
  var themeColorMeta = document.querySelector('meta[name="theme-color"]');
  var THEME_COLORS = { light: '#FAF9F6', dark: '#101312' };

  function currentTheme() {
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function applyTheme(theme, persist) {
    root.setAttribute('data-theme', theme);
    if (persist) storageSet(THEME_KEY, theme);
    if (themeButton) {
      themeButton.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
      themeButton.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    }
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', THEME_COLORS[theme]);
    }
  }

  if (themeButton) {
    applyTheme(currentTheme(), false);
    themeButton.addEventListener('click', function () {
      applyTheme(currentTheme() === 'dark' ? 'light' : 'dark', true);
    });
  }

  if (window.matchMedia) {
    var schemeQuery = window.matchMedia('(prefers-color-scheme: dark)');
    var onSchemeChange = function (event) {
      if (!storageGet(THEME_KEY)) {
        applyTheme(event.matches ? 'dark' : 'light', false);
      }
    };
    if (schemeQuery.addEventListener) {
      schemeQuery.addEventListener('change', onSchemeChange);
    } else if (schemeQuery.addListener) {
      schemeQuery.addListener(onSchemeChange);
    }
  }

  /* ---------- Language (hero name, eyebrow, bio) ---------- */
  var langButton = document.querySelector('[data-lang-toggle]');
  var langBlocks = document.querySelectorAll('[data-lang-text]');
  var lang = storageGet(LANG_KEY) === 'zh' ? 'zh' : 'en';

  function applyLang(next, persist) {
    lang = next;
    langBlocks.forEach(function (block) {
      block.hidden = block.getAttribute('data-lang-text') !== lang;
    });
    if (persist) storageSet(LANG_KEY, lang);
    if (langButton) {
      langButton.textContent = lang === 'en' ? '中文' : 'EN';
      langButton.setAttribute('aria-pressed', lang === 'zh' ? 'true' : 'false');
      langButton.setAttribute('aria-label', lang === 'en' ? 'Show the Chinese introduction' : 'Show the English introduction');
      langButton.setAttribute('title', lang === 'en' ? '阅读中文简介' : 'Read the English bio');
    }
  }

  if (langButton && langBlocks.length) {
    applyLang(lang, false);
    langButton.addEventListener('click', function () {
      applyLang(lang === 'en' ? 'zh' : 'en', true);
    });
  }

  /* ---------- Project filters ---------- */
  var filterButtons = document.querySelectorAll('.filter-btn');
  var projectCards = document.querySelectorAll('.project-card');
  var filterStatus = document.getElementById('filter-status');

  function applyFilter(filter) {
    var visible = 0;
    filterButtons.forEach(function (button) {
      button.setAttribute('aria-pressed', button.getAttribute('data-filter') === filter ? 'true' : 'false');
    });
    projectCards.forEach(function (card) {
      var show = filter === 'all' || card.getAttribute('data-cat') === filter;
      card.hidden = !show;
      if (show) visible += 1;
    });
    if (filterStatus) {
      filterStatus.textContent = visible + (visible === 1 ? ' project shown.' : ' projects shown.');
    }
  }

  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      applyFilter(button.getAttribute('data-filter'));
    });
  });

  /* ---------- Reading progress + header state ---------- */
  var header = document.querySelector('.site-header');
  var progressBar = document.querySelector('[data-progress]');
  var scrollQueued = false;

  function updateScroll() {
    scrollQueued = false;
    var doc = document.documentElement;
    var range = doc.scrollHeight - doc.clientHeight;
    var ratio = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
    if (progressBar) {
      progressBar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
    }
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    }
  }

  function queueScroll() {
    if (scrollQueued) return;
    scrollQueued = true;
    window.requestAnimationFrame(updateScroll);
  }

  window.addEventListener('scroll', queueScroll, { passive: true });
  window.addEventListener('resize', queueScroll, { passive: true });
  updateScroll();

  /* ---------- Toast ---------- */
  var toast = document.querySelector('[data-toast]');
  var toastTimer = null;

  function pick(en, zh) {
    return lang === 'zh' ? zh : en;
  }

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-on');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove('is-on');
    }, 1800);
  }

  /* ---------- Copy ---------- */
  function legacyCopy(text) {
    var field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.top = '-1000px';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    document.body.removeChild(field);
    return ok;
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(
        function () { return true; },
        function () { return legacyCopy(text); }
      );
    }
    return Promise.resolve(legacyCopy(text));
  }

  function pageLink() {
    var canonical = document.querySelector('link[rel="canonical"]');
    return (canonical && canonical.getAttribute('href')) || window.location.href;
  }

  document.querySelectorAll('[data-copy], [data-copy-email]').forEach(function (button) {
    button.addEventListener('click', function () {
      var email = button.getAttribute('data-copy-email');
      var text = email || button.getAttribute('data-copy');
      if (!text) return;
      copyText(text).then(function (ok) {
        if (!ok) {
          showToast(email ? pick('Copy failed — select the address instead.', '复制失败——请手动选中邮箱。') : pick('Copy failed — select the link instead.', '复制失败——请手动选中链接。'));
          return;
        }
        button.classList.add('is-copied');
        window.setTimeout(function () { button.classList.remove('is-copied'); }, 1600);
        showToast(email ? pick('Email copied', '邮箱已复制') : pick('Link copied', '链接已复制'));
      });
    });
  });

  /* ---------- Keyboard shortcuts: T theme, L language, C copy link ---------- */
  document.addEventListener('keydown', function (event) {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
    var target = event.target;
    if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName || ''))) return;

    var key = (event.key || '').toLowerCase();
    if (key === 't' && themeButton) {
      themeButton.click();
    } else if (key === 'l' && langButton) {
      langButton.click();
    } else if (key === 'c') {
      copyText(pageLink()).then(function (ok) {
        showToast(ok ? pick('Page link copied', '本页链接已复制') : pick('Copy failed — copy the address bar instead.', '复制失败——请直接复制地址栏。'));
      });
    }
  });

  /* ---------- Scrollspy for anchor nav ---------- */
  var navLinks = document.querySelectorAll('.site-nav .nav-link');
  var spySections = [];
  navLinks.forEach(function (link) {
    var hash = link.getAttribute('href') || '';
    if (hash.charAt(0) === '#') {
      var section = document.getElementById(hash.slice(1));
      if (section) spySections.push(section);
    }
  });

  if ('IntersectionObserver' in window && spySections.length) {
    var spyObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.setAttribute('aria-current', 'location');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
    spySections.forEach(function (section) { spyObserver.observe(section); });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    revealItems.forEach(function (item) { revealObserver.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add('is-in'); });
  }
})();
