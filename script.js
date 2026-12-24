/* Mark Niko Lingad portfolio – interactions
   Designed and built by Mark Niko Lingad */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var y = $('#year'); if (y) y.textContent = new Date().getFullYear();

  /* Sticky nav border + mobile menu */
  var nav = $('.nav');
  function onScroll() { nav.classList.toggle('is-scrolled', window.scrollY > 8); }
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  var toggle = $('.nav-toggle'), menu = $('#menu');
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
  }
  toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
  $$('a:not(.nav-trigger)', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); closeAll(); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { setMenu(false); closeAll(); } });

  /* Dropdown menus: hover on desktop, tap/click everywhere */
  var mq = window.matchMedia('(max-width:1020px)');
  var canHover = window.matchMedia('(hover:hover)');
  var items = $$('.nav-item.has-dd'), timers = [];
  function setItem(item, open) {
    item.classList.toggle('is-open', open);
    $('.nav-trigger', item).setAttribute('aria-expanded', open);
  }
  function closeAll(except) { items.forEach(function (it) { if (it !== except) setItem(it, false); }); }
  items.forEach(function (item, i) {
    var btn = $('.nav-trigger', item);
    /* With a mouse the link opens its page (hover shows the menu). On touch, the first tap opens the menu. */
    btn.addEventListener('click', function (e) {
      if (!mq.matches && canHover.matches) return;
      e.preventDefault(); e.stopImmediatePropagation();
      var open = !item.classList.contains('is-open');
      closeAll(item); setItem(item, open);
    });
    btn.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowDown') return;
      e.preventDefault(); closeAll(item); setItem(item, true);
      var first = $('.dd a', item); if (first) setTimeout(function () { first.focus(); }, 60);
    });
    item.addEventListener('mouseenter', function () { if (mq.matches || !canHover.matches) return; clearTimeout(timers[i]); closeAll(item); setItem(item, true); });
    item.addEventListener('mouseleave', function () { if (mq.matches || !canHover.matches) return; timers[i] = setTimeout(function () { setItem(item, false); }, 160); });
    item.addEventListener('focusout', function (e) { if (!mq.matches && !item.contains(e.relatedTarget)) setItem(item, false); });
  });
  document.addEventListener('click', function (e) { if (!mq.matches && !e.target.closest('.nav-item')) closeAll(); });

  /* Scroll reveal */
  var revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else { revealEls.forEach(function (el) { el.classList.add('is-in'); }); }

  /* Active section highlight (home page nav + case-study TOC) */
  function spy(links, getTarget) {
    if (!links.length || !('IntersectionObserver' in window)) return;
    var map = {};
    links.forEach(function (a) { var t = getTarget(a); if (t) map[t.id] = a; });
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && map[en.target.id]) {
          links.forEach(function (l) { l.removeAttribute('aria-current'); });
          map[en.target.id].setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) { so.observe(document.getElementById(id)); });
  }
  spy($$('.nav-top[href^="#"]'), function (a) { return $(a.getAttribute('href')); });
  spy($$('.case-toc a'), function (a) { return $(a.getAttribute('href')); });

  /* Page transitions (internal page links only) */
  $$('a[href]').forEach(function (a) {
    var h = a.getAttribute('href');
    if (!/^[\w-]+\.html$/.test(h)) return;
    a.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || reduce) return;
      e.preventDefault();
      document.body.classList.add('is-leaving');
      setTimeout(function () { window.location.href = h; }, 220);
    });
  });
  window.addEventListener('pageshow', function () { document.body.classList.remove('is-leaving'); });

  /* A screenshot that has not been uploaded yet is hidden instead of shown broken */
  $$('.shot img').forEach(function (img) {
    var hide = function () { img.closest('.shot').hidden = true; };
    if (img.complete && !img.naturalWidth && img.loading !== 'lazy') hide();
    img.addEventListener('error', hide);
  });

  /* Lightbox */
  var shots = $$('img[data-lightbox]');
  if (shots.length) {
    var lb = document.createElement('div');
    lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Screenshot viewer');
    lb.innerHTML = '<button class="lb-close" aria-label="Close">&#x2715;</button><button class="lb-prev" aria-label="Previous screenshot">&#x2039;</button><button class="lb-next" aria-label="Next screenshot">&#x203A;</button><figure><img alt=""><figcaption></figcaption></figure>';
    document.body.appendChild(lb);
    var lbImg = $('img', lb), lbCap = $('figcaption', lb), idx = 0, last = null;
    var live = function () { return shots.filter(function (s) { return !s.closest('.shot').hidden; }); };
    function show(i) {
      var list = live(); if (!list.length) return;
      idx = (i + list.length) % list.length;
      lbImg.src = list[idx].currentSrc || list[idx].src; lbImg.alt = list[idx].alt;
      lbCap.textContent = list[idx].dataset.caption || list[idx].alt;
    }
    function open(i) { last = document.activeElement; show(i); lb.classList.add('is-open'); document.body.style.overflow = 'hidden'; $('.lb-close', lb).focus(); }
    function close() { lb.classList.remove('is-open'); document.body.style.overflow = ''; if (last) last.focus(); }
    shots.forEach(function (s) {
      s.tabIndex = 0; s.setAttribute('role', 'button');
      var go = function () { open(live().indexOf(s)); };
      s.addEventListener('click', go);
      s.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });
    $('.lb-close', lb).addEventListener('click', close);
    $('.lb-prev', lb).addEventListener('click', function () { show(idx - 1); });
    $('.lb-next', lb).addEventListener('click', function () { show(idx + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
  }

  /* YouTube-ready video blocks: set data-video-id (ID or full URL) on .video to activate */
  $$('.video').forEach(function (v) {
    var raw = (v.getAttribute('data-video-id') || '').trim();
    var m = raw.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/) || (/^[\w-]{11}$/.test(raw) ? [0, raw] : null);
    var title = v.getAttribute('data-title') || 'Video';
    var frame = $('.video-frame', v), link = $('.video-link', v);
    if (!m) {
      v.classList.add('is-soon');
      var src = (v.getAttribute('data-video-src') || '').trim();
      if (src) { /* own video file: appears automatically once the file exists */
        var vid = document.createElement('video');
        vid.controls = true; vid.preload = 'metadata'; vid.playsInline = true; vid.setAttribute('aria-label', title);
        vid.addEventListener('loadedmetadata', function () { v.classList.remove('is-soon'); frame.innerHTML = ''; frame.classList.add('has-video'); frame.appendChild(vid); });
        vid.src = src;
      }
      return;
    }
    var id = m[1];
    var vertical = v.classList.contains('video--vertical');
    var stage = $('.video-stage', v) || frame, bg = $('.video-bg', v), sound = $('.video-sound', v), play = $('.video-play', v);
    var setCover = function (url) { stage.style.backgroundImage = 'url(' + url + ')'; if (bg) bg.style.backgroundImage = 'url(' + url + ')'; };
    setCover('https://i.ytimg.com/vi/' + id + '/hqdefault.jpg');
    if (vertical) { /* use the sharper upright cover when YouTube has one */
      var cover = new Image();
      cover.onload = function () { if (cover.naturalHeight > 360) setCover(cover.src); };
      cover.src = 'https://i.ytimg.com/vi/' + id + '/oardefault.jpg';
    }
    if (link) { link.href = 'https://youtu.be/' + id; link.hidden = false; }
    var player = null, soundOn = true;
    play.addEventListener('click', function () {
      play.remove();
      player = document.createElement('iframe');
      player.title = title;
      player.allow = 'autoplay; encrypted-media; picture-in-picture';
      player.referrerPolicy = 'strict-origin-when-cross-origin';
      player.allowFullscreen = true;
      player.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1&enablejsapi=1' + (soundOn ? '' : '&mute=1');
      stage.appendChild(player);
      v.classList.add('is-playing');
      player.focus();
    });
    if (sound) sound.addEventListener('click', function () {
      soundOn = !soundOn;
      sound.setAttribute('aria-pressed', soundOn);
      if (player) player.contentWindow.postMessage(JSON.stringify({ event: 'command', func: soundOn ? 'unMute' : 'mute', args: [] }), 'https://www.youtube-nocookie.com');
    });
  });

  /* Missed lead calculator */
  var cl = $('#c-leads');
  if (cl) {
    var cv = $('#c-value'), cc = $('#c-close'), ck = $('#c-leak');
    var money = function (n) { return '$' + Math.round(n).toLocaleString('en-US'); };
    var fill = function (r) { r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min) * 100) + '%'); };
    var calc = function () {
      var leads = +cl.value, value = +cv.value, close = +cc.value / 100, leak = +ck.value / 100;
      var lost = leads * leak, month = lost * close * value;
      $('#o-leads').textContent = leads; $('#o-value').textContent = money(value);
      $('#o-close').textContent = cc.value + '%'; $('#o-leak').textContent = ck.value + '%';
      $('#r-leads').textContent = Math.round(lost); $('#r-month').textContent = money(month); $('#r-year').textContent = money(month * 12);
      [cl, cv, cc, ck].forEach(fill);
    };
    [cl, cv, cc, ck].forEach(function (r) { r.addEventListener('input', calc); });
    calc();
  }

  /* Copy email address */
  var copyBtn = $('#copy-email');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var email = copyBtn.getAttribute('data-email'), label = $('span', copyBtn);
      var done = function () { label.textContent = 'Copied'; setTimeout(function () { label.textContent = 'Copy email address'; }, 2000); };
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(email).then(done, function () { window.location.href = 'mailto:' + email; }); }
      else { var t = document.createElement('textarea'); t.value = email; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); done(); } catch (e) {} document.body.removeChild(t); }
    });
  }

  /* Contact form: Formspree if configured, otherwise opens the visitor's email app */
  var form = $('#contact-form');
  if (form) {
    var status = $('.form-status', form);
    var tz = $('#timezone', form);
    if (tz && !tz.value) { try { tz.value = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {} }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(form);
      if (d.get('_gotcha')) return;
      var name = (d.get('name') || '').trim(), email = (d.get('email') || '').trim(), msg = (d.get('message') || '').trim();
      if (!name || !/^\S+@\S+\.\S+$/.test(email) || !msg) {
        status.className = 'form-status err';
        status.textContent = 'Please enter your name, a valid email and a message.';
        return;
      }
      var configured = form.action.indexOf('YOUR_FORM_ID') === -1;
      if (!configured) {
        var subject = encodeURIComponent('Portfolio inquiry: ' + d.get('service'));
        var body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n' +
          [['business', 'Business'], ['service', 'Service'], ['preferred_date', 'Preferred date'], ['preferred_time', 'Preferred time'], ['time_zone', 'Time zone']]
            .filter(function (f) { return d.get(f[0]); }).map(function (f) { return f[1] + ': ' + d.get(f[0]) + '\n'; }).join('') + '\n' + msg);
        window.location.href = 'mailto:marknikolingad@gmail.com?subject=' + subject + '&body=' + body;
        status.className = 'form-status ok';
        status.textContent = 'Opening your email app to send this message.';
        return;
      }
      var btn = $('button[type="submit"]', form); btn.disabled = true; status.className = 'form-status'; status.textContent = 'Sending…';
      fetch(form.action, { method: 'POST', body: d, headers: { Accept: 'application/json' } })
        .then(function (r) { if (!r.ok) throw new Error(); form.reset(); status.className = 'form-status ok'; status.textContent = 'Thanks, your message was sent. I’ll reply by email.'; })
        .catch(function () { status.className = 'form-status err'; status.textContent = 'Message not sent. Email me directly at marknikolingad@gmail.com.'; })
        .then(function () { btn.disabled = false; });
    });
  }
})();
