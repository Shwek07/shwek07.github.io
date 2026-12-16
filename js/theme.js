/* ==========================================================================
   Theme (light / dark)

   This file is loaded in the <head> WITHOUT defer, so the theme is applied
   before the page is painted. That prevents the white flash you would
   otherwise get when a returning visitor prefers dark mode.

   Order of preference:
   1. The theme the visitor picked before (saved in localStorage)
   2. Light, the default
   ========================================================================== */

(function () {
  'use strict';

  var STORAGE_KEY = 'shakeel-theme';
  var root = document.documentElement;
  var motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* The theme we mean to be on. See applyAnimated for why the data-theme
     attribute cannot be trusted as the source of truth. */
  var chosen;

  /* Tells the stylesheet that JavaScript is available. Anything that would
     hide content (scroll reveals, the skeleton) is behind this class. */
  root.classList.add('js');

  /* Arm the entrance animations before first paint so content does not flash
     and then hide. js/motion.js removes this class once it has taken over (or
     straight away if GSAP failed to load). The timer is a last-resort safety
     net: content is never left hidden. */
  if (!motionQuery.matches) {
    root.classList.add('motion-pending');
    window.setTimeout(function () {
      if (!root.classList.contains('motion-on')) root.classList.remove('motion-pending');
    }, 3500);
  }

  /* localStorage can throw in private mode, so every call is guarded. */
  function readSaved() {
    try {
      var value = localStorage.getItem(STORAGE_KEY);
      return value === 'light' || value === 'dark' ? value : null;
    } catch (error) {
      return null;
    }
  }

  function save(theme) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (error) {
      /* Saving is a nice-to-have, not a requirement. */
    }
  }

  function apply(theme) {
    root.setAttribute('data-theme', theme);
  }

  /* Eclipse reveal timing: slow start, long soft landing. */
  var DURATION = 850;
  var EASING = 'cubic-bezier(0.7, 0, 0.2, 1)';

  /* Registered (typed) properties let the circle's radius animate and drive
     both the new page's clip and the hole in the old page (see main.css), which
     leaves a hairline of accent on the edge. Without them we fall back to a
     plain clip, no edge. */
  var canEclipse = false;
  try {
    ['--eclipse-r', '--eclipse-x', '--eclipse-y'].forEach(function (name) {
      CSS.registerProperty({ name: name, syntax: '<length>', inherits: true, initialValue: '0px' });
    });
    canEclipse = true;
  } catch (error) {
    canEclipse = false;
  }

  /* Each switch gets a number, so cleanup from a switch that a quicker second
     click interrupted never strips the classes the newer one still needs. */
  var run = 0;
  var fadeTimer;

  /* Opens the new theme as a circle growing out of the toggle button.

     startViewTransition freezes a picture of the page, runs the callback, then
     shows a live picture of the result over it. The default cross-fade is
     switched off in CSS and replaced by a growing circle. Browsers without the
     API get a short colour cross-fade instead. */
  function applyAnimated(theme, origin) {
    var id = ++run;

    if (!origin || motionQuery.matches) {
      apply(theme);
      return;
    }

    if (typeof document.startViewTransition !== 'function') {
      root.classList.add('theme-fade');
      apply(theme);
      window.clearTimeout(fadeTimer);
      fadeTimer = window.setTimeout(function () { root.classList.remove('theme-fade'); }, 850);
      return;
    }

    /* Reach the furthest corner, so the circle always covers the viewport. */
    var radius = Math.ceil(Math.hypot(
      Math.max(origin.x, window.innerWidth - origin.x),
      Math.max(origin.y, window.innerHeight - origin.y)
    )) + 4;

    /* Pause page transitions before the "before" picture is taken, so the
       revealed page is already settled rather than fading inside the circle. */
    root.classList.add('theme-vt');
    if (canEclipse) root.classList.add('theme-eclipse');

    var transition = document.startViewTransition(function () {
      apply(theme);
    });

    /* Animated from here because the pseudo-elements need the measured button
       position, and WAAPI can address them directly.

       ready rejects when a transition is skipped, which happens on a second
       click while the first is still running. Nothing is wrong, so swallow it. */
    transition.ready.then(function () {
      var x = origin.x + 'px';
      var y = origin.y + 'px';
      var timing = { duration: DURATION, easing: EASING, fill: 'both' };

      if (canEclipse) {
        /* The edge colour is the incoming theme's accent, read after the switch. */
        var accent = getComputedStyle(root).getPropertyValue('--accent').trim() || '#BE2029';
        root.animate(
          {
            '--eclipse-r': ['0px', radius + 'px'],
            '--eclipse-x': [x, x],
            '--eclipse-y': [y, y],
            backgroundColor: [accent, accent]
          },
          Object.assign({ pseudoElement: '::view-transition-group(root)' }, timing)
        );
      } else {
        root.animate(
          { clipPath: ['circle(0px at ' + x + ' ' + y + ')', 'circle(' + radius + 'px at ' + x + ' ' + y + ')'] },
          Object.assign({ pseudoElement: '::view-transition-new(root)' }, timing)
        );
      }
    }).catch(function () {});

    transition.finished.catch(function () {}).then(function () {
      if (id !== run) return;
      root.classList.remove('theme-vt', 'theme-eclipse');
    });
  }

  /* Light is the default; only a saved choice changes that. */
  chosen = readSaved() || 'light';
  apply(chosen);

  /* Small API used by js/main.js to wire up the button in the navigation. */
  window.Theme = {
    current: function () {
      return chosen;
    },

    /* origin is an optional { x, y } in viewport coordinates: the point the
       circular wipe grows from. Without it the theme switches instantly. */
    set: function (theme, origin) {
      chosen = theme;
      save(theme);
      applyAnimated(theme, origin);
    },

    toggle: function (origin) {
      var next = this.current() === 'dark' ? 'light' : 'dark';
      this.set(next, origin);
      return next;
    }
  };
})();
