/*
 * "See my options" question form
 * Designed and built by Mark Niko Lingad
 *
 * To change a question, edit QUESTIONS below. Each option is
 * [text, { service: points }, reason shown on the result screen].
 * The three services with the most points are suggested at the end.
 * Load this file before script.js, so its page transition skips these links.
 * Nothing is saved or sent until the visitor presses "Email my answers".
 */
(function () {
  'use strict';
  var EMAIL = 'marknikolingad@gmail.com';

  var SERVICES = {
    crm: ['GoHighLevel CRM setup', 'gohighlevel-crm-setup.html', 'Keep every lead and customer in one place.'],
    flow: ['Workflow automation', 'workflow-automation.html', 'Let follow-ups and updates run on their own.'],
    bot: ['AI chatbot', 'ai-chatbots.html', 'Answer and qualify people when you can’t.'],
    mail: ['Email automation', 'email-automation.html', 'Send the right message at the right time.'],
    cal: ['Booking system', 'booking-systems.html', 'Let customers choose a time without the back-and-forth.'],
    web: ['Website development', 'website-development.html', 'Turn visitors into leads that reach your CRM.']
  };

  /* Business types: [name, icon, the kinds of work offered in question 2] */
  var NICHES = [
    ['Trades and home services', '<path d="M14.5 6.5a4 4 0 00-5.3 5.1L4 16.8 7.2 20l5.2-5.2a4 4 0 005.1-5.3L15 12l-3-3z"/>', ['Plumbing or electrical', 'Heating and cooling', 'Cleaning', 'Landscaping', 'Roofing or repairs']],
    ['Custom builds', '<path d="M3 18h18M5 18a7 7 0 0114 0M10 11.3V7h4v4.3"/>', ['New homes', 'Renovations', 'Kitchens and bathrooms', 'Commercial projects']],
    ['Real estate', '<path d="M4 11l8-7 8 7v9H4zM10 20v-6h4v6"/>', ['Selling homes', 'Rentals', 'Buyer’s agent', 'Commercial property']],
    ['Mortgage and lending', '<path d="M6 18L18 6"/><circle cx="7.5" cy="7.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/>', ['Home loans', 'Refinancing', 'Business loans', 'Personal loans']],
    ['Insurance', '<path d="M12 3l8 3v6c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V6z"/>', ['Auto or trucking', 'Home', 'Health or life', 'Business insurance']],
    ['Accounting', '<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M8.5 7.500h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"/>', ['Tax', 'Bookkeeping', 'Payroll', 'Business advice']],
    ['Property management', '<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l3 3"/>', ['Long-term rentals', 'Short stays', 'Commercial buildings', 'Community or HOA']],
    ['Solar', '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.600L7 7M17 17l1.4 1.400M5.6 18.400L7 17M17 7l1.4-1.4"/>', ['Homes', 'Businesses', 'Batteries', 'Repairs and maintenance']],
    ['Health and wellness', '<path d="M12 20s-8-5-8-10.500A4.5 4.5 0 0112 7a4.5 4.5 0 018 2.500C20 15 12 20 12 20z"/>', ['Clinic', 'Dental', 'Beauty or spa', 'Fitness', 'Therapy or allied health']],
    ['Education and coaching', '<path d="M2 9l10-5 10 5-10 5zM6 11.500V16c3 2.5 9 2.5 12 0v-4.5"/>', ['Training center', 'Online courses', 'One-to-one coaching', 'Tutoring']],
    ['Online store', '<path d="M5 8h14l-1 12H6zM9 8a3 3 0 016 0"/>', ['Physical products', 'Digital products', 'Subscriptions', 'Handmade or custom']],
    ['Other', '<path d="M6 12h.01M12 12h.01M18 12h.01" stroke-width="3"/>', ['Local service', 'Agency or freelance', 'Restaurant or events', 'Nonprofit', 'Something else']]
  ];

  var QUESTIONS = [
    { id: 'niche', part: 'About you', q: 'What kind of business do you run?', options: NICHES.map(function (n) { return [n[0]]; }) },
    { id: 'work', part: 'About you', q: 'What do you mostly do?', options: null },
    { id: 'team', part: 'About you', q: 'How many people are on your team?', options: [['Just me', { flow: 1 }], ['2 to 5'], ['6 to 15', { crm: 1 }], ['More than 15', { crm: 2 }, 'Your team needs one shared view of every lead.']] },
    { id: 'where', part: 'About you', q: 'Where are most of your customers?', options: [['Philippines'], ['United States'], ['Canada'], ['United Kingdom'], ['Australia or New Zealand'], ['Somewhere else']] },

    { id: 'source', part: 'Your leads', q: 'How do people find you today?', many: true, options: [['Website', { flow: 1 }], ['Facebook or Instagram', { bot: 2 }, 'People message you on social media, and a chatbot can answer there.'], ['Google search'], ['Paid ads', { flow: 1, web: 1 }], ['Referrals', { crm: 1 }], ['Phone calls', { flow: 1 }]] },
    { id: 'volume', part: 'Your leads', q: 'How many new leads do you get in a month?', options: [['Fewer than 20', { web: 2 }, 'A clear page and form can help you bring in more leads.'], ['20 to 50', { crm: 1 }], ['51 to 200', { crm: 1, flow: 1 }], ['More than 200', { crm: 2, flow: 2 }, 'You get too many leads to track by hand.'], ['I don’t know', { crm: 2 }, 'A CRM will show you how many leads you really get.']] },
    { id: 'store', part: 'Your leads', q: 'Where do you keep your leads now?', options: [['GoHighLevel', { flow: 1 }], ['Another CRM', { crm: 1 }], ['A spreadsheet', { crm: 3 }, 'Your leads are in a spreadsheet, which can’t follow up for you.'], ['Email or chat apps', { crm: 3 }, 'Your leads are spread across email and chat.'], ['On paper or in my head', { crm: 4 }, 'Your leads aren’t saved in one safe place yet.']] },

    { id: 'speed', part: 'Your follow-up', q: 'How quickly do new leads get a reply?', options: [['Within 5 minutes'], ['Within an hour', { flow: 1 }], ['The same day', { flow: 2 }, 'New leads wait hours for a first reply.'], ['The next day or later', { flow: 4 }, 'New leads wait a day or more for a first reply.']] },
    { id: 'missed', part: 'Your follow-up', q: 'What happens when you can’t answer?', options: [['Someone else replies'], ['They leave a message', { flow: 1, bot: 1 }], ['They wait until I’m free', { bot: 3 }, 'People wait when you’re busy, and a chatbot can reply right away.'], ['We probably lose them', { bot: 4 }, 'You lose people when nobody is free to answer.']] },
    { id: 'chase', part: 'Your follow-up', q: 'If someone doesn’t reply, how often do you follow up?', options: [['Never', { mail: 3, flow: 1 }, 'Nobody hears from you again if they don’t reply.'], ['Once', { mail: 2 }, 'One follow-up is easy to miss.'], ['A few times, by hand', { mail: 2, flow: 1 }, 'You follow up by hand, and email can do it for you.'], ['It’s already automatic']] },
    { id: 'booking', part: 'Your follow-up', q: 'How do customers book a time with you?', options: [['We message back and forth', { cal: 4 }, 'Booking takes several messages.'], ['They call me', { cal: 3 }, 'Customers have to call you to book.'], ['They use an online calendar'], ['I don’t take bookings']] },

    { id: 'time', part: 'What you need', q: 'What takes up too much of your time?', many: true, options: [['Replying to the same questions', { bot: 2 }, 'You answer the same questions again and again.'], ['Chasing leads', { flow: 2 }, 'You spend your time chasing leads.'], ['Scheduling', { cal: 2 }, 'Scheduling takes up your time.'], ['Sending emails', { mail: 2 }, 'You write and send emails by hand.'], ['Updating records', { crm: 1, flow: 1 }], ['Updating my website', { web: 2 }, 'Your website takes too much work to keep up to date.']] },
    { id: 'want', part: 'What you need', q: 'What would you like to have first?', many: true, options: [['All my leads in one place', { crm: 5 }, 'You asked for all your leads in one place.'], ['Automatic follow-up', { flow: 5 }, 'You asked for automatic follow-up.'], ['A chatbot that answers for me', { bot: 5 }, 'You asked for a chatbot that answers for you.'], ['Emails that send themselves', { mail: 5 }, 'You asked for emails that send themselves.'], ['Online booking', { cal: 5 }, 'You asked for online booking.'], ['A new website', { web: 5 }, 'You asked for a new website.']] },
    { id: 'tools', part: 'What you need', q: 'Which tools do you already use?', many: true, options: [['GoHighLevel'], ['WordPress'], ['Gmail or Outlook'], ['Google Calendar'], ['Facebook or Instagram'], ['Stripe or PayPal'], ['None of these']] },

    { id: 'start', part: 'Next step', q: 'When would you like to start?', options: [['As soon as possible'], ['This month'], ['In 1 to 3 months'], ['I’m only looking for now']] },
    { id: 'contact', part: 'Next step', q: 'How should I get back to you?', options: [['Email'], ['Phone call'], ['Video call'], ['Text or chat message']] }
  ];

  var links = document.querySelectorAll('.nav-cta, .nav-item--cta a, [data-niche]');
  if (!links.length || typeof HTMLDialogElement !== 'function') return; /* links still open the booking page */

  var answers = {}, step = 0, moving = 0, dialog, body, bar, back, next, foot;

  function el(tag, props, kids) {
    var n = document.createElement(tag);
    Object.keys(props || {}).forEach(function (k) {
      if (k === 'class') n.className = props[k]; else if (k === 'text') n.textContent = props[k]; else n.setAttribute(k, props[k]);
    });
    (kids || []).forEach(function (c) { n.appendChild(c); });
    return n;
  }
  function icon(paths) {
    var s = el('span', { 'class': 'quiz-icon' });
    s.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + '</svg>';
    return s;
  }
  function optionsFor(q) {
    if (q.id !== 'work') return q.options;
    var n = NICHES.filter(function (x) { return x[0] === answers.niche; })[0] || NICHES[NICHES.length - 1];
    return n[2].map(function (t) { return [t]; });
  }
  function picked(q) { return [].concat(answers[q.id] || []); }

  function suggest() {
    var score = {}, why = {};
    Object.keys(SERVICES).forEach(function (k) { score[k] = 0; why[k] = [0, SERVICES[k][2]]; });
    QUESTIONS.forEach(function (q) {
      optionsFor(q).forEach(function (o) {
        if (picked(q).indexOf(o[0]) < 0 || !o[1]) return;
        Object.keys(o[1]).forEach(function (k, i) {
          score[k] += o[1][k];
          if (o[2] && i === 0 && o[1][k] > why[k][0]) why[k] = [o[1][k], o[2]];
        });
      });
    });
    var order = Object.keys(SERVICES).sort(function (a, b) { return score[b] - score[a]; });
    return order.filter(function (k, i) { return i === 0 || (i < 3 && score[k] > 0); })
      .map(function (k) { return { name: SERVICES[k][0], url: SERVICES[k][1], why: why[k][1] }; });
  }
  function summary(name, email, note) {
    return 'Name: ' + name + '\nEmail: ' + email + '\n' + (note ? 'Note: ' + note + '\n' : '') + '\n' +
      QUESTIONS.map(function (q) { return q.q + '\n' + picked(q).join(', '); }).join('\n\n') +
      '\n\nSuggested: ' + suggest().map(function (s) { return s.name; }).join(', ');
  }

  function build() {
    back = el('button', { type: 'button', 'class': 'quiz-round', 'aria-label': 'Previous question' });
    back.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 6l-6 6 6 6"/></svg>';
    var close = el('button', { type: 'button', 'class': 'quiz-round', 'aria-label': 'Close' });
    close.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg>';
    bar = el('div', { 'class': 'quiz-bar', role: 'progressbar', 'aria-label': 'Progress', 'aria-valuemin': '0', 'aria-valuemax': String(QUESTIONS.length) }, [el('i')]);
    body = el('div', { 'class': 'quiz-body' });
    foot = el('span');
    next = el('button', { type: 'button', 'class': 'btn' });
    dialog = el('dialog', { 'class': 'quiz', 'aria-labelledby': 'quiz-title' }, [
      el('div', { 'class': 'quiz-top' }, [back, bar, close]), body, el('div', { 'class': 'quiz-foot' }, [foot, next])
    ]);
    document.body.appendChild(dialog);
    back.addEventListener('click', function () { clearTimeout(moving); go(step - 1); });
    next.addEventListener('click', function () { clearTimeout(moving); go(step + 1); });
    close.addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('close', function () { clearTimeout(moving); document.documentElement.classList.remove('quiz-open'); });
  }

  function go(n) {
    step = Math.max(0, Math.min(QUESTIONS.length, n));
    var done = step === QUESTIONS.length;
    back.disabled = step === 0;
    bar.setAttribute('aria-valuenow', String(step));
    bar.firstChild.style.width = (step / QUESTIONS.length * 100) + '%';
    body.textContent = '';
    if (done) result(); else question(QUESTIONS[step]);
    body.scrollTop = 0;
    document.getElementById('quiz-title').focus({ preventScroll: true });
  }

  function question(q) {
    var list = el('div', { 'class': 'quiz-options', role: 'group', 'aria-labelledby': 'quiz-title' });
    var refresh = function () {
      next.hidden = !picked(q).length;
      next.textContent = step === QUESTIONS.length - 1 ? 'See my options' : 'Continue';
    };
    optionsFor(q).forEach(function (o, i) {
      var b = el('button', { type: 'button', 'aria-pressed': String(picked(q).indexOf(o[0]) > -1) });
      if (q.id === 'niche') b.appendChild(icon(NICHES[i][1]));
      b.appendChild(el('span', { text: o[0] }));
      b.addEventListener('click', function () {
        if (q.many) {
          var now = picked(q), at = now.indexOf(o[0]);
          if (at > -1) now.splice(at, 1); else now.push(o[0]);
          if (at < 0 && q.id === 'tools') now = o[0] === 'None of these' ? [o[0]] : now.filter(function (t) { return t !== 'None of these'; });
          answers[q.id] = now;
        } else {
          if (q.id === 'niche' && answers.niche !== o[0]) delete answers.work;
          answers[q.id] = o[0];
          clearTimeout(moving);
          moving = setTimeout(function () { go(step + 1); }, 260);
        }
        Array.prototype.forEach.call(list.children, function (c) { c.setAttribute('aria-pressed', String(picked(q).indexOf(c.textContent) > -1)); });
        refresh();
      });
      list.appendChild(b);
    });
    body.appendChild(el('p', { 'class': 'quiz-step', text: 'Question ' + (step + 1) + ' of ' + QUESTIONS.length + ' · ' + q.part }));
    body.appendChild(el('h2', { id: 'quiz-title', tabindex: '-1', text: q.q }));
    if (q.many) body.appendChild(el('p', { 'class': 'quiz-hint', text: 'Choose all that fit.' }));
    body.appendChild(list);
    foot.textContent = step === 0 ? 'About 2 minutes' : answers.niche;
    refresh();
  }

  function field(id, label, type, auto) {
    var input = el(type === 'textarea' ? 'textarea' : 'input', { id: id, autocomplete: auto || 'off' });
    if (type !== 'textarea') { input.type = type; input.required = true; }
    return el('div', { 'class': 'field' }, [el('label', { 'for': id, text: label }), input]);
  }

  function result() {
    next.hidden = true;
    foot.textContent = 'Nothing is sent until you send the email.';
    body.appendChild(el('p', { 'class': 'quiz-step', text: 'Your options' }));
    body.appendChild(el('h2', { id: 'quiz-title', tabindex: '-1', text: 'Here’s where I’d start' }));
    body.appendChild(el('ol', { 'class': 'quiz-result' }, suggest().map(function (s) {
      return el('li', {}, [el('a', { href: s.url, text: s.name }), el('p', { text: s.why })]);
    })));
    var status = el('p', { 'class': 'form-status', role: 'status' });
    var copy = el('button', { type: 'button', 'class': 'btn btn--outline', text: 'Copy my answers' });
    var form = el('form', { 'class': 'quiz-form', novalidate: '' }, [
      el('h3', { text: 'Send me your answers' }),
      el('p', { 'class': 'quiz-hint', text: 'I’ll read them and reply with what I’d build and what I need from you.' }),
      field('quiz-name', 'Your name', 'text', 'name'), field('quiz-email', 'Email', 'email', 'email'),
      field('quiz-note', 'Phone number or anything else (optional)', 'textarea'),
      el('div', { 'class': 'quiz-send' }, [el('button', { type: 'submit', 'class': 'btn', text: 'Email my answers' }), copy]), status
    ]);
    body.appendChild(form);
    var val = function (id) { return document.getElementById(id).value.trim(); };
    var text = function () { return summary(val('quiz-name'), val('quiz-email'), val('quiz-note')); };
    var say = function (ok, msg) { status.className = 'form-status ' + (ok ? 'ok' : 'err'); status.textContent = msg; status.scrollIntoView({ block: 'nearest' }); };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!val('quiz-name') || !/^\S+@\S+\.\S+$/.test(val('quiz-email'))) { say(false, 'Please enter your name and a valid email.'); return; }
      window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('My options: ' + answers.niche) + '&body=' + encodeURIComponent(text());
      say(true, 'Opening your email app. If nothing opens, copy your answers and email them to ' + EMAIL + '.');
    });
    copy.addEventListener('click', function () {
      var fail = function () { say(false, 'Your browser didn’t allow copying. Please use Email my answers.'); };
      if (!navigator.clipboard) { fail(); return; }
      navigator.clipboard.writeText(text()).then(function () { say(true, 'Copied. Paste it into an email to ' + EMAIL + '.'); }, fail);
    });
  }

  Array.prototype.forEach.call(links, function (a) {
    a.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      if (!dialog) build();
      var niche = a.getAttribute('data-niche');
      if (niche && niche !== answers.niche) { answers = { niche: niche }; step = 1; }
      document.documentElement.classList.add('quiz-open');
      dialog.showModal();
      go(step);
    });
  });
})();
