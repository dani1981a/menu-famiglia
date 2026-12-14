(function () {
  'use strict';

  var DAY_MS = 86400000;
  var STORE_START = 'menu.start';
  var STORE_CHECKS = 'menu.spesa';

  /* ---------- utilità ---------- */
  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === 'class') n.className = attrs[k];
        else if (k === 'text') n.textContent = attrs[k];
        else if (k.indexOf('on') === 0) n.addEventListener(k.slice(2), attrs[k]);
        else if (attrs[k] === true) n.setAttribute(k, '');
        else if (attrs[k] !== false && attrs[k] != null) n.setAttribute(k, attrs[k]);
      });
    }
    (children || []).forEach(function (c) {
      if (c == null) return;
      n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return n;
  }

  function $(id) { return document.getElementById(id); }

  function load(key, fallback) {
    try {
      var v = localStorage.getItem(key);
      return v == null ? fallback : JSON.parse(v);
    } catch (e) { return fallback; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* modalità privata */ }
  }

  function toISO(d) {
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var g = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + g;
  }
  function fromISO(s) {
    var p = s.split('-').map(Number);
    return new Date(p[0], p[1] - 1, p[2]);
  }
  function addDays(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  function startOfDay(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function mondayOf(d) {
    var wd = (d.getDay() + 6) % 7; // lunedì = 0
    return addDays(startOfDay(d), -wd);
  }
  function diffDays(a, b) { return Math.round((startOfDay(a) - startOfDay(b)) / DAY_MS); }
  function fmtShort(d) {
    return d.toLocaleDateString('it-IT', { day: 'numeric', month: 'short' });
  }

  /* ---------- stato ---------- */
  var today = startOfDay(new Date());
  var startISO = load(STORE_START, null);
  if (!startISO) {
    startISO = toISO(mondayOf(today));
    save(STORE_START, startISO);
  }
  var start = fromISO(startISO);
  var cycleLen = SETTIMANE.length * 7;

  function cycleStart() {
    var diff = diffDays(today, start);
    return addDays(start, Math.floor(diff / cycleLen) * cycleLen);
  }
  function currentWeek() {
    var diff = diffDays(today, start);
    var w = Math.floor(diff / 7) % SETTIMANE.length;
    return (w + SETTIMANE.length) % SETTIMANE.length;
  }
  function weekStart(i) { return addDays(cycleStart(), i * 7); }

  var state = { week: currentWeek(), view: 'menu' };

  /* ---------- rendering: settimane ---------- */
  function renderWeeks() {
    var box = $('weeks');
    box.textContent = '';
    var now = currentWeek();
    SETTIMANE.forEach(function (w, i) {
      var s = weekStart(i);
      var label = fmtShort(s) + '–' + fmtShort(addDays(s, 6));
      var b = el('button', {
        type: 'button',
        'aria-pressed': String(i === state.week),
        'aria-label': w.nome + ', dal ' + label + (i === now ? ' (questa settimana)' : ''),
        onclick: function () { state.week = i; renderAll(); }
      }, [el('b', { text: 'Sett. ' + (i + 1) }), el('span', { text: i === now ? 'Questa' : label })]);
      box.appendChild(b);
    });
  }

  /* ---------- rendering: bilancio ---------- */
  var STORE_SWAPS = 'menu.cambi';

  function slotKey(week, idx, slot) { return toISO(addDays(weekStart(week), idx)) + '|' + slot; }

  // ricetta effettiva di un pasto: quella scelta con "Cambia" oppure quella del piano
  function mealId(week, idx, slot) {
    var swaps = load(STORE_SWAPS, {});
    var id = swaps[slotKey(week, idx, slot)];
    return id && RICETTE[id] ? id : SETTIMANE[week].giorni[idx][slot];
  }

  function weekMeals(i) {
    var out = [];
    SETTIMANE[i].giorni.forEach(function (g, idx) {
      if (g.pranzo) out.push(mealId(i, idx, 'pranzo'));
      if (g.cena) out.push(mealId(i, idx, 'cena'));
    });
    return out;
  }

  function mainProt(id) {
    var p = RICETTE[id].prot.filter(function (x) { return x !== 'salumi'; });
    return p[0] || 'salumi';
  }

  // equivalenti: stessa fonte principale di proteine, non già presenti nella settimana,
  // e in settimana solo piatti veloci. Si include sempre l'originale per poter tornare indietro.
  function swapPool(week, idx, slot) {
    var original = SETTIMANE[week].giorni[idx][slot];
    var current = mealId(week, idx, slot);
    var used = weekMeals(week);
    var weekday = idx < 5;
    var prot = mainProt(original);
    // nel piano ogni ricetta compare una sola volta ogni 28 giorni: le alternative sono le ricette di riserva,
    // purché non siano già state scelte nei 14 giorni prima o dopo (mai ripetizioni a meno di 15 giorni)
    var date = addDays(weekStart(week), idx);
    var swaps = load(STORE_SWAPS, {});
    var near = {};
    Object.keys(swaps).forEach(function (k) {
      if (k === slotKey(week, idx, slot)) return;
      if (Math.abs(diffDays(fromISO(k.split('|')[0]), date)) <= 14) near[swaps[k]] = true;
    });
    var pool = Object.keys(RICETTE).filter(function (id) {
      if (id === original) return true;
      if (!RICETTE[id].riserva) return false;
      if (mainProt(id) !== prot) return false;
      if (near[id]) return false;
      if (id !== current && used.indexOf(id) !== -1) return false;
      if (weekday && RICETTE[id].tempo > 45) return false;
      return true;
    });
    pool.sort();
    return { pool: pool, original: original, current: current };
  }

  function swapMeal(week, idx, slot) {
    var s = swapPool(week, idx, slot);
    var next = s.pool[(s.pool.indexOf(s.current) + 1) % s.pool.length];
    var swaps = load(STORE_SWAPS, {});
    if (next === s.original) delete swaps[slotKey(week, idx, slot)];
    else swaps[slotKey(week, idx, slot)] = next;
    var keys = Object.keys(swaps).sort();
    while (keys.length > 80) delete swaps[keys.shift()];
    save(STORE_SWAPS, swaps);
    renderAll();
    var btn = document.querySelector('[data-swap="' + idx + '-' + slot + '"]');
    if (btn) btn.focus();
    $('live').textContent = (slot === 'pranzo' ? 'Pranzo' : 'Cena') + ' di ' + GIORNI[idx] + ': ' + RICETTE[next].nome;
  }

  function renderBalance() {
    var counts = {};
    weekMeals(state.week).forEach(function (id) {
      RICETTE[id].prot.forEach(function (p) { counts[p] = (counts[p] || 0) + 1; });
    });
    var box = $('balance');
    box.textContent = '';
    box.appendChild(el('h2', { text: 'Equilibrio della settimana' }));
    var chips = el('div', { class: 'chips' });
    Object.keys(PROTEINE).forEach(function (k) {
      var n = counts[k] || 0;
      if (!n) return;
      var p = PROTEINE[k];
      chips.appendChild(el('span', { class: 'chip', title: 'Indicativo: ' + p.obiettivo }, [
        p.emoji + ' ' + p.label + ' ', el('b', { text: String(n) })
      ]));
    });
    box.appendChild(chips);
  }

  /* ---------- rendering: giorni ---------- */
  function costString(n) { return new Array(n + 1).join('€'); }

  function thumb(r) {
    var box = el('span', { class: 'emoji', 'aria-hidden': 'true', text: r.emoji });
    if (r.foto) {
      var img = el('img', { src: r.foto.url, alt: '', loading: 'lazy', width: '56', height: '56' });
      img.onerror = function () { img.remove(); };
      box.textContent = '';
      box.classList.add('has-photo');
      box.appendChild(img);
    }
    return box;
  }

  function mealButton(label, week, idx, slot) {
    var id = mealId(week, idx, slot);
    var r = RICETTE[id];
    var changed = id !== SETTIMANE[week].giorni[idx][slot];
    var main = el('button', {
      type: 'button',
      class: 'meal',
      'aria-haspopup': 'dialog',
      onclick: function () { openRecipe(id, label); }
    }, [
      thumb(r),
      el('span', {}, [
        el('span', { class: 'label', text: label + (changed ? ' · cambiato' : '') }),
        el('span', { class: 'name', text: r.nome }),
        el('span', { class: 'mini', text: r.tempo + ' min · ' + costString(r.costo) })
      ]),
      el('span', { class: 'go', 'aria-hidden': 'true', text: '›' })
    ]);
    var alt = swapPool(week, idx, slot).pool.length > 1;
    var swap = el('button', {
      type: 'button',
      class: 'swap',
      'data-swap': idx + '-' + slot,
      disabled: !alt,
      'aria-label': alt ? 'Cambia ' + label.toLowerCase() + ' di ' + GIORNI[idx] + ' con un piatto equivalente' : 'Nessun piatto equivalente disponibile',
      onclick: function () { swapMeal(week, idx, slot); }
    }, [el('span', { 'aria-hidden': 'true', text: '⇄' }), el('span', { class: 'swap-t', 'aria-hidden': 'true', text: 'Cambia' })]);
    return el('div', { class: 'meal-row' }, [main, swap]);
  }

  function renderDays() {
    var box = $('days');
    box.textContent = '';
    var ws = weekStart(state.week);
    SETTIMANE[state.week].giorni.forEach(function (g, idx) {
      var date = addDays(ws, idx);
      var isToday = diffDays(date, today) === 0;
      var title = el('h2', { text: GIORNI[idx] });
      if (isToday) title.appendChild(el('span', { class: 'badge-today', text: 'Oggi' }));
      var day = el('article', { class: 'day' + (isToday ? ' today' : '') }, [
        el('div', { class: 'day-head' }, [title, el('span', { class: 'date', text: fmtShort(date) })])
      ]);
      if (g.pranzo) day.appendChild(mealButton('Pranzo', state.week, idx, 'pranzo'));
      if (g.cena) day.appendChild(mealButton('Cena', state.week, idx, 'cena'));
      box.appendChild(day);
    });
  }

  /* ---------- scheda ricetta ---------- */
  var dlg = $('recipe');
  var lastFocus = null;

  function formatQty(q, u) {
    if (u === 'g' && q >= 1000) return (q / 1000).toLocaleString('it-IT', { maximumFractionDigits: 2 }) + ' kg';
    if (u === 'ml' && q >= 1000) return (q / 1000).toLocaleString('it-IT', { maximumFractionDigits: 2 }) + ' l';
    if (u === 'g' || u === 'ml') return (Math.round(q / 10) * 10) + ' ' + u;
    if (u === 'pz') return String(q);
    return q + ' ' + u;
  }

  function openRecipe(id, label) {
    var r = RICETTE[id];
    lastFocus = document.activeElement;
    $('r-kicker').textContent = label;
    $('r-title').textContent = r.nome;

    var meta = $('r-meta');
    meta.textContent = '';
    meta.appendChild(el('span', { class: 'chip', text: '⏱ ' + r.tempo + ' min' }));
    meta.appendChild(el('span', { class: 'chip', title: 'Costo relativo' }, [el('span', { class: 'cost', text: costString(r.costo) })]));
    r.prot.forEach(function (p) {
      var info = PROTEINE[p];
      meta.appendChild(el('span', { class: 'chip', text: info.emoji + ' ' + info.label }));
    });

    var macro = $('r-macro');
    macro.textContent = '';
    [['p', 'Proteine', r.macro.p], ['c', 'Carboidrati', r.macro.c], ['v', 'Vitamine e fibre', r.macro.v]].forEach(function (m) {
      macro.appendChild(el('div', {}, [
        el('span', { class: 'dot ' + m[0], 'aria-hidden': 'true', text: m[0].toUpperCase() }),
        el('span', {}, [el('strong', { text: m[1] + ': ' }), m[2]])
      ]));
    });

    var ing = $('r-ingr');
    ing.textContent = '';
    r.ingr.forEach(function (i) {
      ing.appendChild(el('li', {}, [el('span', { text: i[0] }), el('span', { text: formatQty(i[1], i[2]) })]));
    });
    $('r-dispensa').textContent = 'Dalla dispensa: ' + r.dispensa + '.';

    var steps = $('r-steps');
    steps.textContent = '';
    r.passi.forEach(function (p) { steps.appendChild(el('li', { text: p })); });
    $('r-nota').textContent = r.nota;
    $('r-var').textContent = r.varianti ? 'Variante: ' + r.varianti : '';

    var fig = $('r-fig');
    var cap = $('r-cap');
    cap.textContent = '';
    if (r.foto) {
      var img = $('r-img');
      img.onerror = function () { fig.hidden = true; };
      img.src = r.foto.url;
      img.alt = 'Foto indicativa: ' + r.nome;
      cap.appendChild(document.createTextNode('Foto indicativa · '));
      cap.appendChild(el('a', { href: r.foto.pagina, target: '_blank', rel: 'noopener noreferrer', text: (r.foto.autore || 'Wikimedia Commons') + ', ' + r.foto.lic }));
      fig.hidden = false;
    } else {
      fig.hidden = true;
    }

    var fonte = $('r-fonte');
    fonte.textContent = '';
    if (r.fonte && /^https?:\/\//.test(r.fonte.url)) {
      fonte.appendChild(document.createTextNode('Ricetta rielaborata dalla tradizione; riferimento: '));
      fonte.appendChild(el('a', { href: r.fonte.url, target: '_blank', rel: 'noopener noreferrer', text: r.fonte.nome }));
      fonte.appendChild(document.createTextNode('.'));
    }

    $('r-kicker').scrollTop = 0;
    dlg.showModal();
    dlg.querySelector('.sheet-body').scrollTop = 0;
  }

  $('r-close').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', function () {
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  });

  /* ---------- spesa ---------- */
  function shoppingList(week) {
    var map = {};
    weekMeals(week).forEach(function (id) {
      RICETTE[id].ingr.forEach(function (i) {
        var key = i[0] + '|' + i[2];
        if (!map[key]) map[key] = { nome: i[0], q: 0, u: i[2], rep: i[3], key: key };
        map[key].q += i[1];
      });
    });
    var groups = {};
    Object.keys(map).forEach(function (k) {
      var it = map[k];
      (groups[it.rep] = groups[it.rep] || []).push(it);
    });
    Object.keys(groups).forEach(function (g) {
      groups[g].sort(function (a, b) { return a.nome.localeCompare(b.nome, 'it'); });
    });
    return groups;
  }

  function checkKey() { return toISO(weekStart(state.week)); }

  function getChecks() {
    var all = load(STORE_CHECKS, {});
    return all[checkKey()] || {};
  }
  function setCheck(itemKey, val) {
    var all = load(STORE_CHECKS, {});
    var k = checkKey();
    all[k] = all[k] || {};
    if (val) all[k][itemKey] = true; else delete all[k][itemKey];
    // tieni solo le ultime 8 settimane
    var keys = Object.keys(all).sort();
    while (keys.length > 8) delete all[keys.shift()];
    save(STORE_CHECKS, all);
  }

  function renderShop() {
    var s = weekStart(state.week);
    $('shop-title').textContent = 'Spesa · ' + SETTIMANE[state.week].nome;
    $('shop-note').textContent = 'Dal ' + fmtShort(s) + ' al ' + fmtShort(addDays(s, 6)) + '. Quantità per 3 persone, già sommate. Spunta mentre compri.';
    var groups = shoppingList(state.week);
    var checks = getChecks();
    var box = $('shop-list');
    box.textContent = '';
    Object.keys(REPARTI).forEach(function (rep) {
      var items = groups[rep];
      if (!items) return;
      var g = el('section', { class: 'group' }, [el('h3', { text: REPARTI[rep] })]);
      items.forEach(function (it, n) {
        var id = 'it-' + rep + '-' + n;
        var cb = el('input', { type: 'checkbox', id: id });
        cb.checked = !!checks[it.key];
        cb.addEventListener('change', function () { setCheck(it.key, cb.checked); });
        g.appendChild(el('div', { class: 'item' }, [
          cb,
          el('label', { for: id }, [el('span', { class: 'nm', text: it.nome })]),
          el('span', { class: 'qty', text: formatQty(it.q, it.u) })
        ]));
      });
      box.appendChild(g);
    });
    $('shop-status').textContent = '';
  }

  function shopText() {
    var groups = shoppingList(state.week);
    var lines = ['Spesa ' + SETTIMANE[state.week].nome];
    Object.keys(REPARTI).forEach(function (rep) {
      if (!groups[rep]) return;
      lines.push('', REPARTI[rep].toUpperCase());
      groups[rep].forEach(function (it) { lines.push('- ' + it.nome + ': ' + formatQty(it.q, it.u)); });
    });
    return lines.join('\n');
  }

  $('btn-copy').addEventListener('click', function () {
    var text = shopText();
    var status = $('shop-status');
    function copied() { status.textContent = 'Lista copiata negli appunti.'; }
    function failed() { status.textContent = 'Non riesco a copiare: tieni premuto sul testo della lista per selezionarlo.'; }
    if (navigator.share) {
      navigator.share({ title: 'Lista della spesa', text: text }).catch(function () { /* annullato */ });
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(copied, failed);
    } else {
      failed();
    }
  });

  $('btn-reset').addEventListener('click', function () {
    var all = load(STORE_CHECKS, {});
    delete all[checkKey()];
    save(STORE_CHECKS, all);
    renderShop();
    $('shop-status').textContent = 'Spunte azzerate.';
  });

  /* ---------- tab ---------- */
  var VIEWS = ['menu', 'spesa', 'info'];

  function setView(v, focusTab) {
    state.view = v;
    VIEWS.forEach(function (name) {
      var on = name === v;
      var tab = $('tab-' + name);
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      $('view-' + name).hidden = !on;
      if (on && focusTab) tab.focus();
    });
    $('weeks').hidden = v === 'info';
    window.scrollTo(0, 0);
    if (v === 'spesa') renderShop();
  }

  document.querySelectorAll('.tabs button').forEach(function (b) {
    b.addEventListener('click', function () { setView(b.dataset.view); });
    b.addEventListener('keydown', function (e) {
      var i = VIEWS.indexOf(b.dataset.view);
      if (e.key === 'ArrowRight') { setView(VIEWS[(i + 1) % VIEWS.length], true); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { setView(VIEWS[(i + VIEWS.length - 1) % VIEWS.length], true); e.preventDefault(); }
    });
  });

  /* ---------- info ---------- */
  $('dispensa-base').textContent = DISPENSA_BASE;
  var dateInput = $('start-date');
  dateInput.value = startISO;
  dateInput.addEventListener('change', function () {
    if (!dateInput.value) return;
    var d = fromISO(dateInput.value);
    if (d.getDay() !== 1) {
      d = mondayOf(d);
      dateInput.value = toISO(d);
    }
    startISO = toISO(d);
    start = d;
    save(STORE_START, startISO);
    state.week = currentWeek();
    renderAll();
  });

  /* ---------- avvio ---------- */
  function renderAll() {
    renderWeeks();
    renderBalance();
    renderDays();
    if (state.view === 'spesa') renderShop();
  }

  renderAll();
})();
