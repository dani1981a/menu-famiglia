/* Testi dell'interfaccia in italiano e rumeno. I testi delle ricette in rumeno stanno in ro-data.js (caricato solo se serve). */
var I18N = {
  it: {
    locale: 'it-IT',
    title: 'Menu di famiglia',
    sub: 'Cene in settimana, weekend completo',
    tab_menu: 'Menu', tab_spesa: 'Spesa', tab_info: 'Info',
    aria_tabs: 'Sezioni', aria_month: 'Scegli il mese', aria_week: 'Scegli la settimana',
    lang_btn: 'RO', lang_aria: 'Cambia lingua: rumeno',
    inst_btn: '⬇ Installa app', inst_title: 'Installa l\'app', inst_close: 'Ho capito',
    inst_ios: 'Su iPhone e iPad: tocca il pulsante Condividi (il quadrato con la freccia) in Safari, poi «Aggiungi alla schermata Home».',
    inst_android: 'Apri il menu del browser (i tre puntini) e scegli «Installa app» oppure «Aggiungi a schermata Home».',
    inst_desktop: 'Cerca l\'icona di installazione nella barra degli indirizzi del browser, oppure apri il menu e scegli «Installa Menu di famiglia». Se il browser non la offre (per esempio Firefox), usa Chrome o Edge.',
    inst_ok: 'App installata.',
    shop_h: 'Lista della spesa', btn_copy: 'Copia o condividi', btn_reset: 'Azzera spunte',
    close_recipe: 'Chiudi la ricetta',
    ing_h: 'Ingredienti', per3: 'per 3 persone', prep: 'Preparazione',
    this_month: 'Questo mese', next_month: 'Mese successivo', prev_month: 'Mese precedente',
    menu_of: 'Menu di ', in_prep: ' in preparazione: mostro ',
    balance_h: 'Equilibrio della settimana', in_season: 'Di stagione a ', fruit_l: 'Frutta: ', veg_l: 'Verdura: ',
    sett_short: 'Sett. ', this_week: 'Questa', week_aria: 'Settimana ', week_from: ', dal ', week_now: ' (questa settimana)',
    settimana: 'Settimana',
    today: 'Oggi', fruit_day: 'Frutta di stagione: ', lunch: 'Pranzo', dinner: 'Cena', changed: ' · cambiato',
    swap: 'Cambia', swap_none: 'Non ci sono altri piatti equivalenti per questo pasto', swap_none_aria: 'Nessun piatto equivalente disponibile',
    swap_aria_a: 'Cambia ', swap_aria_b: ' di ', swap_aria_c: ' con un piatto equivalente', live_of: ' di ',
    starter: 'Antipasto', board: 'Tagliere per iniziare',
    p_prot: 'Proteine', p_carb: 'Carboidrati', p_veg: 'Vitamine e fibre',
    pantry: 'Dalla dispensa: ', variant: 'Variante: ', photo: 'Foto indicativa · ', photo_alt: 'Foto indicativa: ',
    src: 'Ricetta rielaborata dalla tradizione; riferimento: ',
    rel_cost: 'Costo relativo', min: ' min',
    shop_prefix: 'Spesa · ', shop_from: 'Dal ', shop_to: ' al ', shop_note: '. Quantità per 3 persone, già sommate. Spunta mentre compri.',
    shop_list_title: 'Spesa ', copied: 'Lista copiata negli appunti.', copy_fail: 'Non riesco a copiare: tieni premuto sul testo della lista per selezionarlo.',
    share_title: 'Lista della spesa', reset_done: 'Spunte azzerate.',
    cost_week: 'Spesa stimata', cost_week_long: 'Costo stimato della spesa della settimana',
    cost_pp: 'a persona', cost_recipe: 'Costo stimato', cost_note: 'Stima con prezzi medi dei supermercati italiani; la dispensa di base è esclusa. Si compra a confezioni intere, quindi in negozio può variare.',
    cost_recipe_note: 'Stima per 3 persone, dispensa di base esclusa.',
    mesi: MESI,
    giorni: GIORNI,
    reparti: REPARTI,
    prot: null,
    dispensa_base: DISPENSA_BASE,
    units: { pz: '', costa: 'costa', mazzetto: 'mazzetto', bustina: 'bustina', spicchio: 'spicchio', foglia: 'foglia', cucchiai: 'cucchiai', vasetto: 'vasetto' },
    info_html: null
  },
  ro: {
    locale: 'ro-RO',
    title: 'Meniul familiei',
    sub: 'Cine în timpul săptămânii, weekend complet',
    tab_menu: 'Meniu', tab_spesa: 'Cumpărături', tab_info: 'Info',
    aria_tabs: 'Secțiuni', aria_month: 'Alege luna', aria_week: 'Alege săptămâna',
    lang_btn: 'IT', lang_aria: 'Schimbă limba: italiană',
    inst_btn: '⬇ Instalează aplicația', inst_title: 'Instalează aplicația', inst_close: 'Am înțeles',
    inst_ios: 'Pe iPhone și iPad: atinge butonul Partajare (pătratul cu săgeată) în Safari, apoi «Adaugă pe ecranul principal».',
    inst_android: 'Deschide meniul browserului (cele trei puncte) și alege «Instalează aplicația» sau «Adaugă pe ecranul principal».',
    inst_desktop: 'Caută pictograma de instalare din bara de adrese a browserului sau deschide meniul și alege «Instalează Meniul familiei». Dacă browserul nu o oferă (de exemplu Firefox), folosește Chrome sau Edge.',
    inst_ok: 'Aplicația a fost instalată.',
    shop_h: 'Lista de cumpărături', btn_copy: 'Copiază sau distribuie', btn_reset: 'Șterge bifările',
    close_recipe: 'Închide rețeta',
    ing_h: 'Ingrediente', per3: 'pentru 3 persoane', prep: 'Mod de preparare',
    this_month: 'Luna aceasta', next_month: 'Luna următoare', prev_month: 'Luna trecută',
    menu_of: 'Meniul lunii ', in_prep: ': meniul lunii este în pregătire, afișez ',
    balance_h: 'Echilibrul săptămânii', in_season: 'De sezon în ', fruit_l: 'Fructe: ', veg_l: 'Legume: ',
    sett_short: 'Săpt. ', this_week: 'Aceasta', week_aria: 'Săptămâna ', week_from: ', din ', week_now: ' (săptămâna aceasta)',
    settimana: 'Săptămâna',
    today: 'Azi', fruit_day: 'Fructe de sezon: ', lunch: 'Prânz', dinner: 'Cină', changed: ' · schimbat',
    swap: 'Schimbă', swap_none: 'Nu există alte feluri echivalente pentru această masă', swap_none_aria: 'Niciun fel echivalent disponibil',
    swap_aria_a: 'Schimbă ', swap_aria_b: ' de ', swap_aria_c: ' cu un fel echivalent', live_of: ' de ',
    starter: 'Aperitiv', board: 'Platou pentru început',
    p_prot: 'Proteine', p_carb: 'Carbohidrați', p_veg: 'Vitamine și fibre',
    pantry: 'Din cămară: ', variant: 'Variantă: ', photo: 'Fotografie orientativă · ', photo_alt: 'Fotografie orientativă: ',
    src: 'Rețetă reinterpretată după tradiție; referință: ',
    rel_cost: 'Cost relativ', min: ' min',
    shop_prefix: 'Cumpărături · ', shop_from: 'Din ', shop_to: ' până în ', shop_note: '. Cantități pentru 3 persoane, deja adunate. Bifează în timp ce cumperi.',
    shop_list_title: 'Cumpărături ', copied: 'Lista a fost copiată.', copy_fail: 'Nu pot copia: ține apăsat pe textul listei ca să îl selectezi.',
    share_title: 'Lista de cumpărături', reset_done: 'Bifările au fost șterse.',
    cost_week: 'Cost estimat', cost_week_long: 'Costul estimat al cumpărăturilor din săptămână',
    cost_pp: 'pe persoană', cost_recipe: 'Cost estimat', cost_note: 'Estimare cu prețuri medii din supermarketurile italiene; ingredientele de bază din cămară nu sunt incluse. Se cumpără ambalaje întregi, așa că în magazin poate varia.',
    cost_recipe_note: 'Estimare pentru 3 persoane, fără ingredientele de bază din cămară.',
    mesi: ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'],
    giorni: ['Luni', 'Marți', 'Miercuri', 'Joi', 'Vineri', 'Sâmbătă', 'Duminică'],
    reparti: { v: 'Legume și fructe', f: 'Fructe de sezon', c: 'Carne și pește', s: 'Congelate', l: 'Lactate și ouă', d: 'Pâine, paste și cămară' },
    prot: {
      pesce: { label: 'Pește', obiettivo: 'de 2 ori' },
      legumi: { label: 'Leguminoase', obiettivo: 'de 2 ori' },
      bianca: { label: 'Carne albă', obiettivo: 'de 1-2 ori' },
      suino: { label: 'Porc', obiettivo: 'o dată' },
      mare: { label: 'Fructe de mare', obiettivo: 'o dată' },
      rossa: { label: 'Carne roșie', obiettivo: 'de 1-2 ori' },
      uova: { label: 'Ouă', obiettivo: 'de 1-2 ori' },
      formaggi: { label: 'Brânzeturi', obiettivo: 'cu moderație' },
      salumi: { label: 'Mezeluri', obiettivo: 'cu moderație' }
    },
    dispensa_base: 'ulei de măsline extravirgin, sare, piper, usturoi, ceapă, cub de legume, oregano',
    units: { pz: '', costa: 'tulpină', mazzetto: 'legătură', bustina: 'plic', spicchio: 'cățel', foglia: 'frunză', cucchiai: 'linguri', vasetto: 'borcănel' },
    info_html: '' // riempito sotto
  }
};

