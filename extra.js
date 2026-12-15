/* Stagionalità, frutta, antipasti e taglieri.
   mesi: elenco dei mesi (1 = gennaio) in cui il piatto è di stagione; null = tutto l'anno. */

/* Menu per mese di calendario (1 = gennaio): ogni menu ha 4 settimane. Una settimana appartiene al mese in cui
   cade il suo giovedì; se un mese ha 5 settimane la quinta riprende la prima.
   Dicembre usa le settimane del menu iniziale, ruotate in modo che la settimana del 14 dicembre sia la "Settimana 1".
   I mesi senza menu proprio mostrano l'ultimo disponibile (con un avviso). */
const MENU_MESI = {
  12: { nome: 'Menu di dicembre', settimane: [SETTIMANE[2], SETTIMANE[3], SETTIMANE[0], SETTIMANE[1]] }
};
// menu dei mesi successivi (definiti in data.js)
Object.keys(MENU_NUOVI).forEach(function (m) { MENU_MESI[m] = MENU_NUOVI[m]; });

const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];

// Frutta e verdura di stagione in Italia, mese per mese (indicativo)
const STAGIONE = {
  1: { frutta: ['Arance', 'Mandarini', 'Clementine', 'Kiwi', 'Mele', 'Pere'], verdura: ['broccoli', 'cavolfiore', 'cavolo verza', 'radicchio', 'finocchi', 'carciofi', 'spinaci', 'porri', 'zucca', 'cime di rapa'] },
  2: { frutta: ['Arance', 'Mandarini', 'Kiwi', 'Mele', 'Pere', 'Pompelmi'], verdura: ['broccoli', 'cavolfiore', 'carciofi', 'cavolo nero', 'finocchi', 'radicchio', 'spinaci', 'porri', 'bietole'] },
  3: { frutta: ['Arance', 'Kiwi', 'Mele', 'Pere', 'Pompelmi', 'Limoni'], verdura: ['carciofi', 'asparagi', 'spinaci', 'bietole', 'finocchi', 'cavolfiore', 'ravanelli', 'piselli'] },
  4: { frutta: ['Fragole', 'Arance', 'Kiwi', 'Mele', 'Nespole'], verdura: ['asparagi', 'carciofi', 'piselli', 'fave', 'spinaci', 'lattuga', 'ravanelli', 'cipollotti'] },
  5: { frutta: ['Fragole', 'Ciliegie', 'Nespole', 'Albicocche'], verdura: ['asparagi', 'piselli', 'fave', 'zucchine', 'carote novelle', 'lattuga', 'ravanelli'] },
  6: { frutta: ['Ciliegie', 'Albicocche', 'Fragole', 'Pesche', 'Meloni', 'Susine'], verdura: ['zucchine', 'pomodori', 'peperoni', 'fagiolini', 'melanzane', 'cetrioli', 'lattuga'] },
  7: { frutta: ['Pesche', 'Albicocche', 'Meloni', 'Anguria', 'Susine', 'Fichi'], verdura: ['pomodori', 'zucchine', 'melanzane', 'peperoni', 'fagiolini', 'cetrioli', 'basilico'] },
  8: { frutta: ['Anguria', 'Meloni', 'Pesche', 'Fichi', 'Susine', 'Uva'], verdura: ['pomodori', 'melanzane', 'peperoni', 'zucchine', 'fagiolini', 'cetrioli'] },
  9: { frutta: ['Uva', 'Fichi', 'Pere', 'Susine', 'Mele', 'Pesche'], verdura: ['pomodori', 'peperoni', 'melanzane', 'zucca', 'funghi', 'fagiolini'] },
  10: { frutta: ['Uva', 'Mele', 'Pere', 'Cachi', 'Melagrane', 'Castagne'], verdura: ['zucca', 'funghi', 'cavolfiore', 'broccoli', 'radicchio', 'finocchi', 'spinaci', 'cavolo verza'] },
  11: { frutta: ['Mele', 'Pere', 'Cachi', 'Kiwi', 'Melagrane', 'Clementine'], verdura: ['zucca', 'cavolfiore', 'broccoli', 'cavolo verza', 'cavolo nero', 'finocchi', 'radicchio', 'spinaci', 'carciofi'] },
  12: { frutta: ['Mele', 'Pere', 'Arance', 'Mandarini', 'Clementine', 'Kiwi', 'Melagrane'], verdura: ['broccoli', 'cavolfiore', 'cavolo verza', 'cavolo nero', 'radicchio', 'finocchi', 'carciofi', 'spinaci', 'zucca', 'porri'] }
};

