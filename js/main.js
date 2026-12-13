/* ==========================================================================
   Shared behaviour for every page:

   1. Theme toggle
   2. Fullscreen mobile menu
   3. Header behaviour + pausing loops on hidden tabs
   4. Scroll-spy for the navigation
   5. The year in the footer
   ========================================================================== */

(function () {
  'use strict';

  var motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  function reducedMotion() {
    return motionQuery.matches;
  }

  /* Small helper: the same text lookup i18n.js uses, with a safe fallback for
     the case where that script did not load. */
  function t(key, fallback) {
    return window.I18n ? window.I18n.t(key) : fallback;
  }

  function onLanguageChange(fn) {
    if (window.I18n) window.I18n.onChange(fn);
  }

  /* 1. Theme toggle -------------------------------------------------------- */
  function setUpThemeToggle() {
    var button = document.querySelector('[data-theme-toggle]');
    if (!button || !window.Theme) return;

    /* The label depends on both the theme and the language, so it is set here
       instead of through a data-i18n attribute. */
    function describe() {
      var next = window.Theme.current() === 'dark' ? 'theme.toLight' : 'theme.toDark';
      var label = t(next, next === 'theme.toLight' ? 'Switch to light theme' : 'Switch to dark theme');
      button.setAttribute('aria-label', label);
      button.setAttribute('title', label);
      var text = button.querySelector('[data-theme-label]');
      if (text) text.textContent = window.Theme.current() === 'dark' ? t('theme.dark', 'Dark') : t('theme.light', 'Light');
    }

    describe();
    onLanguageChange(describe);

    button.addEventListener('click', function () {
      /* The wipe starts from the middle of the button itself. */
      var box = button.getBoundingClientRect();
      window.Theme.toggle({
        x: box.left + box.width / 2,
        y: box.top + box.height / 2
      });
      describe();
    });
  }

  /* 2. Fullscreen mobile menu ---------------------------------------------- */
  function setUpMenu() {
    var panel = document.querySelector('[data-menu]');
    var openButton = document.querySelector('[data-menu-open]');
    var closeButton = document.querySelector('[data-menu-close]');
    if (!panel || !openButton || !closeButton) return;

    /* Keep this the same as the transition in css/main.css. */
    var CLOSE_DURATION = 600;
    var closeTimer = null;
    var lastFocused = null;

    function focusable() {
      return panel.querySelectorAll('a[href], button:not([disabled])');
    }

    function isOpen() {
      return !panel.hidden;
    }

    function open() {
      window.clearTimeout(closeTimer);
      lastFocused = document.activeElement;

      panel.hidden = false;
      /* Reading a layout value forces the browser to apply the closed state
         first, so the opening transition actually runs. */
      void panel.offsetHeight;
      panel.classList.add('is-open');

      document.body.classList.add('has-menu-open');
      openButton.setAttribute('aria-expanded', 'true');
      closeButton.focus();
    }

    function close(returnFocus) {
      if (!isOpen()) return;

      panel.classList.remove('is-open');
      document.body.classList.remove('has-menu-open');
      openButton.setAttribute('aria-expanded', 'false');

      /* Hide it after the fade so it leaves the tab order completely. */
      closeTimer = window.setTimeout(function () {
        panel.hidden = true;
      }, reducedMotion() ? 0 : CLOSE_DURATION);

      if (returnFocus !== false) openButton.focus();
    }

    openButton.addEventListener('click', open);
    closeButton.addEventListener('click', function () {
      close();
    });

    /* Following a link closes the menu; the language buttons do not. */
    panel.addEventListener('click', function (event) {
      if (event.target.closest('a')) close(false);
    });

    document.addEventListener('keydown', function (event) {
      if (!isOpen()) return;

      if (event.key === 'Escape') {
        close();
        return;
      }

      /* Keep focus inside the menu while it is open. */
      if (event.key !== 'Tab') return;

      var items = focusable();
      if (!items.length) return;

      var first = items[0];
      var last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    /* The menu is for small screens only, so close it if the window grows. */
    window.matchMedia('(min-width: 56rem)').addEventListener('change', function (event) {
      if (event.matches) close(false);
    });

    panel.hidden = true;
    panel.classList.remove('is-open');
    openButton.setAttribute('aria-expanded', 'false');
  }

  /* 3. Header: solid after the hero edge, hides on the way down -------- */
  function setUpHeader() {
    var header = document.querySelector('[data-header]');
    if (!header) return;
    var lastY = window.scrollY;
    var queued = false;

    function update() {
      queued = false;
      var y = window.scrollY;
      header.classList.toggle('is-solid', y > 24);
      /* Only hide after real downward travel, and never near the top. */
      if (Math.abs(y - lastY) > 6) {
        header.classList.toggle('is-hidden', y > lastY && y > window.innerHeight * 0.6);
        lastY = y;
      }
    }

    window.addEventListener('scroll', function () {
      if (queued) return;
      queued = true;
      window.requestAnimationFrame(update);
    }, { passive: true });

    /* Keyboard users tabbing into the header always get it back. */
    header.addEventListener('focusin', function () { header.classList.remove('is-hidden'); });
    update();
  }

  /* Pause every looping animation while the tab is hidden. */
  function setUpVisibilityPause() {
    /* The blob's shape morph is SVG <animate>, which CSS cannot pause. */
    var blobs = Array.prototype.slice.call(document.querySelectorAll('.hero__blob'));
    function syncBlobs() {
      var stop = document.hidden || motionQuery.matches;
      blobs.forEach(function (svg) {
        if (!svg.pauseAnimations) return;
        if (stop) svg.pauseAnimations(); else svg.unpauseAnimations();
      });
    }
    syncBlobs();
    if (motionQuery.addEventListener) motionQuery.addEventListener('change', syncBlobs);
    document.addEventListener('visibilitychange', function () {
      document.body.classList.toggle('paused', document.hidden);
      syncBlobs();
    });
  }

  /* 4. Scroll-spy ---------------------------------------------------------- */
  function setUpScrollSpy() {
    var sections = document.querySelectorAll('[data-spy-section]');
    var links = document.querySelectorAll('[data-spy-link]');

    /* Only the home page has sections to follow. Everywhere else the plain
       aria-current="page" underline stays in charge. */
    if (!sections.length || !links.length) return;

    var nav = document.querySelector('.nav');
    if (nav) nav.classList.add('has-spy');

    var header = document.querySelector('[data-header]');
    var order = Array.prototype.slice.call(sections);
    var current = null;
    var queued = false;

    /* A section becomes the current one as soon as its top passes just under
       the sticky header.

       This reads the scroll position rather than watching intersections on
       purpose. The result is monotonic — it can only move one step at a time
       as you scroll — so the underline cannot flicker back and forth between
       two sections that sit close together. An IntersectionObserver band also
       cannot reach the last section: the page runs out of scroll before a
       short closing section ever gets high enough on the screen. */
    function activeSection() {
      /* Near the bottom the last section is what you are looking at, even
         though the page ran out of room to scroll it up to the line. */
      var BOTTOM_ZONE = 80;
      var reachedBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - BOTTOM_ZONE;
      if (reachedBottom) return order[order.length - 1];

      var line = (header ? header.offsetHeight : 60) + 24;
      var found = order[0];

      order.forEach(function (section) {
        if (section.getBoundingClientRect().top <= line) found = section;
      });

      return found;
    }

    function update() {
      queued = false;

      var section = activeSection();
      if (!section || section === current) return;
      current = section;

      var name = section.getAttribute('data-spy-section');
      links.forEach(function (link) {
        link.classList.toggle('is-active', link.getAttribute('data-spy-link') === name);
      });
    }

    /* One measurement per frame at most, so scrolling stays cheap. */
    function schedule() {
      if (queued) return;
      queued = true;
      window.requestAnimationFrame(update);
    }

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();
  }

  /* 5. Footer year --------------------------------------------------------- */
  function setUpYear() {
    var year = String(new Date().getFullYear());
    document.querySelectorAll('[data-year]').forEach(function (element) {
      element.textContent = year;
    });
  }

  /* 6. Technology ticker ---------------------------------------------------
     Built from the toolkit list on the page, so the technologies are written
     down once. The first group is read by screen readers; the copies that make
     the loop seamless are hidden from them. js/motion.js moves the track. */
  function setUpTicker() {
    var ticker = document.querySelector('[data-ticker]');
    var track = ticker && ticker.querySelector('[data-ticker-track]');
    var tools = document.querySelectorAll('[data-tools] .tool');
    if (!track || !tools.length) return;

    function group(hidden) {
      var list = document.createElement('ul');
      list.className = 'ticker__group';
      if (hidden) list.setAttribute('aria-hidden', 'true');
      tools.forEach(function (tool) {
        var item = document.createElement('li');
        item.className = 'ticker__item';
        item.setAttribute('style', tool.getAttribute('style'));
        item.innerHTML = '<span class="ticker__icon" aria-hidden="true"></span>';
        var name = document.createElement('span');
        name.textContent = tool.querySelector('.tool__name').textContent;
        item.appendChild(name);
        list.appendChild(item);
      });
      return list;
    }

    /* Three copies cover even very wide screens while the track moves by one. */
    track.appendChild(group(false));
    track.appendChild(group(true));
    track.appendChild(group(true));
  }

  setUpThemeToggle();
  setUpMenu();
  setUpHeader();
  setUpVisibilityPause();
  setUpScrollSpy();
  setUpYear();
  setUpTicker();
})();
