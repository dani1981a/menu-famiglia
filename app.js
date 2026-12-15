(function () {
  'use strict';

  var DAY_MS = 86400000;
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

  /* ---------- lingua ---------- */
  var LANG = load('menu.lang', 'it');
  if (LANG !== 'ro') LANG = 'it';
  function t(k) { var v = I18N[LANG][k]; return v != null ? v : I18N.it[k]; }
  function RO() { return LANG === 'ro' && window.RO_DATA ? window.RO_DATA : null; }
  function rTxt(id, field, fallback, extra) {
    var R = RO();
    var o = R && (extra ? R.x : R.r)[id];
    return o && o[field] != null ? o[field] : fallback;
  }
  function ingName(n) { var R = RO(); return (R && R.ing[n]) || n; }
  function monthName(m) { return t('mesi')[m - 1]; }
  function dayName(i) { return t('giorni')[i]; }
  function recName(id) { return rTxt(id, 'nome', RICETTE[id].nome); }
  function cap(x) { return x.charAt(0).toUpperCase() + x.slice(1); }

  /* ---------- costi stimati ---------- */
  function itemCost(name, q, u) {
    var p = typeof PREZZI !== 'undefined' ? PREZZI[name + '|' + u] : null;
    if (p == null) return 0;
    return (u === 'g' || u === 'ml') ? q / 1000 * p : q * p;
  }
  function recipeCost(r) {
    return r.ingr.reduce(function (a, i) { return a + itemCost(i[0], i[1], i[2]); }, 0);
  }
  function eur(n, step) {
    var v = step ? Math.round(n / step) * step : n;
    return new Intl.NumberFormat(t('locale'), { minimumFractionDigits: 0, maximumFractionDigits: step && step < 1 ? 1 : 0 }).format(v) + '\u00a0€';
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
    return d.toLocaleDateString(t('locale'), { day: 'numeric', month: 'short' });
  }

  /* ---------- stato ---------- */
  var today = startOfDay(new Date());

  // lunedì delle settimane di un mese. Una settimana appartiene al mese in cui cade il suo giovedì,
  // così ogni settimana ha un solo menu (un mese ha 4 o 5 settimane; la quinta riprende la prima).
  function monthWeeks(y, m) {
    var first = new Date(y, m - 1, 1);
    var thu = addDays(first, (3 - ((first.getDay() + 6) % 7) + 7) % 7);
    var out = [];
    for (; thu.getMonth() === m - 1; thu = addDays(thu, 7)) out.push(addDays(thu, -3));
    return out;
  }
  function viewOfDate(d) {
    var mon = mondayOf(d);
    var thu = addDays(mon, 3);
    var y = thu.getFullYear(), m = thu.getMonth() + 1;
    var ws = monthWeeks(y, m);
    var i = 0;
    for (var k = 0; k < ws.length; k++) if (toISO(ws[k]) === toISO(mon)) i = k;
    return { y: y, m: m, week: i };
  }

  var state = { view: 'menu', y: 0, m: 0, week: 0 };
  function goToday() { var v = viewOfDate(today); state.y = v.y; state.m = v.m; state.week = v.week; }
  goToday();

  function weeksNow() { return monthWeeks(state.y, state.m); }
  function weekStart(i) { var w = weeksNow(); return w[i] || w[0]; }
  function monthDelta() { var v = viewOfDate(today); return (state.y - v.y) * 12 + (state.m - v.m); }
  function currentWeek() { return viewOfDate(today).week; }

  // menu del mese; se quello del mese esatto non è ancora pronto si usa il più recente disponibile
  function menuFor(m) {
    if (MENU_MESI[m]) return { menu: MENU_MESI[m], esatto: true, mk: m };
    for (var k = 1; k < 12; k++) {
      var p = ((m - 1 - k + 12) % 12) + 1;
      if (MENU_MESI[p]) return { menu: MENU_MESI[p], esatto: false, mk: p };
    }
  }
  function menu() { return menuFor(state.m).menu; }
  function menuName(mk) { return LANG === 'ro' ? t('menu_of') + monthName(mk) : MENU_MESI[mk].nome; }
  function weekName(i) { return W(i).nome.replace('Settimana', t('settimana')); }
  function W(i) { return menu().settimane[i % 4]; }

  function shiftMonth(n) {
    var d = new Date(state.y, state.m - 1 + n, 1);
    state.y = d.getFullYear();
    state.m = d.getMonth() + 1;
    state.week = monthDelta() === 0 ? currentWeek() : 0;
    renderAll();
  }

  /* ---------- rendering: mese ---------- */
  function renderCycle() {
    var box = $('cycle');
    box.textContent = '';
    var dm = monthDelta();
    var title = dm === 0 ? t('this_month') : dm === 1 ? t('next_month') : dm === -1 ? t('prev_month') : '';
    var info = menuFor(state.m);
    var name = cap(monthName(state.m)) + ' ' + state.y;
    box.appendChild(el('button', { type: 'button', class: 'cyc', 'aria-label': t('prev_month'), onclick: function () { shiftMonth(-1); } }, ['‹']));
    box.appendChild(el('div', { class: 'cyc-t' }, [
      el('b', { text: name }),
      el('span', { text: info.esatto ? (title ? title + ' · ' : '') + menuName(info.mk) : (LANG === 'ro' ? cap(menuName(state.m)) + t('in_prep') + menuName(info.mk).toLowerCase() : 'Menu di ' + monthName(state.m) + t('in_prep') + menuName(info.mk).toLowerCase()) })
    ]));
    box.appendChild(el('button', { type: 'button', class: 'cyc', 'aria-label': t('next_month'), onclick: function () { shiftMonth(1); } }, ['›']));
  }

  /* ---------- stagione, frutta, antipasti ---------- */
  function monthOf(date) { return date.getMonth() + 1; }
  function dayNum(date) { return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / DAY_MS); }

  function fruitName(date) { return ingName(fruitOf(date)); }
  function fruitOf(date) {
    var list = STAGIONE[monthOf(date)].frutta;
    return list[dayNum(date) % list.length];
  }

  function inSeason(item, date) { return !item.mesi || item.mesi.indexOf(monthOf(date)) !== -1; }

  // sabato: antipasto prima della cena; domenica: tagliere prima del pranzo. Ruotano per non ripetersi.
  function extraOf(date, idx) {
    if (idx < 5) return null;
    var tipo = idx === 5 ? 'antipasto' : 'tagliere';
    var ids = Object.keys(EXTRA).filter(function (id) { return EXTRA[id].tipo === tipo && inSeason(EXTRA[id], date); });
    if (!ids.length) return null;
    return ids[Math.floor(dayNum(date) / 7) % ids.length];
  }

  function fruitQty(idx) { return idx < 5 ? 450 : 750; }

  function renderSeason() {
    var box = $('season');
    var m = state.m;
    var s = STAGIONE[m];
    box.textContent = '';
    box.appendChild(el('summary', { text: t('in_season') + monthName(m) }));
    box.appendChild(el('p', {}, [el('strong', { text: t('fruit_l') }), s.frutta.map(ingName).join(', ').toLowerCase() + '.']));
    box.appendChild(el('p', {}, [el('strong', { text: t('veg_l') }), s.verdura.map(ingName).join(', ').toLowerCase() + '.']));
  }

  /* ---------- rendering: settimane ---------- */
  function renderWeeks() {
    var box = $('weeks');
    box.textContent = '';
    renderCycle();
    var ws = weeksNow();
    box.style.gridTemplateColumns = 'repeat(' + ws.length + ', 1fr)';
    var now = monthDelta() === 0 ? currentWeek() : -1;
    ws.forEach(function (s, i) {
      var label = fmtShort(s) + '–' + fmtShort(addDays(s, 6));
      var b = el('button', {
        type: 'button',
        'aria-pressed': String(i === state.week),
        'aria-label': t('week_aria') + (i + 1) + t('week_from') + label + (i === now ? t('week_now') : ''),
        onclick: function () { state.week = i; renderAll(); }
      }, [el('b', { text: t('sett_short') + (i + 1) }), el('span', { text: i === now ? t('this_week') : label })]);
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
    return id && RICETTE[id] ? id : W(week).giorni[idx][slot];
  }

  function weekMeals(i) {
    var out = [];
    W(i).giorni.forEach(function (g, idx) {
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
    var original = W(week).giorni[idx][slot];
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
      if (!inSeason(RICETTE[id], date)) return false;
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
    $('live').textContent = (slot === 'pranzo' ? t('lunch') : t('dinner')) + t('live_of') + dayName(idx) + ': ' + recName(next);
  }

  function renderBalance() {
    var counts = {};
    weekMeals(state.week).forEach(function (id) {
      RICETTE[id].prot.forEach(function (p) { counts[p] = (counts[p] || 0) + 1; });
    });
    var box = $('balance');
    box.textContent = '';
    box.appendChild(el('h2', { text: t('balance_h') }));
    var chips = el('div', { class: 'chips' });
    Object.keys(PROTEINE).forEach(function (k) {
      var n = counts[k] || 0;
      if (!n) return;
      var p = t('prot')[k];
      chips.appendChild(el('span', { class: 'chip', title: p.obiettivo }, [
        PROTEINE[k].emoji + ' ' + p.label + ' ', el('b', { text: String(n) })
      ]));
    });
    box.appendChild(chips);
    var wc = weekCost(state.week);
    box.appendChild(el('p', { class: 'balance-cost' }, [
      el('span', { 'aria-hidden': 'true', text: '🛒 ' }),
      el('strong', { text: t('cost_week') + ': ≈ ' + eur(wc) }),
      ' · ≈ ' + eur(wc / 3) + ' ' + t('cost_pp')
    ]));
  }

  /* ---------- rendering: giorni ---------- */
  function costString(n) { return new Array(n + 1).join('€'); }

  // le foto sono da 960 px: per le miniature basta la versione da 250 px
  function thumbUrl(u) { return u.replace('/960px-', '/250px-'); }

  function thumb(r) {
    var box = el('span', { class: 'emoji', 'aria-hidden': 'true', text: r.emoji });
    if (r.foto) {
      var img = el('img', { src: thumbUrl(r.foto.url), alt: '', loading: 'lazy', decoding: 'async', width: '72', height: '72' });
      img.onerror = function () { img.remove(); };
      box.classList.add('has-photo');
      box.appendChild(img);
    }
    return box;
  }

  function mealButton(label, week, idx, slot) {
    var id = mealId(week, idx, slot);
    var r = RICETTE[id];
    var changed = id !== W(week).giorni[idx][slot];
    var main = el('button', {
      type: 'button',
      class: 'meal',
      'aria-haspopup': 'dialog',
      onclick: function () { openRecipe(id, label); }
    }, [
      thumb(r),
      el('span', {}, [
        el('span', { class: 'label l-' + slot, text: label + (changed ? t('changed') : '') }),
        el('span', { class: 'name', text: recName(id) }),
        el('span', { class: 'mini', text: r.tempo + t('min') + ' · ' + costString(r.costo) })
      ]),
      el('span', { class: 'go', 'aria-hidden': 'true', text: '›' })
    ]);
    var alt = swapPool(week, idx, slot).pool.length > 1;
    var swap = el('button', {
      type: 'button',
      class: 'swap',
      'data-swap': idx + '-' + slot,
      disabled: !alt,
      title: alt ? null : t('swap_none'),
      'aria-label': alt ? t('swap_aria_a') + label.toLowerCase() + t('swap_aria_b') + dayName(idx) + t('swap_aria_c') : t('swap_none_aria'),
      onclick: function () { swapMeal(week, idx, slot); }
    }, [el('span', { 'aria-hidden': 'true', text: '⇄' }), el('span', { class: 'swap-t', 'aria-hidden': 'true', text: t('swap') })]);
    return el('div', { class: 'meal-row' }, [main, swap]);
  }

  function extraRow(id) {
    var x = EXTRA[id];
    var label = x.tipo === 'tagliere' ? t('board') : t('starter');
    return el('div', { class: 'meal-row extra-row' }, [
      el('button', {
        type: 'button', class: 'meal meal-extra', 'aria-haspopup': 'dialog',
        onclick: function () { openRecipe(id, label, true); }
      }, [
        el('span', { class: 'emoji', 'aria-hidden': 'true', text: x.emoji }),
        el('span', {}, [
          el('span', { class: 'label', text: label }),
          el('span', { class: 'name', text: rTxt(id, 'nome', x.nome, true) }),
          el('span', { class: 'mini', text: x.tempo + t('min') + ' · ' + costString(x.costo) })
        ]),
        el('span', { class: 'go', 'aria-hidden': 'true', text: '›' })
      ])
    ]);
  }

  function renderDays() {
    var box = $('days');
    box.textContent = '';
    var ws = weekStart(state.week);
    W(state.week).giorni.forEach(function (g, idx) {
      var date = addDays(ws, idx);
      var isToday = diffDays(date, today) === 0;
      var title = el('h2', { text: dayName(idx) });
      if (isToday) title.appendChild(el('span', { class: 'badge-today', text: t('today') }));
      var day = el('article', { class: 'day' + (isToday ? ' today' : '') }, [
        el('div', { class: 'day-head' }, [title, el('span', { class: 'date', text: fmtShort(date) })])
      ]);
      var xid = extraOf(date, idx);
      if (xid && idx === 6) day.appendChild(extraRow(xid));
      if (g.pranzo) day.appendChild(mealButton(t('lunch'), state.week, idx, 'pranzo'));
      if (xid && idx === 5) day.appendChild(extraRow(xid));
      if (g.cena) day.appendChild(mealButton(t('dinner'), state.week, idx, 'cena'));
      day.appendChild(el('p', { class: 'fruit' }, [
        el('span', { 'aria-hidden': 'true', text: '🍎 ' }),
        el('strong', { text: t('fruit_day') }),
        fruitName(date).toLowerCase()
      ]));
      box.appendChild(day);
    });
  }

  /* ---------- scheda ricetta ---------- */
  var dlg = $('recipe');
  var lastFocus = null;

  function formatQty(q, u) {
    var loc = t('locale');
    if (u === 'g' && q >= 1000) return (q / 1000).toLocaleString(loc, { maximumFractionDigits: 2 }) + ' kg';
    if (u === 'ml' && q >= 1000) return (q / 1000).toLocaleString(loc, { maximumFractionDigits: 2 }) + ' l';
    if (u === 'g' || u === 'ml') return (Math.round(q / 10) * 10) + ' ' + u;
    if (u === 'pz') return String(q);
    var un = t('units')[u];
    return q + ' ' + (un != null ? un : u);
  }

  function openRecipe(id, label, isExtra) {
    var r = isExtra ? EXTRA[id] : RICETTE[id];
    function tx(f) { return rTxt(id, f, r[f], isExtra); }
    var R = RO();
    var rr = R && (isExtra ? R.x : R.r)[id];
    lastFocus = document.activeElement;
    $('r-kicker').textContent = (r.emoji ? r.emoji + '  ' : '') + label;
    $('r-title').textContent = tx('nome');

    var meta = $('r-meta');
    meta.textContent = '';
    meta.appendChild(el('span', { class: 'chip', text: '⏱ ' + r.tempo + t('min') }));
    meta.appendChild(el('span', { class: 'chip', title: t('rel_cost') }, [el('span', { class: 'cost', text: costString(r.costo) })]));
    var rc = recipeCost(r);
    if (rc > 0) meta.appendChild(el('span', { class: 'chip chip-est', title: t('cost_recipe_note') }, ['≈ ' + eur(rc, 0.5)]));
    (r.prot || []).forEach(function (p) {
      var info = t('prot')[p];
      meta.appendChild(el('span', { class: 'chip', text: PROTEINE[p].emoji + ' ' + info.label }));
    });

    var macro = $('r-macro');
    macro.textContent = '';
    (r.macro ? (function () { var mm = (rr && rr.macro) || r.macro; return [['p', t('p_prot'), mm.p], ['c', t('p_carb'), mm.c], ['v', t('p_veg'), mm.v]]; })() : []).forEach(function (m) {
      macro.appendChild(el('div', {}, [
        el('span', { class: 'dot ' + m[0], 'aria-hidden': 'true', text: m[0].toUpperCase() }),
        el('span', {}, [el('strong', { text: m[1] + ': ' }), m[2]])
      ]));
    });

    var ing = $('r-ingr');
    ing.textContent = '';
    r.ingr.forEach(function (i) {
      ing.appendChild(el('li', {}, [el('span', { text: ingName(i[0]) }), el('span', { text: formatQty(i[1], i[2]) })]));
    });
    $('r-dispensa').textContent = t('pantry') + tx('dispensa') + '.';

    var steps = $('r-steps');
    steps.textContent = '';
    (rr && rr.passi && rr.passi.length === r.passi.length ? rr.passi : r.passi).forEach(function (p) { steps.appendChild(el('li', { text: p })); });
    $('r-nota').textContent = tx('nota');
    var vv = tx('varianti');
    $('r-var').textContent = vv ? t('variant') + vv : '';

    var fig = $('r-fig');
    var cap = $('r-cap');
    cap.textContent = '';
    if (r.foto) {
      var img = $('r-img');
      img.onerror = function () { fig.hidden = true; };
      img.src = r.foto.url;
      img.alt = t('photo_alt') + tx('nome');
      cap.appendChild(document.createTextNode(t('photo')));
      cap.appendChild(el('a', { href: r.foto.pagina, target: '_blank', rel: 'noopener noreferrer', text: (r.foto.autore || 'Wikimedia Commons') + ', ' + r.foto.lic }));
      fig.hidden = false;
    } else {
      fig.hidden = true;
    }

    var fonte = $('r-fonte');
    fonte.textContent = '';
    if (r.fonte && /^https?:\/\//.test(r.fonte.url)) {
      fonte.appendChild(document.createTextNode(t('src')));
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
    function add(i) {
      var key = i[0] + '|' + i[2];
      if (!map[key]) map[key] = { nome: i[0], q: 0, u: i[2], rep: i[3], key: key };
      map[key].q += i[1];
      map[key].cost = itemCost(i[0], map[key].q, i[2]);
    }
    weekMeals(week).forEach(function (id) { RICETTE[id].ingr.forEach(add); });
    // frutta di stagione di ogni giorno e antipasti/taglieri del weekend
    for (var idx = 0; idx < 7; idx++) {
      var date = addDays(weekStart(week), idx);
      add([fruitOf(date), fruitQty(idx), 'g', 'f']);
      var xid = extraOf(date, idx);
      if (xid) EXTRA[xid].ingr.forEach(add);
    }
    var groups = {};
    Object.keys(map).forEach(function (k) {
      var it = map[k];
      (groups[it.rep] = groups[it.rep] || []).push(it);
    });
    Object.keys(groups).forEach(function (g) {
      groups[g].sort(function (a, b) { return ingName(a.nome).localeCompare(ingName(b.nome), t('locale')); });
    });
    return groups;
  }

  function weekCost(week) {
    var g = shoppingList(week), tot = 0;
    Object.keys(g).forEach(function (k) { g[k].forEach(function (it) { tot += it.cost || 0; }); });
    return tot;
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
    $('shop-title').textContent = t('shop_prefix') + weekName(state.week);
    $('shop-note').textContent = t('shop_from') + fmtShort(s) + t('shop_to') + fmtShort(addDays(s, 6)) + t('shop_note');
    var wc = weekCost(state.week);
    var tot = $('shop-total');
    tot.textContent = '';
    tot.appendChild(el('span', { class: 'st-l', text: t('cost_week_long') }));
    tot.appendChild(el('strong', { class: 'st-v', text: '≈ ' + eur(wc) }));
    tot.appendChild(el('span', { class: 'st-s', text: '≈ ' + eur(wc / 3) + ' ' + t('cost_pp') + ' · ' + t('cost_note') }));
    var groups = shoppingList(state.week);
    var checks = getChecks();
    var box = $('shop-list');
    box.textContent = '';
    Object.keys(REPARTI).forEach(function (rep) {
      var items = groups[rep];
      if (!items) return;
      var sub = items.reduce(function (a, it) { return a + (it.cost || 0); }, 0);
      var g = el('section', { class: 'group' }, [el('h3', {}, [el('span', { text: t('reparti')[rep] }), el('span', { class: 'g-sub', text: '≈ ' + eur(sub) })])]);
      items.forEach(function (it, n) {
        var id = 'it-' + rep + '-' + n;
        var cb = el('input', { type: 'checkbox', id: id });
        cb.checked = !!checks[it.key];
        cb.addEventListener('change', function () { setCheck(it.key, cb.checked); });
        g.appendChild(el('div', { class: 'item' }, [
          cb,
          el('label', { for: id }, [el('span', { class: 'nm', text: ingName(it.nome) })]),
          el('span', { class: 'qty', text: formatQty(it.q, it.u) })
        ]));
      });
      box.appendChild(g);
    });
    $('shop-status').textContent = '';
  }

  function shopText() {
    var groups = shoppingList(state.week);
    var lines = [t('shop_list_title') + weekName(state.week) + ' (≈ ' + eur(weekCost(state.week)) + ')'];
    Object.keys(REPARTI).forEach(function (rep) {
      if (!groups[rep]) return;
      lines.push('', t('reparti')[rep].toUpperCase());
      groups[rep].forEach(function (it) { lines.push('- ' + ingName(it.nome) + ': ' + formatQty(it.q, it.u)); });
    });
    return lines.join('\n');
  }

  $('btn-copy').addEventListener('click', function () {
    var text = shopText();
    var status = $('shop-status');
    function copied() { status.textContent = t('copied'); }
    function failed() { status.textContent = t('copy_fail'); }
    if (navigator.share) {
      navigator.share({ title: t('share_title'), text: text }).catch(function () { /* annullato */ });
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
    $('shop-status').textContent = t('reset_done');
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
  var INFO_IT = $('view-info').innerHTML;
  function applyInfo() {
    $('view-info').innerHTML = LANG === 'ro' ? t('info_html') : INFO_IT;
    $('dispensa-base').textContent = t('dispensa_base');
  }

  /* ---------- avvio ---------- */
  var firstPaint = true;
  function renderAll() {
    renderWeeks();
    renderBalance();
    renderSeason();
    renderDays();
    if (state.view === 'spesa') renderShop();
    if (firstPaint) {
      firstPaint = false;
      var t = document.querySelector('.day.today');
      if (t) t.scrollIntoView({ block: 'start' });
    }
  }

  /* ---------- cambio lingua ---------- */
  var roLoading = false;
  function loadRO() {
    if (window.RO_DATA || roLoading) return;
    roLoading = true;
    var sc = document.createElement('script');
    sc.src = 'ro-data.js?v=' + (window.ASSET_V || '1');
    sc.onload = function () { roLoading = false; renderAll(); };
    sc.onerror = function () { roLoading = false; };
    document.head.appendChild(sc);
  }

  function applyLang() {
    document.documentElement.lang = LANG;
    document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(function (n) { n.textContent = t(n.getAttribute('data-i18n')); });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (n) { n.setAttribute('aria-label', t(n.getAttribute('data-i18n-aria'))); });
    var b = $('lang');
    b.textContent = '🌐 ' + t('lang_btn');
    b.setAttribute('aria-label', t('lang_aria'));
    applyInfo();
    if (typeof refreshInstall === 'function') refreshInstall();
    if (LANG === 'ro') loadRO();
  }

  $('lang').addEventListener('click', function () {
    LANG = LANG === 'ro' ? 'it' : 'ro';
    save('menu.lang', LANG);
    if (dlg.open) dlg.close();
    applyLang();
    renderAll();
  });

  /* ---------- installa app ---------- */
  var deferredInstall = null;
  var installBtn = $('install');
  var ihDlg = $('install-help');
  function isStandalone() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  }
  function refreshInstall() {
    installBtn.textContent = t('inst_btn');
    installBtn.hidden = isStandalone();
  }
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredInstall = e;
  });
  window.addEventListener('appinstalled', function () {
    deferredInstall = null;
    installBtn.hidden = true;
    $('live').textContent = t('inst_ok');
  });
  installBtn.addEventListener('click', function () {
    if (deferredInstall) {
      var p = deferredInstall;
      deferredInstall = null;
      p.prompt();
      return;
    }
    var ua = navigator.userAgent || '';
    var ios = /iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
    var android = /Android/.test(ua);
    $('ih-title').textContent = t('inst_title');
    $('ih-body').textContent = ios ? t('inst_ios') : android ? t('inst_android') : t('inst_desktop');
    $('ih-close').textContent = t('inst_close');
    ihDlg.showModal();
  });
  $('ih-close').addEventListener('click', function () { ihDlg.close(); });
  ihDlg.addEventListener('click', function (e) { if (e.target === ihDlg) ihDlg.close(); });
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('sw.js').catch(function () { /* senza service worker resta l'aggiunta manuale */ });
  }

  applyLang();
  refreshInstall();
  renderAll();
})();
