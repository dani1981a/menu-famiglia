/* Dati del menu: ricette (per 3 persone: 2 adulti + 1 bambina di 7 anni) e piano di 4 settimane.
   Ingredienti: [nome, quantità, unità, reparto]
   Reparti: v = frutta e verdura, c = carne e pesce, s = surgelati, l = latticini e uova, d = dispensa e pane */

const REPARTI = {
  v: 'Frutta e verdura',
  c: 'Carne e pesce',
  s: 'Surgelati',
  l: 'Latticini e uova',
  d: 'Pane, pasta e dispensa'
};

const PROTEINE = {
  pesce: { label: 'Pesce', emoji: '🐟', obiettivo: '2 volte' },
  legumi: { label: 'Legumi', emoji: '🫘', obiettivo: '2 volte' },
  bianca: { label: 'Carni bianche', emoji: '🍗', obiettivo: '1-2 volte' },
  suino: { label: 'Maiale', emoji: '🐖', obiettivo: '1 volta' },
  mare: { label: 'Frutti di mare', emoji: '🦐', obiettivo: '1 volta' },
  rossa: { label: 'Manzo', emoji: '🥩', obiettivo: 'max 1-2 volte' },
  uova: { label: 'Uova', emoji: '🥚', obiettivo: '1-2 volte' },
  formaggi: { label: 'Formaggi', emoji: '🧀', obiettivo: '1-2 volte' },
  salumi: { label: 'Salumi', emoji: '🥓', obiettivo: 'poco' }
};

const DISPENSA_BASE = 'olio extravergine, sale, pepe, aglio, cipolla, dado vegetale, origano';