I18N.ro.info_html =
  '<div class="card"><h2>Cum este gândit meniul</h2><ul class="plain">' +
  '<li><strong>Un fel, trei grupe.</strong> Fiecare masă are o sursă de proteine (P), una de carbohidrați (C) și legume sau fructe (V).</li>' +
  '<li><strong>Puține minute, puține ochiuri.</strong> Cinele din timpul săptămânii se fac în 10-35 de minute. Felurile mai lungi sunt în weekend.</li>' +
  '<li><strong>Cumpărături ușoare.</strong> Se folosesc puține ingrediente de bază (pasată de roșii, cartofi, ouă, leguminoase, paste, legume de sezon) și fiecare ingredient apare de mai multe ori în lună.</li>' +
  '<li><strong>Fără repetări.</strong> Fiecare lună are meniul ei cu feluri diferite, iar în aceeași lună niciun fel nu revine de două ori. De la decembrie până la noiembrie felurile sunt aproape toate diferite: se repetă doar câteva clasice, în versiuni diferite. După un an se reia ciclul.</li>' +
  '<li><strong>Sezonul.</strong> Fiecare lună folosește legumele și fructele perioadei: varză, dovleac și citrice iarna, sparanghel, mazăre și bob primăvara, roșii, dovlecei și vinete vara, ciuperci și castane toamna. Sub rezumatul fiecărei săptămâni găsești lista produselor de sezon din lună, iar în fiecare zi un fruct de sezon, care ajunge și pe lista de cumpărături.</li>' +
  '<li><strong>Extra de weekend.</strong> Sâmbătă seara este un aperitiv rapid, iar duminică la prânz un platou, alese în funcție de sezon.</li>' +
  '<li><strong>Luna următoare.</strong> Cu săgețile de sus vezi luna precedentă și pe cea următoare, cu lista ei de cumpărături. Fiecare lună din calendar are meniul ei, din decembrie 2026 până în noiembrie 2027; din decembrie 2027 ciclul se reia cu aceleași meniuri.</li>' +
  '<li><strong>Fotografii și surse.</strong> Fotografiile sunt orientative, de pe Wikimedia Commons, cu licență liberă (autorul și licența sunt sub fiecare fotografie); pentru felurile fără fotografie vezi pictograma. Rețetele sunt reformulate cu cuvintele noastre pornind de la rețete de referință, indicate la finalul fișei.</li>' +
  '<li><strong>Costul estimat.</strong> În secțiunea „Cumpărături” și în fișa fiecărei rețete găsești o estimare în euro, calculată cu prețuri medii din supermarketurile din Italia. Este orientativă: prețurile diferă de la magazin la magazin, în funcție de oferte și de sezon, și nu include ingredientele de bază din cămară.</li>' +
  '</ul></div>' +
  '<div class="card"><h2>Săptămâna tip</h2><ul class="plain">' +
  '<li>Pește de 2 ori (proaspăt, congelat sau ton la conservă)</li>' +
  '<li>Leguminoase de 1-2 ori, și ca fel principal</li>' +
  '<li>Porc (cotlet, cârnați, ceafă) o dată și fructe de mare o dată</li>' +
  '<li>Carne albă de 1-2 ori, vită cel mult de 1-2 ori</li>' +
  '<li>Ouă de 1-2 ori, brânzeturi și mezeluri cu moderație</li>' +
  '<li>Legume la fiecare masă, fructe proaspete de sezon ca desert</li>' +
  '</ul></div>' +
  '<div class="card"><h2>Pentru fetița de 7 ani</h2><ul class="plain">' +
  '<li>Cantitățile ingredientelor sunt calculate pentru 3 persoane: fetița mănâncă cam 2/3 dintr-o porție de adult.</li>' +
  '<li>Micul dejun și gustarea completează ziua: lapte sau iaurt, fructe, pâine sau cereale integrale, din când în când fructe uscate.</li>' +
  '<li>La prânzul de la școală sau de la cantină, mesele din acest meniu compensează: la cină, mai multe legume și leguminoase.</li>' +
  '</ul></div>' +
  '<div class="card"><h2>Economii</h2><ul class="plain">' +
  '<li>Simbolul € din fișă arată costul relativ: <span class="cost">€</span> ieftin, <span class="cost">€€</span> mediu, <span class="cost">€€€</span> mai scump.</li>' +
  '<li>Peștele și legumele congelate sunt foarte bune, costă mai puțin și nu se risipesc.</li>' +
  '<li>Cumpără seara sau în weekend pentru toată săptămâna: lista de cumpărături se face singură din fila „Cumpărături”.</li>' +
  '<li>Gătește dublu și congelează o porție (chifteluțe, supe-cremă, ragù, paste și leguminoase).</li>' +
  '</ul><p class="muted small">Ingrediente de bază din cămară considerate disponibile: <span id="dispensa-base"></span>.</p></div>' +
  '<div class="card"><h2>Actualizări</h2>' +
  '<p class="muted">Meniurile sunt câte unul pentru fiecare lună din calendar, alese în funcție de sezon. Dacă adaugi aplicația pe ecranul principal nu trebuie să o reinstalezi ca să primești noutățile: este suficient să o deschizi cu conexiunea activă.</p>' +
  '<p class="muted small">Meniul este o propunere generală: nu înlocuiește părerea pediatrului sau a unui nutriționist, în caz de alergii, intoleranțe sau nevoi speciale.</p></div>';

I18N.it.prot = PROTEINE;
