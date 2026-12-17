/* ==========================================================================
   Projects: the one place where projects are defined.

   Both the homepage selection (data-projects="featured") and the full index
   on work.html (data-projects="all") are rendered from the list below. To add
   a project: add an entry here and put three screenshots in img/projects/:
     <id>.webp (1600 x 1000), <id>-900.webp (900 x 563), <id>-m.webp (480 wide)

   Text is registered with js/i18n.js, so the language switch keeps working
   through the usual data-i18n attributes.

   Loaded after GSAP + ScrollTrigger and before main.js / motion.js.
   ========================================================================== */

(function () {
  'use strict';

  /* stage / stageDark: preview background in light / dark theme, taken from
     each site's own branding. ink / inkDark: the colour that reads on it.
     group: 'websites' or 'platforms', used by the filter on the work page. */
  var PROJECTS = [
    {
      id: 'sancesy', name: 'Sancesy Seafood & Grill', featured: true, group: 'websites',
      url: 'https://sancesy.excalevo.com/nl', host: 'sancesy.excalevo.com',
      stage: '#2B2724', ink: '#F7F2E8',
      stack: ['Next.js', 'React', 'Vercel'],
      en: {
        cat: 'Restaurant / Hospitality',
        kind: 'Seafood boils in Paramaribo, made to share.',
        desc: 'A website for a seafood restaurant in Paramaribo. Visitors choose a boil in four sizes, discover the four sauces and browse the full menu of food, drinks and hookah. Opening hours, the address and table reservations via WhatsApp are always close by, in Dutch, English and Spanish.'
      },
      nl: {
        cat: 'Restaurant / Horeca',
        kind: 'Seafood boils in Paramaribo, om samen te delen.',
        desc: 'Een website voor een seafoodrestaurant in Paramaribo. Bezoekers kiezen een boil in vier formaten, ontdekken de vier sauzen en bladeren door het volledige menu met eten, drinken en hookah. Openingstijden, het adres en reserveren via WhatsApp zijn altijd dichtbij, in het Nederlands, Engels en Spaans.'
      }
    },
    {
      id: 'elektrio', name: 'Elektrio', featured: true, group: 'websites',
      url: 'https://excalevo-demo.vercel.app/', host: 'excalevo-demo.vercel.app',
      stage: '#1B2A3D', ink: '#F4F6F9',
      stack: ['Next.js', 'React', 'Vercel'],
      en: {
        cat: 'Electrical services / Business',
        kind: 'Electrical work, explained without jargon.',
        desc: 'A website for an electrical services company: fault repair, new installations and connections, inspections and air conditioning. An interactive house lets visitors switch the lights in each room on and off, and an air conditioning demo walks through cooling, installation and maintenance. Quotes are requested through a form, in Dutch or English.'
      },
      nl: {
        cat: 'Elektra / Dienstverlening',
        kind: 'Elektra, uitgelegd zonder vakjargon.',
        desc: 'Een website voor een elektrabedrijf: storingen verhelpen, nieuwe installaties en aansluitingen, keuringen en airconditioning. In een interactief huis zetten bezoekers per ruimte het licht aan of uit, en een airco-demo laat koelen, installeren en onderhouden zien. Offertes worden aangevraagd via een formulier, in het Nederlands of Engels.'
      }
    },
    {
      id: 'carglobal', name: 'CarGlobal', featured: true, group: 'platforms',
      url: 'https://carglobal.vercel.app/', host: 'carglobal.vercel.app',
      stage: '#E6E5E1', ink: '#111111', stageDark: '#1C1C1C', inkDark: '#F2F2F2',
      stack: ['Next.js', 'React', 'Vercel'],
      en: {
        cat: 'SaaS / Car dealerships',
        kind: 'Websites for car dealerships, managed without code.',
        desc: 'A website platform for car dealerships. Every dealer gets a branded site with a light and a dark theme, manages cars, variants, photos and prices from a no-code admin panel and can go live on their own domain. Buyers search and filter by price, brand and year, and cars on sale get their own section.'
      },
      nl: {
        cat: 'SaaS / Autodealers',
        kind: 'Websites voor autodealers, beheerd zonder code.',
        desc: 'Een websiteplatform voor autodealers. Elke dealer krijgt een site in de eigen huisstijl met een licht en een donker thema, beheert auto’s, varianten, foto’s en prijzen vanuit een adminpaneel zonder code en kan live gaan op een eigen domein. Kopers zoeken en filteren op prijs, merk en bouwjaar, en auto’s in de aanbieding krijgen een eigen sectie.'
      }
    },
    {
      id: 'bookinsteps', name: 'BookInSteps', featured: true, group: 'platforms',
      url: 'https://bookinsteps.vercel.app/', host: 'bookinsteps.vercel.app',
      stage: '#2A1F5C', ink: '#F1EEFF',
      stack: ['Vercel'], /* TODO Shakeel: add the technologies you actually used. */
      en: {
        cat: 'Booking / Web app',
        kind: 'A booking in four steps, not five phone calls.',
        desc: 'A booking system for barbers, salons and other service businesses. Customers book online at any time of day: they choose a service, a date and a time, add their details and they are booked. The business manages all of its appointments in one place.'
      },
      nl: {
        cat: 'Boeken / Webapp',
        kind: 'Boeken in vier stappen, niet in vijf telefoontjes.',
        desc: 'Een boekingssysteem voor kappers, salons en andere dienstverleners. Klanten boeken op elk moment van de dag online: ze kiezen een dienst, een datum en een tijd, vullen hun gegevens in en de afspraak staat. De zaak beheert al haar afspraken op één plek.'
      }
    },
    {
      id: 'olliano', name: 'Olliano', featured: true, group: 'websites',
      url: 'https://olliano.vercel.app/nl', host: 'olliano.vercel.app',
      stage: '#13241A', ink: '#F4F2EC',
      stack: ['Next.js', 'React', 'Vercel'],
      en: {
        cat: 'Outdoor maintenance / Services',
        kind: 'From overgrown to perfect.',
        desc: 'A website for a lawn care and outdoor maintenance company in Suriname: mowing, clearing overgrown land, weeding and pressure cleaning of fences, facades, terraces and roofs. A before-and-after slider shows the difference on a lawn, a terrace and a roof, and a project gallery shows real jobs. The quote form puts together a request that is sent through WhatsApp. Available in Dutch and English.'
      },
      nl: {
        cat: 'Buitenonderhoud / Dienstverlening',
        kind: 'Van wildgroei naar perfectie.',
        desc: 'Een website voor een bedrijf in grasbeheer en buitenonderhoud in Suriname: maaien, overwoekerde terreinen vrijmaken, onkruid verwijderen en schuttingen, gevels, terrassen en daken hogedrukreinigen. Een voor-en-na-slider laat het verschil zien bij een grasveld, een terras en een dak, en een projectgalerij toont echte klussen. Het offerteformulier stelt een aanvraag samen die via WhatsApp wordt verstuurd. Beschikbaar in het Nederlands en Engels.'
      }
    },
    {
      id: 'asstream', name: 'AS Stream', featured: true, group: 'platforms',
      url: 'https://www.as-stream.com/', host: 'as-stream.com',
      stage: '#1D1233', ink: '#EEEBF6',
      stack: ['Next.js', 'React', 'Vercel'],
      en: {
        cat: 'E-commerce / Ordering platform',
        kind: 'Netflix subscriptions in Suriname, paid locally.',
        desc: 'An ordering platform for an independent reseller of Netflix subscriptions in Suriname. Customers pick a period from one to twelve months with prices in SRD, confirm the order with a six-digit code sent by email, pay by bank transfer or in cash and can track their order afterwards. Questions are answered in an FAQ and through WhatsApp.'
      },
      nl: {
        cat: 'E-commerce / Bestelplatform',
        kind: 'Netflix-abonnementen in Suriname, lokaal betaald.',
        desc: 'Een bestelplatform voor een onafhankelijke wederverkoper van Netflix-abonnementen in Suriname. Klanten kiezen een periode van één tot twaalf maanden met prijzen in SRD, bevestigen hun bestelling met een zescijferige code per e-mail, betalen per overschrijving of contant en kunnen hun bestelling daarna volgen. Vragen worden beantwoord in een FAQ en via WhatsApp.'
      }
    },
    {
      id: 'excalevo', name: 'Excalevo', group: 'websites',
      url: 'https://www.excalevo.com/', host: 'excalevo.com',
      stage: '#EFE6DA', ink: '#14213D', stageDark: '#1E1913', inkDark: '#F6EFE6',
      stack: ['Next.js', 'React', 'Vercel'],
      en: {
        cat: 'Digital studio / Business website',
        kind: 'Websites, software and automation for businesses.',
        desc: 'The website of Excalevo, which designs, builds and maintains websites, software and automations for businesses. It covers the services and the process from the first conversation to launch, with an interactive before-and-after slider, packages and prices, and a contact form to start a project request.'
      },
      nl: {
        cat: 'Digitale studio / Bedrijfswebsite',
        kind: 'Websites, software en automatisering voor bedrijven.',
        desc: 'De website van Excalevo, dat websites, software en automatiseringen voor bedrijven ontwerpt, bouwt en onderhoudt. De site behandelt de diensten en het proces van het eerste gesprek tot de lancering, met een interactieve voor-en-na-slider, pakketten en prijzen, en een contactformulier om een projectaanvraag te starten.'
      }
    },
    {
      id: 'burgerking', name: 'Burger King Suriname', group: 'websites',
      url: 'https://burgerkingsuriname.vercel.app/', host: 'burgerkingsuriname.vercel.app',
      stage: '#2B130A', ink: '#F8F1E5',
      stack: ['Next.js', 'React', 'Vercel'],
      en: {
        cat: 'Fast food / Concept',
        kind: 'Flame-grilled favourites, close to home in Paramaribo.',
        desc: 'A concept website for the two Burger King restaurants in Paramaribo. Visitors can browse value menu deals and a menu of 38 products by category, with search and product details. Each location has its address, phone number, opening hours and a route link, and a section explains how ordering works per restaurant. Available in Dutch, English and Spanish, with a light and a dark theme.'
      },
      nl: {
        cat: 'Fastfood / Concept',
        kind: 'Vlamgegrilde favorieten, gewoon in Paramaribo.',
        desc: 'Een conceptwebsite voor de twee Burger King-restaurants in Paramaribo. Bezoekers bekijken Value Menu-deals en een menu van 38 producten per categorie, met zoeken en productdetails. Per locatie staan adres, telefoonnummer, openingstijden en een routelink, en een sectie legt uit hoe bestellen per restaurant werkt. Beschikbaar in het Nederlands, Engels en Spaans, met een licht en een donker thema.'
      }
    },
    {
      id: 'wollys', name: 'Wolly\'s', group: 'websites',
      url: 'https://wollys.vercel.app/', host: 'wollys.vercel.app',
      stage: '#0F0C0A', ink: '#F7F0E6',
      stack: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
      en: {
        cat: 'Restaurant / Burgers',
        kind: 'The Wolly Burger, since 1980.',
        desc: 'A website for Wolly\'s, the Paramaribo burger chain known for the Wolly Burger since 1980. A branded intro plays on the first visit, the menu can be searched and filtered by category, and an interactive section lets visitors build the Wolly Burger layer by layer by holding a button. The three locations show whether they are open right now, alongside a gallery and an FAQ. Available in Dutch, English and Spanish, with a light and a dark theme.'
      },
      nl: {
        cat: 'Restaurant / Burgers',
        kind: 'De Wolly Burger, sinds 1980.',
        desc: 'Een website voor Wolly\'s, de burgerketen uit Paramaribo die sinds 1980 bekend is om de Wolly Burger. Bij het eerste bezoek speelt een intro in de huisstijl, het menu is te doorzoeken en per categorie te filteren, en in een interactieve sectie bouw je de Wolly Burger laag voor laag op door een knop ingedrukt te houden. Bij de drie locaties zie je of ze nu open zijn, met daarnaast een galerij en een FAQ. Beschikbaar in het Nederlands, Engels en Spaans, met een licht en een donker thema.'
      }
    },
    {
      id: 'freshbbq', name: 'Fresh BBQ', group: 'websites',
      url: 'https://freshbbq.vercel.app/', host: 'freshbbq.vercel.app',
      stage: '#12100F', ink: '#F5EFE7',
      stack: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
      en: {
        cat: 'Restaurant / Bar & Grill',
        kind: 'One BBQ, two locations in Paramaribo.',
        desc: 'A website for a bar & grill with two locations in Paramaribo. The homepage lets visitors choose between Zuid and Noord, and each location has its own page with a filterable, searchable menu, a weekly special, opening hours with a map, reviews, a gallery and an FAQ. Available in English and Dutch, with a light and a dark theme.'
      },
      nl: {
        cat: 'Restaurant / Bar & Grill',
        kind: 'Eén BBQ, twee locaties in Paramaribo.',
        desc: 'Een website voor een bar & grill met twee locaties in Paramaribo. Op de homepage kiezen bezoekers tussen Zuid en Noord, en elke locatie heeft een eigen pagina met een menu dat je kunt filteren en doorzoeken, een weekspecial, openingstijden met een kaart, reviews, een galerij en een FAQ. Beschikbaar in het Engels en Nederlands, met een licht en een donker thema.'
      }
    },
    {
      id: 'nvsoma', name: 'NV Soma Apotheek', group: 'websites',
      url: 'https://nvsoma.vercel.app/', host: 'nvsoma.vercel.app',
      stage: '#E6F2EA', ink: '#14251D',
      stack: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
      en: {
        cat: 'Healthcare / Pharmacy',
        kind: 'Pharmacy care with a personal touch.',
        desc: 'A website for a pharmacy with three locations in Paramaribo and Wanica. It presents the prescription service, health consultations and personal care, and each location has its opening hours with buttons to call, send a WhatsApp message or get directions. An FAQ covers prescriptions, accepted insurers, home delivery and medication advice. Available in Dutch, English and Spanish, with a light and a dark theme.'
      },
      nl: {
        cat: 'Zorg / Apotheek',
        kind: 'Apotheekzorg met persoonlijke aandacht.',
        desc: 'Een website voor een apotheek met drie locaties in Paramaribo en Wanica. De site laat de receptservice, gezondheidsconsulten en persoonlijke zorg zien, en elke locatie heeft openingstijden met knoppen om te bellen, te WhatsAppen of de route te openen. Een FAQ beantwoordt vragen over recepten, geaccepteerde verzekeraars, thuisbezorging en medicatieadvies. Beschikbaar in het Nederlands, Engels en Spaans, met een licht en een donker thema.'
      }
    },
    {
      id: 'mohanlal', name: 'Mohanlal Vis', group: 'websites',
      url: 'https://mohanlal-vis.vercel.app/nl', host: 'mohanlal-vis.vercel.app',
      stage: '#0C2E45', ink: '#F2F7FA',
      stack: ['Next.js', 'React', 'Vercel'],
      en: {
        cat: 'Food / Local business',
        kind: 'Fresh and smoked fish from Paramaribo.',
        desc: 'A website for a fish processing company and smokehouse in Paramaribo. It presents the range, from whole fish and steaks to fillets and salted and smoked fish, shows how the fish is processed, introduces the three businesses at the same address and has a photo gallery. Customers ask about today’s catch via WhatsApp.'
      },
      nl: {
        cat: 'Voeding / Lokaal bedrijf',
        kind: 'Verse en gerookte vis uit Paramaribo.',
        desc: 'Een website voor een visverwerker en rokerij in Paramaribo. De site toont het assortiment, van hele vis en steaks tot filets en gezouten en gerookte vis, laat zien hoe de vis wordt verwerkt, stelt de drie bedrijven op hetzelfde adres voor en heeft een fotogalerij. Klanten vragen via WhatsApp wat er vandaag binnen is.'
      }
    },
    {
      id: 'autobot', name: 'AutoBot', group: 'platforms',
      url: 'https://autobot-unasat.vercel.app/', host: 'autobot-unasat.vercel.app',
      stage: '#1B1C21', ink: '#F2F4F7',
      stack: ['Next.js', 'React', 'Google OAuth', 'Vercel'],
      en: {
        cat: 'Automotive / Platform',
        kind: 'Car parts, matched to your car.',
        desc: 'A car parts platform where you first select your car and then only see the parts that actually fit it. There is a chatbot that helps you search, you can log in with your Google account and you can reserve the parts you find instead of ordering straight away.'
      },
      nl: {
        cat: 'Automotive / Platform',
        kind: 'Auto-onderdelen die passen op jouw auto.',
        desc: 'Een platform voor auto-onderdelen waarbij je eerst je auto kiest en daarna alleen de onderdelen ziet die er echt op passen. Er zit een chatbot in die helpt met zoeken, je kunt inloggen met je Google-account en je kunt onderdelen reserveren in plaats van direct bestellen.'
      }
    },
    {
      id: 'tireshop', name: 'Tireshop', group: 'websites',
      url: 'https://shakeel-tireshop.vercel.app/nl', host: 'shakeel-tireshop.vercel.app',
      stage: '#E3E7F4', ink: '#0B1033', stageDark: '#121937', inkDark: '#EEF1FB',
      stack: ['Next.js', 'React', 'Vercel'],
      en: {
        cat: 'Automotive / Service',
        kind: 'A tyre service, with a tyre you can spin.',
        desc: 'A website for a tyre service: fitting and replacing tyres, wheel balancing and tyre checks. The opening section has an interactive 360° tyre you can spin, and the contact form puts together a visit request that is sent through WhatsApp. Available in Dutch and English, with a light and a dark theme.'
      },
      nl: {
        cat: 'Automotive / Dienstverlening',
        kind: 'Bandenservice, met een band die je zelf laat draaien.',
        desc: 'Een website voor een bandenservice: banden monteren en vervangen, wielbalancering en bandencontrole. Bovenaan staat een interactieve 360°-band die je zelf kunt laten draaien, en het contactformulier stelt een bezoekaanvraag samen die via WhatsApp wordt verstuurd. Beschikbaar in het Nederlands en Engels, met een licht en een donker thema.'
      }
    }
  ];

  /* Rhythms. Homepage: a feature, staggered pairs and a wide split.
     Projects page: a feature, a clean two-column grid, and a split row now
     and then for variety. A lone item at the end of a pair always becomes a
     split row, so filtering never leaves an empty grid cell. */
  var RHYTHM_HOME = ['feature', 'pair', 'pair', 'wide', 'pair', 'pair'];
  var RHYTHM_INDEX = ['feature', 'pair', 'pair', 'pair', 'pair', 'wide', 'pair', 'pair', 'wide-flip'];

  var I18n = window.I18n;
  var root = document.documentElement;
  var t = function (key) { return I18n ? I18n.t(key) : key; };

  /* Register the project strings with the language system. */
  if (I18n && I18n.add) {
    ['en', 'nl'].forEach(function (lang) {
      var dict = {};
      PROJECTS.forEach(function (p) {
        dict['pj.' + p.id + '.cat'] = p[lang].cat;
        dict['pj.' + p.id + '.kind'] = p[lang].kind;
        dict['pj.' + p.id + '.desc'] = p[lang].desc;
      });
      I18n.add(lang, dict);
    });
  }

  var ARROW = '<span class="arr" aria-hidden="true">' +
    '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3.5 10.5l7-7M4.5 3.5h6v6"/></svg>' +
    '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3.5 10.5l7-7M4.5 3.5h6v6"/></svg></span>';

  var SIZES = {
    feature: '(min-width: 48rem) 66vw, 90vw',
    pair: '(min-width: 48rem) 44vw, 90vw',
    wide: '(min-width: 48rem) 52vw, 90vw'
  };

  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }

  function card(p, layout, opts) {
    var base = layout.replace('-flip', '');
    var classes = 'pj pj--' + base +
      (layout.indexOf('-flip') > -1 ? ' pj--flip' : '') +
      (opts.offset ? ' pj--offset' : '') +
      (opts.detail ? ' pj--detail' : '');
    var style = '--pj-stage:' + p.stage + ';--pj-ink:' + p.ink +
      ';--pj-stage-d:' + (p.stageDark || p.stage) + ';--pj-ink-d:' + (p.inkDark || p.ink);
    var img = 'img/projects/' + p.id;
    var key = 'pj.' + p.id;

    /* Projects page: stack + live link always visible, the longer description
       in a native disclosure, so it works with keyboard and touch as is. */
    var more = opts.detail
      ? '<div class="pj__more">' +
          '<dl class="pj__meta">' +
            '<div><dt data-i18n="proj.stack">' + t('proj.stack') + '</dt><dd>' + esc(p.stack.join(' / ')) + '</dd></div>' +
            '<div><dt data-i18n="proj.live">' + t('proj.live') + '</dt><dd><a class="link" href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.host) + '<span class="sr-only" data-i18n="proj.newTab">' + t('proj.newTab') + '</span></a></dd></div>' +
          '</dl>' +
          '<details class="pj__details">' +
            '<summary><span data-i18n="proj.more">' + t('proj.more') + '</span><span class="pj__plus" aria-hidden="true"></span></summary>' +
            '<p class="pj__desc" data-i18n="' + key + '.desc">' + t(key + '.desc') + '</p>' +
          '</details>' +
        '</div>'
      : '';

    return '<article class="' + classes + '" data-group="' + p.group + '" style="' + style + '">' +
      '<a class="pj__stage" href="' + p.url + '" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">' +
        '<span class="pj__scene">' +
          '<span class="pj__desk"><img src="' + img + '.webp" srcset="' + img + '-900.webp 900w, ' + img + '.webp 1600w" sizes="' + SIZES[base] + '" width="1600" height="1000" alt="" loading="lazy" decoding="async"></span>' +
          '<span class="pj__phone"><img src="' + img + '-m.webp" width="480" height="1039" alt="" loading="lazy" decoding="async"></span>' +
        '</span>' +
        '<span class="pj__cursor"><span data-i18n="proj.view">' + t('proj.view') + '</span>' + ARROW + '</span>' +
      '</a>' +
      '<div class="pj__info">' +
        '<span class="pj__num">' + pad(p.n) + '</span>' +
        '<div class="pj__head">' +
          '<p class="pj__cat" data-i18n="' + key + '.cat">' + t(key + '.cat') + '</p>' +
          '<h3 class="pj__name"><a class="pj__link" href="' + p.url + '" target="_blank" rel="noopener"><span class="pj__title">' + esc(p.name) + '</span><span class="sr-only" data-i18n="proj.newTab">' + t('proj.newTab') + '</span></a></h3>' +
          '<p class="pj__kind" data-i18n="' + key + '.kind">' + t(key + '.kind') + '</p>' +
        '</div>' +
        '<span class="pj__arrow" aria-hidden="true">' + ARROW + '</span>' +
        more +
      '</div>' +
    '</article>';
  }

  function render(list, mount, opts) {
    var rhythm = opts.rhythm;
    var html = '';
    var pairIndex = 0;
    var prev = '';
    list.forEach(function (p, i) {
      var layout = rhythm[i % rhythm.length];
      if (layout === 'pair' && pairIndex % 2 === 0 && i === list.length - 1) {
        layout = prev === 'wide' ? 'wide-flip' : 'wide';
      }
      prev = layout.replace('-flip', '');
      var offset = false;
      if (layout === 'pair') { offset = opts.offsets && pairIndex % 2 === 1; pairIndex++; } else { pairIndex = 0; }
      html += card(p, layout, { detail: opts.detail, offset: offset });
    });
    mount.innerHTML = html;
  }

  PROJECTS.forEach(function (p, i) { p.n = i + 1; });

  /* --- Motion -------------------------------------------------------------
     Reveals: each preview rises out of a mask while the scene settles, then
     number, category, title and text follow in order. Feature and split rows
     get a light scroll parallax, the phone a little more than the desktop.
     On hover the two layers drift apart slightly with the pointer.
     scrub:true follows the scrollbar, so fast scrolling never queues tweens. */
  var gsap = window.gsap;
  var ST = window.ScrollTrigger;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  var canAnimate = !!(gsap && ST) && !reduce.matches;
  if (canAnimate) gsap.registerPlugin(ST);
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var BITS = '.pj__num, .pj__cat, .pj__name, .pj__kind, .pj__arrow, .pj__more';

  function reveal(mount) {
    if (!canAnimate) return [];
    return $$('.pj', mount).map(function (el) {
      var stage = el.querySelector('.pj__stage');
      var scene = el.querySelector('.pj__scene');
      var bits = el.querySelectorAll(BITS);
      gsap.set(stage, { clipPath: 'inset(14% 0% 0% 0%)', y: 28 });
      gsap.set(scene, { scale: 1.06, transformOrigin: '50% 100%' });
      gsap.set(bits, { autoAlpha: 0, y: 18 });
      return gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 90%', once: true } })
        .to(stage, { clipPath: 'inset(0% 0% 0% 0%)', y: 0, duration: 1, ease: 'power3.out' }, 0)
        .to(scene, { scale: 1, duration: 1.1, ease: 'power3.out' }, 0)
        .to(bits, { autoAlpha: 1, y: 0, duration: 0.65, ease: 'power3.out', stagger: 0.06 }, 0.25);
    });
  }

  /* Used after a filter change: cards come in together, quickly. */
  function enter(mount) {
    if (!canAnimate) return [];
    return [gsap.fromTo($$('.pj', mount), { autoAlpha: 0, y: 28 }, {
      autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.07, clearProps: 'opacity,visibility,transform'
    })];
  }

  function parallax(mount) {
    if (!canAnimate) return null;
    var mm = gsap.matchMedia();
    mm.add('(min-width: 48rem)', function () {
      $$('.pj--feature, .pj--wide', mount).forEach(function (el) {
        gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: el.querySelector('.pj__stage'), start: 'top bottom', end: 'bottom top', scrub: true }
        })
          .fromTo(el.querySelector('.pj__desk'), { yPercent: 4 }, { yPercent: -4 }, 0)
          .fromTo(el.querySelector('.pj__phone'), { yPercent: 7 }, { yPercent: -7 }, 0);
      });
    });
    return mm;
  }

  /* Pointer: the "View project" label follows the cursor and the desktop and
     phone layers shift a few pixels in opposite depth. Fine pointers only. */
  function pointer(mount) {
    if (!canAnimate || !finePointer.matches) return;
    root.classList.add('pj-follow');
    $$('.pj__stage', mount).forEach(function (stage) {
      var label = stage.querySelector('.pj__cursor');
      var desk = stage.querySelector('.pj__desk');
      var phone = stage.querySelector('.pj__phone');
      gsap.set(label, { xPercent: -50, yPercent: -50 });
      var lx = gsap.quickTo(label, 'x', { duration: 0.45, ease: 'power3.out' });
      var ly = gsap.quickTo(label, 'y', { duration: 0.45, ease: 'power3.out' });
      var dx = gsap.quickTo(desk, 'x', { duration: 0.9, ease: 'power3.out' });
      var dy = gsap.quickTo(desk, 'y', { duration: 0.9, ease: 'power3.out' });
      var px = gsap.quickTo(phone, 'x', { duration: 0.9, ease: 'power3.out' });
      var py = gsap.quickTo(phone, 'y', { duration: 0.9, ease: 'power3.out' });
      stage.addEventListener('pointerenter', function (e) {
        var b = stage.getBoundingClientRect();
        gsap.set(label, { x: e.clientX - b.left, y: e.clientY - b.top });
      });
      stage.addEventListener('pointermove', function (e) {
        var b = stage.getBoundingClientRect();
        var nx = (e.clientX - b.left) / b.width - 0.5;
        var ny = (e.clientY - b.top) / b.height - 0.5;
        lx(e.clientX - b.left); ly(e.clientY - b.top);
        dx(nx * -6); dy(ny * -4);
        px(nx * 10); py(ny * 6);
      });
      stage.addEventListener('pointerleave', function () { dx(0); dy(0); px(0); py(0); });
    });
  }

  /* Safety net: after a fast scroll or a jump, anything already on screen
     that is still hidden comes in straight away. */
  if (canAnimate) {
    ST.addEventListener('scrollEnd', function () {
      $$('.pj').forEach(function (el) {
        if (el.getBoundingClientRect().top > window.innerHeight) return;
        var stage = el.querySelector('.pj__stage');
        if (stage.style.clipPath && stage.style.clipPath.indexOf('inset(0%') !== 0) {
          gsap.to(stage, { clipPath: 'inset(0% 0% 0% 0%)', y: 0, duration: 0.5, ease: 'power3.out', overwrite: 'auto' });
          gsap.to(el.querySelector('.pj__scene'), { scale: 1, duration: 0.5, overwrite: 'auto' });
        }
        $$(BITS, el).forEach(function (b) {
          if (gsap.getProperty(b, 'autoAlpha') < 1) gsap.to(b, { autoAlpha: 1, y: 0, duration: 0.4, overwrite: 'auto' });
        });
      });
    });
  }

  /* --- Homepage ------------------------------------------------------------ */
  var featured = document.querySelector('[data-projects="featured"]');
  if (featured) {
    render(PROJECTS.filter(function (p) { return p.featured; }), featured, { rhythm: RHYTHM_HOME, offsets: true });
    reveal(featured);
    parallax(featured);
    pointer(featured);
  }

  document.querySelectorAll('[data-pj-count]').forEach(function (el) {
    el.textContent = pad(PROJECTS.length);
  });

  /* --- Projects page -------------------------------------------------------- */
  var all = document.querySelector('[data-projects="all"]');
  if (all) {
    var filters = document.querySelector('[data-pj-filters]');
    var status = document.querySelector('[data-pj-status]');
    var current = 'all';
    var tweens = [];
    var mm = null;
    var bar = null;
    var busy = false;

    var list = function () {
      return PROJECTS.filter(function (p) { return current === 'all' || p.group === current; });
    };

    var mount = function (quick) {
      tweens.forEach(function (tw) { if (tw.scrollTrigger) tw.scrollTrigger.kill(); tw.kill(); });
      if (mm) mm.revert();
      var items = list();
      render(items, all, { rhythm: RHYTHM_INDEX, detail: true });
      tweens = quick ? enter(all) : reveal(all);
      mm = parallax(all);
      pointer(all);
      if (status && quick) status.textContent = t('work.filter.status').replace('{n}', items.length);
      if (canAnimate) ST.refresh();
    };

    /* The red underline slides to the active filter. */
    var place = function () {
      var on = filters && filters.querySelector('[aria-pressed="true"]');
      if (!on || !bar) return;
      bar.style.width = on.offsetWidth + 'px';
      bar.style.transform = 'translateX(' + on.offsetLeft + 'px)';
    };

    var choose = function (id) {
      if (id === current || busy) return;
      current = id;
      filters.querySelectorAll('[data-filter]').forEach(function (b) {
        b.setAttribute('aria-pressed', String(b.getAttribute('data-filter') === id));
      });
      place();
      var on = filters.querySelector('[aria-pressed="true"]');
      if (on && on.scrollIntoView && filters.scrollWidth > filters.clientWidth) {
        on.scrollIntoView({ block: 'nearest', inline: 'center', behavior: canAnimate ? 'smooth' : 'auto' });
      }
      if (!canAnimate) { mount(true); return; }
      /* Out, swap, in. The height is held during the swap so the page below
         does not jump, then released. */
      busy = true;
      all.style.minHeight = all.offsetHeight + 'px';
      gsap.to($$('.pj', all), {
        autoAlpha: 0, y: 12, duration: 0.25, ease: 'power2.in', stagger: 0.02,
        onComplete: function () {
          mount(true);
          var top = all.getBoundingClientRect().top + window.scrollY - (parseFloat(getComputedStyle(root).scrollPaddingTop) || 0) - 24;
          if (window.scrollY > top) window.scrollTo({ top: top, behavior: 'smooth' });
          all.style.minHeight = '';
          busy = false;
        }
      });
    };

    if (filters) {
      var groups = [
        { id: 'all', key: 'work.filter.all' },
        { id: 'websites', key: 'work.filter.websites' },
        { id: 'platforms', key: 'work.filter.platforms' }
      ];
      filters.innerHTML = groups.map(function (g) {
        var count = g.id === 'all' ? PROJECTS.length : PROJECTS.filter(function (p) { return p.group === g.id; }).length;
        return '<button class="pj-filter" type="button" data-filter="' + g.id + '" aria-pressed="' + (g.id === current) + '">' +
          '<span data-i18n="' + g.key + '">' + t(g.key) + '</span><span class="pj-filter__n">' + pad(count) + '</span></button>';
      }).join('') + '<span class="pj-filters__bar" aria-hidden="true"></span>';
      bar = filters.querySelector('.pj-filters__bar');
      filters.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-filter]');
        if (btn) choose(btn.getAttribute('data-filter'));
      });
      place();
      window.addEventListener('resize', place);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
      if (I18n && I18n.onChange) I18n.onChange(function () { place(); split(); });
    }

    mount(false);
  }

  /* --- Projects hero: the title rises letter by letter out of its mask. --- */
  var title = document.querySelector('[data-work-title]');
  function split() {
    if (!title) return null;
    var holder = title.querySelector('[data-i18n]');
    var text = holder.textContent;
    holder.innerHTML = '<span class="sr-only">' + esc(text) + '</span>' + text.split('').map(function (ch) {
      return '<span class="phead__l" aria-hidden="true">' + esc(ch) + '</span>';
    }).join('');
    return holder.querySelectorAll('.phead__l');
  }
  if (title) {
    var letters = split();
    if (canAnimate) {
      gsap.set(letters, { yPercent: 110 });
      title.classList.add('is-split');
      gsap.to(letters, { yPercent: 0, duration: 0.9, ease: 'power4.out', stagger: 0.045, delay: 0.1 });
    } else {
      title.classList.add('is-split');
    }
  }

  if (canAnimate && document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { ST.refresh(); });
  }
})();