const RICETTE = {
  'pomodoro-ricotta': {
    nome: 'Pasta al pomodoro e ricotta', emoji: '🍝', tempo: 20, costo: 1, prot: ['formaggi'],
    macro: { p: 'Ricotta', c: 'Pasta', v: 'Pomodoro e carote crude' },
    ingr: [['Pasta corta', 240, 'g', 'd'], ['Passata di pomodoro', 350, 'g', 'd'], ['Ricotta', 150, 'g', 'l'], ['Parmigiano', 30, 'g', 'l'], ['Carote', 3, 'pz', 'v']],
    dispensa: 'olio, sale, aglio',
    passi: [
      'Soffriggi uno spicchio d\'aglio in 2 cucchiai d\'olio, aggiungi la passata e cuoci 12 minuti con un pizzico di sale.',
      'Intanto lessa la pasta in acqua salata e sbuccia le carote.',
      'Scola la pasta, condiscila con il sugo e mescola la ricotta fuori dal fuoco: diventa una crema rosata.',
      'Servi con parmigiano e le carote tagliate a bastoncini come contorno croccante.'
    ],
    nota: 'Se la bimba non ama i pezzi di pomodoro, frulla il sugo con il minipimer.'
  },

  'pollo-limone': {
    nome: 'Pollo al limone con patate e fagiolini', emoji: '🍗', tempo: 35, costo: 2, prot: ['bianca'],
    macro: { p: 'Petto di pollo', c: 'Patate', v: 'Fagiolini e limone' },
    ingr: [['Fettine di petto di pollo', 450, 'g', 'c'], ['Patate', 600, 'g', 'v'], ['Fagiolini surgelati', 300, 'g', 's'], ['Limone', 1, 'pz', 'v'], ['Farina', 30, 'g', 'd']],
    dispensa: 'olio, sale, pepe',
    passi: [
      'Pela le patate, tagliale a tocchetti e cuocile in forno a 200° per 30 minuti con olio e sale (o in padella coperta).',
      'Infarina leggermente le fettine di pollo e rosolale 3 minuti per lato in padella con un filo d\'olio.',
      'Sfuma con il succo di mezzo limone e 3 cucchiai d\'acqua, lascia addensare 2 minuti.',
      'Lessa i fagiolini 8 minuti e condiscili con olio e qualche goccia di limone.'
    ],
    nota: 'Taglia il pollo a listarelle per la bimba: si mangia più volentieri.'
  },

  'zuppa-lenticchie': {
    nome: 'Zuppa di lenticchie con crostini', emoji: '🥣', tempo: 35, costo: 1, prot: ['legumi'],
    macro: { p: 'Lenticchie', c: 'Pane', v: 'Carota, sedano, pomodoro' },
    ingr: [['Lenticchie secche', 200, 'g', 'd'], ['Carote', 2, 'pz', 'v'], ['Sedano', 1, 'costa', 'v'], ['Passata di pomodoro', 100, 'g', 'd'], ['Pane', 200, 'g', 'd'], ['Parmigiano', 30, 'g', 'l']],
    dispensa: 'olio, sale, cipolla, dado',
    passi: [
      'Trita cipolla, carota e sedano e falli appassire 5 minuti in olio.',
      'Aggiungi le lenticchie (non serve ammollo, basta sciacquarle), la passata e 800 ml d\'acqua con un po\' di dado.',
      'Cuoci coperto 25-30 minuti finché le lenticchie sono tenere. Frulla metà zuppa se la preferisci cremosa.',
      'Taglia il pane a cubetti, tostalo in padella o forno e servilo sopra la zuppa con un filo d\'olio e parmigiano.'
    ],
    nota: 'Le lenticchie sono ricche di ferro: abbinale agli agrumi a fine cena per assorbirlo meglio.'
  },

  'merluzzo-couscous': {
    nome: 'Merluzzo al pomodoro con couscous', emoji: '🐟', tempo: 25, costo: 2, prot: ['pesce'],
    macro: { p: 'Merluzzo', c: 'Couscous', v: 'Pomodorini e zucchine' },
    ingr: [['Filetti di merluzzo surgelati', 450, 'g', 's'], ['Pomodorini', 250, 'g', 'v'], ['Zucchine', 1, 'pz', 'v'], ['Couscous', 180, 'g', 'd']],
    dispensa: 'olio, sale, aglio, origano',
    passi: [
      'Scongela i filetti in frigo la sera prima (o in acqua fredda 30 minuti) e asciugali.',
      'In padella scalda olio e aglio, aggiungi i pomodorini tagliati e le zucchine a cubetti, cuoci 8 minuti.',
      'Adagia i filetti nel sugo, copri e cuoci 8-10 minuti girandoli una volta. Sala e profuma con origano.',
      'Versa il couscous in una ciotola con altrettanta acqua bollente salata (180 ml), copri 5 minuti e sgranalo con la forchetta e un filo d\'olio.'
    ],
    nota: 'Controlla bene che non restino lische nel pesce prima di servirlo alla bimba.'
  },

  'piadine': {
    nome: 'Piadine farcite con insalata', emoji: '🌯', tempo: 10, costo: 2, prot: ['formaggi', 'salumi'],
    macro: { p: 'Stracchino e prosciutto cotto', c: 'Piadina', v: 'Insalata e pomodori' },
    ingr: [['Piadine', 3, 'pz', 'd'], ['Stracchino', 150, 'g', 'l'], ['Prosciutto cotto', 100, 'g', 'c'], ['Insalata a foglie', 150, 'g', 'v'], ['Pomodori', 2, 'pz', 'v']],
    dispensa: 'olio, sale',
    passi: [
      'Scalda le piadine 1 minuto per lato in una padella antiaderente.',
      'Spalma lo stracchino, aggiungi il prosciutto cotto, l\'insalata lavata e i pomodori a fette.',
      'Chiudi a libro o arrotola e taglia a metà.',
      'Per la bimba puoi preparare una versione "pizzetta": stracchino, prosciutto e poca insalata a parte.'
    ],
    nota: 'Serata veloce da fine settimana: nessun fornello oltre la padella per le piadine.'
  },

  'carbonara': {
    nome: 'Carbonara con finocchi crudi', emoji: '🍳', tempo: 25, costo: 2, prot: ['uova', 'salumi', 'formaggi'],
    macro: { p: 'Uova e pecorino', c: 'Pasta', v: 'Finocchi' },
    ingr: [['Spaghetti o rigatoni', 280, 'g', 'd'], ['Uova', 3, 'pz', 'l'], ['Pancetta o guanciale', 100, 'g', 'c'], ['Parmigiano o pecorino', 50, 'g', 'l'], ['Finocchi', 2, 'pz', 'v']],
    dispensa: 'pepe, sale',
    passi: [
      'Taglia la pancetta a dadini e rosolala senza olio finché è dorata. Spegni.',
      'In una ciotola sbatti 2 uova intere + 1 tuorlo con il formaggio grattugiato e molto pepe.',
      'Scola la pasta tenendo mezzo bicchiere d\'acqua di cottura, versala nella padella con la pancetta.',
      'Fuori dal fuoco aggiungi il composto di uova mescolando velocemente, allunga con un po\' d\'acqua di cottura fino a una crema.',
      'Servi con finocchi tagliati a spicchi sottili, conditi con olio e limone.'
    ],
    nota: 'Per la bimba la cottura delle uova avviene col calore della pasta: mescola bene e tieni la padella calda ma spenta.'
  },

  'pizza': {
    nome: 'Pizza fatta in casa', emoji: '🍕', tempo: 40, costo: 1, prot: ['formaggi', 'salumi'],
    macro: { p: 'Mozzarella e prosciutto', c: 'Impasto', v: 'Pomodoro e insalata' },
    ingr: [['Farina 0 o 00', 450, 'g', 'd'], ['Lievito di birra secco', 1, 'bustina', 'd'], ['Passata di pomodoro', 250, 'g', 'd'], ['Mozzarella per pizza', 250, 'g', 'l'], ['Prosciutto cotto', 100, 'g', 'c'], ['Insalata a foglie', 200, 'g', 'v']],
    dispensa: 'olio, sale, zucchero',
    passi: [
      'Sciogli il lievito in 270 ml d\'acqua tiepida con un pizzico di zucchero. Impasta con la farina, 1 cucchiaino di sale e 2 cucchiai d\'olio per 8 minuti.',
      'Lascia lievitare coperto 1 ora e mezza in un posto tiepido (forno spento con la luce accesa).',
      'Stendi l\'impasto su una teglia, spalma la passata salata e cuoci a 220° per 10 minuti.',
      'Aggiungi mozzarella a dadini e prosciutto, cuoci altri 8 minuti.',
      'Servi con un\'insalata mista: la bimba può farcire la sua pizzetta da sola.'
    ],
    nota: 'Prepara l\'impasto nel pomeriggio e fai partecipare la bimba: è un gioco.'
  },

  'lasagne': {
    nome: 'Lasagne al ragù', emoji: '🥘', tempo: 80, costo: 2, prot: ['rossa', 'formaggi'],
    macro: { p: 'Ragù di manzo e formaggi', c: 'Sfoglia di pasta', v: 'Pomodoro + insalata' },
    ingr: [['Sfoglie per lasagne', 250, 'g', 'd'], ['Macinato di manzo', 300, 'g', 'c'], ['Passata di pomodoro', 500, 'g', 'd'], ['Latte', 500, 'ml', 'l'], ['Burro', 40, 'g', 'l'], ['Farina', 40, 'g', 'd'], ['Parmigiano', 60, 'g', 'l'], ['Carote', 1, 'pz', 'v'], ['Insalata a foglie', 200, 'g', 'v']],
    dispensa: 'olio, sale, noce moscata, cipolla',
    passi: [
      'Ragù: soffriggi cipolla e carota tritate, aggiungi il macinato e rosola 5 minuti, poi la passata e cuoci 30 minuti con sale.',
      'Besciamella: sciogli il burro, aggiungi la farina, poi il latte caldo poco alla volta mescolando fino a che si addensa. Sala e aggiungi noce moscata.',
      'In una pirofila alterna ragù, sfoglie, besciamella e parmigiano; ripeti fino a esaurire gli ingredienti.',
      'Cuoci a 190° per 30 minuti, lascia riposare 10 minuti prima di tagliare. Servi con insalata.'
    ],
    nota: 'Il ragù si prepara il sabato e si assembla la domenica mattina: la domenica è molto più rilassata.'
  },

  'frittata-zucchine': {
    nome: 'Frittata di zucchine e patate', emoji: '🍳', tempo: 30, costo: 1, prot: ['uova', 'formaggi'],
    macro: { p: 'Uova', c: 'Patate e pane', v: 'Zucchine e insalata' },
    ingr: [['Uova', 6, 'pz', 'l'], ['Zucchine', 2, 'pz', 'v'], ['Patate', 300, 'g', 'v'], ['Parmigiano', 30, 'g', 'l'], ['Pane', 150, 'g', 'd'], ['Insalata a foglie', 150, 'g', 'v']],
    dispensa: 'olio, sale, pepe, cipolla',
    passi: [
      'Taglia patate e zucchine a fettine sottili e cuocile 10 minuti in padella con olio, cipolla e sale finché sono tenere.',
      'Sbatti le uova con parmigiano e un pizzico di sale; unisci le verdure.',
      'Versa nella padella ben calda e unta, cuoci coperto a fuoco basso 8 minuti, poi gira con un piatto e cuoci altri 4 minuti.',
      'Servi a spicchi con pane e insalata.'
    ],
    nota: 'Ottima anche fredda: ne avanza un pezzo per il pranzo del giorno dopo.'
  },

  'broccoli-salsiccia': {
    nome: 'Pasta con broccoli e salsiccia', emoji: '🥦', tempo: 25, costo: 2, prot: ['suino'],
    macro: { p: 'Salsiccia', c: 'Pasta', v: 'Broccoli' },
    ingr: [['Pasta corta', 240, 'g', 'd'], ['Broccoli', 450, 'g', 'v'], ['Salsiccia fresca', 200, 'g', 'c'], ['Parmigiano', 30, 'g', 'l']],
    dispensa: 'olio, sale, aglio, peperoncino (facoltativo)',
    passi: [
      'Pulisci i broccoli in cimette e lessali 5 minuti nell\'acqua della pasta; scolali con la schiumarola e tieni l\'acqua.',
      'Sgrana la salsiccia in padella con un filo d\'olio e uno spicchio d\'aglio, cuoci 8 minuti.',
      'Aggiungi i broccoli e schiacciane metà con la forchetta, poi cuoci la pasta nella stessa acqua.',
      'Salta la pasta nella padella con un mestolo d\'acqua di cottura e parmigiano.'
    ],
    nota: 'Alla bimba togli l\'aglio e il peperoncino e schiaccia bene i broccoli: sembrano una crema.'
  },

  'polpette-pure': {
    nome: 'Polpette al sugo con purè', emoji: '🧆', tempo: 45, costo: 2, prot: ['rossa', 'uova'],
    macro: { p: 'Polpette di manzo e tacchino', c: 'Purè di patate', v: 'Sugo e insalata' },
    ingr: [['Macinato misto (manzo e tacchino)', 400, 'g', 'c'], ['Uova', 1, 'pz', 'l'], ['Pangrattato', 50, 'g', 'd'], ['Parmigiano', 30, 'g', 'l'], ['Passata di pomodoro', 300, 'g', 'd'], ['Patate', 600, 'g', 'v'], ['Latte', 100, 'ml', 'l'], ['Insalata a foglie', 150, 'g', 'v']],
    dispensa: 'olio, sale, noce moscata',
    passi: [
      'Mescola macinato, uovo, pangrattato, parmigiano e sale. Forma palline piccole.',
      'Rosolale 5 minuti in padella con olio, poi versa la passata, copri e cuoci 15 minuti.',
      'Lessa le patate pelate a pezzi per 20 minuti, schiacciale con il latte caldo, sale e noce moscata.',
      'Servi le polpette con il purè e un\'insalata.'
    ],
    nota: 'Raddoppia le polpette e congela quelle già cotte: sono la cena di emergenza.'
  },

  'gnocchi': {
    nome: 'Gnocchi alla sorrentina', emoji: '🥟', tempo: 20, costo: 1, prot: ['formaggi'],
    macro: { p: 'Mozzarella', c: 'Gnocchi di patate', v: 'Pomodoro e carote' },
    ingr: [['Gnocchi di patate', 600, 'g', 'd'], ['Passata di pomodoro', 350, 'g', 'd'], ['Mozzarella', 125, 'g', 'l'], ['Parmigiano', 20, 'g', 'l'], ['Carote', 3, 'pz', 'v']],
    dispensa: 'olio, sale, aglio, basilico secco',
    passi: [
      'Scalda la passata con aglio e olio per 8 minuti e sala.',
      'Lessa gli gnocchi finché salgono a galla (2-3 minuti) e scolali.',
      'Mescola gli gnocchi al sugo, aggiungi la mozzarella a dadini e un po\' di parmigiano.',
      'Facoltativo: gratina 5 minuti in forno. Servi con carote a bastoncini crude o lessate.'
    ],
    nota: 'La cena più veloce dell\'intero mese: 20 minuti, una pentola e una padella.'
  },

  'platessa-impanata': {
    nome: 'Platessa impanata al forno con spinaci e patate', emoji: '🐠', tempo: 35, costo: 2, prot: ['pesce'],
    macro: { p: 'Platessa', c: 'Patate', v: 'Spinaci' },
    ingr: [['Filetti di platessa surgelati', 400, 'g', 's'], ['Pangrattato', 60, 'g', 'd'], ['Patate', 500, 'g', 'v'], ['Spinaci surgelati', 300, 'g', 's'], ['Limone', 1, 'pz', 'v']],
    dispensa: 'olio, sale, pepe, aglio',
    passi: [
      'Scongela i filetti, asciugali e passali nel pangrattato con un filo d\'olio e un pizzico di sale.',
      'Taglia le patate a spicchi, condiscile con olio e sale e infornale a 200° per 15 minuti.',
      'Aggiungi i filetti sulla teglia e cuoci altri 12-15 minuti.',
      'Cuoci gli spinaci in padella con olio e aglio per 8 minuti; servi tutto con spicchi di limone.'
    ],
    nota: 'Il pesce impanato di solito piace anche a chi dice di non amare il pesce.'
  },

  'pasta-legumi': {
    nome: 'Pasta e legumi (ceci o fagioli)', emoji: '🍲', tempo: 30, costo: 1, prot: ['legumi'],
    macro: { p: 'Ceci o fagioli', c: 'Pasta', v: 'Carota, sedano, pomodoro' },
    ingr: [['Pasta corta o mista', 200, 'g', 'd'], ['Ceci o fagioli cotti in barattolo', 480, 'g', 'd'], ['Carote', 1, 'pz', 'v'], ['Sedano', 1, 'costa', 'v'], ['Passata di pomodoro', 150, 'g', 'd'], ['Parmigiano', 30, 'g', 'l']],
    dispensa: 'olio, sale, cipolla, rosmarino, pepe',
    passi: [
      'Soffriggi cipolla, carota e sedano tritati con olio per 5 minuti.',
      'Aggiungi la passata, i legumi sgocciolati e 700 ml d\'acqua o brodo. Cuoci 10 minuti.',
      'Frulla un terzo del composto con il minipimer per renderlo cremoso.',
      'Aggiungi la pasta nella zuppa e cuocila direttamente, mescolando. Finisci con olio, pepe e parmigiano.'
    ],
    nota: 'Piatto unico completo: legumi + cereali formano proteine di alta qualità, senza bisogno di carne.'
  },

  'risotto-zucca': {
    nome: 'Risotto alla zucca e prosciutto cotto', emoji: '🎃', tempo: 35, costo: 2, prot: ['salumi', 'formaggi'],
    macro: { p: 'Prosciutto cotto e parmigiano', c: 'Riso', v: 'Zucca' },
    ingr: [['Riso Carnaroli o Arborio', 210, 'g', 'd'], ['Zucca', 500, 'g', 'v'], ['Prosciutto cotto in un pezzo', 100, 'g', 'c'], ['Parmigiano', 40, 'g', 'l'], ['Insalata a foglie', 150, 'g', 'v']],
    dispensa: 'olio, sale, cipolla, dado',
    passi: [
      'Taglia la zucca a dadini e cuocila in padella con olio e cipolla per 10 minuti, schiacciandola in parte.',
      'Aggiungi il riso e tostalo 2 minuti, poi copri con brodo caldo (circa 700 ml) a mestoli, mescolando, per 16 minuti.',
      'Aggiungi il prosciutto a dadini negli ultimi 3 minuti.',
      'Manteca fuori dal fuoco con parmigiano e un filo d\'olio. Servi con insalata.'
    ],
    nota: 'La zucca dà dolcezza: piace quasi sempre ai bambini. Si può usare anche zucca surgelata.'
  },

  'cotolette-tacchino': {
    nome: 'Cotolette di tacchino al forno con patate', emoji: '🥩', tempo: 35, costo: 2, prot: ['bianca', 'uova'],
    macro: { p: 'Tacchino e uovo', c: 'Patate', v: 'Insalata e carote' },
    ingr: [['Fettine di petto di tacchino', 450, 'g', 'c'], ['Uova', 1, 'pz', 'l'], ['Pangrattato', 80, 'g', 'd'], ['Patate', 600, 'g', 'v'], ['Insalata a foglie', 150, 'g', 'v'], ['Carote', 2, 'pz', 'v']],
    dispensa: 'olio, sale, paprika (facoltativa)',
    passi: [
      'Accendi il forno a 200°. Taglia le patate a tocchetti, condiscile con olio e sale e infornale per 15 minuti.',
      'Passa le fettine nell\'uovo sbattuto e poi nel pangrattato con un pizzico di sale.',
      'Adagiale su una teglia con carta forno, irrora d\'olio e cuoci 10 minuti per lato accanto alle patate.',
      'Servi con insalata e carote a julienne.'
    ],
    nota: 'Cotte al forno invece che fritte: stesso gusto, molto più leggere.'
  },

  'pollo-arrosto': {
    nome: 'Pollo arrosto con patate e carote', emoji: '🍗', tempo: 75, costo: 2, prot: ['bianca'],
    macro: { p: 'Cosce di pollo', c: 'Patate', v: 'Carote e insalata' },
    ingr: [['Cosce e sovracosce di pollo', 900, 'g', 'c'], ['Patate', 800, 'g', 'v'], ['Carote', 300, 'g', 'v'], ['Rosmarino', 1, 'mazzetto', 'v'], ['Insalata a foglie', 150, 'g', 'v']],
    dispensa: 'olio, sale, pepe, aglio',
    passi: [
      'Scalda il forno a 200°. Pela e taglia patate e carote a pezzi grossi.',
      'Metti il pollo in una teglia con le verdure, rosmarino, aglio, sale, pepe e un giro d\'olio. Mescola bene.',
      'Cuoci per 60-70 minuti, girando a metà cottura, finché la pelle è dorata.',
      'Servi con insalata fresca. Prepara qualche pezzo in più: avanzi per un pranzo veloce.'
    ],
    nota: 'Una sola teglia, zero fatica: è il piatto della domenica che si prepara da solo.'
  },

  'vellutata-zucca': {
    nome: 'Vellutata di zucca e ceci con crostini', emoji: '🥣', tempo: 30, costo: 1, prot: ['legumi', 'formaggi'],
    macro: { p: 'Ceci e parmigiano', c: 'Patata e pane', v: 'Zucca' },
    ingr: [['Zucca', 600, 'g', 'v'], ['Ceci cotti in barattolo', 240, 'g', 'd'], ['Patate', 1, 'pz', 'v'], ['Pane', 150, 'g', 'd'], ['Parmigiano', 30, 'g', 'l']],
    dispensa: 'olio, sale, cipolla, noce moscata',
    passi: [
      'Rosola la cipolla in olio, aggiungi zucca e patata a cubetti e copri con acqua. Cuoci 20 minuti.',
      'Unisci i ceci sgocciolati (tienine un cucchiaio da parte) e frulla tutto fino a una crema liscia.',
      'Tosta il pane a cubetti in padella con un filo d\'olio.',
      'Servi con crostini, ceci interi, parmigiano e un filo d\'olio.'
    ],
    nota: 'La vellutata si fa in 30 minuti e si avanza per la cena dopo.'
  },

  'zucchine-tonno': {
    nome: 'Pasta con zucchine e tonno', emoji: '🍝', tempo: 20, costo: 1, prot: ['pesce'],
    macro: { p: 'Tonno', c: 'Pasta', v: 'Zucchine' },
    ingr: [['Pasta corta', 240, 'g', 'd'], ['Tonno all\'olio d\'oliva (lattine)', 2, 'pz', 'd'], ['Zucchine', 2, 'pz', 'v'], ['Pomodorini', 150, 'g', 'v']],
    dispensa: 'olio, sale, aglio, prezzemolo',
    passi: [
      'Taglia le zucchine a rondelle e saltale in padella con olio e aglio per 8 minuti, aggiungi i pomodorini a metà.',
      'Lessa la pasta e scolala al dente tenendo un mestolo d\'acqua.',
      'Nella padella unisci il tonno sgocciolato e sbriciolato, poi la pasta con un po\' d\'acqua di cottura.',
      'Mescola a fuoco vivace per 1 minuto e servi.'
    ],
    nota: 'Il tonno in lattina è un\'ottima scorta di pesce: sceglilo "al naturale" o in olio d\'oliva.'
  },

  'pollo-yogurt': {
    nome: 'Bocconcini di pollo allo yogurt con riso', emoji: '🍛', tempo: 30, costo: 2, prot: ['bianca'],
    macro: { p: 'Pollo e yogurt', c: 'Riso basmati', v: 'Zucchine e carote' },
    ingr: [['Petto di pollo a bocconcini', 450, 'g', 'c'], ['Yogurt bianco naturale', 125, 'g', 'l'], ['Riso basmati', 210, 'g', 'd'], ['Zucchine', 1, 'pz', 'v'], ['Carote', 2, 'pz', 'v']],
    dispensa: 'olio, sale, paprika dolce o curry dolce',
    passi: [
      'Marina il pollo con yogurt, sale e 1 cucchiaino di paprika o curry dolce per almeno 10 minuti.',
      'Cuoci il riso in acqua salata per 12 minuti e scolalo.',
      'Rosola il pollo in padella con olio per 8 minuti a fuoco medio-alto, poi aggiungi le verdure a dadini e cuoci altri 5 minuti.',
      'Servi sul riso con il fondo di cottura.'
    ],
    nota: 'Lo yogurt rende il pollo morbidissimo: nessun rischio di carne secca.'
  },

  'torta-salata': {
    nome: 'Torta salata spinaci e ricotta', emoji: '🥧', tempo: 45, costo: 2, prot: ['uova', 'formaggi'],
    macro: { p: 'Ricotta e uovo', c: 'Pasta sfoglia', v: 'Spinaci e pomodori' },
    ingr: [['Pasta sfoglia (rotolo)', 1, 'pz', 'd'], ['Ricotta', 250, 'g', 'l'], ['Spinaci surgelati', 300, 'g', 's'], ['Uova', 1, 'pz', 'l'], ['Parmigiano', 40, 'g', 'l'], ['Pomodori', 3, 'pz', 'v']],
    dispensa: 'olio, sale, noce moscata, aglio',
    passi: [
      'Cuoci gli spinaci in padella con aglio e olio, falli raffreddare e strizzali.',
      'Mescola ricotta, uovo, parmigiano, spinaci, sale e noce moscata.',
      'Stendi la sfoglia in una teglia con la sua carta, versa il ripieno e ripiega i bordi.',
      'Cuoci a 190° per 30 minuti. Servi con pomodori a fette.'
    ],
    nota: 'Si prepara anche la sera prima e si inforna al momento.'
  },

  'salmone-riso': {
    nome: 'Salmone al forno con riso e broccoli', emoji: '🐟', tempo: 30, costo: 3, prot: ['pesce'],
    macro: { p: 'Salmone', c: 'Riso', v: 'Broccoli' },
    ingr: [['Tranci di salmone', 400, 'g', 'c'], ['Riso basmati', 210, 'g', 'd'], ['Broccoli', 450, 'g', 'v'], ['Limone', 1, 'pz', 'v']],
    dispensa: 'olio, sale, pepe',
    passi: [
      'Scalda il forno a 190°. Adagia i tranci su carta forno con olio, sale, pepe e fette di limone.',
      'Cuoci 15 minuti (12 se i tranci sono sottili).',
      'Cuoci il riso 12 minuti e i broccoli in cimette a vapore o lessati 6 minuti.',
      'Servi il salmone sul riso con i broccoli conditi con olio e limone.'
    ],
    nota: 'Il salmone costa di più: tienilo come cena "speciale" della settimana, ricco di omega-3.'
  },

  'uova-pomodoro': {
    nome: 'Uova al pomodoro con pane', emoji: '🍅', tempo: 20, costo: 1, prot: ['uova'],
    macro: { p: 'Uova', c: 'Pane', v: 'Pomodoro e insalata' },
    ingr: [['Uova', 6, 'pz', 'l'], ['Passata di pomodoro', 500, 'g', 'd'], ['Pane', 250, 'g', 'd'], ['Insalata a foglie', 150, 'g', 'v'], ['Parmigiano', 20, 'g', 'l']],
    dispensa: 'olio, sale, aglio, origano',
    passi: [
      'Scalda aglio e olio in una padella larga, versa la passata e cuoci 8 minuti con sale e origano.',
      'Fai 6 piccoli incavi nel sugo e rompi in ciascuno un uovo.',
      'Copri e cuoci 6-8 minuti finché l\'albume è rappreso. Aggiungi parmigiano.',
      'Servi con pane per fare la scarpetta e con un\'insalata fresca.'
    ],
    nota: 'Per la bimba cuoci bene gli albumi e i tuorli, finché sono sodi.'
  },

  'pasta-forno': {
    nome: 'Pasta al forno semplice', emoji: '🍝', tempo: 50, costo: 2, prot: ['formaggi', 'salumi'],
    macro: { p: 'Mozzarella e prosciutto cotto', c: 'Pasta', v: 'Pomodoro e finocchi' },
    ingr: [['Pasta corta', 300, 'g', 'd'], ['Passata di pomodoro', 400, 'g', 'd'], ['Mozzarella', 250, 'g', 'l'], ['Prosciutto cotto', 100, 'g', 'c'], ['Parmigiano', 40, 'g', 'l'], ['Finocchi', 2, 'pz', 'v']],
    dispensa: 'olio, sale, aglio',
    passi: [
      'Fai un sugo semplice: passata, aglio, olio, sale, 10 minuti.',
      'Lessa la pasta per 3 minuti in meno rispetto alla confezione e scolala.',
      'Mescola pasta, sugo, mozzarella a dadini e prosciutto cotto a pezzetti; versa in una pirofila.',
      'Copri con parmigiano e cuoci a 200° per 20 minuti. Servi con finocchi crudi.'
    ],
    nota: 'Si prepara in anticipo la mattina e si inforna prima di pranzo.'
  },

  'spezzatino-polenta': {
    nome: 'Spezzatino con piselli e polenta', emoji: '🍖', tempo: 80, costo: 2, prot: ['rossa'],
    macro: { p: 'Manzo', c: 'Polenta', v: 'Piselli e carote' },
    ingr: [['Spezzatino di manzo', 500, 'g', 'c'], ['Piselli surgelati', 300, 'g', 's'], ['Carote', 2, 'pz', 'v'], ['Passata di pomodoro', 200, 'g', 'd'], ['Polenta istantanea', 200, 'g', 'd'], ['Parmigiano', 30, 'g', 'l']],
    dispensa: 'olio, sale, cipolla, dado, alloro',
    passi: [
      'Rosola la carne in olio con cipolla tritata per 8 minuti.',
      'Aggiungi carote a rondelle, passata, un mestolo d\'acqua con dado e alloro. Copri e cuoci 50 minuti a fuoco basso.',
      'Negli ultimi 10 minuti unisci i piselli.',
      'Prepara la polenta istantanea (5 minuti) con parmigiano e servi con lo spezzatino.'
    ],
    nota: 'Si cuoce da solo a fuoco basso: nel frattempo hai tutto il tempo per giocare con la bimba.'
  },

  'minestrone': {
    nome: 'Minestrone con orzo e crostoni al formaggio', emoji: '🥕', tempo: 40, costo: 1, prot: ['formaggi'],
    macro: { p: 'Scamorza sui crostoni', c: 'Orzo e pane', v: 'Verdure miste' },
    ingr: [['Verdure per minestrone (carote, zucchine, patate, sedano)', 700, 'g', 'v'], ['Orzo perlato', 120, 'g', 'd'], ['Passata di pomodoro', 100, 'g', 'd'], ['Pane', 200, 'g', 'd'], ['Scamorza o fontina', 150, 'g', 'l']],
    dispensa: 'olio, sale, cipolla, dado',
    passi: [
      'Taglia tutte le verdure a cubetti e falle rosolare 5 minuti con olio e cipolla.',
      'Aggiungi la passata e 1,2 litri d\'acqua con il dado, poi cuoci 15 minuti.',
      'Unisci l\'orzo e cuoci altri 20 minuti.',
      'Tosta le fette di pane, copri con scamorza e gratina in forno 5 minuti. Servi con la zuppa.'
    ],
    nota: 'Cena leggera della domenica: tante verdure, e l\'orzo dà sazietà senza appesantire.'
  },

  'tacchino-piselli': {
    nome: 'Straccetti di tacchino con piselli e patate', emoji: '🦃', tempo: 30, costo: 2, prot: ['bianca'],
    macro: { p: 'Tacchino', c: 'Patate', v: 'Piselli' },
    ingr: [['Petto di tacchino a fettine', 450, 'g', 'c'], ['Piselli surgelati', 300, 'g', 's'], ['Patate', 500, 'g', 'v'], ['Farina', 20, 'g', 'd']],
    dispensa: 'olio, sale, cipolla, dado',
    passi: [
      'Taglia le patate a dadini piccoli e cuocile in padella coperta con olio, cipolla e un mestolo di brodo per 15 minuti.',
      'Aggiungi i piselli e cuoci altri 8 minuti.',
      'Taglia il tacchino a strisce, infarinalo e rosolalo in un\'altra padella 4 minuti.',
      'Unisci tutto, mescola 2 minuti e servi caldo.'
    ],
    nota: 'Piatto unico in due padelle: ottimo quando c\'è poco tempo.'
  },

  'bistecche-maiale': {
    nome: 'Bistecche di maiale alla pizzaiola con patate', emoji: '🥩', tempo: 30, costo: 2, prot: ['suino'],
    macro: { p: 'Bistecche di maiale', c: 'Patate', v: 'Pomodoro e insalata' },
    ingr: [['Bistecche o braciole di maiale (lonza)', 450, 'g', 'c'], ['Passata di pomodoro', 250, 'g', 'd'], ['Patate', 600, 'g', 'v'], ['Insalata a foglie', 150, 'g', 'v']],
    dispensa: 'olio, sale, aglio, origano',
    passi: [
      'Taglia le patate a spicchi, condiscile con olio e sale e cuocile in forno a 200° per 30 minuti.',
      'Scalda una padella con un filo d\'olio e rosola le bistecche 3 minuti per lato, poi tienile da parte.',
      'Nella stessa padella fai scaldare aglio, passata, origano e sale per 5 minuti.',
      'Rimetti le bistecche nel sugo, copri e cuoci 5 minuti. Servi con patate e insalata.'
    ],
    nota: 'Non cuocere troppo la lonza o diventa dura: bastano pochi minuti per lato e 5 nel sugo.'
  },

  'risotto-salsiccia': {
    nome: 'Risotto con salsiccia e radicchio', emoji: '🍚', tempo: 35, costo: 2, prot: ['suino', 'formaggi'],
    macro: { p: 'Salsiccia e parmigiano', c: 'Riso', v: 'Radicchio' },
    ingr: [['Riso Carnaroli o Arborio', 210, 'g', 'd'], ['Salsiccia fresca', 200, 'g', 'c'], ['Radicchio rosso', 1, 'pz', 'v'], ['Parmigiano', 40, 'g', 'l']],
    dispensa: 'olio, sale, pepe, cipolla, dado',
    passi: [
      'Soffriggi la cipolla tritata, aggiungi la salsiccia sgranata e rosolala 5 minuti.',
      'Unisci il radicchio a listarelle e cuocilo 3 minuti, poi tosta il riso 2 minuti.',
      'Versa il brodo caldo (circa 700 ml) un mestolo alla volta e cuoci 16 minuti mescolando.',
      'Manteca fuori dal fuoco con parmigiano e un filo d\'olio.'
    ],
    nota: 'Se il radicchio è troppo amaro per la bimba, usa zucchine o spinaci al posto suo.'
  },

  'risotto-pescatora': {
    nome: 'Risotto ai frutti di mare', emoji: '🦐', tempo: 40, costo: 3, prot: ['mare'],
    macro: { p: 'Frutti di mare misti', c: 'Riso', v: 'Pomodorini e prezzemolo' },
    ingr: [['Riso Carnaroli o Arborio', 210, 'g', 'd'], ['Frutti di mare misti surgelati', 400, 'g', 's'], ['Pomodorini', 150, 'g', 'v'], ['Prezzemolo', 1, 'mazzetto', 'v'], ['Insalata a foglie', 150, 'g', 'v']],
    dispensa: 'olio, sale, aglio, pepe, dado',
    passi: [
      'Scongela i frutti di mare e saltali 5 minuti in padella con olio e aglio. Tienine da parte qualcuno intero per il piatto.',
      'In un\'altra pentola tosta il riso 2 minuti con un filo d\'olio e aggiungi i pomodorini a pezzetti.',
      'Versa un mestolo alla volta di brodo caldo (circa 700 ml), unendo il liquido dei frutti di mare, per 16 minuti.',
      'A fine cottura aggiungi i frutti di mare e il prezzemolo tritato, mescola e servi con un\'insalata.'
    ],
    nota: 'Per la bimba taglia i frutti di mare a pezzetti piccoli: se non li ama, falla assaggiare solo il riso.'
  },

  'risotto-funghi': {
    nome: 'Risotto ai funghi', emoji: '🍄', tempo: 35, costo: 2, prot: ['formaggi'],
    macro: { p: 'Parmigiano e burro', c: 'Riso', v: 'Funghi e insalata' },
    ingr: [['Riso Carnaroli o Arborio', 210, 'g', 'd'], ['Funghi champignon', 300, 'g', 'v'], ['Parmigiano', 50, 'g', 'l'], ['Burro', 20, 'g', 'l'], ['Insalata a foglie', 150, 'g', 'v']],
    dispensa: 'olio, sale, pepe, aglio, prezzemolo, dado',
    passi: [
      'Affetta i funghi e saltali in padella con olio e aglio a fuoco vivace per 8 minuti.',
      'In un\'altra pentola tosta il riso 2 minuti, poi cuocilo con brodo caldo (circa 700 ml) per 16 minuti.',
      'A metà cottura unisci i funghi.',
      'Manteca con burro e parmigiano, profuma con prezzemolo e servi con insalata.'
    ],
    nota: 'Aggiungi 100 g di prosciutto cotto a dadini se vuoi più proteine.'
  },

  'spaghetti-vongole': {
    nome: 'Spaghetti alle vongole', emoji: '🍝', tempo: 25, costo: 3, prot: ['mare'],
    macro: { p: 'Vongole', c: 'Spaghetti', v: 'Pomodorini e finocchi' },
    ingr: [['Spaghetti', 280, 'g', 'd'], ['Vongole veraci (fresche o surgelate)', 800, 'g', 'c'], ['Pomodorini', 150, 'g', 'v'], ['Prezzemolo', 1, 'mazzetto', 'v'], ['Finocchi', 2, 'pz', 'v']],
    dispensa: 'olio, sale, aglio, peperoncino (facoltativo)',
    passi: [
      'Lava le vongole fresche in acqua e sale per 30 minuti, poi sciacquale. Se sono surgelate, scongelale.',
      'In una padella larga scalda olio e aglio, aggiungi le vongole e i pomodorini a metà, copri e cuoci 5 minuti finché si aprono.',
      'Lessa gli spaghetti molto al dente e finisci la cottura in padella con un po\' d\'acqua di cottura.',
      'Spolvera di prezzemolo e servi con finocchi crudi a spicchi.'
    ],
    nota: 'Per la bimba sgancia alcune vongole dal guscio: si mangiano più facilmente e senza rischi.'
  },

  'piselli-seppie': {
    nome: 'Seppie con piselli e polenta', emoji: '🦑', tempo: 50, costo: 2, prot: ['mare'],
    macro: { p: 'Seppie', c: 'Polenta', v: 'Piselli e pomodoro' },
    ingr: [['Seppie pulite surgelate', 500, 'g', 's'], ['Piselli surgelati', 300, 'g', 's'], ['Passata di pomodoro', 200, 'g', 'd'], ['Polenta istantanea', 200, 'g', 'd'], ['Prezzemolo', 1, 'mazzetto', 'v']],
    dispensa: 'olio, sale, pepe, cipolla',
    passi: [
      'Scongela le seppie, tagliale a strisce e lessale 1 minuto per eliminare l\'acqua in eccesso.',
      'Soffriggi la cipolla tritata in olio, aggiungi le seppie e cuoci 5 minuti.',
      'Unisci la passata e 1 bicchiere d\'acqua, copri e cuoci 20 minuti; aggiungi i piselli e cuoci altri 15 minuti.',
      'Prepara la polenta istantanea (5 minuti) e servila con le seppie e il prezzemolo tritato.'
    ],
    nota: 'Si può servire anche con pane tostato al posto della polenta.'
  },

  'arista-maiale': {
    nome: 'Arista di maiale al forno con patate e carote', emoji: '🍖', tempo: 80, costo: 2, prot: ['suino'],
    macro: { p: 'Maiale', c: 'Patate', v: 'Carote e insalata' },
    ingr: [['Arista o lonza di maiale', 600, 'g', 'c'], ['Patate', 700, 'g', 'v'], ['Carote', 300, 'g', 'v'], ['Rosmarino', 1, 'mazzetto', 'v'], ['Insalata a foglie', 150, 'g', 'v']],
    dispensa: 'olio, sale, pepe, aglio',
    passi: [
      'Scalda il forno a 190°. Massaggia l\'arrosto con sale, pepe, aglio e rosmarino.',
      'Mettilo in teglia con patate e carote a pezzi grossi e un bicchiere d\'acqua.',
      'Cuoci 60-70 minuti bagnando con il fondo di cottura ogni tanto (temperatura al cuore 70°).',
      'Lascia riposare 10 minuti, affetta e servi con le verdure e l\'insalata.'
    ],
    nota: 'La carne avanzata è perfetta nei panini del giorno dopo.'
  }
};