/* Antipasti (sabato sera) e taglieri (domenica a pranzo). Quantità per 3 persone, pensati per essere veloci. */
const EXTRA = {
  'pinzimonio': {
    tipo: 'antipasto', nome: 'Pinzimonio di verdure crude con salsa allo yogurt', emoji: '🥕', tempo: 15, costo: 1, mesi: [10, 11, 12, 1, 2, 3, 4, 5],
    ingr: [['Carote', 3, 'pz', 'v'], ['Finocchi', 1, 'pz', 'v'], ['Sedano', 2, 'costa', 'v'], ['Yogurt bianco naturale', 125, 'g', 'l'], ['Limone', 1, 'pz', 'v']],
    dispensa: 'olio, sale, pepe, aglio in polvere',
    passi: ['Lava le verdure e tagliale a bastoncini lunghi circa 8 cm: carote a metà nel senso della lunghezza, finocchi a spicchi sottili, sedano a bacchette.', 'Mettile 10 minuti in acqua fredda con ghiaccio: diventano molto croccanti.', 'Prepara la salsa mescolando yogurt, succo di mezzo limone, un filo d\'olio, sale e pepe.', 'Servi i bastoncini in bicchieri e la salsa in una ciotola per intingere.'],
    nota: 'Alla bimba piacciono di più le verdure se le può intingere da sola: è un modo per farle mangiare crude.'
  },
  'crostini-zucca': {
    tipo: 'antipasto', nome: 'Crostini con crema di zucca, ricotta e noci', emoji: '🎃', tempo: 30, costo: 1, mesi: [10, 11, 12, 1, 2, 3],
    ingr: [['Pane', 200, 'g', 'd'], ['Zucca', 300, 'g', 'v'], ['Ricotta', 100, 'g', 'l'], ['Noci sgusciate', 30, 'g', 'd']],
    dispensa: 'olio, sale, pepe, rosmarino secco',
    passi: ['Taglia la zucca a cubetti e cuocila in forno a 200° per 20 minuti con olio e sale, finché si schiaccia con la forchetta.', 'Schiacciala con la forchetta per ottenere una crema grossolana e mescolala con un cucchiaio di ricotta.', 'Affetta il pane e tostalo in forno o in padella finché è dorato.', 'Spalma la crema di zucca sui crostini, aggiungi un cucchiaino di ricotta, noci spezzettate e pepe.'],
    nota: 'La crema di zucca si può fare il giorno prima e conservare in frigo.'
  },
  'bruschette-pomodoro': {
    tipo: 'antipasto', nome: 'Bruschette al pomodoro e origano', emoji: '🍅', tempo: 15, costo: 1, mesi: [6, 7, 8, 9],
    ingr: [['Pane', 250, 'g', 'd'], ['Pomodori maturi', 400, 'g', 'v'], ['Basilico', 1, 'mazzetto', 'v']],
    dispensa: 'olio, sale, aglio, origano',
    passi: ['Taglia i pomodori a dadini e condiscili con olio, sale, origano e basilico spezzettato; lasciali riposare 10 minuti.', 'Tosta le fette di pane in forno a 220° o sulla piastra per 3 minuti per lato.', 'Strofina uno spicchio d\'aglio sul pane ancora caldo.', 'Distribuisci i pomodori sul pane e servi subito, prima che si ammorbidisca.'],
    nota: 'Per la bimba salta l\'aglio e taglia i dadini più piccoli.'
  },
  'crostini-pere': {
    tipo: 'antipasto', nome: 'Crostini con ricotta, pere e miele', emoji: '🍐', tempo: 10, costo: 1, mesi: [9, 10, 11, 12, 1, 2, 3],
    ingr: [['Pane', 200, 'g', 'd'], ['Ricotta', 150, 'g', 'l'], ['Pere', 2, 'pz', 'v'], ['Miele', 1, 'vasetto', 'd'], ['Noci sgusciate', 20, 'g', 'd']],
    dispensa: 'pepe',
    passi: ['Tosta le fette di pane in forno o in padella.', 'Taglia le pere a fettine sottili.', 'Spalma la ricotta sui crostini e disponi sopra le pere.', 'Completa con un filo di miele, qualche noce tritata e una macinata di pepe.'],
    nota: 'Dolce e salato insieme: piace molto ai bambini, che spesso saltano il pepe.'
  },
  'involtini-ricotta': {
    tipo: 'antipasto', nome: 'Involtini di prosciutto cotto e ricotta alle erbe', emoji: '🥓', tempo: 15, costo: 2, mesi: null,
    ingr: [['Prosciutto cotto', 150, 'g', 'c'], ['Ricotta', 150, 'g', 'l'], ['Prezzemolo', 1, 'mazzetto', 'v'], ['Carote', 2, 'pz', 'v']],
    dispensa: 'sale, pepe',
    passi: ['Lavora la ricotta con prezzemolo tritato, sale e pepe fino a una crema omogenea.', 'Stendi le fette di prosciutto e spalma un cucchiaio di crema su ciascuna.', 'Arrotola gli involtini e mettili in frigo 15 minuti per compattarli.', 'Taglia le carote a bastoncini e servi gli involtini con le carote crude.'],
    nota: 'Si prepara in anticipo e non richiede cottura.'
  },
  'frittatine-spinaci': {
    tipo: 'antipasto', nome: 'Mini frittatine di spinaci al forno', emoji: '🥬', tempo: 30, costo: 1, mesi: [10, 11, 12, 1, 2, 3, 4],
    ingr: [['Uova', 4, 'pz', 'l'], ['Spinaci surgelati', 200, 'g', 's'], ['Parmigiano', 30, 'g', 'l'], ['Latte', 50, 'ml', 'l']],
    dispensa: 'olio, sale, noce moscata',
    passi: ['Cuoci gli spinaci in padella con un filo d\'olio finché l\'acqua è evaporata, poi lasciali raffreddare e tritali.', 'Sbatti le uova con latte, parmigiano, sale e noce moscata, poi unisci gli spinaci.', 'Versa il composto in stampini da muffin unti.', 'Cuoci a 180° per 15 minuti, finché sono gonfie e dorate. Servi tiepide.'],
    nota: 'Si preparano in anticipo e si mangiano anche fredde: ottime per la merenda del giorno dopo.'
  },
  'spiedini-caprese': {
    tipo: 'antipasto', nome: 'Spiedini caprese con basilico', emoji: '🍢', tempo: 10, costo: 1, mesi: [5, 6, 7, 8, 9],
    ingr: [['Pomodorini', 250, 'g', 'v'], ['Bocconcini di mozzarella', 200, 'g', 'l'], ['Basilico', 1, 'mazzetto', 'v']],
    dispensa: 'olio, sale, origano',
    passi: ['Lava i pomodorini e scola i bocconcini.', 'Infila su stecchini alternando pomodorino, bocconcino e una foglia di basilico.', 'Condisci con un filo d\'olio, sale e origano poco prima di servire.'],
    nota: 'Per la bimba usa stecchini senza punta o servili senza stecchino.'
  },
  'spiedini-frutta': {
    tipo: 'antipasto', nome: 'Spiedini di frutta di stagione e formaggio', emoji: '🍇', tempo: 10, costo: 1, mesi: null,
    ingr: [['Mele', 2, 'pz', 'v'], ['Uva', 150, 'g', 'v'], ['Formaggio dolce a cubetti (es. fontina o Asiago)', 150, 'g', 'l']],
    dispensa: 'succo di limone',
    passi: ['Taglia le mele a cubetti e bagnale con qualche goccia di limone per non farle annerire.', 'Lava l\'uva e taglia il formaggio a cubetti.', 'Infila frutta e formaggio alternati su stecchini.'],
    nota: 'Puoi usare qualsiasi frutta di stagione (pere, arance a spicchi, fragole in primavera).'
  },
  'crostini-cavolo': {
    tipo: 'antipasto', nome: 'Crostini al cavolo nero e stracchino', emoji: '🥬', tempo: 25, costo: 1, mesi: [11, 12, 1, 2, 3],
    ingr: [['Pane', 200, 'g', 'd'], ['Cavolo nero', 200, 'g', 'v'], ['Stracchino', 150, 'g', 'l']],
    dispensa: 'olio, sale, aglio',
    passi: ['Lava il cavolo nero, elimina la costa dura e lessa le foglie 8 minuti in acqua salata.', 'Strizzale e saltale in padella con olio e uno spicchio d\'aglio per 5 minuti.', 'Tosta il pane e spalma lo stracchino.', 'Completa con il cavolo nero e un filo d\'olio a crudo.'],
    nota: 'Il cavolo nero è ricco di ferro e vitamina C: abbinato allo stracchino diventa più dolce.'
  },
  'grissini-crudo': {
    tipo: 'antipasto', nome: 'Grissini avvolti nel prosciutto crudo con rucola', emoji: '🥖', tempo: 10, costo: 2, mesi: null,
    ingr: [['Grissini', 12, 'pz', 'd'], ['Prosciutto crudo', 100, 'g', 'c'], ['Rucola', 50, 'g', 'v']],
    dispensa: 'olio',
    passi: ['Taglia ogni fetta di prosciutto a metà nel senso della lunghezza.', 'Avvolgi a spirale ogni grissino con una striscia di prosciutto.', 'Servi con un po\' di rucola condita con olio.'],
    nota: 'Antipasto da 10 minuti, perfetto quando si ha poco tempo.'
  },
  'tagliere-invernale': {
    tipo: 'tagliere', nome: 'Tagliere d\'inverno: salumi, formaggi, pere e noci', emoji: '🧀', tempo: 15, costo: 2, mesi: [10, 11, 12, 1, 2, 3],
    ingr: [['Prosciutto crudo', 100, 'g', 'c'], ['Salame', 80, 'g', 'c'], ['Formaggio stagionato (grana, pecorino)', 150, 'g', 'l'], ['Caprino fresco', 100, 'g', 'l'], ['Pere', 2, 'pz', 'v'], ['Noci sgusciate', 40, 'g', 'd'], ['Grissini', 8, 'pz', 'd'], ['Miele', 1, 'vasetto', 'd']],
    dispensa: 'pepe',
    passi: ['Tira fuori salumi e formaggi dal frigo 20 minuti prima: il sapore è più pieno.', 'Su un tagliere o un vassoio disponi i salumi arrotolati o a ventaglio e i formaggi a scaglie o a cubetti.', 'Aggiungi le pere a spicchi, le noci e i grissini a ciuffi.', 'Servi il miele in una ciotolina, ottimo sul formaggio stagionato e sul caprino.'],
    nota: 'Una porzione piccola di salumi basta: riempi il tagliere con frutta, pane e verdure.'
  },
  'tagliere-estivo': {
    tipo: 'tagliere', nome: 'Tagliere d\'estate: prosciutto e melone, mozzarelline, olive', emoji: '🍈', tempo: 15, costo: 2, mesi: [5, 6, 7, 8, 9],
    ingr: [['Prosciutto crudo', 120, 'g', 'c'], ['Melone', 1, 'pz', 'v'], ['Bocconcini di mozzarella', 200, 'g', 'l'], ['Olive taggiasche', 60, 'g', 'd'], ['Pomodorini', 200, 'g', 'v'], ['Pane', 150, 'g', 'd']],
    dispensa: 'olio, sale, origano',
    passi: ['Taglia il melone a spicchi e togli la buccia.', 'Disponi sul tagliere il prosciutto crudo, il melone, i bocconcini e le olive.', 'Aggiungi i pomodorini conditi con olio, sale e origano.', 'Servi con pane tostato o grissini.'],
    nota: 'Prosciutto e melone sono un classico: il dolce del melone bilancia il salato.'
  },
  'tagliere-formaggi': {
    tipo: 'tagliere', nome: 'Tagliere di formaggi con confetture e frutta', emoji: '🧀', tempo: 10, costo: 2, mesi: null,
    ingr: [['Formaggio stagionato (grana, pecorino)', 150, 'g', 'l'], ['Formaggio fresco (caprino o stracchino)', 150, 'g', 'l'], ['Scamorza', 100, 'g', 'l'], ['Confettura di frutta', 1, 'vasetto', 'd'], ['Uva', 150, 'g', 'v'], ['Pane', 200, 'g', 'd']],
    dispensa: 'miele (facoltativo)',
    passi: ['Tira fuori i formaggi dal frigo 20 minuti prima di servire.', 'Taglia i formaggi in forme diverse: scaglie per lo stagionato, fette per la scamorza, cucchiaiate per il fresco.', 'Disponi sul tagliere con l\'uva e il pane tostato o i grissini.', 'Servi la confettura a parte: ottima con i formaggi stagionati.'],
    nota: 'Nel menu di una famiglia con bambini: la scamorza e lo stracchino piacciono di solito a tutti.'
  },
  'tagliere-vegetariano': {
    tipo: 'tagliere', nome: 'Tagliere vegetariano con hummus di ceci e verdure', emoji: '🥙', tempo: 15, costo: 1, mesi: null,
    ingr: [['Ceci cotti in barattolo', 240, 'g', 'd'], ['Crema di sesamo (tahin)', 1, 'cucchiai', 'd'], ['Limone', 1, 'pz', 'v'], ['Carote', 2, 'pz', 'v'], ['Finocchi', 1, 'pz', 'v'], ['Pane pita o piadina', 3, 'pz', 'd'], ['Olive taggiasche', 50, 'g', 'd']],
    dispensa: 'olio, sale, aglio, paprika',
    passi: ['Sgocciola i ceci tenendo un po\' di liquido e frullali con tahin, succo di limone, olio, sale e un pezzetto d\'aglio fino a una crema liscia; allunga con il liquido dei ceci.', 'Taglia carote e finocchi a bastoncini e la pita a triangoli.', 'Servi l\'hummus in una ciotola con un filo d\'olio e paprika, circondato da verdure, pane e olive.'],
    nota: 'Ricco di proteine vegetali: un tagliere che sazia senza appesantire.'
  },
  'tagliere-rustico': {
    tipo: 'tagliere', nome: 'Tagliere rustico: mortadella, stracchino e piadina', emoji: '🥪', tempo: 15, costo: 2, mesi: null,
    ingr: [['Mortadella', 120, 'g', 'c'], ['Stracchino', 150, 'g', 'l'], ['Piadine', 3, 'pz', 'd'], ['Rucola', 60, 'g', 'v'], ['Sottaceti misti (giardiniera)', 1, 'vasetto', 'd']],
    dispensa: 'olio',
    passi: ['Scalda le piadine 1 minuto per lato in una padella antiaderente e tagliale a spicchi.', 'Disponi sul tagliere mortadella a ventaglio, stracchino a cucchiaiate, rucola e sottaceti.', 'Ognuno compone i propri spicchi di piadina farcita.'],
    nota: 'Divertente per la bimba: ognuno si fa il suo spicchio farcito.'
  }
};
