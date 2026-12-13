/* ==========================================================================
   Motion (GSAP + ScrollTrigger, loaded from cdnjs)

   Everything here is an enhancement. The page is complete without it:
   theme.js only hides animated elements while "motion-pending" is on <html>,
   and this file removes that class whether or not GSAP loaded.

   Timing system: hovers 180-300ms (CSS), reveals 0.5-0.8s, staggers 60-100ms,
   reveal distance 15-30px. Transforms and opacity only.

   1. Hero: entrance, pointer parallax, scroll parallax
   2. Oversized lines rising out of a mask (closer + page titles)
   3. Block reveals (batched, once)
   4. Project image reveal
   5. Magnetic buttons
   ========================================================================== */

(function () {
  'use strict';

  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  function release() {
    root.classList.remove('motion-pending');
  }

  if (!window.gsap || !window.ScrollTrigger || reduce.matches) {
    release();
    return;
  }

  var gsap = window.gsap;
  var ScrollTrigger = window.ScrollTrigger;
  gsap.registerPlugin(ScrollTrigger);
  root.classList.add('motion-on');
  ScrollTrigger.config({ ignoreMobileResize: true });

  var EASE = 'power3.out';
  var REVEAL = 0.7;
  var STAGGER = 0.08;
  var RISE = 24;

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* 1. Hero ---------------------------------------------------------------- */
  var hero = $('.hero');
  if (hero) {
    var letters = $$('.hero__l', hero);
    var figure = $('[data-hero-figure]', hero);
    var blobWrap = $('[data-blob]', hero);
    var blob = $('.hero__blob', hero);
    var blobLine = $('.hero__blob-line', hero);
    var blobDots = $('.hero__blob-dots', hero);
    var img = $('.hero__img', hero);
    var word = $('.hero__word', hero);
    var textBits = $$('.hero__intro > *, .hero__aside', hero);
    var meta = $('.hero__meta', hero);

    /* Start states go in inline before the pending class is dropped, so
       nothing flashes. y:0 resets the px offset GSAP would otherwise read
       from the stylesheet's translateY. */
    gsap.set(letters, { y: 0, yPercent: 115 });
    gsap.set(figure, { autoAlpha: 0, y: 28 });
    gsap.set(blobWrap, { scale: 0.92, transformOrigin: '50% 100%' });
    if (blobLine) gsap.set(blobLine, { strokeDasharray: 1, strokeDashoffset: 1 });
    gsap.set(blobDots, { autoAlpha: 0 });
    gsap.set(textBits, { autoAlpha: 0, y: 20 });
    gsap.set(meta, { autoAlpha: 0 });
    release();

    gsap.timeline({ defaults: { ease: EASE }, delay: 0.05 })
      .to(meta, { autoAlpha: 1, duration: 0.6 }, 0)
      .to(letters, { yPercent: 0, duration: 0.8, stagger: 0.06, ease: 'power4.out' }, 0.05)
      .to(figure, { autoAlpha: 1, y: 0, duration: 0.8 }, 0.3)
      .to(blobWrap, { scale: 1, duration: 0.9 }, 0.3)
      .to(blobLine, { strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut' }, 0.55)
      .to(blobDots, { autoAlpha: 1, duration: 1.2, stagger: 0.2, ease: 'power1.out' }, 0.9)
      .to(textBits, { autoAlpha: 1, y: 0, duration: REVEAL, stagger: STAGGER }, 0.5);

    var mm = gsap.matchMedia();

    /* Pointer parallax: portrait and blob lean gently towards the cursor, the
       blob a little further, which reads as depth. Desktop pointers only. */
    mm.add('(min-width: 64rem) and (hover: hover) and (pointer: fine)', function () {
      var imgX = gsap.quickTo(img, 'x', { duration: 0.8, ease: 'power3.out' });
      var imgY = gsap.quickTo(img, 'y', { duration: 0.8, ease: 'power3.out' });
      var blobX = gsap.quickTo(blobWrap, 'x', { duration: 1, ease: 'power3.out' });
      var blobY = gsap.quickTo(blobWrap, 'y', { duration: 1, ease: 'power3.out' });

      function move(event) {
        var nx = event.clientX / window.innerWidth - 0.5;
        var ny = event.clientY / window.innerHeight - 0.5;
        imgX(nx * 10); imgY(ny * 6);
        blobX(nx * -18); blobY(ny * -10);
      }
      function reset() { imgX(0); imgY(0); blobX(0); blobY(0); }

      hero.addEventListener('pointermove', move, { passive: true });
      hero.addEventListener('pointerleave', reset);
      return function () {
        hero.removeEventListener('pointermove', move);
        hero.removeEventListener('pointerleave', reset);
        gsap.set([img, blobWrap], { x: 0, y: 0 });
      };
    });

    /* Scroll parallax into the projects. scrub:true follows the scrollbar
       exactly, so fast flicks never lag or stack up tweens. */
    mm.add('(min-width: 48rem)', function () {
      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true }
      })
        .to(word, { yPercent: 18 }, 0)
        .to(figure, { y: -32 }, 0)
        .to(blob, { y: -60 }, 0);
    });
    mm.add('(max-width: 47.99rem)', function () {
      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true }
      })
        .to(word, { yPercent: 14 }, 0)
        .to(blob, { y: -30 }, 0);
    });
  } else {
    release();
  }

  /* 2. Oversized lines ----------------------------------------------------- */
  $$('[data-closer]').forEach(function (title) {
    var lines = $$('.line > span', title);
    var side = title.closest('.closer__grid') ? $('.closer__side', title.closest('.closer__grid')) : null;
    gsap.set(lines, { yPercent: 110 });
    if (side) gsap.set(side, { autoAlpha: 0, y: RISE });

    var tl = gsap.timeline({ scrollTrigger: { trigger: title, start: 'top 88%', once: true } });
    tl.to(lines, { yPercent: 0, duration: 0.8, ease: 'power4.out', stagger: 0.09 });
    if (side) tl.to(side, { autoAlpha: 1, y: 0, duration: REVEAL, ease: EASE }, 0.25);
  });

  /* 3. Block reveals ------------------------------------------------------- */
  var blocks = $$('[data-reveal]').filter(function (el) {
    return !el.closest('.hero') && !el.classList.contains('closer__side');
  });
  gsap.set(blocks, { autoAlpha: 0, y: RISE });
  ScrollTrigger.batch(blocks, {
    start: 'top 92%',
    once: true,
    onEnter: function (batch) {
      gsap.to(batch, { autoAlpha: 1, y: 0, duration: REVEAL, ease: EASE, stagger: STAGGER, overwrite: true });
    }
  });

  /* Section headings that are not marked individually rise with the rest. */
  /* Section intros fade up in order: label, heading, supporting text. */
  var intros = $$('.shead, .about > div:first-child, .split > div:first-child');
  intros.forEach(function (intro) {
    var parts = $$(':scope > .label, :scope > .h2, :scope > div > .label, :scope > div > .h2, :scope > .shead__note', intro);
    if (!parts.length) return;
    gsap.from(parts, {
      autoAlpha: 0, y: RISE, duration: REVEAL, ease: EASE, stagger: STAGGER,
      scrollTrigger: { trigger: intro, start: 'top 90%', once: true }
    });
  });

  /* 4. Project images: a soft clip reveal, then the image settles. --------- */
  $$('.proj__media').forEach(function (media) {
    var image = $('img', media);
    var st = { trigger: media, start: 'top 92%', once: true };
    gsap.fromTo(media, { clipPath: 'inset(8% 0% 0% 0%)' }, {
      clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: EASE, scrollTrigger: st
    });
    gsap.fromTo(image, { scale: 1.08 }, {
      scale: 1.001, duration: 0.8, ease: EASE, clearProps: 'transform', scrollTrigger: st
    });
  });

  /* 5. Magnetic buttons ---------------------------------------------------- */
  if (finePointer.matches) {
    $$('[data-magnetic]').forEach(function (button) {
      var toX = gsap.quickTo(button, 'x', { duration: 0.3, ease: 'power3.out' });
      var toY = gsap.quickTo(button, 'y', { duration: 0.3, ease: 'power3.out' });
      button.addEventListener('pointermove', function (event) {
        var box = button.getBoundingClientRect();
        toX((event.clientX - box.left - box.width / 2) * 0.22);
        toY((event.clientY - box.top - box.height / 2) * 0.3);
      });
      button.addEventListener('pointerleave', function () { toX(0); toY(0); });
    });
  }

  /* 6. Technology ticker ---------------------------------------------------
     The track moves left by exactly one group, then wraps: the copies make
     the seam invisible. Speed is in px per second, so it feels the same on
     every screen. Hovering eases the speed down to zero and back, so it
     never jumps or restarts. */
  var ticker = $('[data-ticker]');
  var track = ticker && $('[data-ticker-track]', ticker);
  if (track && track.firstElementChild) {
    var SPEED = 42;
    var loop = null;
    var hovering = false;

    var build = function () {
      var progress = loop ? loop.progress() : 0;
      if (loop) loop.kill();
      var width = track.firstElementChild.offsetWidth;
      gsap.set(track, { x: 0 });
      loop = gsap.to(track, { x: -width, duration: width / SPEED, ease: 'none', repeat: -1 });
      loop.progress(progress);
      if (hovering) loop.timeScale(0);
    };
    var settle = function () {
      gsap.to(loop, { timeScale: hovering ? 0 : 1, duration: 0.6, ease: 'power2.out', overwrite: true });
    };

    build();
    ticker.addEventListener('pointerenter', function () { hovering = true; settle(); });
    ticker.addEventListener('pointerleave', function () { hovering = false; settle(); });

    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(build, 150);
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(build);
  }

  /* 7. Toolkit: logos in each category follow the category in. ----------- */
  $$('.kit').forEach(function (kit) {
    var tools = $$('.tool', kit);
    gsap.set(tools, { autoAlpha: 0, y: 12 });
    ScrollTrigger.create({
      trigger: kit, start: 'top 88%', once: true,
      onEnter: function () {
        gsap.to(tools, { autoAlpha: 1, y: 0, duration: 0.5, ease: EASE, stagger: 0.04, delay: 0.15 });
      }
    });
  });

  /* Safety net for very fast scrolling or jumps: once scrolling stops,
     anything above the bottom of the screen that is still hidden comes in. */
  ScrollTrigger.addEventListener('scrollEnd', function () {
    $$('[data-reveal], .tool, .shead .label, .shead .h2, .shead__note, .split .label, .split .h2').forEach(function (el) {
      if (el.getBoundingClientRect().top > window.innerHeight) return;
      if (gsap.getProperty(el, 'autoAlpha') < 1) {
        gsap.to(el, { autoAlpha: 1, y: 0, duration: 0.4, ease: EASE, overwrite: 'auto' });
      }
    });
    $$('.line > span').forEach(function (el) {
      if (el.getBoundingClientRect().top > window.innerHeight + el.offsetHeight) return;
      if (gsap.getProperty(el, 'yPercent') !== 0) gsap.to(el, { yPercent: 0, duration: 0.5, ease: EASE, overwrite: 'auto' });
    });
  });

  /* Fonts change line heights; measure again once they are in. */
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
  }
})();