/* Piano di 4 settimane. Ogni giorno: lun-ven solo cena; sab-dom pranzo e cena. */
const SETTIMANE = [
  {
    nome: 'Settimana 1',
    giorni: [
      { cena: 'pollo-limone' },
      { cena: 'bistecche-maiale' },
      { cena: 'zuppa-lenticchie' },
      { cena: 'merluzzo-couscous' },
      { cena: 'zucchine-tonno' },
      { pranzo: 'risotto-zucca', cena: 'pizza' },
      { pranzo: 'lasagne', cena: 'frittata-zucchine' }
    ]
  },
  {
    nome: 'Settimana 2',
    giorni: [
      { cena: 'zucchine-tonno' },
      { cena: 'polpette-pure' },
      { cena: 'gnocchi' },
      { cena: 'platessa-impanata' },
      { cena: 'pasta-legumi' },
      { pranzo: 'risotto-salsiccia', cena: 'cotolette-tacchino' },
      { pranzo: 'pollo-arrosto', cena: 'spaghetti-vongole' }
    ]
  },
  {
    nome: 'Settimana 3',
    giorni: [
      { cena: 'broccoli-salsiccia' },
      { cena: 'pollo-yogurt' },
      { cena: 'torta-salata' },
      { cena: 'salmone-riso' },
      { cena: 'piadine' },
      { pranzo: 'risotto-pescatora', cena: 'pizza' },
      { pranzo: 'spezzatino-polenta', cena: 'minestrone' }
    ]
  },
  {
    nome: 'Settimana 4',
    giorni: [
      { cena: 'pomodoro-ricotta' },
      { cena: 'tacchino-piselli' },
      { cena: 'pasta-legumi' },
      { cena: 'merluzzo-couscous' },
      { cena: 'uova-pomodoro' },
      { pranzo: 'piselli-seppie', cena: 'carbonara' },
      { pranzo: 'arista-maiale', cena: 'risotto-funghi' }
    ]
  }
];

const GIORNI = ['Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato', 'Domenica'];
