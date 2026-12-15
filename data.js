/* Dati del menu: ricette (per 3 persone: 2 adulti + 1 bambina di 7 anni) e piano.
   Ingredienti: [nome, quantità, unità, reparto]
   Reparti: v = frutta e verdura, f = frutta di stagione, c = carne e pesce, s = surgelati, l = latticini e uova, d = pane, pasta e dispensa
   Le ricette con "riserva: true" non sono in nessun menu: servono come alternative per il pulsante "Cambia".
   SETTIMANE = menu di dicembre; MENU_NUOVI = menu dei mesi successivi (uno per mese, mai due volte la stessa ricetta). */

const REPARTI = {
 "v": "Frutta e verdura",
 "f": "Frutta di stagione",
 "c": "Carne e pesce",
 "s": "Surgelati",
 "l": "Latticini e uova",
 "d": "Pane, pasta e dispensa"
};

const PROTEINE = {
 "pesce": {
  "label": "Pesce",
  "emoji": "🐟",
  "obiettivo": "2 volte"
 },
 "legumi": {
  "label": "Legumi",
  "emoji": "🫘",
  "obiettivo": "2 volte"
 },
 "bianca": {
  "label": "Carni bianche",
  "emoji": "🍗",
  "obiettivo": "1-2 volte"
 },
 "suino": {
  "label": "Maiale",
  "emoji": "🐖",
  "obiettivo": "1 volta"
 },
 "mare": {
  "label": "Frutti di mare",
  "emoji": "🦐",
  "obiettivo": "1 volta"
 },
 "rossa": {
  "label": "Manzo",
  "emoji": "🥩",
  "obiettivo": "max 1-2 volte"
 },
 "uova": {
  "label": "Uova",
  "emoji": "🥚",
  "obiettivo": "1-2 volte"
 },
 "formaggi": {
  "label": "Formaggi",
  "emoji": "🧀",
  "obiettivo": "1-2 volte"
 },
 "salumi": {
  "label": "Salumi",
  "emoji": "🥓",
  "obiettivo": "poco"
 }
};

const DISPENSA_BASE = "olio extravergine, sale, pepe, aglio, cipolla, dado vegetale, origano";

const RICETTE = {
 "pollo-limone": {
  "nome": "Scaloppine di pollo al limone con patate al rosmarino e broccoli",
  "emoji": "🍋",
  "tempo": 40,
  "costo": 2,
  "prot": [
   "bianca"
  ],
  "macro": {
   "p": "Petto di pollo",
   "c": "Patate al rosmarino",
   "v": "Broccoli e limone"
  },
  "ingr": [
   [
    "Petto di pollo a fettine",
    350,
    "g",
    "c"
   ],
   [
    "Patate",
    500,
    "g",
    "v"
   ],
   [
    "Broccoli",
    350,
    "g",
    "v"
   ],
   [
    "Limone",
    2,
    "pz",
    "v"
   ],
   [
    "Farina",
    40,
    "g",
    "d"
   ],
   [
    "Burro",
    30,
    "g",
    "l"
   ],
   [
    "Rosmarino",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio",
  "passi": [
   "Accendi il forno a 220 gradi ventilato. Sbuccia le patate, tagliale a tocchetti di 2 cm, sciacquale e asciugale a fondo con un canovaccio: se restano bagnate non diventano croccanti.",
   "Condisci le patate in teglia con 3 cucchiai d'olio, sale, due spicchi d'aglio in camicia e rosmarino tritato. Infornale per 30-35 minuti girandole a meta': devono essere dorate fuori e tenere dentro.",
   "Dividi i broccoli in cimette, pelando e tagliando a pezzetti anche la parte tenera del gambo. Porta a bollore una pentola d'acqua salata e lessali per 6-7 minuti, finche' si infilzano facilmente con la forchetta ma restano di un bel verde vivo.",
   "Scolali e condiscili con un filo d'olio, un pizzico di sale e un po' di scorza di limone grattugiata. Tienili al caldo coperti.",
   "Spremi un limone e filtra il succo: ne servono circa 40 ml. Se le fettine di pollo sono spesse, schiacciale con un batticarne fino a 4-5 mm cosi' cuociono in pochi minuti e restano morbide. Salale appena, poi passale nella farina da entrambi i lati scuotendo bene l'eccesso: uno strato sottile basta, troppa farina rende la salsa collosa.",
   "Sciogli il burro in una padella larga a fuoco basso, poi alza leggermente la fiamma e rosola le fettine per circa 2 minuti per lato, poche alla volta, finche' sono dorate. Il pollo richiede un minuto in piu' rispetto al vitello della ricetta originale.",
   "Abbassa il fuoco, versa il succo di limone sulle scaloppine e cuoci 2-3 minuti girandole una volta, finche' il fondo di cottura si lega e forma una salsina lucida. Se si restringe troppo aggiungi un cucchiaio d'acqua calda.",
   "Controlla la cottura tagliando la fettina piu' spessa: dentro deve essere bianca e asciutta, senza parti rosate. Spegni e cospargi con prezzemolo tritato.",
   "Impiatta le scaloppine con la salsa, le patate croccanti e i broccoli, e servi subito."
  ],
  "nota": "Adattamento mio: la ricetta ufficiale usa fettine di vitello (430 g per 4, 50 g di succo di limone, 40 g di burro), qui sono sostituite da petto di pollo e le dosi sono ridotte a 3 persone. Patate e broccoli sono un contorno aggiunto da me, adattato alla stagione invernale (al posto dei fagiolini freschi). Per la bimba taglia le scaloppine a striscioline.",
  "varianti": "Variante economica: fesa di tacchino al posto del pollo. Per i bambini: cuoci le fettine con pangrattato e uovo, oppure lasciale al naturale con meno limone.",
  "fonte": {
   "nome": "GialloZafferano - Scaloppine al limone",
   "url": "https://ricette.giallozafferano.it/Scaloppine-al-limone.html"
  },
  "foto": {
   "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Chicken_piccata_made_with_fresh_lemons_and_jarred_capers.jpg/960px-Chicken_piccata_made_with_fresh_lemons_and_jarred_capers.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "pagina": "https://commons.wikimedia.org/wiki/File:Chicken_piccata_made_with_fresh_lemons_and_jarred_capers.jpg",
   "autore": "Infrogmation of New Orleans",
   "lic": "CC BY-SA 4.0"
  }
 },
 "bistecche-maiale": {
  "nome": "Bistecche di maiale alla pizzaiola con patate",
  "emoji": "🍅",
  "tempo": 40,
  "costo": 2,
  "prot": [
   "suino"
  ],
  "macro": {
   "p": "Bistecche di maiale",
   "c": "Patate arrosto",
   "v": "Sugo di pomodoro e insalata"
  },
  "ingr": [
   [
    "Bistecche di maiale sottili (lonza o arista)",
    350,
    "g",
    "c"
   ],
   [
    "Passata di pomodoro",
    300,
    "ml",
    "d"
   ],
   [
    "Patate",
    600,
    "g",
    "v"
   ],
   [
    "Insalata a foglie",
    120,
    "g",
    "v"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Rosmarino",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio, origano, aceto o limone per l'insalata",
  "passi": [
   "Accendi il forno a 220 gradi ventilato. Pela le patate, tagliale a spicchi, sciacquale, asciugale e condiscile in teglia con olio, sale e rosmarino tritato.",
   "Inforna le patate per 30-35 minuti, mescolandole a meta' cottura, fino a quando sono dorate e croccanti.",
   "Prepara la carne: metti le fettine tra due fogli di carta forno e battile con un batticarne fino a circa 3-4 mm di spessore. Taglia con le forbici il bordo di grasso in qualche punto cosi' non si arricciano in cottura.",
   "Scalda 3 cucchiai d'olio in una padella ampia con 2 spicchi d'aglio in camicia a fuoco basso per un minuto, finche' l'olio si profuma. Non devono scurire.",
   "Versa la passata, aggiungi sale e un cucchiaino d'origano e lascia sobbollire a fuoco basso per 15 minuti, mescolando ogni tanto, finche' il sugo e' denso e perde l'acidita'.",
   "Sistema le fettine nel sugo in un solo strato e cuocile circa 3 minuti per lato, rigirandole con delicatezza. Il maiale e' magro: se cuoce troppo diventa asciutto, quindi fermati appena il centro non e' piu' rosato.",
   "Togli l'aglio, spegni e aggiungi una bella manciata di prezzemolo tritato fine. Lascia riposare 2 minuti con il coperchio.",
   "Condisci l'insalata con olio, sale e un goccio di limone o aceto.",
   "Servi la carne con tanto sugo, le patate arrosto e l'insalata fresca: il sugo e' ottimo per fare la scarpetta."
  ],
  "nota": "Adattamento mio: la ricetta ufficiale (Carne alla pizzaiola, 400 g di fettine di vitello e 400 g di passata per 4) usa il vitello; qui le fettine sono di maiale e le dosi sono ridotte a 3 persone. Le patate in forno sono un contorno aggiunto da me. Adattata alla stagione invernale: prezzemolo al posto del basilico fresco. Per la bimba servi il sugo ben morbido.",
  "varianti": "Variante economica: usa fettine di lonza o fesa di tacchino. Per i bambini: aggiungi una fetta di mozzarella sulla carne per gli ultimi 2 minuti.",
  "fonte": {
   "nome": "GialloZafferano - Carne alla pizzaiola",
   "url": "https://ricette.giallozafferano.it/Carne-alla-pizzaiola.html"
  }
 },
 "zuppa-lenticchie": {
  "nome": "Zuppa di lenticchie e verdure con crostoni",
  "emoji": "🥣",
  "tempo": 45,
  "costo": 1,
  "prot": [
   "legumi",
   "formaggi"
  ],
  "macro": {
   "p": "Lenticchie e Parmigiano",
   "c": "Patate e crostoni di pane",
   "v": "Porro, carote e pomodoro"
  },
  "ingr": [
   [
    "Lenticchie secche piccole",
    190,
    "g",
    "d"
   ],
   [
    "Porri",
    1,
    "pz",
    "v"
   ],
   [
    "Patate",
    190,
    "g",
    "v"
   ],
   [
    "Carote",
    100,
    "g",
    "v"
   ],
   [
    "Passata di pomodoro",
    100,
    "ml",
    "d"
   ],
   [
    "Alloro",
    2,
    "foglia",
    "v"
   ],
   [
    "Pane",
    120,
    "g",
    "d"
   ],
   [
    "Parmigiano",
    20,
    "g",
    "l"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, origano, curcuma in polvere (3/4 di cucchiaino)",
  "passi": [
   "Sciacqua le lenticchie in un colino sotto l'acqua corrente e controlla che non ci siano sassolini. Le lenticchie piccole non hanno bisogno di ammollo.",
   "Pulisci il porro, elimina la parte verde piu' dura e affettalo a rondelle sottili. Sbuccia le patate e le carote e tagliale a dadini di 1 cm.",
   "In una pentola capiente scalda 3 cucchiai d'olio a fuoco medio-basso e fai appassire il porro per 4-5 minuti, finche' e' morbido e trasparente. Aggiungi le carote e lasciale insaporire un paio di minuti.",
   "Aggiungi le patate, le lenticchie, 2 foglie di alloro, la curcuma e 750 ml d'acqua. Porta a bollore, poi abbassa la fiamma e cuoci a fuoco medio-basso con coperchio per 25-30 minuti.",
   "Quando mancano 10 minuti versa la passata di pomodoro e un pizzico di sale: salare piu' tardi aiuta le lenticchie a mantenersi tenere.",
   "Intanto accendi il forno a 200 gradi ventilato. Taglia il pane a cubotti, condiscilo con olio, un pizzico di sale e origano e tostalo per circa 8 minuti, finche' e' dorato e croccante.",
   "Assaggia le lenticchie: devono essere morbide ma non spappolate. Togli l'alloro e, se vuoi una consistenza piu' cremosa, frulla un paio di mestoli di zuppa con il minipimer e rimettili nella pentola.",
   "Se la zuppa e' troppo liquida, cuoci ancora 3-4 minuti a pentola scoperta; se troppo densa, allunga con acqua calda.",
   "Servi nelle ciotole con un filo d'olio a crudo, una spolverata di Parmigiano, pepe e i crostoni a parte, cosi' restano croccanti."
  ],
  "nota": "Dosi e verdure (porro, patate, curcuma, alloro) seguono la ricetta ufficiale, ridotte a 3 persone; i pomodorini sono sostituiti da passata di pomodoro e aggiungo le carote per la stagione invernale. Il Parmigiano e' un'aggiunta mia per completare le proteine. Per la bimba frulla piu' zuppa e servila tiepida, con i crostoni a stuzzichino.",
  "varianti": "Variante economica: sostituisci il porro con la cipolla. Per i bambini: aggiungi pastina piccola negli ultimi 8 minuti e passa tutta la zuppa.",
  "fonte": {
   "nome": "GialloZafferano - Zuppa di lenticchie",
   "url": "https://ricette.giallozafferano.it/Zuppa-di-lenticchie.html"
  },
  "foto": {
   "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Linseneintopf.jpg/960px-Linseneintopf.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "pagina": "https://commons.wikimedia.org/wiki/File:Linseneintopf.jpg",
   "autore": "Matthias Lipinski",
   "lic": "CC0"
  }
 },
 "merluzzo-livornese": {
  "nome": "Merluzzo alla livornese con patate",
  "emoji": "🐟",
  "tempo": 40,
  "costo": 2,
  "prot": [
   "pesce"
  ],
  "macro": {
   "p": "Filetti di merluzzo",
   "c": "Patate",
   "v": "Pomodoro e insalata"
  },
  "ingr": [
   [
    "Filetti di merluzzo surgelati",
    450,
    "g",
    "s"
   ],
   [
    "Passata di pomodoro",
    450,
    "ml",
    "d"
   ],
   [
    "Patate",
    400,
    "g",
    "v"
   ],
   [
    "Farina",
    50,
    "g",
    "d"
   ],
   [
    "Vino bianco secco",
    30,
    "ml",
    "d"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Insalata a foglie",
    100,
    "g",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio, cipolla",
  "passi": [
   "Scongela i filetti in frigo la sera prima, oppure sigillati in acqua fredda per 30 minuti. Tamponali con carta da cucina: l'acqua in eccesso allunga i tempi e annacqua il sugo.",
   "Sbuccia le patate e tagliale a cubetti di 1,5 cm. Lessale in acqua salata per circa 8 minuti, finche' sono quasi tenere, poi scolale: finiranno di cuocere nel sugo.",
   "Trita fine mezza cipolla. In una padella larga con 3 cucchiai d'olio falla appassire a fuoco dolce con uno spicchio d'aglio per 3-4 minuti, finche' e' trasparente.",
   "Versa la passata, sala leggermente e cuoci a fuoco medio per 15 minuti circa, mescolando ogni tanto, finche' il sugo si addensa.",
   "Mentre il sugo cuoce, taglia i filetti a pezzi grandi e infarinali leggermente da ogni lato, scuotendo l'eccesso: la farina aiuta il pesce a non sfaldarsi e rende il sugo piu' vellutato.",
   "Rosola i pezzi di pesce in una padella a parte con un filo d'olio per 1 minuto per lato, poi sfuma con il vino bianco e lascia evaporare per 30 secondi.",
   "Trasferisci il pesce nel sugo, aggiungi le patate e cuoci a fuoco dolce con coperchio socchiuso per 10-12 minuti, girando una sola volta e con molta delicatezza. Il merluzzo e' cotto quando la polpa e' bianca e si separa in lamelle.",
   "Spegni, spolvera con abbondante prezzemolo tritato e un filo d'olio crudo e lascia riposare 2 minuti.",
   "Servi con l'insalata condita con olio e limone e del pane per la scarpetta."
  ],
  "nota": "Adattamento mio per cena feriale: la ricetta ufficiale e' un baccala' alla livornese (600 g di baccala' dissalato e 800 g di pelati per 4) con circa 55 minuti di cottura; qui uso merluzzo surgelato, che cuoce in meta' tempo, e passata di pomodoro. Controlla bene che non ci siano lische nel piatto della bimba.",
  "varianti": "Variante economica: usa il nasello surgelato. Variante classica: aggiungi 30 g di olive nere e un cucchiaio di capperi dissalati (non per la bimba).",
  "fonte": {
   "nome": "GialloZafferano - Baccala' alla livornese",
   "url": "https://ricette.giallozafferano.it/Baccala-alla-livornese.html"
  }
 },
 "zucchine-tonno": {
  "nome": "Pasta con broccoli, tonno e pomodoro",
  "emoji": "🍝",
  "tempo": 35,
  "costo": 2,
  "prot": [
   "pesce"
  ],
  "macro": {
   "p": "Tonno sott'olio",
   "c": "Pasta corta",
   "v": "Broccoli e pomodoro"
  },
  "ingr": [
   [
    "Pasta corta",
    240,
    "g",
    "d"
   ],
   [
    "Broccoli",
    350,
    "g",
    "v"
   ],
   [
    "Passata di pomodoro",
    150,
    "ml",
    "d"
   ],
   [
    "Tonno sott'olio",
    200,
    "g",
    "d"
   ],
   [
    "Timo",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio, zucchero",
  "passi": [
   "Pulisci i broccoli: stacca le cimette, pela il gambo e tagliane la parte tenera a dadini. Lava tutto e metti a bollire una pentola capiente di acqua salata.",
   "In una padella larga scalda 3 cucchiai d'olio con uno spicchio d'aglio in camicia a fuoco dolce per un minuto, finche' l'olio si profuma. L'aglio non deve scurire.",
   "Versa la passata, aggiungi sale e un pizzico di zucchero e cuoci a fuoco medio-basso per 10-12 minuti con il coperchio socchiuso, finche' il sugo si restringe.",
   "Intanto tuffa nell'acqua che bolle prima i dadini di gambo, dopo 2 minuti le cimette, e lessa tutto per 4-5 minuti in totale. Tirali su con la schiumarola, senza buttare l'acqua.",
   "Togli l'aglio dal sugo, unisci i broccoli e schiaccia qualche cimetta con la forchetta: rilascia una cremina che avvolge la pasta. Cuoci 5 minuti insieme.",
   "Nella stessa acqua dei broccoli cuoci la pasta per un minuto in meno rispetto al tempo in confezione. Tieni da parte una tazza d'acqua di cottura prima di scolare.",
   "Sbriciola il tonno sgocciolato e uniscilo al sugo a fuoco spento o bassissimo: basta scaldarlo, perche' se cuoce troppo si asciuga.",
   "Scola la pasta nella padella e salta a fiamma vivace per 1 minuto con un mestolino di acqua di cottura, finche' il condimento la avvolge e diventa lucida.",
   "Spegni, aggiungi le foglioline di timo e una macinata di pepe, mescola e servi subito."
  ],
  "nota": "Ricetta adattata alla stagione invernale. Base ufficiale: pasta con broccoli, cotti e poi insaporiti in padella con l'aglio (pasta lessata nell'acqua dei broccoli). Tonno e pomodoro sono aggiunte mie e le dosi sono ridotte a 3 persone. Il peperoncino e' omesso per la bimba.",
  "varianti": "Variante economica: sostituisci parte del tonno con un'aggiunta di ceci lessati. Per i bambini: schiaccia bene i broccoli nel sugo per un condimento cremoso e usa una pasta piccola.",
  "fonte": {
   "nome": "GialloZafferano - Pasta con broccoli",
   "url": "https://ricette.giallozafferano.it/Pasta-con-broccoli.html"
  }
 },
 "risotto-zucca": {
  "nome": "Risotto alla zucca con speck croccante",
  "emoji": "🎃",
  "tempo": 55,
  "costo": 2,
  "prot": [
   "salumi",
   "formaggi"
  ],
  "macro": {
   "p": "Speck e Parmigiano",
   "c": "Riso",
   "v": "Zucca e insalata"
  },
  "ingr": [
   [
    "Riso Carnaroli o Arborio",
    240,
    "g",
    "d"
   ],
   [
    "Zucca delica pulita",
    225,
    "g",
    "v"
   ],
   [
    "Speck in un pezzo",
    110,
    "g",
    "c"
   ],
   [
    "Parmigiano",
    75,
    "g",
    "l"
   ],
   [
    "Burro",
    40,
    "g",
    "l"
   ],
   [
    "Insalata a foglie",
    120,
    "g",
    "v"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio, dado vegetale (per 1,1 litri di brodo), aceto o limone per l'insalata",
  "passi": [
   "Prepara 1,1 litri di brodo vegetale sciogliendo il dado in acqua calda e tienilo a fuoco minimo: deve essere sempre caldo quando lo aggiungi al riso, altrimenti la cottura si ferma.",
   "Elimina buccia e semi dalla zucca e tagliala a cubetti di 1 cm. Taglia lo speck in bastoncini o cubetti.",
   "Rosola lo speck in una padella antiaderente senza grassi a fuoco medio per 4-5 minuti, girandolo, finche' e' croccante e ha rilasciato il suo grasso. Scolalo su carta assorbente e tienilo da parte.",
   "Nello stesso grasso (o con un po' d'olio) scalda uno spicchio d'aglio, poi aggiungi la zucca e un mestolo di brodo. Cuoci a fuoco medio per circa 20 minuti, finche' e' morbidissima, aggiungendo brodo se si asciuga.",
   "Togli l'aglio e schiaccia la zucca con la forchetta o frullane circa meta': il risotto prendera' colore e cremosita' naturale.",
   "Versa il riso nella zucca e tostalo 2 minuti a fuoco vivace, mescolando, finche' i chicchi sono caldi e opalescenti ai bordi.",
   "Aggiungi il brodo un mestolo alla volta, mescolando spesso e aspettando che il precedente sia assorbito. Cuoci 16-18 minuti a fiamma medio-bassa: il riso e' pronto quando e' al dente e il risotto scorre morbido nel piatto.",
   "Spegni il fuoco e manteca con il burro freddo a pezzetti e il Parmigiano, mescolando con energia. Lascia riposare coperto 2 minuti.",
   "Servi con lo speck croccante e un po' di prezzemolo tritato sopra, accompagnando con l'insalata condita con olio, sale e aceto."
  ],
  "nota": "Dosi e procedimento seguono la ricetta ufficiale (320 g di riso, 300 g di zucca delica, 150 g di speck, 100 g di Grana e 50 g di burro per 4), ridotte a 3 persone; il riso Carnaroli sostituisce il Vialone nano e l'insalata e' un contorno aggiunto da me. Lo speck croccante a parte piace molto ai bambini.",
  "varianti": "Variante economica: pancetta a cubetti al posto dello speck. Per i bambini: ometti il pepe e passa tutta la zucca per un colore uniforme.",
  "fonte": {
   "nome": "GialloZafferano - Risotto zucca e speck",
   "url": "https://ricette.giallozafferano.it/Risotto-zucca-e-speck.html"
  }
 },
 "pizza": {
  "nome": "Pizza fatta in casa con impasto a lunga lievitazione",
  "emoji": "🍕",
  "tempo": 90,
  "costo": 1,
  "prot": [
   "formaggi",
   "salumi"
  ],
  "macro": {
   "p": "Mozzarella e prosciutto cotto",
   "c": "Impasto di pizza",
   "v": "Pomodoro, broccoli e insalata"
  },
  "ingr": [
   [
    "Farina Manitoba",
    200,
    "g",
    "d"
   ],
   [
    "Farina",
    300,
    "g",
    "d"
   ],
   [
    "Lievito di birra fresco (cubetto, ne serve 1 g)",
    1,
    "pz",
    "l"
   ],
   [
    "Passata di pomodoro",
    300,
    "ml",
    "d"
   ],
   [
    "Mozzarella",
    250,
    "g",
    "l"
   ],
   [
    "Prosciutto cotto",
    100,
    "g",
    "c"
   ],
   [
    "Broccoli",
    150,
    "g",
    "v"
   ],
   [
    "Insalata a foglie",
    150,
    "g",
    "v"
   ]
  ],
  "dispensa": "olio extravergine (circa 35 g nell'impasto + condimento), sale (10 g nell'impasto), origano, aceto o limone per l'insalata",
  "passi": [
   "Il giorno prima (18-24 ore prima di cena): sciogli 1 g di lievito fresco (una briciola) in 300 ml di acqua a temperatura ambiente. Questa dose e' per 3 pizze da 28 cm, come nella ricetta di base.",
   "In una ciotola mescola 200 g di farina Manitoba e 300 g di farina 00, versa l'acqua con il lievito e inizia a impastare, poi aggiungi 10 g di sale e infine, poco alla volta, 35 g d'olio, impastando 10 minuti finche' l'impasto e' liscio, elastico e non appiccica.",
   "Dai all'impasto una forma tonda, mettilo in una ciotola oliata, copri e lascia 1 ora a temperatura ambiente. Poi fai due giri di pieghe a distanza di 30 minuti, tirando i lembi verso il centro per rinforzare la maglia glutinica.",
   "Metti la ciotola coperta in frigo per 16-20 ore. Il freddo rallenta la lievitazione: l'impasto matura lentamente, sviluppa aroma e diventa piu' digeribile. La ricetta ufficiale prevede invece 6 ore a temperatura ambiente con 4 g di lievito.",
   "Il giorno della cena, 2-3 ore prima di infornare, tira fuori l'impasto, dividilo in 3 panetti da circa 265 g, forma delle palline e lasciale riposare coperte su un piano infarinato finche' sono ben gonfie, almeno 30 minuti dopo la formatura.",
   "Accendi il forno al massimo (250 gradi, statico) con la teglia o la pietra refrattaria dentro per almeno 40 minuti. Mescola la passata con sale, origano e un filo d'olio, senza cuocerla. Taglia la mozzarella a dadini e falla sgocciolare. Dividi i broccoli in cimette piccole, lessale 3 minuti in acqua salata, scolale e asciugale bene.",
   "Stendi un panetto con le dita su un piano infarinato, dal centro verso l'esterno, lasciando il bordo piu' alto. Trasferiscilo sulla teglia calda con un filo d'olio e cuoci 6 minuti da solo.",
   "Sforna, condisci con passata e mozzarella (e broccoli o prosciutto cotto) e inforna altri 6 minuti, finche' il bordo e' dorato e la mozzarella fonde. Ripeti con le altre due pizze.",
   "Servi subito con l'insalata condita con olio, sale e aceto."
  ],
  "nota": "Adattamento mio: la ricetta ufficiale (Impasto per pizza) prevede 4 g di lievito fresco e circa 6 ore di lievitazione, cottura a 250 gradi per 6 minuti piu' 6 con il condimento; qui riduco il lievito a 1 g e metto l'impasto in frigo per 18-24 ore per la lunga lievitazione. Adattata alla stagione invernale: broccoli lessati al posto delle zucchine. Il tempo indicato e' quello attivo. La bimba puo' condire la sua pizza.",
  "varianti": "Variante economica: solo pomodoro e mozzarella (margherita). Per i bambini: prosciutto cotto e mais a forma di faccina, senza origano.",
  "fonte": {
   "nome": "GialloZafferano - Impasto per pizza",
   "url": "https://ricette.giallozafferano.it/Impasto-per-pizza.html"
  },
  "foto": {
   "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Eq_it-na_pizza-margherita_sep2005_sml.jpg/960px-Eq_it-na_pizza-margherita_sep2005_sml.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "pagina": "https://commons.wikimedia.org/wiki/File:Eq_it-na_pizza-margherita_sep2005_sml.jpg",
   "autore": "Valerio Capello at English Wikipedia",
   "lic": "CC BY-SA 3.0"
  }
 },
 "lasagne": {
  "nome": "Lasagne al ragu' alla bolognese con besciamella",
  "emoji": "🥘",
  "tempo": 130,
  "costo": 2,
  "prot": [
   "rossa",
   "suino",
   "formaggi"
  ],
  "macro": {
   "p": "Ragu' di manzo e pancetta e Parmigiano",
   "c": "Sfoglia di pasta all'uovo",
   "v": "Soffritto di verdure e insalata"
  },
  "ingr": [
   [
    "Lasagne all'uovo secche",
    125,
    "g",
    "d"
   ],
   [
    "Macinato di manzo",
    260,
    "g",
    "c"
   ],
   [
    "Pancetta fresca",
    100,
    "g",
    "c"
   ],
   [
    "Carote",
    40,
    "g",
    "v"
   ],
   [
    "Sedano",
    1,
    "costa",
    "v"
   ],
   [
    "Passata di pomodoro",
    130,
    "ml",
    "d"
   ],
   [
    "Vino rosso",
    40,
    "ml",
    "d"
   ],
   [
    "Burro",
    35,
    "g",
    "l"
   ],
   [
    "Farina",
    20,
    "g",
    "d"
   ],
   [
    "Latte",
    300,
    "ml",
    "l"
   ],
   [
    "Parmigiano",
    55,
    "g",
    "l"
   ],
   [
    "Insalata a foglie",
    150,
    "g",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, cipolla, noce moscata, dado vegetale (per 130 ml di brodo), concentrato di pomodoro (1 cucchiaio), aceto o limone per l'insalata",
  "passi": [
   "Prepara il soffritto: trita finissimi 40 g di cipolla, la carota e la costa di sedano. Falli appassire in una casseruola con 2 cucchiai d'olio a fuoco medio-basso per 8-10 minuti, finche' sono morbidi. Tagliali piccolissimi: devono sciogliersi nel ragu'.",
   "Taglia la pancetta a cubetti piccoli e uniscila al soffritto. Alza la fiamma e, dopo 3 minuti, aggiungi il macinato di manzo e sgranalo bene con il cucchiaio di legno, lasciandolo rosolare finche' perde l'acqua e comincia a colorirsi.",
   "Sfuma con il vino rosso e lascia evaporare completamente. Aggiungi la passata, un cucchiaio di concentrato di pomodoro, 130 ml di brodo caldo (acqua con un pizzico di dado), sale e pepe.",
   "Abbassa al minimo, copri con il coperchio socchiuso e cuoci per 70-80 minuti a fuoco dolce, mescolando ogni tanto. Il ragu' e' pronto quando e' denso e il grasso affiora ai bordi. (L'originale ne richiede circa 2 ore per una dose per 8.)",
   "Prepara la besciamella: sciogli 20 g di burro a fuoco basso, aggiungi la farina e mescola con la frusta per 1 minuto, poi versa il latte freddo un po' alla volta, mescolando senza sosta. Cuoci 5-6 minuti finche' vela il cucchiaio. Sala e profuma con noce moscata.",
   "Accendi il forno a 170 gradi statico. Se le sfoglie secche richiedono precottura, sbollentale 1 minuto in acqua salata e stendile su un canovaccio; altrimenti usale direttamente e rendi la besciamella un po' piu' liquida con un goccio di latte.",
   "Imburra una teglia da 18x24 cm. Fai il primo strato con un cucchiaio di besciamella, uno di ragu', le sfoglie, ancora ragu', besciamella e Parmigiano. Ripeti per 4 strati, terminando con besciamella, Parmigiano e fiocchetti di burro.",
   "Cuoci in forno statico a 170 gradi per 35-40 minuti, finche' la superficie e' dorata e il bordo e' croccante. Se si scurisce troppo copri con alluminio.",
   "Lascia riposare le lasagne 10 minuti fuori dal forno, cosi' si compattano e si tagliano bene. Servi con l'insalata condita con olio, sale e aceto."
  ],
  "nota": "Dosi e tecnica seguono la ricetta ufficiale (ragu' di manzo e pancetta con vino rosso, besciamella e Parmigiano, forno a 170 gradi), riportate da 8 a 3 persone. Adattamento mio: uso sfoglie secche all'uovo al posto della sfoglia verde fatta in casa. Il ragu' si puo' preparare il giorno prima.",
  "varianti": "Variante economica: ragu' con solo macinato misto e passata senza vino. Per i bambini: aggiungi una carota grattugiata al ragu' per renderlo piu' dolce.",
  "fonte": {
   "nome": "GialloZafferano - Lasagne alla bolognese",
   "url": "https://ricette.giallozafferano.it/Lasagne-alla-Bolognese.html"
  },
  "foto": {
   "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Lasagna_bolognese.jpg/960px-Lasagna_bolognese.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "pagina": "https://commons.wikimedia.org/wiki/File:Lasagna_bolognese.jpg",
   "autore": "Sambawamba",
   "lic": "CC BY-SA 4.0"
  }
 },
 "frittata-forno": {
  "nome": "Frittata al forno con cavolfiore, patate e provola",
  "emoji": "🍳",
  "tempo": 55,
  "costo": 1,
  "prot": [
   "uova",
   "formaggi"
  ],
  "macro": {
   "p": "Uova e provola",
   "c": "Patate",
   "v": "Cavolfiore e insalata"
  },
  "ingr": [
   [
    "Uova",
    6,
    "pz",
    "l"
   ],
   [
    "Cavolfiore",
    350,
    "g",
    "v"
   ],
   [
    "Patate",
    250,
    "g",
    "v"
   ],
   [
    "Parmigiano",
    60,
    "g",
    "l"
   ],
   [
    "Provola affumicata",
    100,
    "g",
    "l"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ],
   [
    "Insalata a foglie",
    100,
    "g",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe",
  "passi": [
   "Accendi il forno a 180 gradi statico. Dividi il cavolfiore in cimette piccole, tutte di dimensione simile, e lavale. Pela le patate e affettale a 3 mm, meglio con la mandolina.",
   "Porta a bollore una pentola d'acqua salata e lessa le cimette di cavolfiore per 6-7 minuti, finche' sono tenere ma non sfatte. Scolale e asciugale bene su un canovaccio.",
   "Scalda 2 cucchiai d'olio in una padella larga antiaderente e cuoci le patate a fuoco medio con coperchio per 8-10 minuti, mescolando, finche' sono quasi tenere.",
   "Unisci il cavolfiore con un pizzico di sale e cuoci altri 4-5 minuti senza coperchio, finche' prende qualche macchia dorata. Lascia intiepidire 5 minuti, altrimenti le verdure bollenti cuociono subito le uova.",
   "Taglia la provola a dadini piccoli e tamponala con carta da cucina. Trita il prezzemolo e grattugia la scorza di meta' limone.",
   "Rompi le uova in una ciotola capiente e sbattile con il Parmigiano, la scorza di limone, sale, pepe e un cucchiaio d'olio, senza montarle: devono solo essere uniformi.",
   "Unisci le verdure intiepidite, il prezzemolo e meta' della provola alle uova e mescola con delicatezza. Rivesti una teglia rotonda di 26-28 cm con carta forno bagnata e strizzata, oppure ungila bene.",
   "Versa il composto, distribuisci la provola rimasta in superficie e cuoci nel ripiano medio a 180 gradi per circa 30-35 minuti, spostando la teglia sul ripiano alto per gli ultimi 5 minuti per dorare. E' cotta quando e' gonfia, dorata e uno stecchino infilato al centro esce pulito.",
   "Condisci l'insalata con olio, sale e un filo di succo di limone. Lascia riposare la frittata 5 minuti prima di tagliarla e servi con l'insalata."
  ],
  "nota": "Base dalla ricetta ufficiale della frittata di cavolfiore (6 uova, cimette lessate, Parmigiano e scorza di limone), qui cotta al forno e ridotta a 3 persone; adattata alla stagione invernale. Patate e provola sono aggiunte mie per completare il piatto con carboidrati e filante. Ottima anche fredda nella lunchbox.",
  "varianti": "Variante economica: scamorza o mozzarella al posto della provola. Per i bambini: aggiungi prosciutto cotto a dadini.",
  "fonte": {
   "nome": "GialloZafferano - Frittata di cavolfiore",
   "url": "https://ricette.giallozafferano.it/Frittata-di-cavolfiore.html"
  },
  "foto": {
   "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Frittata02.jpg/960px-Frittata02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "pagina": "https://commons.wikimedia.org/wiki/File:Frittata02.jpg",
   "autore": "fir0002  flagstaffotos [at] gmail.com\n\t\tCanon 20D + Canon 17-40mm f/4 L",
   "lic": "GFDL 1.2"
  }
 },
 "penne-norma": {
  "nome": "Pasta con cavolfiore arrostito, pomodoro e ricotta salata",
  "emoji": "🍝",
  "tempo": 40,
  "costo": 1,
  "prot": [
   "formaggi"
  ],
  "macro": {
   "p": "ricotta salata",
   "c": "pasta",
   "v": "cavolfiore e pomodoro"
  },
  "ingr": [
   [
    "Pasta corta",
    250,
    "g",
    "d"
   ],
   [
    "Cavolfiore",
    600,
    "g",
    "v"
   ],
   [
    "Passata di pomodoro",
    300,
    "ml",
    "d"
   ],
   [
    "Ricotta salata",
    80,
    "g",
    "l"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "Olio extravergine, aglio, sale, pepe, zucchero (un pizzico)",
  "passi": [
   "Accendi il forno a 220 gradi ventilato. Elimina le foglie e il torsolo duro del cavolfiore, dividilo in cimette di 3-4 cm e lavale. Asciugale bene con un canovaccio, altrimenti in forno bollono invece di dorarsi.",
   "Metti le cimette in una teglia con carta forno, condiscile con 3 cucchiai d'olio e un pizzico di sale, mescola con le mani e distribuiscile ben spaziate.",
   "Inforna per 25 minuti, girando le cimette a meta' cottura, finche' hanno i bordi dorati e le punte quasi croccanti.",
   "Intanto prepara il sugo: in un tegame largo scalda 3 cucchiai d'olio con 1 spicchio d'aglio schiacciato a fuoco dolce per 1 minuto, senza farlo scurire.",
   "Versa la passata, aggiungi un pizzico di sale e, se risulta acidula, un pizzico di zucchero. Cuoci a fuoco basso, con il coperchio socchiuso, per 15 minuti, finche' il sugo e' denso e vellutato.",
   "Porta a bollore acqua salata e cuoci la pasta al dente, seguendo il tempo in confezione meno 1 minuto. Conserva mezzo bicchiere di acqua di cottura.",
   "Togli l'aglio dal sugo, unisci meta' del cavolfiore arrostito e schiaccialo leggermente con il dorso del cucchiaio, in modo che si sciolga in parte nel sugo.",
   "Scola la pasta nel tegame, salta a fiamma vivace per 1 minuto con un goccio di acqua di cottura finche' il sugo si lega e la pasta e' lucida.",
   "Impiatta con il cavolfiore arrostito rimasto, abbondante ricotta salata grattugiata e prezzemolo tritato. Servi subito."
  ],
  "nota": "Adattata alla stagione invernale: al posto delle melanzane c'e' il cavolfiore arrostito in forno, con sugo di pomodoro e ricotta salata alla maniera della Norma. Base ufficiale: pasta con cavolfiore (cimette cotte in padella con aglio e pasta mantecata con l'acqua di cottura). Per la bimba taglia le cimette piu' piccole, cosi' si sciolgono nel sugo, e grattugia la ricotta salata finissima.",
  "varianti": "Versione sfiziosa e economica: aggiungi pangrattato tostato in padella con un filo d'olio al posto di parte della ricotta. Per i bimbi diffidenti: frulla meta' del sugo con il cavolfiore.",
  "fonte": {
   "nome": "GialloZafferano - Pasta con cavolfiore",
   "url": "https://ricette.giallozafferano.it/Pasta-con-cavolfiore.html"
  }
 },
 "polpette-pure": {
  "nome": "Polpette al sugo con pure' di patate",
  "emoji": "🍝",
  "tempo": 45,
  "costo": 2,
  "prot": [
   "rossa",
   "suino",
   "uova",
   "formaggi"
  ],
  "macro": {
   "p": "carne macinata, uovo, parmigiano",
   "c": "pure' di patate, pane",
   "v": "pomodoro, piselli"
  },
  "ingr": [
   [
    "Carne macinata di manzo",
    200,
    "g",
    "c"
   ],
   [
    "Salsiccia fresca di suino",
    150,
    "g",
    "c"
   ],
   [
    "Pane",
    40,
    "g",
    "d"
   ],
   [
    "Uova",
    1,
    "pz",
    "l"
   ],
   [
    "Parmigiano",
    60,
    "g",
    "l"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Passata di pomodoro",
    400,
    "ml",
    "d"
   ],
   [
    "Patate",
    700,
    "g",
    "v"
   ],
   [
    "Burro",
    30,
    "g",
    "l"
   ],
   [
    "Latte",
    100,
    "ml",
    "l"
   ],
   [
    "Piselli surgelati",
    200,
    "g",
    "s"
   ]
  ],
  "dispensa": "Olio extravergine, cipolla, sale, pepe, origano, noce moscata, prezzemolo (facoltativo)",
  "passi": [
   "Pela le patate, tagliale a tocchi regolari e mettile in acqua fredda salata. Dal bollore cuoci 20-25 minuti, finche' una forchetta entra senza resistenza.",
   "Togli la crosta al pane, sbriciola la mollica e ammollala in 60 ml di acqua per 5 minuti; poi strizzala molto bene: se resta troppo bagnata l'impasto diventa molle.",
   "Togli il budello alla salsiccia. In una ciotola mescola macinato, salsiccia sgranata, pane strizzato, uovo, 30 g di parmigiano, un cucchiaio di prezzemolo tritato, un pizzico di origano e di noce moscata, sale e pepe. Impasta per qualche minuto fino a un composto uniforme.",
   "Con le mani bagnate forma palline grandi come una noce piccola (circa 20 g, una ventina in tutto); per la bimba vanno benissimo anche piu' piccole.",
   "Scalda 2 cucchiai di olio in un largo tegame e rosola le polpette a fuoco alto su tutti i lati, facendole ruotare scuotendo la padella invece di mescolarle: la crosticina le tiene compatte nel sugo.",
   "Versa la passata, sciacqua la bottiglia con mezzo bicchiere d'acqua e aggiungila. Sala poco, copri e cuoci a fuoco medio-basso per circa 20 minuti, finche' il sugo si e' ristretto e le polpette non hanno traccia di rosa all'interno.",
   "A 5 minuti dalla fine unisci i piselli surgelati direttamente nel sugo e finisci la cottura.",
   "Scola le patate e schiacciale subito, ancora calde. Rimettile nella pentola spenta con 30 g di burro, il latte tiepido, 30 g di parmigiano, sale e una punta di noce moscata; mescola con forza finche' e' cremoso.",
   "Servi le polpette con il sugo e i piselli accanto a un bel mucchio di pure', con prezzemolo fresco e pane per la scarpetta."
  ],
  "nota": "L'impasto delle polpette si puo' preparare il giorno prima e tenere in frigo; il pure' si scalda con un goccio di latte. Per la bimba lascia il pure' un po' piu' morbido.",
  "varianti": "Economica: tutto manzo macinato (o meta' suino). Per bimbi: polpette piu' piccole e un cucchiaio di ricotta nell'impasto per renderle ancora morbide.",
  "fonte": {
   "nome": "GialloZafferano - Polpette al sugo",
   "url": "https://ricette.giallozafferano.it/Polpette-al-sugo.html"
  },
  "foto": {
   "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Hackb%C3%A4llchen_mit_Tomatensugo_%285923210944%29.jpg/960px-Hackb%C3%A4llchen_mit_Tomatensugo_%285923210944%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "pagina": "https://commons.wikimedia.org/wiki/File:Hackb%C3%A4llchen_mit_Tomatensugo_(5923210944).jpg",
   "autore": "Katrin Gilger",
   "lic": "CC BY-SA 2.0"
  }
 },
 "gnocchi-sorrentina": {
  "nome": "Gnocchi alla sorrentina gratinati",
  "emoji": "🧀",
  "tempo": 35,
  "costo": 1,
  "prot": [
   "formaggi"
  ],
  "macro": {
   "p": "mozzarella e parmigiano",
   "c": "gnocchi di patate",
   "v": "pomodoro, finocchi, insalata"
  },
  "ingr": [
   [
    "Gnocchi di patate",
    500,
    "g",
    "d"
   ],
   [
    "Passata di pomodoro",
    500,
    "ml",
    "d"
   ],
   [
    "Mozzarella",
    200,
    "g",
    "l"
   ],
   [
    "Parmigiano",
    50,
    "g",
    "l"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Insalata a foglie",
    100,
    "g",
    "v"
   ],
   [
    "Finocchi",
    250,
    "g",
    "v"
   ]
  ],
  "dispensa": "Olio extravergine, aglio, cipolla, sale, pepe, origano, limone per condire",
  "passi": [
   "Metti a scolare la mozzarella tagliata a dadini in un colino per almeno 20 minuti: se e' acquosa rilascia liquido in forno e il piatto diventa brodoso. Porta a bollore una pentola di acqua salata.",
   "Prepara il sugo: in un tegame versa un filo d'olio, 1 spicchio d'aglio intero e la passata, sala e aggiungi un pizzico di origano. Copri e cuoci a fiamma medio-bassa per 20 minuti.",
   "Accendi il forno statico a 250 gradi con il grill (o alla massima temperatura) e posiziona la griglia nella parte alta.",
   "Togli l'aglio dal sugo e versa la maggior parte del sugo in una ciotola capiente, lasciandone un mestolo nel tegame.",
   "Cuoci gli gnocchi in 2-3 riprese in acqua appena fremente, senza far bollire forte: sono pronti quando salgono a galla. Scolali con la schiumarola e passali nel sugo in ciotola, mescolando con delicatezza.",
   "Spargi il sugo rimasto sul fondo di una pirofila con un filo d'olio. Disponi uno strato di gnocchi, meta' della mozzarella, meta' del parmigiano e un po' di prezzemolo tritato; ripeti con il secondo strato.",
   "Inforna per circa 5 minuti sul ripiano alto, finche' la mozzarella e' filante e in superficie compaiono macchie dorate. Tienili d'occhio: il grill brucia in un attimo.",
   "Nel frattempo pulisci i finocchi, affettali molto sottili e mescolali con l'insalata, olio, sale e succo di limone.",
   "Lascia riposare gli gnocchi 3 minuti fuori dal forno e servi con l'insalata di finocchi."
  ],
  "nota": "Adattata alla stagione invernale: prezzemolo al posto del basilico fresco e insalata con finocchi al posto dei pomodorini. Si puo' assemblare tutto la mattina e infornare la sera: aggiungi 3-4 minuti di cottura. Aspetta qualche minuto prima di servire la bimba, la mozzarella resta rovente.",
  "varianti": "Economica: gnocchi confezionati o surgelati e fiordilatte al posto della mozzarella di bufala. Per bimbi: dadini di prosciutto cotto fra gli strati.",
  "fonte": {
   "nome": "GialloZafferano - Gnocchi alla sorrentina",
   "url": "https://ricette.giallozafferano.it/Gnocchi-alla-sorrentina.html"
  },
  "foto": {
   "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Gnocchi_alla_sorrentina.jpg/960px-Gnocchi_alla_sorrentina.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "pagina": "https://commons.wikimedia.org/wiki/File:Gnocchi_alla_sorrentina.jpg",
   "autore": "Davide Zambelli",
   "lic": "CC BY 3.0"
  }
 },
 "platessa-spinaci": {
  "nome": "Filetti di platessa gratinati con spinaci",
  "emoji": "🐟",
  "tempo": 40,
  "costo": 2,
  "prot": [
   "pesce",
   "formaggi"
  ],
  "macro": {
   "p": "platessa",
   "c": "patate al forno",
   "v": "spinaci, limone"
  },
  "ingr": [
   [
    "Filetti di platessa surgelati",
    450,
    "g",
    "s"
   ],
   [
    "Spinaci surgelati",
    400,
    "g",
    "s"
   ],
   [
    "Patate",
    500,
    "g",
    "v"
   ],
   [
    "Pangrattato",
    50,
    "g",
    "d"
   ],
   [
    "Parmigiano",
    30,
    "g",
    "l"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ]
  ],
  "dispensa": "Olio extravergine, aglio, sale, pepe",
  "passi": [
   "Scongela i filetti in frigo la notte prima, oppure sciacquali sotto acqua fredda corrente per eliminare la patina di ghiaccio e lasciali 15 minuti a temperatura ambiente. Asciugali bene con carta da cucina: e' la regola numero uno per una gratinatura croccante.",
   "Accendi il forno a 200 gradi ventilato. Pela le patate, tagliale a spicchi sottili (circa 1 cm), condiscile in una teglia con 2 cucchiai di olio, sale e pepe e infornale subito per 25 minuti, girandole a meta'.",
   "Prepara la panatura: mescola pangrattato, parmigiano grattugiato, prezzemolo tritato finissimo, scorza grattugiata di mezzo limone, un filo d'olio e un pizzico di sale fino a ottenere un composto sabbioso.",
   "Disponi i filetti in una pirofila unta, senza sovrapporli. Salali leggermente, irrorali con qualche goccia di succo di limone e ricopri con la panatura, premendo con il palmo.",
   "Inforna i filetti insieme alle patate (sul ripiano superiore) per 12-15 minuti. Sono cotti quando la carne e' bianca e si sfalda con la forchetta e la superficie e' dorata.",
   "Intanto cuoci gli spinaci in padella con 1 cucchiaio di olio e uno spicchio d'aglio schiacciato, a fuoco medio, coperti per 8-10 minuti, poi scoperti per far evaporare l'acqua. Togli l'aglio e regola di sale.",
   "Se la crosticina non e' abbastanza dorata, accendi il grill per 1-2 minuti, sempre sotto controllo.",
   "Servi il pesce su un letto di spinaci, con le patate al forno e uno spicchio di limone."
  ],
  "nota": "Controlla i filetti per eventuali lische residue prima di darli alla bimba. Se non ama gli spinaci interi, frullali con un cucchiaio di ricotta o un filo di latte per ottenere una crema.",
  "varianti": "Economica: filetti di merluzzo o nasello surgelati. Per bimbi: tagliare il pesce a striscioline e panarlo in pangrattato e parmigiano come bastoncini.",
  "fonte": {
   "nome": "GialloZafferano (blog A zucchero zero)",
   "url": "https://blog.giallozafferano.it/azuccherozero/filetti-di-platessa-al-forno-dorati-e-leggeri/"
  }
 },
 "pasta-ceci": {
  "nome": "Pasta e ceci alla romana",
  "emoji": "🥣",
  "tempo": 40,
  "costo": 1,
  "prot": [
   "legumi"
  ],
  "macro": {
   "p": "ceci",
   "c": "pasta corta",
   "v": "sedano, carota, pomodoro"
  },
  "ingr": [
   [
    "Ceci cotti in barattolo",
    500,
    "g",
    "d"
   ],
   [
    "Pasta corta",
    180,
    "g",
    "d"
   ],
   [
    "Carote",
    1,
    "pz",
    "v"
   ],
   [
    "Sedano",
    1,
    "costa",
    "v"
   ],
   [
    "Passata di pomodoro",
    100,
    "ml",
    "d"
   ],
   [
    "Rosmarino",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Filetti di acciuga sott'olio",
    3,
    "pz",
    "c"
   ]
  ],
  "dispensa": "Olio extravergine, aglio, cipolla, sale, pepe, dado vegetale, peperoncino (facoltativo)",
  "passi": [
   "Scola i ceci dal liquido di conservazione e sciacquali sotto acqua fredda per eliminare il sapore di scatola. Tieni da parte.",
   "Prepara un trito fine di carota, sedano e un quarto di cipolla. Metti a scaldare 4 cucchiai di olio in una pentola dal fondo spesso con 1 spicchio d'aglio schiacciato e un rametto di rosmarino.",
   "Aggiungi i filetti di acciuga e mescola 1-2 minuti a fuoco dolce finche' si sciolgono nell'olio: non si sentira' il pesce, ma il sapore sara' molto piu' profondo (per la bimba puoi anche ometterli).",
   "Unisci il trito di verdure e fai appassire per 6-7 minuti a fuoco medio-basso, mescolando, senza farlo bruciare. Aggiungi la passata e cuoci ancora 3 minuti.",
   "Versa i ceci e un litro di acqua calda con mezzo cucchiaino di dado. Cuoci a leggero bollore per 10 minuti con il coperchio socchiuso.",
   "Con il frullatore a immersione, frulla brevemente circa un terzo dei ceci direttamente in pentola: si forma una crema che lega la zuppa. Resta cosi' una parte di ceci interi.",
   "Porta a bollore e versa la pasta direttamente nella pentola. Cuoci per il tempo indicato sulla confezione, mescolando spesso perche' la pasta rilascia amido e tende ad attaccarsi. Aggiungi acqua calda se si asciuga troppo.",
   "Spegni, togli rosmarino e aglio, e lascia riposare 5 minuti: la pasta e ceci deve risultare densa e cremosa, non brodosa. Servi con un filo d'olio a crudo e una macinata di pepe."
  ],
  "nota": "Si addensa raffreddandosi: il giorno dopo e' ancora piu' buona, basta allungarla con un po' d'acqua calda. Per la bimba lascia la porzione senza pepe e peperoncino.",
  "varianti": "Economica: ceci secchi ammollati 12 ore e lessati (costo ridotto di meta'). Per bimbi: frulla tutto e servi come crema con pasta piccola tipo stelline.",
  "fonte": {
   "nome": "GialloZafferano (blog Valeria Ciccotti)",
   "url": "https://blog.giallozafferano.it/valeriaciccotti/pasta-e-ceci-alla-romana/"
  },
  "foto": {
   "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Pasta_e_ceci_%2849671162847%29.jpg/960px-Pasta_e_ceci_%2849671162847%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "pagina": "https://commons.wikimedia.org/wiki/File:Pasta_e_ceci_(49671162847).jpg",
   "autore": "spurekar",
   "lic": "CC BY 2.0"
  }
 },
 "risotto-salsiccia": {
  "nome": "Risotto con salsiccia e radicchio",
  "emoji": "🍚",
  "tempo": 50,
  "costo": 2,
  "prot": [
   "suino",
   "formaggi"
  ],
  "macro": {
   "p": "salsiccia e parmigiano",
   "c": "riso",
   "v": "radicchio"
  },
  "ingr": [
   [
    "Riso Carnaroli o Arborio",
    250,
    "g",
    "d"
   ],
   [
    "Salsiccia fresca di suino",
    180,
    "g",
    "c"
   ],
   [
    "Radicchio rosso",
    200,
    "g",
    "v"
   ],
   [
    "Vino bianco secco",
    50,
    "ml",
    "d"
   ],
   [
    "Parmigiano",
    50,
    "g",
    "l"
   ]
  ],
  "dispensa": "Olio extravergine, cipolla, dado vegetale (per il brodo), sale, pepe",
  "passi": [
   "Prepara circa 800 ml di brodo vegetale sciogliendo il dado in acqua e tienilo caldo sul fuoco basso: versato bollente non ferma la cottura del riso.",
   "Lava il radicchio e taglialo a striscioline, eliminando la parte bianca piu' dura del torsolo. Togli il budello alla salsiccia e sgranala con le mani. Trita fine mezza cipolla.",
   "In una padella ampia fai appassire la cipolla con 1 cucchiaio d'olio a fuoco dolce per 3 minuti.",
   "Aggiungi la salsiccia e cuocila a fuoco medio-alto per circa 7 minuti, mescolando spesso e schiacciandola con la forchetta, finche' e' ben dorata.",
   "Unisci il radicchio e cuoci altri 3 minuti: deve appassire e perdere gran parte dell'amaro. Regola di sale e trasferisci tutto in una ciotola.",
   "Nella stessa padella (o in un tegame largo) tosta il riso a secco per 2 minuti, mescolando: i chicchi devono diventare caldi e traslucidi ai bordi. Sfuma con il vino a fuoco medio-alto e lascia evaporare.",
   "Aggiungi il brodo un mestolo alla volta, mescolando spesso e attendendo che si assorba prima del successivo. Cuoci per 15-17 minuti, secondo la confezione.",
   "Due minuti prima della fine assaggia: il riso deve essere al dente. Unisci allora salsiccia e radicchio e mescola bene.",
   "Spegni il fuoco, manteca con il parmigiano e un filo d'olio crudo, copri 2 minuti e servi all'onda, con una macinata di pepe."
  ],
  "nota": "Il radicchio ben appassito e' meno amaro: per la bimba aggiungine un po' meno e lascia piu' formaggio. Usa salsiccia non piccante.",
  "varianti": "Economica: aggiungi qualche cimetta di broccolo a pezzetti e riduci la salsiccia. Per bimbi: sostituisci il radicchio con zucca a cubetti, piu' dolce.",
  "fonte": {
   "nome": "GialloZafferano - Risotto radicchio e salsiccia",
   "url": "https://ricette.giallozafferano.it/Risotto-radicchio-e-salsiccia.html"
  }
 },
 "cotolette-tacchino": {
  "nome": "Cotolette di tacchino al forno con patate e finocchi",
  "emoji": "🍗",
  "tempo": 75,
  "costo": 2,
  "prot": [
   "bianca",
   "uova",
   "formaggi"
  ],
  "macro": {
   "p": "petto di tacchino, uova",
   "c": "patate al forno, pangrattato",
   "v": "finocchi e insalata"
  },
  "ingr": [
   [
    "Fesa di tacchino a fette",
    450,
    "g",
    "c"
   ],
   [
    "Uova",
    2,
    "pz",
    "l"
   ],
   [
    "Pangrattato",
    150,
    "g",
    "d"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Patate",
    700,
    "g",
    "v"
   ],
   [
    "Rosmarino",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Finocchi",
    300,
    "g",
    "v"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ],
   [
    "Insalata a foglie",
    100,
    "g",
    "v"
   ]
  ],
  "dispensa": "Olio extravergine, aglio, sale, pepe, peperoncino (facoltativo, solo per gli adulti)",
  "passi": [
   "Accendi il forno a 200 gradi ventilato. Pela le patate, tagliale a tocchetti di 2-3 cm, sciacquale e asciugale bene. Condiscile in una teglia con 3 cucchiai d'olio, sale e rosmarino tritato, e infornale sul ripiano basso per 45-50 minuti, mescolando a meta'.",
   "Prepara il contorno: elimina i gambi e le parti dure dei finocchi, affettali molto sottili e condiscili con il succo di mezzo limone, un filo d'olio, sale e pepe. Copri e metti in frigo, cosi' si insaporiscono e diventano piu' teneri.",
   "Prepara la panure tostata: scalda in una padella 4 cucchiai d'olio con uno spicchio d'aglio schiacciato (e un po' di peperoncino per gli adulti), unisci il pangrattato, alza la fiamma e tostalo 2-3 minuti mescolando di continuo, finche' e' dorato. Elimina l'aglio e aggiungi il prezzemolo tritato. Trasferiscilo in un piatto largo e lascialo intiepidire.",
   "Se le fette di tacchino sono spesse, appiattiscile con il batticarne fra due fogli di carta forno, fino a 5-6 mm, cosi' cuociono in modo uniforme.",
   "Sbatti le uova con sale e pepe. Passa ogni fetta nell'uovo e poi nel pangrattato tostato, premendo con il palmo perche' aderisca bene.",
   "Adagia le cotolette su una teglia rivestita di carta forno e spruzzale con un filo d'olio.",
   "Quando le patate hanno ancora 20 minuti di cottura, inforna le cotolette sul ripiano alto per 15-18 minuti, girandole a meta': sono pronte quando la panatura e' dorata e croccante e la carne non e' piu' rosata.",
   "Lascia riposare le cotolette 2 minuti, poi mescola l'insalata ai finocchi marinati.",
   "Servi le cotolette con le patate e l'insalata di finocchi."
  ],
  "nota": "Adattata alla stagione invernale: finocchi marinati al limone al posto dei pomodorini. La panure tostata si prepara in anticipo, ma le cotolette vanno impanate al momento. Per la bimba taglia le cotolette a strisce, come finger food.",
  "varianti": "Economica: fette di petto di pollo al posto del tacchino. Per adulti curiosi: aggiungi alla panure olive nere e capperi dissalati tritati.",
  "fonte": {
   "nome": "GialloZafferano - Cotolette di tacchino",
   "url": "https://ricette.giallozafferano.it/Cotolette-di-tacchino.html"
  }
 },
 "pollo-arrosto": {
  "nome": "Pollo arrosto alle erbe con patate e carote",
  "emoji": "🐔",
  "tempo": 105,
  "costo": 2,
  "prot": [
   "bianca"
  ],
  "macro": {
   "p": "pollo",
   "c": "patate",
   "v": "carote, erbe, limone"
  },
  "ingr": [
   [
    "Pollo intero (circa 1,4 kg)",
    1,
    "pz",
    "c"
   ],
   [
    "Patate",
    700,
    "g",
    "v"
   ],
   [
    "Carote",
    400,
    "g",
    "v"
   ],
   [
    "Rosmarino",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Salvia",
    8,
    "foglia",
    "v"
   ],
   [
    "Alloro",
    2,
    "foglia",
    "v"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ]
  ],
  "dispensa": "Olio extravergine, aglio, sale grosso (14 g), pepe, origano",
  "passi": [
   "Tira fuori il pollo dal frigo 30 minuti prima, togli le interiora dalla cavita', sciacqualo e asciugalo molto bene, anche dentro: la pelle asciutta diventa croccante.",
   "Accendi il forno statico a 180 gradi. Lega il pollo con lo spago da cucina, passandolo attorno alle cosce e dietro al petto, cosi' mantiene la forma.",
   "Frulla 14 g di sale grosso (circa 10 g per kg di pollo) con 2 spicchi d'aglio, le foglie di salvia e alloro, il rosmarino e un po' di origano, fino a ottenere un composto aromatico sabbioso.",
   "Metti il pollo in una teglia, ungilo con olio su tutta la superficie e massaggialo con il composto di erbe e sale, anche all'interno. Aggiungi mezzo limone nella pancia.",
   "Pela patate e carote, tagliale a pezzi di 3-4 cm e condiscile in una seconda teglia con olio, sale, pepe e rosmarino: cuoceranno separate, cosi' non rilasciano acqua e restano dorate.",
   "Inforna il pollo a 180 gradi per circa 1 ora e 20 minuti (calcola un'ora per kg, piu' un po' perche' e' piu' di 1 kg). Ogni tanto bagnalo con il fondo di cottura.",
   "A meta' cottura gira il pollo sull'altro lato per dorarlo in modo uniforme, poi rimettilo con il petto in alto per gli ultimi 20 minuti. Inforna le verdure circa 50 minuti prima della fine, mescolandole a meta'.",
   "Controlla la cottura con un termometro nella parte centrale della coscia: deve segnare 72 gradi. In assenza di termometro, il succo che esce pungendo la coscia deve essere limpido.",
   "Sforna e lascia riposare il pollo 10 minuti coperto con alluminio. Trincialo e servilo con le verdure e il fondo di cottura filtrato."
  ],
  "nota": "Le erbe si possono preparare e spalmare la sera prima, lasciando il pollo scoperto in frigo: la pelle verra' ancora piu' croccante. Gli avanzi sono ottimi freddi o sfilacciati in insalata per l'indomani.",
  "varianti": "Economica: 4-5 sovracosce di pollo con lo stesso condimento, cottura circa 50 minuti a 180 gradi. Per bimbi: dosa meno aglio e salvia nel composto.",
  "fonte": {
   "nome": "GialloZafferano - Pollo arrosto",
   "url": "https://ricette.giallozafferano.it/Pollo-arrosto.html"
  },
  "foto": {
   "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Max%27s_Roasted_Chicken_-_Evan_Swigart.jpg/960px-Max%27s_Roasted_Chicken_-_Evan_Swigart.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "pagina": "https://commons.wikimedia.org/wiki/File:Max%27s_Roasted_Chicken_-_Evan_Swigart.jpg",
   "autore": "Evan Swigart from Chicago, USA",
   "lic": "CC BY 2.0"
  }
 },
 "spaghetti-vongole": {
  "nome": "Spaghetti alle vongole",
  "emoji": "🍤",
  "tempo": 60,
  "costo": 3,
  "prot": [
   "mare"
  ],
  "macro": {
   "p": "vongole",
   "c": "spaghetti",
   "v": "finocchi e insalata"
  },
  "ingr": [
   [
    "Spaghetti",
    250,
    "g",
    "d"
   ],
   [
    "Vongole veraci",
    800,
    "g",
    "c"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Insalata a foglie",
    150,
    "g",
    "v"
   ],
   [
    "Finocchi",
    1,
    "pz",
    "v"
   ],
   [
    "Vino bianco secco",
    80,
    "ml",
    "d"
   ]
  ],
  "dispensa": "Olio extravergine, aglio, sale grosso, pepe, peperoncino (facoltativo, non per la bimba), limone o aceto per l'insalata",
  "passi": [
   "Controlla le vongole: scarta quelle con il guscio rotto o che restano aperte. Mettile a spurgare in una ciotola con acqua fredda e sale grosso (circa 30 g per litro), al buio, per almeno 2 ore (meglio 3, preparale prima del lavoro): la sabbia esce solo con tempo.",
   "Scolale con le mani senza versare il fondo (la sabbia resta sotto), sciacquale ancora sotto l'acqua e strofinale fra loro. Trita il prezzemolo finemente.",
   "In una padella larga con coperchio scalda 4 cucchiai d'olio con 1 spicchio d'aglio schiacciato (e un po' di peperoncino per gli adulti) a fiamma media, fino a farlo appena imbiondire.",
   "Versa le vongole nel tegame caldo, copri e cuoci a fiamma alta, scuotendo di tanto in tanto, per 3-4 minuti finche' si aprono tutte. Se vuoi, sfuma con 80 ml di vino bianco appena le vongole sono nel tegame e lascialo evaporare. Elimina quelle rimaste chiuse.",
   "Spegni il fuoco, togli l'aglio e filtra il liquido con un colino a maglie fitte, per trattenere ogni granello di sabbia. Rimetti il liquido nel tegame. Sguscia meta' delle vongole e lascia le altre intere per la presentazione.",
   "Porta a bollore abbondante acqua con pochissimo sale, perche' le vongole sono gia' sapide. Cuoci gli spaghetti per meta' del tempo indicato sulla confezione e tieni da parte un po' d'acqua di cottura.",
   "Scola la pasta nel tegame con il liquido delle vongole. Aggiungi un mestolo di acqua di cottura e finisci di cuocere a fiamma viva per 3-4 minuti, mescolando, finche' gli spaghetti sono al dente e il sugo e' cremoso.",
   "Fuori dal fuoco unisci tutte le vongole, il prezzemolo, un filo d'olio crudo e una macinata di pepe. Salta ancora per 20 secondi e servi subito, senza formaggio. Affetta il finocchio sottilissimo, uniscilo all'insalata e condisci a parte con olio, sale e limone."
  ],
  "nota": "Mettile a spurgare al mattino prima di uscire: la cena si prepara in 25 minuti. Per la bimba sguscia le vongole e controlla che non ci siano residui di guscio. Ricetta adattata alla stagione invernale.",
  "varianti": "Economica: vongole surgelate sgusciate o telline, e senza vino. Per bimbi: versione in bianco senza peperoncino e vino, con piu' prezzemolo e vongole sgusciate.",
  "fonte": {
   "nome": "GialloZafferano - Spaghetti alle vongole",
   "url": "https://ricette.giallozafferano.it/Spaghetti-alle-vongole.html"
  }
 },
 "orecchiette-broccoli": {
  "nome": "Orecchiette con broccoli e salsiccia",
  "emoji": "🥦",
  "tempo": 35,
  "costo": 1,
  "prot": [
   "suino"
  ],
  "macro": {
   "p": "salsiccia di maiale",
   "c": "orecchiette",
   "v": "broccoli"
  },
  "ingr": [
   [
    "Orecchiette",
    240,
    "g",
    "d"
   ],
   [
    "Broccoli",
    400,
    "g",
    "v"
   ],
   [
    "Salsiccia fresca",
    225,
    "g",
    "c"
   ],
   [
    "Vino bianco secco",
    30,
    "ml",
    "d"
   ],
   [
    "Timo",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Rosmarino",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe nero, aglio, peperoncino (facoltativo, solo per gli adulti)",
  "passi": [
   "Riempi d'acqua una pentola capiente, salala e portala a bollore. Intanto stacca le cime dei broccoli dal torsolo e dividile a meta' (in quattro se sono grosse): pezzi piccoli cuociono in fretta e si sfaldano nel condimento.",
   "Tuffa i broccoli nell'acqua bollente, copri e cuoci 6-7 minuti. Non buttare l'acqua: servira' per la pasta e per allungare il condimento.",
   "Mentre cuociono, trita finemente il timo e un rametto di rosmarino (circa un cucchiaino in tutto). Incidi la salsiccia con un coltello, sfila il budello con le dita e sgranala con una forchetta.",
   "In una padella ampia scalda 2 cucchiai d'olio con 1 spicchio d'aglio schiacciato a fuoco medio. Quando profuma, versa la salsiccia e dopo pochi secondi le erbe tritate. Rosola 4-5 minuti rompendo i pezzi, finche' la carne perde il colore rosa.",
   "Sfuma col vino bianco, alza un attimo la fiamma e lascia evaporare del tutto: in padella deve restare solo il grasso saporito della salsiccia.",
   "Con la schiumarola pesca i broccoli e aggiungili alla salsiccia a piccoli gruppi. Cuoci 3-4 minuti schiacciandone qualcuno con la forchetta, cosi' si crea una cremina. Togli l'aglio e aggiungi un giro di pepe.",
   "Riporta a bollore la stessa acqua e cuoci le orecchiette per il tempo scritto sulla confezione (di solito 12-14 minuti): assaggia un minuto prima, devono essere al dente.",
   "Scola le orecchiette direttamente nella padella con la schiumarola, tenendo con te un mestolo d'acqua di cottura. Salta a fuoco vivo 1-2 minuti aggiungendo acqua a cucchiai finche' il condimento e' cremoso e avvolge la pasta. Servi subito."
  ],
  "nota": "Per la bimba schiaccia bene i broccoli nel condimento, quasi non si vedono. Il condimento si prepara anche in anticipo e si conserva un giorno in frigo; la pasta va aggiunta solo al momento.",
  "varianti": "Economica: sostituisci parte della salsiccia con pancetta a cubetti. Per i bimbi: salsiccia dolce, niente peperoncino e una spolverata di Parmigiano a fine cottura.",
  "fonte": {
   "nome": "GialloZafferano - Orecchiette broccoli e salsiccia",
   "url": "https://ricette.giallozafferano.it/Orecchiette-broccoli-e-salsiccia.html"
  }
 },
 "pollo-yogurt": {
  "nome": "Pollo allo yogurt speziato con riso basmati e cavolfiore",
  "emoji": "🍗",
  "tempo": 45,
  "costo": 2,
  "prot": [
   "bianca"
  ],
  "macro": {
   "p": "cosce di pollo e yogurt",
   "c": "riso basmati",
   "v": "cavolfiore e carote"
  },
  "ingr": [
   [
    "Cosce di pollo disossate",
    500,
    "g",
    "c"
   ],
   [
    "Yogurt bianco naturale",
    220,
    "g",
    "l"
   ],
   [
    "Latte",
    40,
    "ml",
    "l"
   ],
   [
    "Riso basmati",
    200,
    "g",
    "d"
   ],
   [
    "Cavolfiore",
    300,
    "g",
    "v"
   ],
   [
    "Carote",
    200,
    "g",
    "v"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ],
   [
    "Curry dolce in polvere",
    6,
    "g",
    "d"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio, cipolla, origano",
  "passi": [
   "Taglia le cosce disossate a bocconi di 3-4 cm, eliminando le parti grasse in eccesso. In una ciotola mescola 150 g di yogurt con il latte, 1 cucchiaio d'olio, 1 spicchio d'aglio spremuto, un cucchiaino di origano, il curry, sale e pepe fino a una crema liscia.",
   "Immergi il pollo nella marinata, girandolo bene, copri e lascia insaporire in frigo mentre prepari il resto. Per un risultato piu' morbido lasciarlo 30 minuti o piu': se puoi, avvia la marinata al mattino.",
   "Pela le carote e tagliale a rondelle sottili (3 mm). Dividi il cavolfiore in cimette piccole, di circa 2 cm, cosi' cuociono in fretta. Trita mezza cipolla.",
   "Sciacqua il riso basmati finche' l'acqua e' quasi limpida. Mettilo in una pentola con 1 cucchiaio d'olio, tostalo 1 minuto, versa 360 ml d'acqua calda e un pizzico di sale. Copri, cuoci a fuoco minimo 10 minuti, spegni e lascia riposare chiuso 8 minuti.",
   "In una padella larga fai appassire la cipolla con 2 cucchiai d'olio per 3 minuti, aggiungi le carote e cuoci 4 minuti. Unisci il cavolfiore con un pizzico di sale e 4 cucchiai d'acqua, copri e cuoci 8-10 minuti a fuoco medio, poi scopri e fai asciugare 2 minuti: devono restare compatti ma teneri. Tienili in caldo.",
   "Prepara la salsa fresca: in una ciotolina mescola 70 g di yogurt con il succo di mezzo limone, un po' di scorza grattugiata, un filo d'olio e un pizzico di sale.",
   "Scalda 1 cucchiaio d'olio in una padella capiente a fuoco medio-vivace. Metti il pollo con parte della marinata e cuoci 12-14 minuti, girando di tanto in tanto, finche' i bocconi sono dorati e la salsa si e' ristretta in una crema.",
   "Verifica la cottura tagliando un pezzo grosso: dentro deve essere bianco, senza parti rosate, con succo trasparente. Sgrana il riso con la forchetta e servi con pollo, verdure e la salsa al limone."
  ],
  "nota": "Per la bimba tieni il curry davvero dolce o ometti del tutto: lo yogurt rende il pollo molto tenero. Il pollo non va congelato dopo la cottura. Ricetta adattata alla stagione invernale.",
  "varianti": "Economica: usa sovracosce con osso (aggiungi 10 minuti di cottura coperto). Per i bimbi: niente curry, solo origano e un cucchiaino di miele nella marinata.",
  "fonte": {
   "nome": "GialloZafferano - Cosce di pollo allo yogurt",
   "url": "https://ricette.giallozafferano.it/Cosce-di-pollo-allo-yogurt.html"
  }
 },
 "torta-salata": {
  "nome": "Torta salata di spinaci e ricotta",
  "emoji": "🥧",
  "tempo": 45,
  "costo": 1,
  "prot": [
   "formaggi",
   "uova"
  ],
  "macro": {
   "p": "ricotta, uova e Parmigiano",
   "c": "pasta sfoglia e pane del contorno",
   "v": "spinaci e insalata"
  },
  "ingr": [
   [
    "Pasta sfoglia rotonda",
    1,
    "pz",
    "l"
   ],
   [
    "Spinaci surgelati",
    400,
    "g",
    "s"
   ],
   [
    "Ricotta",
    250,
    "g",
    "l"
   ],
   [
    "Parmigiano",
    30,
    "g",
    "l"
   ],
   [
    "Uova",
    1,
    "pz",
    "l"
   ],
   [
    "Insalata a foglie",
    150,
    "g",
    "v"
   ],
   [
    "Pane",
    100,
    "g",
    "d"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, noce moscata, erba cipollina o timo se disponibili",
  "passi": [
   "Accendi il forno ventilato a 190 C. Tira fuori la sfoglia dal frigo cosi' si ammorbidisce.",
   "Metti gli spinaci ancora surgelati in una padella con 3 cucchiai d'acqua, copri e cuoci a fuoco medio-basso 8 minuti. Scopri e asciuga il liquido per 2-3 minuti mescolando.",
   "Versali in un colino, lasciali intiepidire 5 minuti e strizzali con forza premendo con un cucchiaio (o dentro un canovaccio). E' il segreto di un ripieno compatto e non acquoso.",
   "Scola la ricotta in un colino per qualche minuto. Nel frullatore metti gli spinaci, 1 cucchiaio d'olio, la ricotta, il Parmigiano, il tuorlo dell'uovo, sale, pepe e una grattata di noce moscata. Frulla a intermittenza fino a una crema liscia, verde e omogenea.",
   "Fodera con carta forno uno stampo da 24 cm e adagia la sfoglia lasciando sporgere il bordo. Bucherella il fondo con una forchetta.",
   "Versa la crema e livellala. Ripiega il bordo verso il centro, in modo rustico. Sbatti l'albume avanzato con un cucchiaio d'olio e spennella i bordi per doratura e croccantezza.",
   "Inforna nel ripiano medio per 28-30 minuti. La torta e' pronta quando il bordo e' dorato e il centro e' sodo: se muovi lo stampo non ondeggia.",
   "Lasciala raffreddare 10 minuti prima di tagliare, cosi' il ripieno si assesta. Servi con insalata condita e pane."
  ],
  "nota": "Il ripieno puo' essere frullato la sera prima. La bimba puo' ripiegare i bordi e aiutarti a spennellare. Si conserva 2-3 giorni in frigo.",
  "varianti": "Economica: usa una pasta matta (farina, olio e acqua) al posto della sfoglia. Per i bimbi: aggiungi 80 g di prosciutto cotto a dadini al ripieno, dopo aver frullato.",
  "fonte": {
   "nome": "GialloZafferano - Torta salata ricotta e spinaci",
   "url": "https://ricette.giallozafferano.it/Torta-salata-ricotta-e-spinaci.html"
  },
  "foto": {
   "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Torta_salata_asparagi_e_gamberetti.jpeg/960px-Torta_salata_asparagi_e_gamberetti.jpeg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "pagina": "https://commons.wikimedia.org/wiki/File:Torta_salata_asparagi_e_gamberetti.jpeg",
   "autore": "ilaria from florence, italy",
   "lic": "CC BY 2.0"
  }
 },
 "salmone-erbe": {
  "nome": "Salmone in crosta di erbe con riso pilaf e broccoli",
  "emoji": "🐟",
  "tempo": 40,
  "costo": 3,
  "prot": [
   "pesce"
  ],
  "macro": {
   "p": "salmone",
   "c": "riso pilaf e pangrattato",
   "v": "broccoli"
  },
  "ingr": [
   [
    "Filetto di salmone",
    400,
    "g",
    "c"
   ],
   [
    "Pangrattato",
    40,
    "g",
    "d"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Rosmarino",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Parmigiano",
    20,
    "g",
    "l"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ],
   [
    "Riso basmati",
    200,
    "g",
    "d"
   ],
   [
    "Broccoli",
    400,
    "g",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio, cipolla, dado vegetale",
  "passi": [
   "Accendi il forno ventilato a 190 C. Passa il dito sul filetto di salmone: se senti spine, toglile con una pinzetta. Taglialo in 3 tranci regolari e asciugali con carta da cucina.",
   "Prepara la crosta: trita finemente il prezzemolo (le foglie di meta' mazzetto) e gli aghi di un rametto di rosmarino. Mescola con il pangrattato, il Parmigiano, la scorza grattugiata di mezzo limone, un pizzico di sale e 3 cucchiai d'olio fino ad avere una sabbia umida.",
   "Disponi i tranci su una teglia con carta forno, con la pelle verso il basso. Condiscili con un pizzico di sale e un filo di succo di limone, poi premi la crosta sopra ogni trancio con le mani, formando uno strato di circa 5 mm.",
   "Inforna per 12-15 minuti. Il salmone e' pronto quando la crosta e' dorata e, premendo il pesce col dorso di un cucchiaio, si sfalda in grossi petali ma al centro resta appena rosato e lucido. Se vuoi la crosta piu' croccante, passa 2 minuti sotto il grill.",
   "Per il pilaf: trita mezza cipolla e falla appassire con 1 cucchiaio d'olio per 3 minuti. Aggiungi il riso basmati sciacquato e tostalo 2 minuti mescolando, finche' i chicchi diventano traslucidi.",
   "Versa 360 ml di brodo caldo (dado vegetale sciolto in acqua), porta a bollore, copri e cuoci a fuoco minimo per 10 minuti. Spegni e lascia riposare coperto 8 minuti, poi sgrana con la forchetta.",
   "Nel frattempo cuoci le cimette di broccoli in acqua salata per 6-7 minuti. Scolale e saltale 2 minuti in padella con 1 cucchiaio d'olio e 1 spicchio d'aglio. Devono restare verde brillante.",
   "Impiatta il salmone con il riso e i broccoli, completando con uno spicchio di limone."
  ],
  "nota": "Prima di servire alla bimba controlla che nel pesce non siano rimaste spine. La crosta croccante di solito convince anche chi non ama il pesce.",
  "varianti": "Economica: usa salmone surgelato in tranci, ottimo se scongelato in frigo la notte prima. Per i bimbi: sostituisci il rosmarino con piu' prezzemolo e limita il limone.",
  "fonte": {
   "nome": "GialloZafferano (blog Allacciate il grembiule)",
   "url": "https://blog.giallozafferano.it/allacciateilgrembiule/salmone-impanato-alle-erbe/"
  }
 },
 "piadine-casa": {
  "nome": "Piadine romagnole fatte in casa con stracchino, prosciutto e rucola",
  "emoji": "🫓",
  "tempo": 45,
  "costo": 2,
  "prot": [
   "salumi",
   "formaggi"
  ],
  "macro": {
   "p": "prosciutto cotto e stracchino",
   "c": "piadina",
   "v": "rucola e radicchio"
  },
  "ingr": [
   [
    "Farina",
    500,
    "g",
    "d"
   ],
   [
    "Strutto",
    60,
    "g",
    "l"
   ],
   [
    "Stracchino",
    200,
    "g",
    "l"
   ],
   [
    "Prosciutto cotto",
    150,
    "g",
    "c"
   ],
   [
    "Rucola",
    80,
    "g",
    "v"
   ],
   [
    "Radicchio",
    100,
    "g",
    "v"
   ]
  ],
  "dispensa": "sale fino, bicarbonato (1 pizzico), olio extravergine, acqua tiepida",
  "passi": [
   "In una ciotola versa 500 g di farina, 10 g di sale fino, un pizzico di bicarbonato e lo strutto a pezzetti a temperatura ambiente.",
   "Aggiungi 220 g d'acqua tiepida a poco a poco, impastando con la mano nella ciotola finche' la farina ha assorbito tutto il liquido.",
   "Rovescia sul piano e lavora 5-6 minuti: l'impasto deve essere liscio, omogeneo e morbido. Coprilo con la ciotola rovesciata e lascialo riposare 25 minuti: senza riposo la pasta si ritira mentre la stendi.",
   "Intanto lava la rucola e taglia il radicchio a striscioline sottili, condito con un filo d'olio e un pizzico di sale. Tieni a portata stracchino e prosciutto.",
   "Dividi l'impasto in 6 pezzi uguali (circa 130 g) e forma delle palline ruotandole sul piano. Coprile e lasciale riposare ancora 5 minuti.",
   "Scalda bene una o due padelle antiaderenti a fuoco medio-alto, senza olio. Schiaccia una pallina con le mani su un piano infarinato e stendila con il mattarello in un disco di 22-24 cm e 2-3 mm di spessore, ruotandolo per tenerlo tondo.",
   "Appoggia la piadina nella padella ben calda e stendila con la mano. Cuoci circa 2 minuti, poi girala con una spatola e cuoci l'altro lato 1-2 minuti: deve avere macchie dorate e bolle, senza bruciare. Se la fiamma e' troppo alta l'interno resta crudo. Impila le piadine man mano e coprile con un canovaccio.",
   "Farcisci ancora calde: stracchino spalmato sulla meta', poi prosciutto, rucola e radicchio. Chiudi a mezzaluna e servi."
  ],
  "nota": "Con due padelle si cuociono due piadine alla volta. La bimba puo' formare le palline e scegliere il suo ripieno; le piadine avanzate si congelano gia' cotte. Ricetta adattata alla stagione invernale. Se il radicchio e' troppo amaro per la bimba, sostituiscilo con carote grattugiate.",
  "varianti": "Senza strutto: 50 ml d'olio extravergine e un goccio di latte tiepido in piu'. Per i bimbi: farcitura di sola mozzarella e prosciutto cotto, con la rucola a parte.",
  "fonte": {
   "nome": "GialloZafferano - Piadina romagnola fatta in casa",
   "url": "https://ricette.giallozafferano.it/Piadina-romagnola.html"
  },
  "foto": {
   "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Piadina.jpg/960px-Piadina.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "pagina": "https://commons.wikimedia.org/wiki/File:Piadina.jpg",
   "autore": "Kobako",
   "lic": "CC BY-SA 2.5"
  }
 },
 "risotto-pescatora": {
  "nome": "Risotto ai frutti di mare",
  "emoji": "🦐",
  "tempo": 75,
  "costo": 3,
  "prot": [
   "mare"
  ],
  "macro": {
   "p": "frutti di mare",
   "c": "riso Carnaroli",
   "v": "finocchi, carota e sedano"
  },
  "ingr": [
   [
    "Riso Carnaroli o Arborio",
    240,
    "g",
    "d"
   ],
   [
    "Frutti di mare misti surgelati",
    500,
    "g",
    "s"
   ],
   [
    "Finocchi",
    200,
    "g",
    "v"
   ],
   [
    "Carote",
    50,
    "g",
    "v"
   ],
   [
    "Sedano",
    1,
    "costa",
    "v"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Vino bianco secco",
    70,
    "ml",
    "d"
   ],
   [
    "Burro",
    50,
    "g",
    "l"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe nero, aglio, cipolla, dado vegetale, peperoncino (facoltativo)",
  "passi": [
   "Scongela i frutti di mare in frigo la notte prima (o 1 ora in acqua fredda). Scolali e asciugali con carta assorbente: l'acqua in eccesso renderebbe il risotto slavato. Prepara 900 ml di brodo vegetale con il dado e tienilo caldo.",
   "Trita finemente mezza cipolla, la carota, il sedano e un ciuffo di prezzemolo. Pulisci i finocchi, eliminando il torsolo, e tagliali a cubetti di 1 cm.",
   "In un tegame largo scalda 3 cucchiai d'olio e metti il trito con 1 spicchio d'aglio intero. Cuoci 8-10 minuti a fiamma bassa mescolando, finche' le verdure sono morbide e profumate. Togli l'aglio.",
   "Alza la fiamma al massimo, unisci i frutti di mare e salta 2 minuti. Sfuma con 30 ml di vino e lascia evaporare, poi sposta tutto in una ciotola coperta, tenendo da parte anche il liquido che si e' formato.",
   "Nello stesso tegame versa il riso e tostalo 1-2 minuti a fuoco vivo mescolando di continuo: i chicchi devono diventare caldi e traslucidi. Sfuma con 40 ml di vino e attendi che evapori.",
   "Aggiungi i finocchi e comincia la cottura a mestoli di brodo caldo, mescolando di tanto in tanto e aggiungendo il liquido filtrato dei frutti di mare. Il risotto cuoce circa 16-18 minuti: attendi che un mestolo sia assorbito prima di aggiungere il successivo.",
   "A 2 minuti dalla fine rimetti nel risotto i frutti di mare con il loro liquido: cuocendo cosi' poco restano teneri e non gommosi.",
   "Spegni il fuoco, aggiungi 50 g di burro freddissimo a cubetti, il prezzemolo tritato e una macinata di pepe. Manteca con energia 1 minuto.",
   "Copri e lascia riposare 2 minuti: il risotto deve essere cremoso e all'onda. Servi subito, senza formaggio."
  ],
  "nota": "Il burro freddo e' il trucco della cremosita'. Per la bimba taglia a pezzetti i molluschi piu' grandi. Ricetta adattata alla stagione invernale.",
  "varianti": "Economica: mix di frutti di mare surgelati in offerta e 150 g di calamari a rondelle. Per i bimbi: abbonda con i finocchi e riduci i molluschi dal piatto.",
  "fonte": {
   "nome": "GialloZafferano - Risotto ai frutti di mare",
   "url": "https://ricette.giallozafferano.it/Risotto-ai-frutti-di-mare.html"
  }
 },
 "calzoni": {
  "nome": "Calzoni al forno ripieni di prosciutto cotto, mozzarella e ricotta con insalata",
  "emoji": "🥟",
  "tempo": 130,
  "costo": 2,
  "prot": [
   "salumi",
   "formaggi"
  ],
  "macro": {
   "p": "prosciutto cotto, mozzarella e ricotta",
   "c": "impasto da pizza",
   "v": "insalata, carote e finocchi"
  },
  "ingr": [
   [
    "Farina",
    500,
    "g",
    "d"
   ],
   [
    "Lievito di birra fresco",
    25,
    "g",
    "d"
   ],
   [
    "Prosciutto cotto",
    150,
    "g",
    "c"
   ],
   [
    "Mozzarella",
    250,
    "g",
    "l"
   ],
   [
    "Ricotta",
    150,
    "g",
    "l"
   ],
   [
    "Passata di pomodoro",
    150,
    "ml",
    "d"
   ],
   [
    "Insalata a foglie",
    150,
    "g",
    "v"
   ],
   [
    "Finocchi",
    1,
    "pz",
    "v"
   ],
   [
    "Carote",
    100,
    "g",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale fino, pepe, zucchero, origano",
  "passi": [
   "Sciogli 25 g di lievito fresco in 300 ml d'acqua tiepida con 1 cucchiaino di zucchero. In una ciotola metti 500 g di farina, aggiungi l'acqua con il lievito, 10 g di sale e 2 cucchiai d'olio.",
   "Impasta 8-10 minuti sul piano infarinato finche' e' liscio, elastico e non si attacca alle mani.",
   "Forma una palla, mettila in una ciotola unta e coprila. Lascia lievitare in un posto tiepido e asciutto (forno spento con luce accesa) per circa 2 ore, finche' raddoppia.",
   "Prepara il ripieno: taglia la mozzarella a cubetti e lasciala scolare in un colino almeno 30 minuti, altrimenti inumidisce l'impasto. Condisci la passata con 1 cucchiaio d'olio, sale e origano. Taglia il prosciutto a pezzetti e lavora la ricotta con un pizzico di sale e pepe.",
   "Accendi il forno ventilato a 220 C. Sgonfia l'impasto sul piano infarinato, dividilo in 4 pezzi e stendi ciascuno in un disco di circa 22 cm e 3 mm di spessore.",
   "Su meta' di ogni disco spalma un cucchiaio di passata, lasciando 2 cm di bordo libero, e distribuisci mozzarella, ricotta e prosciutto. Non esagerare col ripieno o si aprira' in cottura.",
   "Ripiega il disco a mezzaluna, premi i bordi con i rebbi di una forchetta per sigillare bene, fai due piccoli tagli sopra per far uscire il vapore e spennella con olio.",
   "Adagia i calzoni su una teglia con carta forno e cuoci 18-20 minuti, finche' sono gonfi e dorati. Lasciali intiepidire 5 minuti: il ripieno e' bollente.",
   "Intanto affetta sottile il finocchio e condiscilo con l'insalata e le carote a julienne, olio, sale e un goccio di limone o aceto; servi l'insalata di fianco."
  ],
  "nota": "L'impasto si prepara la mattina e lievita lentamente in frigo. La bimba puo' farcire un calzone mini a sua scelta. Ricetta adattata alla stagione invernale.",
  "varianti": "Economica: impasto da pizza del panettiere e mozzarella per pizza. Per i bimbi: ripieno di ricotta e prosciutto senza pomodoro.",
  "fonte": {
   "nome": "GialloZafferano - Mini calzoni al forno",
   "url": "https://ricette.giallozafferano.it/Mini-calzoni-al-forno.html"
  },
  "foto": {
   "url": "https://upload.wikimedia.org/wikipedia/commons/8/8c/Pizza_Calzone.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "pagina": "https://commons.wikimedia.org/wiki/File:Pizza_Calzone.jpg",
   "autore": "user:Enslin",
   "lic": "CC BY-SA 3.0"
  }
 },
 "spezzatino-polenta": {
  "nome": "Spezzatino di manzo con piselli e polenta",
  "emoji": "🥘",
  "tempo": 135,
  "costo": 2,
  "prot": [
   "rossa"
  ],
  "macro": {
   "p": "manzo e Parmigiano",
   "c": "polenta",
   "v": "piselli, carote e sedano"
  },
  "ingr": [
   [
    "Spalla di manzo a cubetti",
    600,
    "g",
    "c"
   ],
   [
    "Piselli surgelati",
    300,
    "g",
    "s"
   ],
   [
    "Carote",
    80,
    "g",
    "v"
   ],
   [
    "Sedano",
    1,
    "costa",
    "v"
   ],
   [
    "Concentrato di pomodoro",
    15,
    "g",
    "d"
   ],
   [
    "Farina",
    20,
    "g",
    "d"
   ],
   [
    "Vino bianco secco",
    80,
    "ml",
    "d"
   ],
   [
    "Farina per polenta",
    220,
    "g",
    "d"
   ],
   [
    "Parmigiano",
    30,
    "g",
    "l"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe nero, cipolla, dado vegetale (per 400 ml di brodo)",
  "passi": [
   "Taglia la carne a cubetti di 2-3 cm. Mettila in un sacchetto o in una ciotola con 20 g di farina, mescola bene e trasferiscila in un colino: scuoti per eliminare la farina in eccesso, cosi' lo spezzatino non si impasta.",
   "Trita finemente mezza cipolla, la carota e il sedano. Prepara 400 ml di brodo con il dado e tienilo caldo.",
   "In una pentola dal fondo spesso scalda 3 cucchiai d'olio a fiamma vivace e rosola la carne circa 5 minuti, mescolando spesso, finche' e' ben colorita su ogni lato. Sala e pepa. Se la pentola e' piccola, rosola in due volte.",
   "Sfuma con il vino bianco e lascia evaporare del tutto, poi abbassa leggermente il fuoco e unisci il trito di verdure. Mescola e copri con il brodo caldo: deve arrivare quasi a coprire la carne.",
   "Aggiungi il concentrato di pomodoro e mescola. Copri e fai sobbollire a fuoco medio-basso circa 85 minuti, mescolando ogni tanto e aggiungendo brodo caldo (o acqua) se asciuga troppo.",
   "Dopo 85 minuti la carne deve cedere alla forchetta. Scopri, unisci i piselli e cuoci altri 8 minuti a fuoco medio per restringere il sugo, che deve diventare denso e lucido.",
   "A 20 minuti dalla fine porta a bollore 900 ml d'acqua salata e versa a pioggia la farina per polenta, mescolando con la frusta per evitare i grumi. Cuoci a fuoco basso mescolando spesso per il tempo scritto sulla confezione: e' pronta quando si stacca dalle pareti.",
   "Unisci alla polenta il Parmigiano e un filo d'olio. Servi in piatti fondi con lo spezzatino e il sugo sopra."
  ],
  "nota": "Lo spezzatino e' ancora migliore il giorno dopo e si conserva 2-3 giorni in frigo. Taglia la carne in pezzetti piccoli per la bimba.",
  "varianti": "Economica: usa muscolo o reale di manzo, che cuociono piu' a lungo ma costano meno. Per i bimbi: servi con purea di patate al posto della polenta.",
  "fonte": {
   "nome": "GialloZafferano - Spezzatino con piselli",
   "url": "https://ricette.giallozafferano.it/Spezzatino-con-piselli.html"
  },
  "foto": {
   "url": "https://upload.wikimedia.org/wikipedia/commons/9/9b/001_Spezzatino.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "pagina": "https://commons.wikimedia.org/wiki/File:001_Spezzatino.jpg",
   "autore": "franzconde",
   "lic": "CC BY 2.0"
  }
 },
 "minestrone": {
  "nome": "Minestrone di verdure con orzo e crostoni al formaggio",
  "emoji": "🍲",
  "tempo": 100,
  "costo": 1,
  "prot": [
   "legumi",
   "formaggi"
  ],
  "macro": {
   "p": "fagioli, piselli e formaggio dei crostoni",
   "c": "orzo, patate e pane",
   "v": "carote, verza, sedano e piselli"
  },
  "ingr": [
   [
    "Orzo perlato",
    100,
    "g",
    "d"
   ],
   [
    "Fagioli cannellini cotti",
    200,
    "g",
    "d"
   ],
   [
    "Patate",
    200,
    "g",
    "v"
   ],
   [
    "Carote",
    100,
    "g",
    "v"
   ],
   [
    "Cavolo verza",
    200,
    "g",
    "v"
   ],
   [
    "Sedano",
    1,
    "costa",
    "v"
   ],
   [
    "Porro",
    1,
    "pz",
    "v"
   ],
   [
    "Zucca",
    200,
    "g",
    "v"
   ],
   [
    "Passata di pomodoro",
    100,
    "ml",
    "d"
   ],
   [
    "Piselli surgelati",
    100,
    "g",
    "s"
   ],
   [
    "Rosmarino",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Pane",
    150,
    "g",
    "d"
   ],
   [
    "Mozzarella",
    125,
    "g",
    "l"
   ],
   [
    "Parmigiano",
    50,
    "g",
    "l"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe nero, cipolla, alloro (2 foglie)",
  "passi": [
   "Lava le verdure. Pela zucca, patate e carote e tagliale a cubetti di 1 cm. Elimina il torsolo della verza e tagliala a striscioline, affetta il porro finemente e trita il sedano e mezza cipolla. Sciacqua i fagioli cotti.",
   "Lega 1 rametto di rosmarino e 2 foglie d'alloro con lo spago, cosi' si tolgono facilmente.",
   "In una pentola capiente scalda 4 cucchiai d'olio e fai appassire a fuoco dolce porro, cipolla, sedano e carota per circa 10 minuti, mescolando spesso, finche' sono morbidi senza colorire.",
   "Unisci il mazzetto aromatico, poi zucca, patate e orzo perlato. Mescola 1 minuto e copri con 1,6 litri d'acqua. Porta a bollore, copri e cuoci 25-30 minuti a fuoco dolce.",
   "Aggiungi la verza e i fagioli, schiacciandone una parte con la forchetta per dare cremosita' al brodo. Cuoci altri 15 minuti.",
   "Unisci i piselli surgelati e la passata di pomodoro, regola la densita' con acqua calda, sala e pepa. Prosegui 8-10 minuti, finche' orzo e verdure sono teneri ma non sfatti. Se vuoi, aggiungi una crosta di Parmigiano a fine cottura.",
   "Accendi il grill del forno a 200 C. Taglia il pane a fette di 1 cm, condiscile con un filo d'olio, coprile con mozzarella a fettine e Parmigiano grattugiato.",
   "Gratina 5-6 minuti sotto il grill, controllando perche' si brucia in fretta, finche' il formaggio e' fuso e dorato.",
   "Togli il mazzetto aromatico, aggiusta di sale e aggiungi un filo d'olio a crudo. Servi caldo con i crostoni."
  ],
  "nota": "Per la bimba frulla o passa col passaverdure una parte del minestrone: con i crostoni croccanti piace subito. Si conserva 2-3 giorni in frigo e si congela senza orzo. Ricetta adattata alla stagione invernale.",
  "varianti": "Economica: usa le verdure invernali che hai in frigo e fagioli secchi ammollati. Per i bimbi: passa tutto il minestrone al passaverdure e servi con crostini di pane.",
  "fonte": {
   "nome": "GialloZafferano - Minestrone di verdure",
   "url": "https://ricette.giallozafferano.it/Minestrone-di-verdure.html"
  },
  "foto": {
   "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Minestrone_soup.jpg/960px-Minestrone_soup.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "pagina": "https://commons.wikimedia.org/wiki/File:Minestrone_soup.jpg",
   "autore": "Katrin Morenz from Aachen, Deutschland",
   "lic": "CC BY-SA 2.0"
  }
 },
 "rigatoni-ricotta": {
  "nome": "Rigatoni al pomodoro, broccoli e ricotta infornata",
  "emoji": "🍝",
  "tempo": 45,
  "costo": 1,
  "prot": [
   "formaggi"
  ],
  "macro": {
   "p": "Ricotta e mozzarella",
   "c": "Rigatoni",
   "v": "Broccoli e pomodoro"
  },
  "ingr": [
   [
    "Pasta corta",
    240,
    "g",
    "d"
   ],
   [
    "Passata di pomodoro",
    400,
    "ml",
    "d"
   ],
   [
    "Ricotta",
    200,
    "g",
    "l"
   ],
   [
    "Mozzarella",
    125,
    "g",
    "l"
   ],
   [
    "Parmigiano",
    40,
    "g",
    "l"
   ],
   [
    "Broccoli",
    300,
    "g",
    "v"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, cipolla, zucchero",
  "passi": [
   "Accendi il forno statico a 180 gradi e metti sul fuoco una pentola capiente con 3 litri d'acqua per la pasta.",
   "Dividi i broccoli in cimette piccole (2-3 cm) e sciacquale; pela e taglia a fettine anche i gambi piu' teneri. Trita mezza cipolla.",
   "Fai appassire la cipolla in 3 cucchiai d'olio a fuoco dolce per 4 minuti, senza farla colorire: se si scurisce il sugo diventa amaro.",
   "Versa la passata, mezzo cucchiaino di zucchero per smorzare l'acidita' e un pizzico di sale. Unisci le cimette di broccoli e cuoci con il coperchio socchiuso per circa 15 minuti, finche' sono tenere e il sugo e' denso ma ancora fluido.",
   "Sala l'acqua e lessa i rigatoni per 5-6 minuti soltanto: devono restare molto al dente, perche' finiranno di cuocere in forno. Scolali tenendo da parte un mestolino d'acqua di cottura.",
   "In una ciotola schiaccia la ricotta con la forchetta insieme a un pizzico di sale, pepe e due cucchiai di Parmigiano, fino a renderla cremosa. Taglia la mozzarella a dadini e lasciala sgocciolare in un colino.",
   "Condisci i rigatoni con il sugo ai broccoli e meta' della ricotta, aggiungi la mozzarella e, se serve, un goccio d'acqua di cottura. Versa tutto in una teglia unta, livella e distribuisci sopra il resto della ricotta a cucchiaiate e il Parmigiano rimasto.",
   "Inforna a 180 gradi per 12 minuti. Poi accendi il grill a 240 gradi per 4-5 minuti, controllando a vista, per ottenere una crosticina dorata senza bruciare la superficie.",
   "Lascia riposare 5 minuti fuori dal forno cosi' la pasta si compatta e si porziona senza sfaldarsi. Completa con prezzemolo tritato."
  ],
  "nota": "Per la bimba puoi frullare i broccoli nel sugo con il minipimer, cosi' li mangia senza accorgersene. Puoi preparare la teglia al mattino e infornarla la sera, aggiungendo 5 minuti. Ricetta adattata alla stagione invernale.",
  "varianti": "Economica: sostituisci la mozzarella con un po' di Parmigiano in piu'; per i bimbi: pasta piu' piccola, tipo mezze maniche, e sugo frullato.",
  "fonte": {
   "nome": "GialloZafferano - Pasta al forno con broccoli e pancetta (idea dei broccoli in forno; versione con ricotta e senza pancetta adattata)",
   "url": "https://ricette.giallozafferano.it/Pasta-al-forno-con-broccoli-e-pancetta.html"
  }
 },
 "tacchino-piselli": {
  "nome": "Tacchino in umido con piselli e patate",
  "emoji": "🦃",
  "tempo": 45,
  "costo": 2,
  "prot": [
   "bianca"
  ],
  "macro": {
   "p": "Tacchino",
   "c": "Patate",
   "v": "Piselli, carota e pomodoro"
  },
  "ingr": [
   [
    "Fusi o sovracosce di tacchino disossati",
    450,
    "g",
    "c"
   ],
   [
    "Patate",
    450,
    "g",
    "v"
   ],
   [
    "Piselli surgelati",
    200,
    "g",
    "s"
   ],
   [
    "Carote",
    1,
    "pz",
    "v"
   ],
   [
    "Passata di pomodoro",
    250,
    "ml",
    "d"
   ],
   [
    "Farina",
    30,
    "g",
    "d"
   ],
   [
    "Rosmarino",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, cipolla, dado vegetale",
  "passi": [
   "Metti sul fuoco 250 ml di acqua con un pezzetto di dado: servira' come brodo, e tenerlo caldo fa ripartire subito la cottura. Intanto taglia il tacchino a bocconcini di circa 1,5 centimetri, piu' piccoli della ricetta classica per rispettare i tempi di una cena feriale.",
   "Trita finemente mezza cipolla e la carota. Pela le patate e tagliale a cubetti di 1 centimetro: cosi' cuoceranno insieme al tacchino.",
   "Scalda 2 cucchiai d'olio in un tegame e fai dorare cipolla e carota a fuoco medio-alto per 4-5 minuti, mescolando spesso.",
   "Unisci il tacchino e rosolalo per 2-3 minuti, finche' perde il colore rosa. Cospargilo con la farina e lasciala tostare 2 minuti mescolando: il sugo verra' piu' vellutato.",
   "Versa la passata e il brodo caldo, aggiungi un rametto di rosmarino, sale e pepe. Copri e cuoci a fuoco dolce per 10 minuti.",
   "Aggiungi le patate, mescola, copri e prosegui per 10 minuti, mescolando una volta a meta'. Se si restringe troppo, allunga con un mestolino d'acqua calda.",
   "Unisci i piselli ancora surgelati e cuoci altri 8 minuti con il coperchio.",
   "E' pronto quando il tacchino e le patate si infilzano senza sforzo e il sugo e' denso e lucido. Togli il rosmarino e lascia riposare 3 minuti prima di servire."
  ],
  "nota": "Usa le cosce o i fusi: restano piu' morbidi del petto, adatti a una bimba di 7 anni. Il giorno dopo e' ancora piu' saporito: se hai tempo, cuoci 15 minuti in piu' per una carne piu' tenera.",
  "varianti": "Economica: usa sovracosce di pollo al posto del tacchino; per i bimbi: schiaccia qualche patata nel sugo per renderlo piu' cremoso. Il petto richiede 20 minuti in piu' di cottura.",
  "fonte": {
   "nome": "GialloZafferano - Spezzatino di tacchino",
   "url": "https://ricette.giallozafferano.it/Spezzatino-di-tacchino.html"
  }
 },
 "pasta-fagioli": {
  "nome": "Pasta e fagioli",
  "emoji": "🫘",
  "tempo": 40,
  "costo": 1,
  "prot": [
   "legumi",
   "salumi"
  ],
  "macro": {
   "p": "Fagioli borlotti e pancetta",
   "c": "Pasta corta",
   "v": "Soffritto e spinaci"
  },
  "ingr": [
   [
    "Fagioli borlotti in barattolo",
    480,
    "g",
    "d"
   ],
   [
    "Pasta corta",
    180,
    "g",
    "d"
   ],
   [
    "Pancetta dolce",
    80,
    "g",
    "c"
   ],
   [
    "Carote",
    1,
    "pz",
    "v"
   ],
   [
    "Sedano",
    1,
    "costa",
    "v"
   ],
   [
    "Passata di pomodoro",
    220,
    "ml",
    "d"
   ],
   [
    "Spinaci surgelati",
    150,
    "g",
    "s"
   ],
   [
    "Rosmarino",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Parmigiano",
    30,
    "g",
    "l"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio, cipolla",
  "passi": [
   "Scola i fagioli e sciacquali sotto l'acqua fredda per eliminare il liquido di conservazione, troppo salato. I fagioli in barattolo sono gia' cotti e sostituiscono ammollo e ora di bollitura.",
   "Trita finemente mezza cipolla, la carota e il sedano. Taglia la pancetta a dadini.",
   "In una pentola larga fai rosolare la pancetta con un cucchiaio d'olio a fuoco medio per 3-4 minuti, finche' si scioglie il grasso. Aggiungi il soffritto e stufalo 6 minuti a fuoco dolce, fino a farlo ammorbidire.",
   "Unisci due spicchi d'aglio schiacciati, un rametto di rosmarino e i fagioli. Versa la passata, un pizzico di pepe e lascia insaporire 5 minuti a fuoco medio; poi togli aglio e rosmarino.",
   "Preleva un mestolo abbondante di fagioli con un po' di liquido e frullali con il minipimer in un bicchiere alto, fino a ottenere una crema. Rimettila in pentola: e' il trucco per una minestra cremosa senza panna.",
   "Aggiungi 800 ml di acqua calda e gli spinaci surgelati e porta a bollore. Versa la pasta e cuocila direttamente nella minestra per il tempo scritto sulla confezione, mescolando spesso per non farla attaccare.",
   "Se la minestra si asciuga, aggiungi acqua calda: la pasta continua ad assorbire anche a fuoco spento. Deve risultare densa ma ancora scorrevole.",
   "Spegni, copri e lascia riposare 5 minuti. Servi con un filo d'olio a crudo, pepe e Parmigiano."
  ],
  "nota": "Per la bimba frulla un po' di piu' la zuppa e togli il rosmarino: cosi' non trova pezzetti verdi. Se avanza, il giorno dopo si addensa e si scalda con un goccio d'acqua (in frigo dura 1-2 giorni).",
  "varianti": "Economica: usa i fagioli secchi ammollati la sera prima, costano meta'; vegetariana: elimina la pancetta e aggiungi un po' di olio in piu'.",
  "fonte": {
   "nome": "GialloZafferano - Pasta e fagioli con pancetta",
   "url": "https://ricette.giallozafferano.it/Pasta-e-fagioli-con-pancetta.html"
  },
  "foto": {
   "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Pasta_e_fagioli_cannellini.jpg/960px-Pasta_e_fagioli_cannellini.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "pagina": "https://commons.wikimedia.org/wiki/File:Pasta_e_fagioli_cannellini.jpg",
   "autore": "Spinoziano",
   "lic": "CC BY-SA 4.0"
  }
 },
 "pesce-cartoccio": {
  "nome": "Nasello al cartoccio con finocchi, carote e patate",
  "emoji": "🐟",
  "tempo": 45,
  "costo": 2,
  "prot": [
   "pesce"
  ],
  "macro": {
   "p": "Nasello",
   "c": "Patate",
   "v": "Finocchi e carote"
  },
  "ingr": [
   [
    "Filetti di nasello",
    450,
    "g",
    "c"
   ],
   [
    "Patate",
    450,
    "g",
    "v"
   ],
   [
    "Finocchi",
    1,
    "pz",
    "v"
   ],
   [
    "Carote",
    150,
    "g",
    "v"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio",
  "passi": [
   "Accendi il forno statico a 200 gradi. Se il nasello e' surgelato, scongelalo in frigo la notte prima oppure in busta chiusa in acqua fredda per 20 minuti; poi tamponalo bene con carta da cucina.",
   "Pela patate e carote e affettale sottili, circa 3 millimetri. Lessale in acqua salata bollente per 5 minuti e scolale: cosi' saranno tenere nello stesso tempo del pesce.",
   "Elimina il torsolo del finocchio e affettalo sottilissimo (2-3 mm), cosi' cuoce insieme al pesce. Trita il prezzemolo con mezzo spicchio d'aglio e affetta mezzo limone a fettine sottili.",
   "Per ogni porzione prepara un foglio di alluminio e sopra uno di carta forno, grandi circa 40 centimetri: l'alluminio tiene chiuso il pacchetto, la carta evita il contatto con il cibo.",
   "Al centro di ciascun foglio fai un letto di patate, carote e finocchi, sala e condisci con un filo d'olio. Appoggia un filetto di nasello (taglia il piu' grande per avere porzioni simili), sala leggermente e aggiungi il trito di prezzemolo e due fettine di limone.",
   "Condisci con un cucchiaio d'olio e il succo del limone avanzato. Chiudi il cartoccio unendo i lembi lunghi, piegali due volte e ripiega le estremita' a caramella: non deve uscire vapore, perche' il pesce cuoce proprio nel suo vapore.",
   "Sistema i cartocci su una teglia e inforna a 200 gradi per 20-25 minuti, finche' il cartoccio e' gonfio.",
   "Servi i cartocci ancora chiusi e aprili a tavola per sentire il profumo. Il pesce e' cotto quando la polpa e' bianca e si sfalda con la forchetta; se e' ancora traslucida richiudi 3 minuti."
  ],
  "nota": "Prima di servire alla bimba controlla che non ci siano lische sul filetto, passando le dita sulla polpa. Fai per lei un cartoccio piu' piccolo: aprire il pacchetto la diverte. Ricetta adattata alla stagione invernale.",
  "varianti": "Economica: usa merluzzo surgelato in filetti; per i bimbi: aggiungi piselli surgelati al letto di verdure e togli l'aglio.",
  "fonte": {
   "nome": "GialloZafferano - Spigola al cartoccio (tecnica; non c'e' una pagina ufficiale per il nasello, e' adattata)",
   "url": "https://ricette.giallozafferano.it/Spigola-al-cartoccio.html"
  }
 },
 "uova-purgatorio": {
  "nome": "Uova in purgatorio con pane tostato e insalata",
  "emoji": "🍳",
  "tempo": 30,
  "costo": 1,
  "prot": [
   "uova",
   "formaggi"
  ],
  "macro": {
   "p": "Uova e ricotta",
   "c": "Pane tostato",
   "v": "Passata di pomodoro, insalata e carote"
  },
  "ingr": [
   [
    "Uova",
    6,
    "pz",
    "l"
   ],
   [
    "Passata di pomodoro",
    400,
    "ml",
    "d"
   ],
   [
    "Ricotta",
    100,
    "g",
    "l"
   ],
   [
    "Pane",
    200,
    "g",
    "d"
   ],
   [
    "Insalata a foglie",
    150,
    "g",
    "v"
   ],
   [
    "Carote",
    1,
    "pz",
    "v"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, cipolla, origano",
  "passi": [
   "Trita finemente mezza cipolla e falla appassire in 3 cucchiai d'olio in una padella larga con coperchio, a fuoco dolce, per 5 minuti: deve diventare trasparente e non scurire.",
   "Versa la passata, aggiungi un pizzico di sale e un cucchiaio di prezzemolo tritato. Cuoci a fuoco medio per circa 15 minuti, con il coperchio socchiuso, finche' il sugo si addensa e passando il cucchiaio sul fondo lascia una striscia.",
   "Intanto prepara l'insalata: lava e asciuga le foglie e grattugia la carota. Condisci solo all'ultimo con olio e sale.",
   "A sugo pronto abbassa la fiamma e incorpora la ricotta a cucchiaiate: renderà il sugo piu' dolce e cremoso, ideale per i piu' piccoli.",
   "Con il dorso del cucchiaio fai 6 piccole fossette nel sugo. Rompi ogni uovo prima in una tazzina e fallo scivolare delicatamente in una fossetta, cosi' eviti i gusci e non rompi il tuorlo. Distanziale tra loro.",
   "Sala leggermente gli albumi, copri e cuoci a fuoco medio-basso per circa 4 minuti, finche' gli albumi sono bianchi e opachi e i tuorli restano morbidi. Per la bimba prolunga di 2-3 minuti, fino ad avere il tuorlo sodo.",
   "Mentre le uova cuociono, tosta il pane a fette nel tostapane o in forno a 200 gradi per 5 minuti, fino a doratura.",
   "Porta la padella direttamente in tavola con un pizzico di origano e pepe, e fai la scarpetta con il pane tostato, accompagnando con l'insalata."
  ],
  "nota": "Cuoci le uova della bimba un po' di piu', fino a tuorlo sodo, e presenta il pane come barchetta per il sugo. Il sugo si prepara in anticipo: scaldalo e aggiungi le uova all'ultimo. Ricetta adattata alla stagione invernale.",
  "varianti": "Invernale: aggiungi spinaci surgelati saltati in padella 5 minuti con un filo d'olio, sopra le uova; economica: salta la ricotta e usa solo passata.",
  "fonte": {
   "nome": "GialloZafferano - Uova in purgatorio",
   "url": "https://ricette.giallozafferano.it/Uova-in-purgatorio.html"
  }
 },
 "piselli-seppie": {
  "nome": "Seppie con piselli e polenta",
  "emoji": "🦑",
  "tempo": 80,
  "costo": 2,
  "prot": [
   "mare"
  ],
  "macro": {
   "p": "Seppie",
   "c": "Polenta",
   "v": "Piselli e pomodoro"
  },
  "ingr": [
   [
    "Seppie pulite",
    750,
    "g",
    "c"
   ],
   [
    "Piselli surgelati",
    350,
    "g",
    "s"
   ],
   [
    "Passata di pomodoro",
    350,
    "ml",
    "d"
   ],
   [
    "Vino bianco secco",
    50,
    "ml",
    "d"
   ],
   [
    "Farina per polenta istantanea",
    200,
    "g",
    "d"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, cipolla, dado vegetale",
  "passi": [
   "Se le seppie sono surgelate, scongelale in frigo la notte prima. Sciacquale, tamponale e tagliale a listarelle di 1 centimetro e lunghe 4: i tentacoli si cuociono insieme al mantello. Metti sul fuoco un pentolino con acqua e un po' di dado per avere brodo caldo.",
   "Trita finemente una cipolla media e falla appassire in 4 cucchiai d'olio a fuoco basso, con un mestolino di brodo, per 8-10 minuti, finche' e' morbidissima e non colorita.",
   "Alza la fiamma, aggiungi le seppie e mescola per qualche minuto: perderanno acqua. Sala poco e pepa.",
   "Quando il fondo e' quasi asciutto, sfuma con il vino bianco e lascia evaporare completamente, 2-3 minuti.",
   "Unisci i piselli ancora surgelati (basta sciacquarli) e la passata. Aggiungi un mestolo di brodo, abbassa la fiamma, copri e cuoci per 15-20 minuti, poi controlla.",
   "Le seppie surgelate o grosse possono volere altri 20-25 minuti: sono cotte quando una forchetta entra nel pezzo piu' spesso senza resistenza. Aggiungi brodo se serve. A cottura finita assaggia e aggiusta di sale, poi aggiungi il prezzemolo tritato.",
   "Prepara la polenta 15 minuti prima di servire: porta a bollore 800 ml d'acqua salata, versa la farina a pioggia mescolando con la frusta e cuoci a fuoco basso per il tempo indicato sulla confezione, mescolando spesso.",
   "La polenta e' pronta quando si stacca dalle pareti della pentola. Versane un mestolo in ogni piatto, fai un incavo e riempilo con seppie e piselli.",
   "Completa con un filo d'olio crudo e, se vuoi, qualche fetta di pane casareccio tostato."
  ],
  "nota": "Per la bimba taglia le seppie in pezzetti piccoli: la polenta morbida compensa la masticazione. Il sugo si prepara il giorno prima e si scalda con un goccio d'acqua.",
  "varianti": "Economica: usa calamari o seppioline surgelate; per i bimbi: servi su pastina o riso invece della polenta.",
  "fonte": {
   "nome": "GialloZafferano - Seppie con piselli",
   "url": "https://ricette.giallozafferano.it/Seppie-con-piselli.html"
  }
 },
 "carbonara": {
  "nome": "Spaghetti alla carbonara con finocchi in insalata",
  "emoji": "🍳",
  "tempo": 40,
  "costo": 2,
  "prot": [
   "uova",
   "salumi",
   "formaggi"
  ],
  "macro": {
   "p": "Uova, guanciale e pecorino",
   "c": "Spaghetti",
   "v": "Insalata di finocchi"
  },
  "ingr": [
   [
    "Spaghetti",
    240,
    "g",
    "d"
   ],
   [
    "Guanciale",
    110,
    "g",
    "c"
   ],
   [
    "Uova",
    5,
    "pz",
    "l"
   ],
   [
    "Pecorino romano",
    40,
    "g",
    "l"
   ],
   [
    "Finocchi",
    2,
    "pz",
    "v"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe nero in grani",
  "passi": [
   "Lava i finocchi, elimina barbe e torsolo duro e affettali sottilissimi. Tienili in acqua fredda con ghiaccio per 15 minuti: diventano croccanti e meno amari. Scolali, asciugali e condiscili con succo di mezzo limone, olio, sale e pepe. Mettili in frigo.",
   "Porta a bollore 3 litri d'acqua in una pentola. Elimina la cotenna dal guanciale, taglialo a fette e poi a listarelle spesse circa un centimetro.",
   "Separa 5 uova: usa solo i 5 tuorli (gli albumi avanzati vanno in una frittata). In una ciotola sbatti i tuorli con il pecorino grattugiato e abbondante pepe macinato al momento, fino a una crema liscia e densa.",
   "Rosola il guanciale in una padella antiaderente larga, senza olio, a fiamma medio-alta per circa 10 minuti, finche' e' dorato e croccante fuori ma non bruciato: se si scurisce diventa amaro.",
   "Intanto sala l'acqua e cuoci gli spaghetti al dente, 1 minuto meno del tempo scritto sulla confezione. Tieni da parte una tazza d'acqua di cottura.",
   "Spegni il fuoco sotto la padella, togli il guanciale con una schiumarola lasciando il grasso nella padella, e aggiungi una mestolata d'acqua di cottura.",
   "Scola la pasta direttamente nella padella e saltala un attimo nel grasso.",
   "Sempre a fuoco spento versa la crema di tuorli e pecorino e mescola in fretta; se serve, aggiungi un cucchiaio d'acqua di cottura per ottenere una salsa liscia e lucida. Il calore residuo basta: sul fuoco le uova si strapazzano.",
   "Rimetti il guanciale, mescola ancora e servi subito con altro pecorino e pepe, con l'insalata di finocchi a parte."
  ],
  "nota": "Per la bimba usa meno pepe e metti nel suo piatto meta' Parmigiano e meta' pecorino per un sapore piu' dolce; la sua porzione puo' stare 30 secondi in piu' su fuoco bassissimo perche' l'uovo sia ben cotto.",
  "varianti": "Economica: sostituisci il guanciale con pancetta tesa; per i bimbi: usa meta' Parmigiano al posto del pecorino.",
  "fonte": {
   "nome": "GialloZafferano - Spaghetti alla Carbonara",
   "url": "https://ricette.giallozafferano.it/Spaghetti-alla-Carbonara.html"
  },
  "foto": {
   "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Espaguetis_carbonara.jpg/960px-Espaguetis_carbonara.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "pagina": "https://commons.wikimedia.org/wiki/File:Espaguetis_carbonara.jpg",
   "autore": "Javier Somoza",
   "lic": "CC BY-SA 4.0"
  }
 },
 "arista-maiale": {
  "nome": "Arista di maiale al forno con patate e carote",
  "emoji": "🥩",
  "tempo": 105,
  "costo": 2,
  "prot": [
   "suino"
  ],
  "macro": {
   "p": "Arista di maiale",
   "c": "Patate",
   "v": "Carote"
  },
  "ingr": [
   [
    "Arista di maiale in un pezzo",
    800,
    "g",
    "c"
   ],
   [
    "Patate",
    700,
    "g",
    "v"
   ],
   [
    "Carote",
    300,
    "g",
    "v"
   ],
   [
    "Rosmarino",
    2,
    "mazzetto",
    "v"
   ],
   [
    "Salvia",
    4,
    "foglia",
    "v"
   ],
   [
    "Alloro",
    2,
    "foglia",
    "v"
   ],
   [
    "Latte",
    300,
    "ml",
    "l"
   ],
   [
    "Burro",
    30,
    "g",
    "l"
   ],
   [
    "Vino bianco secco",
    80,
    "ml",
    "d"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio, cipolla",
  "passi": [
   "Togli l'arista dal frigo 30 minuti prima. Affetta sottile una cipolla media e fai appassire le fette in una casseruola con 2 cucchiai d'olio e un pizzico di sale, a fuoco dolce, per 10 minuti.",
   "Massaggia la carne con sale e pepe, legala con lo spago da cucina a distanza di circa 3 centimetri e inserisci sotto lo spago un rametto di rosmarino. Accendi il forno statico a 200 gradi.",
   "Rosola l'arista in una padella con un filo d'olio a fuoco vivace per 8 minuti, girandola finche' e' dorata su tutti i lati: la crosticina trattiene i succhi.",
   "Togli la carne e sfuma il fondo della padella con il vino, lasciandolo ridurre 2 minuti per far andare via l'alcol. Versa tutto nella casseruola con le cipolle.",
   "Aggiungi salvia, alloro, l'arista e il latte. Copri e cuoci a fiamma medio-bassa per circa 60 minuti, girando la carne a meta'. Il latte formera' dei grumetti: e' normale e si frulla alla fine.",
   "Mentre l'arista cuoce, pela patate e carote e tagliale a tocchi di 3 centimetri. Condiscile in teglia con olio, sale e rosmarino tritato e inforna a 200 gradi per 40-45 minuti, girandole a meta', finche' sono dorate e tenere.",
   "Verifica la cottura dell'arista: la parte piu' spessa deve avere una temperatura interna di 68-70 gradi, oppure uno stecchino deve far uscire succo chiaro.",
   "Togli la carne, avvolgila in alluminio e lasciala riposare 10 minuti. Elimina le erbe dalla casseruola, frulla il fondo con il minipimer e aggiungi il burro a pezzetti. Se la salsa e' troppo liquida, riducila 10 minuti a fuoco medio.",
   "Togli lo spago, affetta l'arista a fette di mezzo centimetro e servi con la salsa, le patate e le carote."
  ],
  "nota": "Il latte rende l'arista tenerissima, adatta a una bimba di 7 anni, e la salsa si puo' frullare per renderla liscia. Le fette avanzate sono ottime fredde nei panini, tenute in frigo senza la salsa.",
  "varianti": "Economica: usa il lombo di maiale, costa meno; per i bimbi: servi con la salsa frullata come crema.",
  "fonte": {
   "nome": "GialloZafferano - Arista di maiale al latte",
   "url": "https://ricette.giallozafferano.it/Arista-di-maiale-al-latte.html"
  }
 },
 "risotto-funghi": {
  "nome": "Risotto ai funghi champignon e porcini secchi",
  "emoji": "🍄",
  "tempo": 55,
  "costo": 2,
  "prot": [
   "suino",
   "formaggi"
  ],
  "macro": {
   "p": "Salsiccia e Parmigiano",
   "c": "Riso",
   "v": "Funghi e spinaci"
  },
  "ingr": [
   [
    "Riso Carnaroli o Arborio",
    240,
    "g",
    "d"
   ],
   [
    "Funghi champignon",
    300,
    "g",
    "v"
   ],
   [
    "Funghi porcini secchi",
    30,
    "g",
    "d"
   ],
   [
    "Salsiccia fresca",
    150,
    "g",
    "c"
   ],
   [
    "Spinaci surgelati",
    250,
    "g",
    "s"
   ],
   [
    "Parmigiano",
    40,
    "g",
    "l"
   ],
   [
    "Burro",
    25,
    "g",
    "l"
   ],
   [
    "Vino bianco secco",
    50,
    "ml",
    "d"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio, cipolla, dado vegetale",
  "passi": [
   "Metti i porcini secchi in ammollo in 250 ml d'acqua tiepida per 15-20 minuti. Strizzali, tritali grossolanamente e filtra l'acqua di ammollo con un colino foderato di carta da cucina, per eliminare la sabbia.",
   "Prepara circa 900 ml di brodo con il dado e uniscivi l'acqua dei funghi filtrata. Tienilo a fuoco leggero: deve essere sempre caldo quando lo versi nel riso.",
   "Pulisci gli champignon con un panno umido (non lavarli, assorbirebbero acqua) e affettali. Rosolali con un cucchiaio d'olio e uno spicchio d'aglio a fuoco vivace per 8 minuti, finche' hanno perso l'acqua e sono dorati; sala solo alla fine.",
   "In un'altra padella cuoci gli spinaci surgelati con un filo d'olio e uno spicchio d'aglio per 8 minuti, finche' l'acqua e' evaporata. Tienili da parte al caldo.",
   "In una casseruola larga fai stufare mezza cipolla tritata con 2 cucchiai d'olio a fuoco basso per 4 minuti, finche' e' trasparente. Aggiungi la salsiccia sbriciolata senza budello e rosolala 5 minuti, schiacciandola con il cucchiaio.",
   "Versa il riso e tostalo per 2-3 minuti a fuoco medio, mescolando: i chicchi devono diventare caldi e traslucidi ai bordi.",
   "Alza un po' la fiamma, sfuma con il vino e lascia evaporare del tutto. Poi aggiungi il brodo un mestolo alla volta, mescolando spesso e aspettando che il liquido sia assorbito prima di versarne altro. Il riso cuoce in circa 18-20 minuti.",
   "A meta' cottura unisci i porcini tritati e, 5 minuti prima della fine, gli champignon. Assaggia: il chicco deve essere tenero fuori e ancora leggermente sodo al centro.",
   "Spegni il fuoco, manteca con il burro freddo a pezzetti e il Parmigiano, copri e lascia riposare 2 minuti, poi mescola con energia. Il risotto deve essere cremoso e all'onda. Completa con prezzemolo tritato e servi con gli spinaci a parte."
  ],
  "nota": "Per la bimba taglia i funghi sottili e togli i porcini piu' grossi se non le piacciono. Servi il risotto subito: riscaldato diventa colloso.",
  "varianti": "Economica: aumenta gli champignon a 400 g e riduci i porcini a 15 g; per i bimbi: lascia fuori la salsiccia e aggiungi piselli surgelati. Con una bustina di zafferano diventa la versione classica di GialloZafferano.",
  "fonte": {
   "nome": "GialloZafferano - Risotto zafferano e funghi",
   "url": "https://ricette.giallozafferano.it/Risotto-zafferano-e-funghi.html"
  }
 },
 "pollo-peperoni": {
  "nome": "Pollo in umido con peperoni e patate",
  "emoji": "🍗",
  "tempo": 45,
  "costo": 1,
  "prot": [
   "bianca"
  ],
  "macro": {
   "p": "Pollo (sovracosce)",
   "c": "Patate e pane per la scarpetta",
   "v": "Peperoni e pomodorini"
  },
  "ingr": [
   [
    "Sovracosce di pollo disossate",
    450,
    "g",
    "c"
   ],
   [
    "Peperoni rossi e gialli",
    2,
    "pz",
    "v"
   ],
   [
    "Patate",
    500,
    "g",
    "v"
   ],
   [
    "Pomodorini",
    250,
    "g",
    "v"
   ],
   [
    "Vino bianco secco",
    60,
    "ml",
    "d"
   ],
   [
    "Farina",
    20,
    "g",
    "d"
   ],
   [
    "Rosmarino",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Pane",
    150,
    "g",
    "d"
   ]
  ],
  "dispensa": "Olio extravergine, sale, pepe, cipolla, aglio",
  "passi": [
   "Taglia le sovracosce a bocconi di 3-4 cm, elimina il grasso in eccesso e tamponale con carta da cucina: asciutte rosolano meglio. Salale e infarinale leggermente, scuotendo via la farina in avanti.",
   "Prepara le verdure: pela le patate e tagliale a cubetti di circa 2 cm (piu' piccoli cuociono in tempo), lava i peperoni, togli semi e filamenti e riducili a falde larghe 2 cm. Dividi a meta' i pomodorini e trita mezza cipolla.",
   "Scalda 3 cucchiai di olio in un tegame largo a fuoco medio-alto. Rosola il pollo 5-6 minuti, girandolo solo quando si stacca da solo dal fondo, finche' e' ben dorato su tutti i lati. Toglilo e tienilo da parte.",
   "Nello stesso tegame abbassa a fuoco medio, unisci la cipolla e 1 spicchio d'aglio schiacciato e fai appassire 2 minuti raschiando il fondo, dove c'e' tutto il sapore.",
   "Rimetti il pollo, alza il fuoco e sfuma con il vino bianco: lascia evaporare 1-2 minuti finche' non senti piu' odore di alcol.",
   "Aggiungi peperoni, pomodorini, un rametto di rosmarino, sale e pepe. Mescola, copri e cuoci a fuoco medio-basso per 10 minuti: i pomodorini rilasceranno il loro succo.",
   "Unisci le patate a cubetti e mezzo bicchiere d'acqua calda. Mescola bene, copri e cuoci 20 minuti a fuoco dolce, mescolando ogni 5 minuti e aggiungendo un goccio d'acqua se si asciuga troppo.",
   "Scopri e prosegui 5 minuti a fiamma vivace per restringere il sugo, che deve velare il cucchiaio. Il piatto e' pronto quando una patata si schiaccia con la forchetta e il pollo e' tenero, senza parti rosa all'interno.",
   "Spegni, lascia riposare 3 minuti col coperchio e servi con pane tostato o fresco per la scarpetta."
  ],
  "nota": "Per la bimba togli il rosmarino e taglia pollo e patate piu' piccoli; i peperoni cotti a lungo sono molto dolci e digeribili. Si puo' preparare il sugo con peperoni la sera prima e finire la cottura al momento.",
  "varianti": "Aggiungi 2 cucchiai di olive nere e una foglia di alloro per un gusto piu' mediterraneo.",
  "fonte": {
   "nome": "GialloZafferano - Petto di pollo ai peperoni (adattata: umido con cosce e patate)",
   "url": "https://ricette.giallozafferano.it/Petto-di-pollo-ai-peperoni.html"
  },
  "riserva": true,
  "mesi": [
   5,
   6,
   7,
   8,
   9,
   10
  ]
 },
 "hamburger-forno": {
  "nome": "Hamburger di manzo fatti in casa con patate al forno e insalata",
  "emoji": "🍔",
  "tempo": 40,
  "costo": 2,
  "prot": [
   "rossa"
  ],
  "macro": {
   "p": "Manzo macinato e uovo",
   "c": "Panino e patate al forno",
   "v": "Insalata e pomodorini"
  },
  "ingr": [
   [
    "Macinato di manzo",
    400,
    "g",
    "c"
   ],
   [
    "Uova",
    1,
    "pz",
    "l"
   ],
   [
    "Parmigiano",
    30,
    "g",
    "l"
   ],
   [
    "Pangrattato",
    30,
    "g",
    "d"
   ],
   [
    "Patate",
    600,
    "g",
    "v"
   ],
   [
    "Rosmarino",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Pane",
    3,
    "pz",
    "d"
   ],
   [
    "Insalata a foglie",
    100,
    "g",
    "v"
   ],
   [
    "Pomodorini",
    150,
    "g",
    "v"
   ]
  ],
  "dispensa": "Olio extravergine, sale, pepe, aceto o limone per condire",
  "passi": [
   "Accendi il forno a 220 C ventilato. Prepara una teglia con carta forno. Togli la carne dal frigo: a temperatura ambiente si lavora meglio.",
   "Lava bene le patate (con la buccia se sono novelle, altrimenti pelale) e tagliale a bastoncini di 1 cm di spessore. Sciacquale e asciugale a fondo con un canovaccio: se sono bagnate non diventano croccanti.",
   "Condiscile in una ciotola con 3 cucchiai di olio, sale, pepe e un rametto di rosmarino sminuzzato. Stendile in un solo strato nella teglia, senza accavallarle, e infornale subito per 30 minuti.",
   "Nel frattempo impasta la carne con l'uovo, il parmigiano, il pangrattato, sale e pepe. Lavora poco, giusto fino a mescolare: troppo impasto rende gli hamburger duri.",
   "Dividi in 3 porzioni da circa 140 g e forma dei dischi spessi 2 cm, premendo e facendo un piccolo incavo al centro con il pollice, cosi' non si gonfiano in cottura. Riponili 10 minuti in frigo per compattarli.",
   "Quando le patate hanno fatto 15 minuti, giralo con una spatola. Intanto scalda una padella antiaderente a fuoco medio-alto con un filo d'olio.",
   "Cuoci gli hamburger 4-5 minuti per lato senza schiacciarli. Per la bimba verifica che siano cotti al centro: succo chiaro e niente parti rosate, circa 70 C all'interno. Se sono spessi, copri per gli ultimi 2 minuti.",
   "Taglia a meta' i panini e tostali 1-2 minuti nella stessa padella o in forno. Lava l'insalata, dividi i pomodorini e condisci con olio, sale e un goccio di limone o aceto.",
   "Servi gli hamburger nel panino (o accanto, per chi preferisce) con le patate croccanti e l'insalata."
  ],
  "nota": "La bimba puo' aiutare a formare i dischi e a mettere l'insalata nel panino. Gli hamburger crudi si preparano al mattino e si tengono coperti in frigo.",
  "varianti": "Metti una fetta di formaggio (toma o provola) sopra l'hamburger negli ultimi 2 minuti, coprendo la padella.",
  "fonte": {
   "nome": "GialloZafferano - Hamburger piemontesi (adattata: impasto con uovo e parmigiano, patate a bastoncini)",
   "url": "https://ricette.giallozafferano.it/Hamburger-piemontesi.html"
  },
  "riserva": true
 },
 "cozze-crostoni": {
  "nome": "Impepata di cozze con crostoni e insalata",
  "emoji": "🦪",
  "tempo": 35,
  "costo": 2,
  "prot": [
   "mare"
  ],
  "macro": {
   "p": "Cozze",
   "c": "Crostoni di pane",
   "v": "Pomodorini e insalata"
  },
  "ingr": [
   [
    "Cozze",
    1500,
    "g",
    "c"
   ],
   [
    "Pomodorini",
    200,
    "g",
    "v"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ],
   [
    "Pane",
    200,
    "g",
    "d"
   ],
   [
    "Insalata a foglie",
    150,
    "g",
    "v"
   ]
  ],
  "dispensa": "Olio extravergine, sale, abbondante pepe nero macinato, aglio",
  "passi": [
   "Pulisci le cozze sotto acqua fredda corrente: scarta quelle con guscio rotto o che restano aperte anche se le batti sul piano. Strappa il bisso (la barbetta) e raschia i gusci con una spugnetta abrasiva nuova o con il dorso di un coltello.",
   "Sciacqua ancora le cozze in una ciotola con acqua fresca, senza lasciarle a lungo: l'acqua dolce le indebolisce. Scolale bene.",
   "Taglia a meta' i pomodorini, trita il prezzemolo e schiaccia 2 spicchi d'aglio. Taglia il pane a fette spesse 1,5 cm.",
   "Scalda il forno a 200 C. Spennella le fette con olio e un pizzico di sale e tostale 8-10 minuti finche' sono dorate e croccanti: saranno i crostoni.",
   "In una pentola larga e capiente scalda 3 cucchiai di olio con l'aglio a fuoco medio per 1 minuto, senza farlo bruciare. Aggiungi i pomodorini e cuocili 2 minuti.",
   "Alza il fuoco al massimo, versa le cozze e macina subito tanto pepe nero (e' il segno dell'impepata). Copri con il coperchio e cuoci 4-5 minuti, scuotendo la pentola ogni tanto per far salire le cozze di sotto.",
   "Le cozze sono pronte quando tutti i gusci sono aperti. Elimina quelle rimaste chiuse. Non aggiungere sale: sono gia' saporite. Spegni, cospargi di prezzemolo e rimescola.",
   "Condisci l'insalata con olio, sale e un po' di succo di limone. Taglia il resto del limone a spicchi.",
   "Servi le cozze con il loro sughetto in una zuppiera, i crostoni da inzuppare nel liquido di cottura, gli spicchi di limone e l'insalata a parte."
  ],
  "nota": "Per la bimba togli le cozze dal guscio e servile con poco sugo e meno pepe, preparando la sua porzione prima di pepare tutta la pentola. Le cozze vanno comprate il giorno stesso e mangiate subito.",
  "varianti": "Aggiungi un pizzico di peperoncino per gli adulti, oppure usa la versione in bianco senza pomodorini.",
  "fonte": {
   "nome": "GialloZafferano - Impepata di cozze (adattata con pomodorini e crostoni)",
   "url": "https://ricette.giallozafferano.it/Impepata-di-cozze.html"
  },
  "riserva": true
 },
 "salsicce-patate": {
  "nome": "Salsicce e patate al forno con verza stufata",
  "emoji": "🌭",
  "tempo": 45,
  "costo": 1,
  "prot": [
   "suino"
  ],
  "macro": {
   "p": "Salsicce di maiale",
   "c": "Patate al forno",
   "v": "Verza stufata"
  },
  "ingr": [
   [
    "Salsicce fresche di maiale",
    400,
    "g",
    "c"
   ],
   [
    "Patate",
    700,
    "g",
    "v"
   ],
   [
    "Verza",
    400,
    "g",
    "v"
   ],
   [
    "Rosmarino",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Salvia",
    4,
    "foglia",
    "v"
   ]
  ],
  "dispensa": "Olio extravergine, sale, pepe, aglio, cipolla",
  "passi": [
   "Accendi il forno a 200 C ventilato, con la teglia dentro a scaldare se vuoi patate piu' croccanti. Lava le patate, pelale e tagliale a spicchi o cubi di circa 2-3 cm, tutti della stessa misura.",
   "Trita finemente rosmarino, salvia e 1 spicchio d'aglio senza anima. Condisci le patate in una ciotola con 3 cucchiai di olio, un cucchiaio d'acqua, il trito, sale e pepe: l'acqua evita che le erbe brucino.",
   "Versa le patate in teglia (carta forno), distribuite in un solo strato, e inforna per 15 minuti.",
   "Intanto bucherella le salsicce con una forchetta in piu' punti, cosi' perdono il grasso senza scoppiare. Passati i 15 minuti, tira fuori la teglia, mescola le patate e adagia le salsicce tra di esse.",
   "Rimetti in forno per altri 25 minuti, girando salsicce e patate a meta' cottura. Sono pronte quando le salsicce sono ben dorate e senza parti rosa all'interno, e una patata si infilza senza resistenza.",
   "Mentre cuoce il forno, taglia la verza: elimina le foglie esterne rovinate e il torsolo, poi riducila a strisce di 1 cm. Lavala e scolala.",
   "In una padella ampia soffriggi mezza cipolla affettata con 1 spicchio d'aglio e 2 cucchiai d'olio per 3 minuti a fuoco medio. Aggiungi la verza, sale e pepe e mescola.",
   "Versa mezzo bicchiere d'acqua, copri e stufa a fuoco medio-basso per 15-18 minuti, mescolando ogni tanto. A fine cottura la verza deve essere tenera e quasi asciutta: se resta liquido, scopri e alza il fuoco per 2 minuti.",
   "Impiatta salsicce e patate con la verza accanto, versando sopra il sughetto di cottura della teglia."
  ],
  "nota": "Per la bimba scegli salsicce non piccanti e taglia la verza a striscioline corte: stufata e' dolce e morbida. Le patate si possono tagliare al mattino e tenere in acqua fredda, da asciugare bene prima di condire.",
  "varianti": "Al posto della verza usa cime di broccoli saltate in padella con aglio e un goccio d'acqua per 10 minuti.",
  "fonte": {
   "nome": "GialloZafferano - Salsiccia e patate al forno (adattata con verza stufata)",
   "url": "https://ricette.giallozafferano.it/Salsiccia-e-patate-al-forno.html"
  },
  "riserva": true
 },
 "pomodoro-ricotta": {
  "nome": "Pasta al pomodoro e ricotta",
  "emoji": "🍝",
  "tempo": 20,
  "costo": 1,
  "prot": [
   "formaggi"
  ],
  "macro": {
   "p": "Ricotta",
   "c": "Pasta",
   "v": "Pomodoro e carote crude"
  },
  "ingr": [
   [
    "Pasta corta",
    240,
    "g",
    "d"
   ],
   [
    "Passata di pomodoro",
    350,
    "g",
    "d"
   ],
   [
    "Ricotta",
    150,
    "g",
    "l"
   ],
   [
    "Parmigiano",
    30,
    "g",
    "l"
   ],
   [
    "Carote",
    3,
    "pz",
    "v"
   ]
  ],
  "dispensa": "olio, sale, aglio",
  "passi": [
   "Soffriggi uno spicchio d'aglio in 2 cucchiai d'olio, aggiungi la passata e cuoci 12 minuti con un pizzico di sale.",
   "Intanto lessa la pasta in acqua salata e sbuccia le carote.",
   "Scola la pasta, condiscila con il sugo e mescola la ricotta fuori dal fuoco: diventa una crema rosata.",
   "Servi con parmigiano e le carote tagliate a bastoncini come contorno croccante."
  ],
  "nota": "Se la bimba non ama i pezzi di pomodoro, frulla il sugo con il minipimer.",
  "riserva": true
 },
 "merluzzo-couscous": {
  "nome": "Merluzzo al pomodoro con couscous",
  "emoji": "🐟",
  "tempo": 25,
  "costo": 2,
  "prot": [
   "pesce"
  ],
  "macro": {
   "p": "Merluzzo",
   "c": "Couscous",
   "v": "Pomodorini e zucchine"
  },
  "ingr": [
   [
    "Filetti di merluzzo surgelati",
    450,
    "g",
    "s"
   ],
   [
    "Pomodorini",
    250,
    "g",
    "v"
   ],
   [
    "Zucchine",
    1,
    "pz",
    "v"
   ],
   [
    "Couscous",
    180,
    "g",
    "d"
   ]
  ],
  "dispensa": "olio, sale, aglio, origano",
  "passi": [
   "Scongela i filetti in frigo la sera prima (o in acqua fredda 30 minuti) e asciugali.",
   "In padella scalda olio e aglio, aggiungi i pomodorini tagliati e le zucchine a cubetti, cuoci 8 minuti.",
   "Adagia i filetti nel sugo, copri e cuoci 8-10 minuti girandoli una volta. Sala e profuma con origano.",
   "Versa il couscous in una ciotola con altrettanta acqua bollente salata (180 ml), copri 5 minuti e sgranalo con la forchetta e un filo d'olio."
  ],
  "nota": "Controlla bene che non restino lische nel pesce prima di servirlo alla bimba.",
  "riserva": true,
  "mesi": [
   5,
   6,
   7,
   8,
   9,
   10
  ]
 },
 "piadine": {
  "nome": "Piadine farcite con insalata",
  "emoji": "🌯",
  "tempo": 10,
  "costo": 2,
  "prot": [
   "formaggi",
   "salumi"
  ],
  "macro": {
   "p": "Stracchino e prosciutto cotto",
   "c": "Piadina",
   "v": "Insalata e pomodori"
  },
  "ingr": [
   [
    "Piadine",
    3,
    "pz",
    "d"
   ],
   [
    "Stracchino",
    150,
    "g",
    "l"
   ],
   [
    "Prosciutto cotto",
    100,
    "g",
    "c"
   ],
   [
    "Insalata a foglie",
    150,
    "g",
    "v"
   ],
   [
    "Pomodori",
    2,
    "pz",
    "v"
   ]
  ],
  "dispensa": "olio, sale",
  "passi": [
   "Scalda le piadine 1 minuto per lato in una padella antiaderente.",
   "Spalma lo stracchino, aggiungi il prosciutto cotto, l'insalata lavata e i pomodori a fette.",
   "Chiudi a libro o arrotola e taglia a metà.",
   "Per la bimba puoi preparare una versione \"pizzetta\": stracchino, prosciutto e poca insalata a parte."
  ],
  "nota": "Serata veloce da fine settimana: nessun fornello oltre la padella per le piadine.",
  "riserva": true
 },
 "frittata-zucchine": {
  "nome": "Frittata di zucchine e patate",
  "emoji": "🍳",
  "tempo": 30,
  "costo": 1,
  "prot": [
   "uova",
   "formaggi"
  ],
  "macro": {
   "p": "Uova",
   "c": "Patate e pane",
   "v": "Zucchine e insalata"
  },
  "ingr": [
   [
    "Uova",
    6,
    "pz",
    "l"
   ],
   [
    "Zucchine",
    2,
    "pz",
    "v"
   ],
   [
    "Patate",
    300,
    "g",
    "v"
   ],
   [
    "Parmigiano",
    30,
    "g",
    "l"
   ],
   [
    "Pane",
    150,
    "g",
    "d"
   ],
   [
    "Insalata a foglie",
    150,
    "g",
    "v"
   ]
  ],
  "dispensa": "olio, sale, pepe, cipolla",
  "passi": [
   "Taglia patate e zucchine a fettine sottili e cuocile 10 minuti in padella con olio, cipolla e sale finché sono tenere.",
   "Sbatti le uova con parmigiano e un pizzico di sale; unisci le verdure.",
   "Versa nella padella ben calda e unta, cuoci coperto a fuoco basso 8 minuti, poi gira con un piatto e cuoci altri 4 minuti.",
   "Servi a spicchi con pane e insalata."
  ],
  "nota": "Ottima anche fredda: ne avanza un pezzo per il pranzo del giorno dopo.",
  "riserva": true,
  "mesi": [
   5,
   6,
   7,
   8,
   9,
   10
  ]
 },
 "broccoli-salsiccia": {
  "nome": "Pasta con broccoli e salsiccia",
  "emoji": "🥦",
  "tempo": 25,
  "costo": 2,
  "prot": [
   "suino"
  ],
  "macro": {
   "p": "Salsiccia",
   "c": "Pasta",
   "v": "Broccoli"
  },
  "ingr": [
   [
    "Pasta corta",
    240,
    "g",
    "d"
   ],
   [
    "Broccoli",
    450,
    "g",
    "v"
   ],
   [
    "Salsiccia fresca",
    200,
    "g",
    "c"
   ],
   [
    "Parmigiano",
    30,
    "g",
    "l"
   ]
  ],
  "dispensa": "olio, sale, aglio, peperoncino (facoltativo)",
  "passi": [
   "Pulisci i broccoli in cimette e lessali 5 minuti nell'acqua della pasta; scolali con la schiumarola e tieni l'acqua.",
   "Sgrana la salsiccia in padella con un filo d'olio e uno spicchio d'aglio, cuoci 8 minuti.",
   "Aggiungi i broccoli e schiacciane metà con la forchetta, poi cuoci la pasta nella stessa acqua.",
   "Salta la pasta nella padella con un mestolo d'acqua di cottura e parmigiano."
  ],
  "nota": "Alla bimba togli l'aglio e il peperoncino e schiaccia bene i broccoli: sembrano una crema.",
  "riserva": true
 },
 "gnocchi": {
  "nome": "Gnocchi alla sorrentina",
  "emoji": "🥟",
  "tempo": 20,
  "costo": 1,
  "prot": [
   "formaggi"
  ],
  "macro": {
   "p": "Mozzarella",
   "c": "Gnocchi di patate",
   "v": "Pomodoro e carote"
  },
  "ingr": [
   [
    "Gnocchi di patate",
    600,
    "g",
    "d"
   ],
   [
    "Passata di pomodoro",
    350,
    "g",
    "d"
   ],
   [
    "Mozzarella",
    125,
    "g",
    "l"
   ],
   [
    "Parmigiano",
    20,
    "g",
    "l"
   ],
   [
    "Carote",
    3,
    "pz",
    "v"
   ]
  ],
  "dispensa": "olio, sale, aglio, basilico secco",
  "passi": [
   "Scalda la passata con aglio e olio per 8 minuti e sala.",
   "Lessa gli gnocchi finché salgono a galla (2-3 minuti) e scolali.",
   "Mescola gli gnocchi al sugo, aggiungi la mozzarella a dadini e un po' di parmigiano.",
   "Facoltativo: gratina 5 minuti in forno. Servi con carote a bastoncini crude o lessate."
  ],
  "nota": "La cena più veloce dell'intero mese: 20 minuti, una pentola e una padella.",
  "riserva": true,
  "foto": {
   "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Gnocchi_alla_sorrentina.jpg/960px-Gnocchi_alla_sorrentina.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "pagina": "https://commons.wikimedia.org/wiki/File:Gnocchi_alla_sorrentina.jpg",
   "autore": "Davide Zambelli",
   "lic": "CC BY 3.0"
  }
 },
 "platessa-impanata": {
  "nome": "Platessa impanata al forno con spinaci e patate",
  "emoji": "🐠",
  "tempo": 35,
  "costo": 2,
  "prot": [
   "pesce"
  ],
  "macro": {
   "p": "Platessa",
   "c": "Patate",
   "v": "Spinaci"
  },
  "ingr": [
   [
    "Filetti di platessa surgelati",
    400,
    "g",
    "s"
   ],
   [
    "Pangrattato",
    60,
    "g",
    "d"
   ],
   [
    "Patate",
    500,
    "g",
    "v"
   ],
   [
    "Spinaci surgelati",
    300,
    "g",
    "s"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ]
  ],
  "dispensa": "olio, sale, pepe, aglio",
  "passi": [
   "Scongela i filetti, asciugali e passali nel pangrattato con un filo d'olio e un pizzico di sale.",
   "Taglia le patate a spicchi, condiscile con olio e sale e infornale a 200° per 15 minuti.",
   "Aggiungi i filetti sulla teglia e cuoci altri 12-15 minuti.",
   "Cuoci gli spinaci in padella con olio e aglio per 8 minuti; servi tutto con spicchi di limone."
  ],
  "nota": "Il pesce impanato di solito piace anche a chi dice di non amare il pesce.",
  "riserva": true
 },
 "pasta-legumi": {
  "nome": "Pasta e legumi (ceci o fagioli)",
  "emoji": "🍲",
  "tempo": 30,
  "costo": 1,
  "prot": [
   "legumi"
  ],
  "macro": {
   "p": "Ceci o fagioli",
   "c": "Pasta",
   "v": "Carota, sedano, pomodoro"
  },
  "ingr": [
   [
    "Pasta corta o mista",
    200,
    "g",
    "d"
   ],
   [
    "Ceci o fagioli cotti in barattolo",
    480,
    "g",
    "d"
   ],
   [
    "Carote",
    1,
    "pz",
    "v"
   ],
   [
    "Sedano",
    1,
    "costa",
    "v"
   ],
   [
    "Passata di pomodoro",
    150,
    "g",
    "d"
   ],
   [
    "Parmigiano",
    30,
    "g",
    "l"
   ]
  ],
  "dispensa": "olio, sale, cipolla, rosmarino, pepe",
  "passi": [
   "Soffriggi cipolla, carota e sedano tritati con olio per 5 minuti.",
   "Aggiungi la passata, i legumi sgocciolati e 700 ml d'acqua o brodo. Cuoci 10 minuti.",
   "Frulla un terzo del composto con il minipimer per renderlo cremoso.",
   "Aggiungi la pasta nella zuppa e cuocila direttamente, mescolando. Finisci con olio, pepe e parmigiano."
  ],
  "nota": "Piatto unico completo: legumi + cereali formano proteine di alta qualità, senza bisogno di carne.",
  "riserva": true
 },
 "vellutata-zucca": {
  "nome": "Vellutata di zucca e ceci con crostini",
  "emoji": "🥣",
  "tempo": 30,
  "costo": 1,
  "prot": [
   "legumi",
   "formaggi"
  ],
  "macro": {
   "p": "Ceci e parmigiano",
   "c": "Patata e pane",
   "v": "Zucca"
  },
  "ingr": [
   [
    "Zucca",
    600,
    "g",
    "v"
   ],
   [
    "Ceci cotti in barattolo",
    240,
    "g",
    "d"
   ],
   [
    "Patate",
    1,
    "pz",
    "v"
   ],
   [
    "Pane",
    150,
    "g",
    "d"
   ],
   [
    "Parmigiano",
    30,
    "g",
    "l"
   ]
  ],
  "dispensa": "olio, sale, cipolla, noce moscata",
  "passi": [
   "Rosola la cipolla in olio, aggiungi zucca e patata a cubetti e copri con acqua. Cuoci 20 minuti.",
   "Unisci i ceci sgocciolati (tienine un cucchiaio da parte) e frulla tutto fino a una crema liscia.",
   "Tosta il pane a cubetti in padella con un filo d'olio.",
   "Servi con crostini, ceci interi, parmigiano e un filo d'olio."
  ],
  "nota": "La vellutata si fa in 30 minuti e si avanza per la cena dopo.",
  "riserva": true
 },
 "salmone-riso": {
  "nome": "Salmone al forno con riso e broccoli",
  "emoji": "🐟",
  "tempo": 30,
  "costo": 3,
  "prot": [
   "pesce"
  ],
  "macro": {
   "p": "Salmone",
   "c": "Riso",
   "v": "Broccoli"
  },
  "ingr": [
   [
    "Tranci di salmone",
    400,
    "g",
    "c"
   ],
   [
    "Riso basmati",
    210,
    "g",
    "d"
   ],
   [
    "Broccoli",
    450,
    "g",
    "v"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ]
  ],
  "dispensa": "olio, sale, pepe",
  "passi": [
   "Scalda il forno a 190°. Adagia i tranci su carta forno con olio, sale, pepe e fette di limone.",
   "Cuoci 15 minuti (12 se i tranci sono sottili).",
   "Cuoci il riso 12 minuti e i broccoli in cimette a vapore o lessati 6 minuti.",
   "Servi il salmone sul riso con i broccoli conditi con olio e limone."
  ],
  "nota": "Il salmone costa di più: tienilo come cena \"speciale\" della settimana, ricco di omega-3.",
  "riserva": true
 },
 "uova-pomodoro": {
  "nome": "Uova al pomodoro con pane",
  "emoji": "🍅",
  "tempo": 20,
  "costo": 1,
  "prot": [
   "uova"
  ],
  "macro": {
   "p": "Uova",
   "c": "Pane",
   "v": "Pomodoro e insalata"
  },
  "ingr": [
   [
    "Uova",
    6,
    "pz",
    "l"
   ],
   [
    "Passata di pomodoro",
    500,
    "g",
    "d"
   ],
   [
    "Pane",
    250,
    "g",
    "d"
   ],
   [
    "Insalata a foglie",
    150,
    "g",
    "v"
   ],
   [
    "Parmigiano",
    20,
    "g",
    "l"
   ]
  ],
  "dispensa": "olio, sale, aglio, origano",
  "passi": [
   "Scalda aglio e olio in una padella larga, versa la passata e cuoci 8 minuti con sale e origano.",
   "Fai 6 piccoli incavi nel sugo e rompi in ciascuno un uovo.",
   "Copri e cuoci 6-8 minuti finché l'albume è rappreso. Aggiungi parmigiano.",
   "Servi con pane per fare la scarpetta e con un'insalata fresca."
  ],
  "nota": "Per la bimba cuoci bene gli albumi e i tuorli, finché sono sodi.",
  "riserva": true
 },
 "pasta-forno": {
  "nome": "Pasta al forno semplice",
  "emoji": "🍝",
  "tempo": 50,
  "costo": 2,
  "prot": [
   "formaggi",
   "salumi"
  ],
  "macro": {
   "p": "Mozzarella e prosciutto cotto",
   "c": "Pasta",
   "v": "Pomodoro e finocchi"
  },
  "ingr": [
   [
    "Pasta corta",
    300,
    "g",
    "d"
   ],
   [
    "Passata di pomodoro",
    400,
    "g",
    "d"
   ],
   [
    "Mozzarella",
    250,
    "g",
    "l"
   ],
   [
    "Prosciutto cotto",
    100,
    "g",
    "c"
   ],
   [
    "Parmigiano",
    40,
    "g",
    "l"
   ],
   [
    "Finocchi",
    2,
    "pz",
    "v"
   ]
  ],
  "dispensa": "olio, sale, aglio",
  "passi": [
   "Fai un sugo semplice: passata, aglio, olio, sale, 10 minuti.",
   "Lessa la pasta per 3 minuti in meno rispetto alla confezione e scolala.",
   "Mescola pasta, sugo, mozzarella a dadini e prosciutto cotto a pezzetti; versa in una pirofila.",
   "Copri con parmigiano e cuoci a 200° per 20 minuti. Servi con finocchi crudi."
  ],
  "nota": "Si prepara in anticipo la mattina e si inforna prima di pranzo.",
  "riserva": true,
  "foto": {
   "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Pasta_al_Forno_01.jpg/960px-Pasta_al_Forno_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "pagina": "https://commons.wikimedia.org/wiki/File:Pasta_al_Forno_01.jpg",
   "autore": "Blues 1911",
   "lic": "CC BY-SA 3.0"
  }
 },
 "gen1-pasta-zucca-provola": {
  "nome": "Pasta zucca e provola",
  "emoji": "🎃",
  "tempo": 40,
  "costo": 1,
  "prot": [
   "formaggi"
  ],
  "macro": {
   "p": "provola affumicata e pecorino",
   "c": "pasta corta",
   "v": "zucca, carota, sedano"
  },
  "ingr": [
   [
    "Pasta corta",
    240,
    "g",
    "d"
   ],
   [
    "Zucca",
    450,
    "g",
    "v"
   ],
   [
    "Carote",
    1,
    "pz",
    "v"
   ],
   [
    "Sedano",
    1,
    "costa",
    "v"
   ],
   [
    "Provola affumicata",
    120,
    "g",
    "l"
   ],
   [
    "Pecorino romano",
    50,
    "g",
    "l"
   ],
   [
    "Rosmarino",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, cipolla, dado vegetale",
  "passi": [
   "Metti a scaldare circa 800 ml di acqua con un cucchiaino di dado vegetale: ti servira' come brodo per cuocere la zucca e poi la pasta.",
   "Pela la zucca, togli semi e filamenti e tagliala a cubetti di 1-2 cm. Trita finemente mezza cipolla, la carota e il sedano.",
   "In una pentola larga scalda 3 cucchiai di olio e fai appassire il trito a fuoco dolce con un pizzico di sale per 5 minuti, senza farlo scurire.",
   "Unisci la zucca, aggiusta di sale e pepe, mescola un minuto e copri a filo con circa meta' del brodo caldo.",
   "Cuoci a fuoco dolce con il coperchio per circa 20 minuti, finche' la zucca e' molto morbida.",
   "Frulla tutto con il frullatore a immersione fino a una crema liscia e aggiungi un cucchiaio di rosmarino tritato fine.",
   "Intanto lessa la pasta in abbondante acqua salata e scolala 3 minuti prima del tempo indicato sulla confezione, tenendo un bicchiere di acqua di cottura.",
   "Versa la pasta nella crema e finisci la cottura mescolando e aggiungendo acqua di cottura o brodo a mestoli, per 2-3 minuti, finche' e' cremosa.",
   "A fuoco spento unisci il pecorino grattugiato e la provola a dadini, mescola con energia e lascia riposare 2-3 minuti: deve risultare filante."
  ],
  "nota": "Per la bimba frulla la crema molto liscia e usa meno pecorino (e' sapido). Adattamenti rispetto alla fonte: dosi ridotte a 3 persone (pasta 240 g invece di 400 g), meno provola e pecorino, brodo di dado al posto dell'acqua semplice. Si prepara la crema in anticipo e si finisce al volo.",
  "varianti": "Economica: sostituisci la provola con scamorza o mozzarella da pizza. Per bambini: crema passata al setaccio e pasta piccola (ditalini).",
  "fonte": {
   "nome": "GialloZafferano (blog Cuochinprogress) - Pasta zucca e provola",
   "url": "https://blog.giallozafferano.it/cuochinprogress/ricetta-pasta-zucca-e-provola/"
  },
  "mese": 1
 },
 "gen1-pollo-arancia": {
  "nome": "Petto di pollo all'arancia con carote e patate",
  "emoji": "🍊",
  "tempo": 40,
  "costo": 1,
  "prot": [
   "bianca"
  ],
  "macro": {
   "p": "petto di pollo",
   "c": "patate",
   "v": "carote"
  },
  "ingr": [
   [
    "Petto di pollo a fettine",
    480,
    "g",
    "c"
   ],
   [
    "Arance",
    2,
    "pz",
    "v"
   ],
   [
    "Burro",
    40,
    "g",
    "l"
   ],
   [
    "Farina",
    3,
    "cucchiai",
    "d"
   ],
   [
    "Patate",
    500,
    "g",
    "v"
   ],
   [
    "Carote",
    300,
    "g",
    "v"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe",
  "passi": [
   "Accendi il forno a 200 gradi. Pela le patate e tagliale a tocchetti; condiscile in una teglia con 3 cucchiai di olio, sale e pepe.",
   "Inforna le patate per 35 minuti, girandole a meta' cottura, finche' sono dorate.",
   "Pela le carote e tagliale a rondelle sottili. Lessale in acqua salata per 8 minuti oppure cuocile in padella con un filo d'olio e 3 cucchiai d'acqua, coperte, fino a che sono tenere.",
   "Lava le arance, grattugia la scorza di una sola arancia (solo la parte colorata) e spremi il succo di entrambe.",
   "Asciuga le fettine di pollo, salale e infarinale leggermente da entrambi i lati, scuotendo la farina in eccesso.",
   "Sciogli il burro in una padella ampia e rosola il pollo 2 minuti per lato a fuoco medio, senza sovrapporre le fettine.",
   "Versa succo e scorza d'arancia, abbassa la fiamma e cuoci per circa 8-10 minuti, girando le fettine, finche' il fondo diventa una crema densa che le avvolge.",
   "Salta le carote nella stessa padella o in un'altra con un filo d'olio e un po' di prezzemolo tritato per un minuto.",
   "Servi il pollo con la sua salsa, le patate croccanti e le carote."
  ],
  "nota": "Piatto dolce e delicato, piace quasi sempre ai bambini. Adattamenti rispetto alla fonte: aggiunti patate al forno e carote come contorno, scorza solo di un'arancia per non amareggiare la salsa. Le patate cuociono in forno mentre fai il resto.",
  "varianti": "Economica: usa fesa di tacchino o cosce disossate. Per bambini: taglia il pollo a straccetti e togli il prezzemolo.",
  "fonte": {
   "nome": "GialloZafferano (blog Valeria Ciccotti) - Petti di pollo all'arancia",
   "url": "https://blog.giallozafferano.it/valeriaciccotti/petti-di-pollo-allarancia/"
  },
  "mese": 1
 },
 "gen1-ribollita": {
  "nome": "Ribollita toscana con cavolo nero e cannellini",
  "emoji": "🥬",
  "tempo": 45,
  "costo": 1,
  "prot": [
   "legumi"
  ],
  "macro": {
   "p": "fagioli cannellini",
   "c": "pane raffermo e patate",
   "v": "cavolo nero, verza, carote"
  },
  "ingr": [
   [
    "Fagioli cannellini in barattolo",
    480,
    "g",
    "d"
   ],
   [
    "Cavolo nero",
    200,
    "g",
    "v"
   ],
   [
    "Cavolo verza",
    200,
    "g",
    "v"
   ],
   [
    "Carote",
    1,
    "pz",
    "v"
   ],
   [
    "Sedano",
    1,
    "costa",
    "v"
   ],
   [
    "Patate",
    1,
    "pz",
    "v"
   ],
   [
    "Passata di pomodoro",
    3,
    "cucchiai",
    "d"
   ],
   [
    "Pane",
    200,
    "g",
    "d"
   ],
   [
    "Rosmarino",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio, cipolla, dado vegetale",
  "passi": [
   "Scola i fagioli e sciacquali. Tieni da parte meta' per frullarla e meta' da lasciare interi.",
   "Trita mezza cipolla, la carota e il sedano; pela la patata e tagliala a dadini. Lava il cavolo nero togliendo la costa dura e affetta cavolo nero e verza a striscioline.",
   "In una pentola capiente scalda 3 cucchiai di olio e fai appassire il trito 5 minuti con un pizzico di sale.",
   "Aggiungi la patata, i cavoli, la passata e un litro di acqua calda con un cucchiaino di dado. Cuoci coperto a fuoco dolce per 25-30 minuti.",
   "Frulla grossolanamente meta' dei fagioli con un mestolo di brodo e unisci la crema e i fagioli interi alla zuppa; cuoci altri 10 minuti.",
   "Intanto tosta le fette di pane in forno o in padella e strofinale con uno spicchio d'aglio.",
   "Sul fondo dei piatti metti il pane tostato a pezzi e copri con la zuppa bollente; lascia riposare 5 minuti perche' il pane si ammorbidisca.",
   "Termina con rosmarino tritato, pepe e un filo di olio crudo.",
   "Per la versione ribollita vera, il giorno dopo scalda la zuppa avanzata in padella con un filo d'olio: sara' ancora piu' densa."
  ],
  "nota": "Adattamento forte rispetto alla fonte: fagioli in barattolo al posto dei secchi (niente ammollo, tempo da 3 ore a 45 minuti), dosi per 3, niente bietole. Per la bimba frulla piu' verdure per una consistenza piu' vellutata. Ottima da preparare doppia e riscaldare il giorno dopo.",
  "varianti": "Economica: usa fagioli secchi cotti nel weekend e congela le porzioni. Per bambini: frulla tutta la zuppa e servi con crostini.",
  "fonte": {
   "nome": "GialloZafferano (blog La regina del focolare) - La ribollita zuppa contadina",
   "url": "https://blog.giallozafferano.it/lareginadelfocolare/ricetta-la-ribollita-zuppa-contadina/"
  },
  "mese": 1
 },
 "gen1-merluzzo-olive-limone": {
  "nome": "Merluzzo al forno con olive, limone e patate",
  "emoji": "🐟",
  "tempo": 40,
  "costo": 2,
  "prot": [
   "pesce"
  ],
  "macro": {
   "p": "filetti di merluzzo",
   "c": "patate",
   "v": "broccoli"
  },
  "ingr": [
   [
    "Filetti di merluzzo surgelati",
    450,
    "g",
    "s"
   ],
   [
    "Olive taggiasche denocciolate",
    60,
    "g",
    "d"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ],
   [
    "Patate",
    500,
    "g",
    "v"
   ],
   [
    "Broccoli",
    400,
    "g",
    "v"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio",
  "passi": [
   "Scongela i filetti in frigo la sera prima, oppure per 1 ora in acqua fredda dentro il sacchetto. Asciugali bene con carta da cucina.",
   "Accendi il forno a 200 gradi. Pela le patate, tagliale a fettine spesse mezzo centimetro e condiscile con olio, sale e pepe in una pirofila.",
   "Inforna le patate per 15 minuti da sole.",
   "Intanto grattugia la scorza del limone e spremi meta' del succo. Tritaci prezzemolo e uno spicchio d'aglio.",
   "Estrai la pirofila, spostando le patate ai lati e adagia al centro i filetti. Cospargi con scorza, succo, aglio, prezzemolo, olive e un filo d'olio.",
   "Inforna di nuovo per 15-20 minuti, a seconda dello spessore, finche' il pesce si sfalda facilmente con la forchetta.",
   "Intanto dividi i broccoli in cimette e lessali o cuocili al vapore per 8 minuti.",
   "Condisci i broccoli con olio, sale e qualche goccia di limone.",
   "Servi il merluzzo con il fondo di cottura, le patate e i broccoli."
  ],
  "nota": "Adattamenti rispetto alla fonte: dosi per 3 (450 g di pesce), niente capperi (troppo sapidi per la bimba), aggiunti patate e broccoli come contorno cotti in contemporanea. Controlla bene le lische prima di servire alla bimba.",
  "varianti": "Economica: usa platessa o nasello surgelato. Per bambini: togli le olive dalla sua porzione e servi con un cucchiaio di purea di patate.",
  "fonte": {
   "nome": "GialloZafferano (blog Pelle di pollo) - Filetti di merluzzo al forno con olive e limone",
   "url": "https://blog.giallozafferano.it/pelledipollo/filetti-di-merluzzo-al-forno-con-olive-e-limone/"
  },
  "mese": 1
 },
 "gen1-uova-cocotte-spinaci": {
  "nome": "Uova in cocotte su letto di spinaci con pane tostato",
  "emoji": "🥚",
  "tempo": 30,
  "costo": 1,
  "prot": [
   "uova",
   "formaggi"
  ],
  "macro": {
   "p": "uova e parmigiano",
   "c": "pane tostato",
   "v": "spinaci"
  },
  "ingr": [
   [
    "Spinaci surgelati",
    450,
    "g",
    "s"
   ],
   [
    "Uova",
    6,
    "pz",
    "l"
   ],
   [
    "Parmigiano",
    40,
    "g",
    "l"
   ],
   [
    "Latte",
    4,
    "cucchiai",
    "l"
   ],
   [
    "Burro",
    20,
    "g",
    "l"
   ],
   [
    "Pane",
    150,
    "g",
    "d"
   ],
   [
    "Insalata a foglie",
    100,
    "g",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, noce moscata",
  "passi": [
   "Accendi il forno statico a 180 gradi. Metti in pentola gli spinaci surgelati con un goccio d'acqua e cuocili 8 minuti coperti, poi scolali.",
   "Strizzali molto bene in un canovaccio o schiacciandoli in un colino: l'acqua rimasta renderebbe tutto liquido.",
   "In una ciotola mescola gli spinaci con meta' parmigiano, il latte, sale, pepe e una grattata di noce moscata.",
   "Ungi con poco burro 3 pirofiline individuali (o una pirofila ovale) e distribuisci gli spinaci, formando 2 incavi in ogni cocotte.",
   "Rompi un uovo in ogni incavo, cosi' ne avrai 2 a testa. Aggiungi un pizzico di sale e il parmigiano rimasto, senza coprire i tuorli.",
   "Inforna per 12-14 minuti, finche' l'albume e' bianco e il tuorlo ancora morbido; per la bimba prolunga di 3-4 minuti per tuorlo ben cotto.",
   "Mentre cuociono, taglia il pane a fette e tostalo in forno o nel tostapane, strofinandolo con un po' d'olio.",
   "Condisci l'insalata con olio e sale.",
   "Servi subito le cocotte calde con il pane da intingere nel tuorlo e l'insalata."
  ],
  "nota": "Adattamenti rispetto alla fonte: dosi per 3 persone (2 uova a testa), besciamella sostituita da latte, aggiunti pane e insalata per renderlo piatto completo. Per la bimba cuoci le uova fino a tuorlo sodo.",
  "varianti": "Economica: usa 1 uovo a testa piu' una frittata di avanzi. Per bambini: fai tante mini cocotte in stampini da muffin.",
  "fonte": {
   "nome": "GialloZafferano (blog Le ricette di Bea) - Uova in cocotte",
   "url": "https://blog.giallozafferano.it/lericettedibea/uova-in-cocotte/"
  },
  "mese": 1
 },
 "gen1-risotto-agrumi": {
  "nome": "Risotto agli agrumi con parmigiano",
  "emoji": "🍋",
  "tempo": 40,
  "costo": 1,
  "prot": [
   "formaggi"
  ],
  "macro": {
   "p": "parmigiano e burro",
   "c": "riso",
   "v": "arancia, mandarini, limone"
  },
  "ingr": [
   [
    "Riso Carnaroli o Arborio",
    210,
    "g",
    "d"
   ],
   [
    "Arance",
    1,
    "pz",
    "v"
   ],
   [
    "Mandarini",
    2,
    "pz",
    "v"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ],
   [
    "Burro",
    30,
    "g",
    "l"
   ],
   [
    "Parmigiano",
    50,
    "g",
    "l"
   ],
   [
    "Finocchi",
    1,
    "pz",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, cipolla, dado vegetale",
  "passi": [
   "Prepara circa 800 ml di brodo vegetale con il dado e tienilo caldo a fuoco basso.",
   "Lava bene gli agrumi (meglio non trattati). Grattugia la scorza di arancia, di 1 mandarino e di mezzo limone, poi spremi arancia e mandarini.",
   "Pulisci il finocchio e taglialo a fettine sottilissime: servira' per un'insalata fresca di contorno, condita con olio, sale, un filo di succo di limone e qualche spicchio di mandarino.",
   "Trita fine mezza cipolla e fai appassire a fuoco dolce in 2 cucchiai di olio con un pizzico di sale per 4 minuti.",
   "Aggiungi il riso e tostalo 2 minuti mescolando, finche' i chicchi diventano lucidi e caldi.",
   "Versa il brodo un mestolo alla volta, mescolando spesso, e attendi che sia assorbito prima di aggiungerne altro. Il tempo totale e' circa 16-18 minuti.",
   "Quando il riso e' quasi cotto (circa 3 minuti prima della fine) unisci il succo di arancia e mandarini e meta' delle scorze.",
   "Spegni il fuoco, manteca con burro freddo e parmigiano, mescolando con energia.",
   "Copri e lascia riposare 2 minuti. Servi con la scorza rimasta e l'insalata di finocchi a parte."
  ],
  "nota": "Adattamenti rispetto alla fonte: dosi per 3 persone (210 g di riso invece di 300 g), aggiunto parmigiano per portare la proteina e un contorno di finocchi e mandarini. Usa scorze solo della parte colorata: la parte bianca e' amara. Dolce e profumato, di solito piace alla bimba.",
  "varianti": "Economica: solo arance e limone. Per bambini: meno scorza di limone, piu' succo d'arancia e un po' di burro in piu'.",
  "fonte": {
   "nome": "GialloZafferano (blog Arancia e zenzero) - Risotto agli agrumi",
   "url": "https://blog.giallozafferano.it/aranciaezenzero/ricetta-risotto-agli-agrumi/"
  },
  "mese": 1
 },
 "gen1-torta-zucca-speck": {
  "nome": "Torta salata di zucca, speck e provola con insalata",
  "emoji": "🥧",
  "tempo": 60,
  "costo": 2,
  "prot": [
   "formaggi",
   "salumi"
  ],
  "macro": {
   "p": "provola e speck",
   "c": "pasta sfoglia",
   "v": "zucca e insalata"
  },
  "ingr": [
   [
    "Pasta sfoglia rotonda",
    1,
    "pz",
    "d"
   ],
   [
    "Zucca",
    600,
    "g",
    "v"
   ],
   [
    "Speck a fette",
    120,
    "g",
    "c"
   ],
   [
    "Provola",
    150,
    "g",
    "l"
   ],
   [
    "Rosmarino",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Insalata a foglie",
    150,
    "g",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe",
  "passi": [
   "Accendi il forno statico a 180 gradi. Tira fuori la sfoglia dal frigo 10 minuti prima per renderla maneggevole.",
   "Pela la zucca, elimina semi e filamenti e tagliala a cubetti di 1-2 cm.",
   "In una padella ampia scalda 2 cucchiai di olio con un rametto di rosmarino e cuoci la zucca a fuoco medio-alto per 6-8 minuti, con sale e pepe, finche' si ammorbidisce ma tiene la forma.",
   "Spegni e lascia intiepidire, eliminando il rosmarino.",
   "Rivesti uno stampo da 26 cm con la sfoglia (con la sua carta da forno) e bucherellala con una forchetta.",
   "Distribuisci sul fondo lo speck tagliato a listarelle e la provola a tocchetti.",
   "Versa la zucca e ripiega i bordi di pasta verso l'interno, a coprire parzialmente il ripieno.",
   "Cuoci nella parte medio-bassa del forno per 35-40 minuti, fino a doratura e provola fusa.",
   "Lascia riposare 10 minuti, taglia a spicchi e servi tiepida con l'insalata condita con olio e sale."
  ],
  "nota": "Adattamenti rispetto alla fonte: dosi per 3 (la fonte e' per 2), zucca 600 g e speck 120 g per un piatto unico, senza gorgonzola per la bimba. Se avanza, il giorno dopo e' ottima anche fredda.",
  "varianti": "Economica: sostituisci lo speck con prosciutto cotto e la provola con mozzarella ben scolata. Per bambini: ritaglia la sfoglia in quadrotti ripieni, come fagottini.",
  "fonte": {
   "nome": "GialloZafferano (blog Cozze e mandarini) - Torta salata zucca, speck e provola",
   "url": "https://blog.giallozafferano.it/cozzeemandarini/ricetta-torta-salata-zucca-speck-e-provola/"
  },
  "mese": 1
 },
 "gen1-brasato-pure": {
  "nome": "Brasato di manzo con carote e purè di patate",
  "emoji": "🥩",
  "tempo": 200,
  "costo": 3,
  "prot": [
   "rossa"
  ],
  "macro": {
   "p": "manzo (cappello del prete o polpa)",
   "c": "purè di patate",
   "v": "carote, sedano, cipolla"
  },
  "ingr": [
   [
    "Manzo da brasato",
    800,
    "g",
    "c"
   ],
   [
    "Cipolle",
    1,
    "pz",
    "v"
   ],
   [
    "Carote",
    3,
    "pz",
    "v"
   ],
   [
    "Sedano",
    2,
    "costa",
    "v"
   ],
   [
    "Vino rosso",
    500,
    "ml",
    "d"
   ],
   [
    "Passata di pomodoro",
    1,
    "cucchiai",
    "d"
   ],
   [
    "Rosmarino",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Salvia",
    4,
    "foglia",
    "v"
   ],
   [
    "Patate",
    800,
    "g",
    "v"
   ],
   [
    "Latte",
    150,
    "ml",
    "l"
   ],
   [
    "Burro",
    40,
    "g",
    "l"
   ],
   [
    "Parmigiano",
    40,
    "g",
    "l"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio, zucchero",
  "passi": [
   "Togli la carne dal frigo 30 minuti prima. Asciugala e salala. Taglia cipolla, 1 carota e il sedano a pezzi grossi.",
   "In una casseruola dal fondo spesso scalda 3 cucchiai di olio e rosola il manzo 3-4 minuti per lato, fino a una bella crosticina scura. Mettilo da parte.",
   "Nello stesso fondo rosola le verdure per 5 minuti con uno spicchio d'aglio e un pizzico di sale; unisci la passata e mescola un minuto.",
   "Rimetti la carne, versa il vino, aggiungi rosmarino, salvia, un cucchiaino di zucchero e un mestolo d'acqua calda.",
   "Copri con il coperchio e cuoci a fuoco molto basso per circa 2 ore e mezza, girando la carne ogni 30 minuti e aggiungendo acqua calda se si asciuga troppo.",
   "Dopo 1 ora e mezza aggiungi le 2 carote rimaste a pezzi, per averle morbide ma intere.",
   "Mezz'ora prima della fine lessa le patate pelate in acqua salata per 25 minuti; scolale, schiacciale e lavorale con burro, latte caldo, parmigiano e sale.",
   "Togli la carne e le carote, filtra il fondo e riducilo a fuoco vivace per 5 minuti con una noce di burro per renderlo lucido.",
   "Affetta il brasato a fette spesse, napparlo con la salsa e servilo con carote e purè."
  ],
  "nota": "Adattamenti rispetto alla fonte: dosi per 3 (800 g di carne), aggiunte carote intere nella cottura e purè come contorno; vino ridotto a 500 ml. Il vino evapora in cottura, ma per la bimba puoi usare meta' vino e meta' brodo. Si prepara anche il giorno prima: e' ancora piu' buono riscaldato.",
  "varianti": "Economica: usa muscolo o punta di petto di manzo. Per bambini: sostituisci il vino con brodo di manzo e frulla le verdure nel fondo per una salsa vellutata.",
  "fonte": {
   "nome": "GialloZafferano (blog Gess in cucina) - Brasato di manzo",
   "url": "https://blog.giallozafferano.it/gessincucina/ricetta-brasato-di-manzo/"
  },
  "mese": 1
 },
 "gen1-vellutata-porri": {
  "nome": "Vellutata di porri e patate con crostini di fontina",
  "emoji": "🥣",
  "tempo": 45,
  "costo": 1,
  "prot": [
   "formaggi"
  ],
  "macro": {
   "p": "fontina e parmigiano",
   "c": "patate e pane",
   "v": "porri"
  },
  "ingr": [
   [
    "Porri",
    4,
    "pz",
    "v"
   ],
   [
    "Patate",
    400,
    "g",
    "v"
   ],
   [
    "Burro",
    20,
    "g",
    "l"
   ],
   [
    "Pane",
    150,
    "g",
    "d"
   ],
   [
    "Fontina",
    100,
    "g",
    "l"
   ],
   [
    "Parmigiano",
    30,
    "g",
    "l"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, dado vegetale",
  "passi": [
   "Prepara circa 900 ml di brodo vegetale con il dado e tienilo caldo.",
   "Pulisci i porri eliminando radici, foglie esterne dure e la parte verde piu' scura; tagliali a rondelle sottili e sciacquali bene in una ciotola d'acqua per eliminare la terra.",
   "Pela le patate e tagliale a tocchetti.",
   "In una pentola scalda burro e 2 cucchiai di olio e fai stufare i porri a fuoco dolce per 8 minuti, senza farli colorire.",
   "Aggiungi le patate, falle insaporire 3 minuti e copri con il brodo.",
   "Porta a bollore, abbassa la fiamma e cuoci coperto per 25 minuti, finche' le patate si sfaldano.",
   "Frulla con il frullatore a immersione fino a una crema liscia; regola sale e densita' con un po' di brodo.",
   "Accendi il forno in modalita' grill. Taglia il pane a fette, coprile con fontina a lamelle e gratinale 4-5 minuti, fino a formaggio fuso e leggermente dorato.",
   "Servi la vellutata calda con un filo d'olio, pepe, parmigiano e i crostini di fontina."
  ],
  "nota": "Adattamenti rispetto alla fonte: dosi per 3 persone e crostini gratinati alla fontina, per avere la proteina dei formaggi. Per la bimba lascia la vellutata un po' piu' liquida e servi i crostini a bastoncini da intingere.",
  "varianti": "Economica: sostituisci la fontina con formaggio sottilette o provola. Per bambini: aggiungi una carota per addolcire e un cucchiaio di ricotta nel piatto.",
  "fonte": {
   "nome": "GialloZafferano (blog Anna Torte) - Vellutata porri e patate con crostini",
   "url": "https://blog.giallozafferano.it/annatorte/vellutata-porri-e-patate-con-crostini/"
  },
  "mese": 1
 },
 "gen2-orecchiette-cime-rapa": {
  "nome": "Orecchiette con cime di rapa e acciughe",
  "emoji": "🍝",
  "tempo": 30,
  "costo": 1,
  "prot": [
   "pesce"
  ],
  "macro": {
   "p": "acciughe sott'olio",
   "c": "orecchiette",
   "v": "cime di rapa"
  },
  "ingr": [
   [
    "Orecchiette",
    240,
    "g",
    "d"
   ],
   [
    "Cime di rapa",
    700,
    "g",
    "v"
   ],
   [
    "Acciughe sott'olio",
    40,
    "g",
    "d"
   ],
   [
    "Pangrattato",
    3,
    "cucchiai",
    "d"
   ]
  ],
  "dispensa": "olio extravergine, sale, aglio",
  "passi": [
   "Pulisci le cime di rapa tenendo le foglie tenere, le cimette e i gambi piu' sottili; scarta i gambi duri e legnosi. Lavale in abbondante acqua fredda e scolale.",
   "Porta a bollore una pentola capiente con 3 litri d'acqua e sala poco: le acciughe daranno gia' sapore al condimento.",
   "Tosta il pangrattato in una padella asciutta con un cucchiaio d'olio per 3-4 minuti a fuoco medio, mescolando, finche' e' dorato. Mettilo da parte: sostituisce il formaggio ed e' il tocco che piace ai bambini.",
   "Butta nell'acqua prima le orecchiette; dopo 3 minuti aggiungi le cime di rapa. Cuoci tutto insieme per il tempo della pasta (circa 10-11 minuti), cosi' scoli un'unica volta.",
   "Intanto in una padella larga scalda 4 cucchiai d'olio con 2 spicchi d'aglio schiacciati a fuoco dolce per 2 minuti, senza farli bruciare.",
   "Aggiungi le acciughe sgocciolate e mescola con il cucchiaio di legno per 1-2 minuti: devono sciogliersi quasi del tutto. Togli l'aglio.",
   "Scola pasta e verdura con la schiumarola direttamente nella padella, tenendo mezzo bicchiere d'acqua di cottura.",
   "Salta tutto a fuoco vivace per 1-2 minuti schiacciando un po' le cime con il cucchiaio e aggiungendo l'acqua di cottura finche' il condimento diventa cremoso.",
   "Servi subito con il pangrattato tostato sopra."
  ],
  "nota": "Per la bimba tieni a parte una porzione e riduci le acciughe: il gusto resta delicato e il pangrattato croccante aiuta. Adattamenti rispetto alla fonte (ricetta per 2 persone): dosi riportate a 3, peperoncino omesso e aggiunto il pangrattato tostato. Cime di rapa e pasta cuociono insieme come nella fonte.",
  "varianti": "Per i bambini: ometti le acciughe e condisci con aglio, olio e una manciata di Parmigiano. Economica: usa broccoli o cavolo nero al posto delle cime di rapa.",
  "fonte": {
   "nome": "GialloZafferano (blog) - Orecchiette con cime di rapa",
   "url": "https://blog.giallozafferano.it/cucinaconpassione/ricetta-orecchiette-con-cime-di-rapa/"
  },
  "mese": 1
 },
 "gen2-lonza-radicchio-scamorza": {
  "nome": "Fettine di lonza di maiale al radicchio e scamorza con patate al forno",
  "emoji": "🥩",
  "tempo": 40,
  "costo": 2,
  "prot": [
   "suino",
   "formaggi"
  ],
  "macro": {
   "p": "lonza di maiale e scamorza",
   "c": "patate al forno",
   "v": "radicchio rosso"
  },
  "ingr": [
   [
    "Fettine di lonza di maiale",
    450,
    "g",
    "c"
   ],
   [
    "Radicchio rosso",
    350,
    "g",
    "v"
   ],
   [
    "Scamorza affumicata",
    120,
    "g",
    "l"
   ],
   [
    "Farina",
    3,
    "cucchiai",
    "d"
   ],
   [
    "Patate",
    600,
    "g",
    "v"
   ],
   [
    "Rosmarino",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, cipolla",
  "passi": [
   "Accendi il forno a 220 C ventilato. Sbuccia le patate, tagliale a spicchi regolari di circa 2 cm e mettile in una teglia con carta forno.",
   "Condiscile con 3 cucchiai d'olio, sale e rosmarino tritato, mescola con le mani e infornale subito: ci vorranno 30-35 minuti, girandole a meta' cottura.",
   "Taglia a meta' le fettine di lonza se sono molto larghe, battile appena e infarinale su entrambi i lati scuotendo via l'eccesso.",
   "Rosola la carne in una padella larga con un filo d'olio, 2-3 minuti per lato a fiamma vivace. Salala e mettila su un piatto.",
   "Nella stessa padella fai appassire mezza cipolla tritata con 2 cucchiai d'olio per 3 minuti, poi aggiungi il radicchio tagliato a striscioline.",
   "Sala e stufa il radicchio a fuoco medio per 5-6 minuti, aggiungendo 2 cucchiai d'acqua se si attacca: deve ammorbidirsi e perdere l'amaro.",
   "Rimetti le fettine nel radicchio, aggiungi un po' di rosmarino e distribuisci sopra la scamorza a fette sottili. Pepa.",
   "Copri con il coperchio, abbassa la fiamma e cuoci 3-4 minuti finche' il formaggio e' fuso. Evita di cuocere troppo la lonza, che altrimenti diventa asciutta.",
   "Servi con le patate croccanti appena sfornate."
  ],
  "nota": "Per la bimba: tieni da parte una porzione senza radicchio (solo carne e scamorza fusa) e metti il radicchio sul suo piatto in piccola quantita'. Adattamento rispetto alla fonte: la ricetta originale usa fettine di vitello; qui, come suggerisce la fonte stessa, la lonza di maiale, e dosi riportate a 3 persone con contorno di patate aggiunto.",
  "varianti": "Economica: provola dolce al posto della scamorza affumicata. Per bambini: scamorza dolce e radicchio chiaro stufato piu' a lungo.",
  "fonte": {
   "nome": "GialloZafferano (blog) - Fettine di vitello al radicchio e scamorza (variante con lonza di maiale)",
   "url": "https://blog.giallozafferano.it/pelledipollo/fettine-di-vitello-al-radicchio-e-scamorza/"
  },
  "mese": 1
 },
 "gen2-sformato-carciofi-patate": {
  "nome": "Sformato di carciofi, patate e scamorza",
  "emoji": "🥔",
  "tempo": 45,
  "costo": 2,
  "prot": [
   "formaggi",
   "uova"
  ],
  "macro": {
   "p": "scamorza, uova e parmigiano",
   "c": "patate",
   "v": "carciofi"
  },
  "ingr": [
   [
    "Patate",
    450,
    "g",
    "v"
   ],
   [
    "Carciofi",
    5,
    "pz",
    "v"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ],
   [
    "Scamorza",
    180,
    "g",
    "l"
   ],
   [
    "Parmigiano",
    40,
    "g",
    "l"
   ],
   [
    "Uova",
    1,
    "pz",
    "l"
   ],
   [
    "Latte",
    4,
    "cucchiai",
    "l"
   ],
   [
    "Pangrattato",
    3,
    "cucchiai",
    "d"
   ],
   [
    "Burro",
    15,
    "g",
    "l"
   ],
   [
    "Insalata a foglie",
    150,
    "g",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio",
  "passi": [
   "Accendi il forno a 200 C ventilato. Sbuccia le patate e tagliale a fette sottili di 3 mm (con la mandolina e' piu' rapido), disponile su una teglia con carta forno, salale e spennellale con olio.",
   "Infornale per 10-12 minuti, finche' sono appena dorate e tenere, poi abbassa il forno a 180 C statico.",
   "Intanto riempi una ciotola d'acqua con il succo del limone. Pulisci i carciofi eliminando foglie esterne dure, punte e peluria interna, e immergili subito nell'acqua acidulata affettandoli sottilmente.",
   "Scalda 2 cucchiai d'olio con uno spicchio d'aglio, aggiungi i carciofi scolati, sala, pepa, aggiungi 3 cucchiai d'acqua e cuoci coperto a fuoco medio per 8-10 minuti, finche' sono teneri. Elimina l'aglio.",
   "Sbatti l'uovo con il latte, un pizzico di sale e meta' del parmigiano. Taglia la scamorza a fette sottili.",
   "Imburra una pirofila di circa 22x22 cm e spolverala con un cucchiaio di pangrattato.",
   "Forma gli strati: patate, carciofi, scamorza e qualche cucchiaio di salsa all'uovo; ripeti fino a finire gli ingredienti, chiudendo con scamorza e salsa.",
   "Mescola il resto di parmigiano con il pangrattato, spolverizza sopra e aggiungi un filo d'olio. Cuoci a 180 C per 15 minuti, poi 3-4 minuti in modalita' grill per gratinare.",
   "Lascia riposare 5 minuti prima di tagliare e servi con l'insalata condita."
  ],
  "nota": "Le patate possono essere pronte in anticipo (anche al mattino) cosi' la sera si assembla soltanto. Per la bimba taglia la porzione a quadrotti: la scamorza filante di solito conquista subito. Adattamenti rispetto alla fonte: la fonte (4 persone) prevede 45 minuti solo di preparazione; qui le patate sono sottili e cuociono mentre si saltano i carciofi, e la menta e' omessa. Aggiunta l'insalata come verdura fresca.",
  "varianti": "Economica: carciofi surgelati (spicchi) e provola al posto della scamorza. Per bambini: ometti la menta e aggiungi dadini di prosciutto cotto.",
  "fonte": {
   "nome": "GialloZafferano (blog) - Parmigiana di carciofi e patate (sformato di carciofi e patate)",
   "url": "https://blog.giallozafferano.it/ilchiccodimais/parmigiana-di-carciofi-e-patate-ricetta-vegetariana/"
  },
  "mese": 1
 },
 "gen2-orata-carciofi-patate": {
  "nome": "Filetti di orata al forno con carciofi, patate e limone",
  "emoji": "🐟",
  "tempo": 45,
  "costo": 3,
  "prot": [
   "pesce"
  ],
  "macro": {
   "p": "filetti di orata",
   "c": "patate al forno",
   "v": "carciofi"
  },
  "ingr": [
   [
    "Filetti di orata",
    450,
    "g",
    "c"
   ],
   [
    "Carciofi",
    4,
    "pz",
    "v"
   ],
   [
    "Patate",
    500,
    "g",
    "v"
   ],
   [
    "Limone",
    2,
    "pz",
    "v"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Pangrattato",
    3,
    "cucchiai",
    "d"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio",
  "passi": [
   "Accendi il forno a 200 C ventilato. Sbuccia le patate e tagliale a fettine sottili di circa 3 mm; condiscile in una teglia con 2 cucchiai d'olio e sale e infornale subito per 15 minuti.",
   "Prepara dell'acqua con il succo di mezzo limone. Pulisci i carciofi eliminando foglie dure, punte e peluria, tagliali a spicchi sottili e mettili nell'acqua acidulata.",
   "Scalda in padella 2 cucchiai d'olio con uno spicchio d'aglio, aggiungi i carciofi scolati, sala, aggiungi un goccio d'acqua e cuoci coperto per circa 10 minuti finche' sono teneri.",
   "Se i filetti sono surgelati, scongelali in frigo la notte prima; sciacquali, asciugali con carta da cucina e controlla che non ci siano lische.",
   "Mescola il pangrattato con prezzemolo tritato, la scorza grattugiata di un limone, un filo d'olio, sale e pepe.",
   "Togli la teglia dal forno, sposta le patate ai lati e adagia al centro i filetti di orata, con la pelle verso il basso.",
   "Aggiungi i carciofi saltati accanto ai filetti, condisci il pesce con sale, pepe, un filo d'olio e distribuisci sopra il pangrattato aromatico.",
   "Inforna di nuovo per 12-15 minuti (180 C se il pesce e' molto sottile) finche' la panatura e' dorata e il pesce si sfalda.",
   "Servi con spicchi di limone."
  ],
  "nota": "Con il pangrattato in superficie la polpa resta morbida e il sapore e' delicato: piace anche alla bimba. Controlla le lische prima di servire. Adattamenti rispetto alla fonte (2 persone, solo carciofi): dosi per 3, aggiunte patate come carboidrato e pangrattato aromatico, timo e maggiorana sostituiti da prezzemolo.",
  "varianti": "Economica: filetti di merluzzo o platessa surgelati al posto dell'orata. Per bambini: patate a bastoncini e pesce senza erbe.",
  "fonte": {
   "nome": "GialloZafferano (blog) - Filetti di orata con carciofi, erbe e limone",
   "url": "https://blog.giallozafferano.it/pelledipollo/ricetta-filetti-di-orata-con-carciofi-erbe-e-limone/"
  },
  "mese": 1
 },
 "gen2-polpette-ceci-spinaci": {
  "nome": "Polpette di ceci e spinaci al forno con salsa allo yogurt",
  "emoji": "🧆",
  "tempo": 40,
  "costo": 1,
  "prot": [
   "legumi",
   "uova"
  ],
  "macro": {
   "p": "ceci e uova",
   "c": "pangrattato e pane",
   "v": "spinaci e insalata di radicchio"
  },
  "ingr": [
   [
    "Ceci in scatola",
    480,
    "g",
    "d"
   ],
   [
    "Spinaci surgelati",
    250,
    "g",
    "s"
   ],
   [
    "Uova",
    1,
    "pz",
    "l"
   ],
   [
    "Parmigiano",
    30,
    "g",
    "l"
   ],
   [
    "Pangrattato",
    8,
    "cucchiai",
    "d"
   ],
   [
    "Yogurt bianco",
    1,
    "vasetto",
    "l"
   ],
   [
    "Radicchio rosso",
    150,
    "g",
    "v"
   ],
   [
    "Pane",
    150,
    "g",
    "d"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio",
  "passi": [
   "Accendi il forno a 200 C ventilato e fodera una teglia con carta forno.",
   "Cuoci gli spinaci surgelati in padella con un cucchiaio d'olio e uno spicchio d'aglio per 6-7 minuti, finche' l'acqua e' evaporata. Lasciali intiepidire e strizzali bene.",
   "Scola i ceci e sciacquali; frullali a scatti o schiacciali con la forchetta, lasciando una consistenza un po' granulosa.",
   "Tritali con gli spinaci e unisci in ciotola: ceci, spinaci, uovo, parmigiano, 4 cucchiai di pangrattato, pepe e un pizzico di sale.",
   "Impasta e, se e' troppo morbido, aggiungi pangrattato; deve potersi modellare. Forma circa 14 polpette da 40-50 g e passale nel pangrattato rimasto.",
   "Disponile sulla teglia, spruzzale d'olio e cuocile per 18-20 minuti, girandole a meta' cottura, finche' sono dorate.",
   "Intanto mescola lo yogurt con un pizzico di sale, un cucchiaio d'olio e un po' di succo di limone se ce n'e' in casa (o un po' d'aglio in polvere).",
   "Affetta sottilmente il radicchio e condiscilo con olio e sale per l'insalata; scalda il pane in forno 5 minuti.",
   "Servi le polpette calde con la salsa e l'insalata."
  ],
  "nota": "Le polpette si preparano in anticipo e si scaldano anche il giorno dopo; per la scuola vanno bene fredde. Adattamenti rispetto alla fonte: coste sostituite da spinaci surgelati (pratici e di stagione), dosi per 3 persone, aggiunti salsa yogurt, pane e insalata di radicchio per completare il piatto.",
  "varianti": "Economica: ceci secchi ammollati e cotti in casa. Per bambini: polpette piu' piccole servite con ketchup o passata.",
  "fonte": {
   "nome": "GialloZafferano (blog) - Polpette di ceci e coste al forno o in friggitrice ad aria",
   "url": "https://blog.giallozafferano.it/crisemaxincucina/ricetta-polpette-di-ceci-e-coste-al-forno-o-in-friggitrice-ad-aria/"
  },
  "mese": 1
 },
 "gen2r-risotto-porri-taleggio": {
  "nome": "Risotto cremoso con porri e taleggio, porri croccanti",
  "emoji": "🍚",
  "tempo": 70,
  "costo": 2,
  "prot": [
   "formaggi"
  ],
  "macro": {
   "p": "taleggio",
   "c": "riso Carnaroli",
   "v": "porri"
  },
  "ingr": [
   [
    "Riso Carnaroli o Arborio",
    210,
    "g",
    "d"
   ],
   [
    "Porri",
    300,
    "g",
    "v"
   ],
   [
    "Taleggio",
    120,
    "g",
    "l"
   ],
   [
    "Carote",
    60,
    "g",
    "v"
   ],
   [
    "Sedano",
    1,
    "costa",
    "v"
   ],
   [
    "Farina",
    40,
    "g",
    "d"
   ],
   [
    "Olio di semi di arachide",
    300,
    "ml",
    "d"
   ],
   [
    "Erba cipollina",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe",
  "passi": [
   "Pulisci i porri tenendo solo la parte bianca e verde chiaro, lavali bene tra gli strati e dividili in tre parti: circa 110 g per il brodo, 110 g per la crema e 80 g per la decorazione croccante.",
   "Prepara il brodo: porta a bollore circa 1,5 litri d'acqua con i 110 g di porri tagliati a pezzi, la carota e la costa di sedano, un pizzico di sale; lascia sobbollire 20 minuti a fuoco medio e tieni il brodo caldo.",
   "Crema di porri: affetta a rondelle sottili i 110 g di porri, falli appassire in una padella con un filo d'olio, sale, pepe e un goccio d'acqua per circa 15 minuti, finche' diventano morbidissimi. Frullali con il frullatore a immersione fino a una crema liscia.",
   "Porri croccanti: taglia gli 80 g restanti a julienne molto sottile, infarinali leggermente e scuotili in un colino per eliminare la farina in eccesso. Scalda l'olio di semi a circa 150 gradi (un pezzetto di porro deve sfrigolare piano) e friggi per 2-3 minuti, mescolando, fino a doratura chiara. Scola su carta assorbente.",
   "Tosta il riso a secco in un tegame largo con un pizzico di sale per 2 minuti, mescolando, finche' i chicchi sono caldi e un po' traslucidi.",
   "Cuoci il risotto aggiungendo un mestolo di brodo bollente alla volta e mescolando spesso; ci vogliono circa 16-17 minuti in tutto.",
   "Quando mancano 2 minuti alla fine, incorpora la crema di porri e porta a cottura, tenendo il risotto morbido e un po' all'onda.",
   "Spegni il fuoco, aggiungi il taleggio a cubetti piccoli e un filo d'olio crudo, copri 1 minuto e poi manteca con energia scuotendo il tegame fino a ottenere una crema lucida.",
   "Servi subito, distribuendo sopra i porri croccanti e l'erba cipollina tritata, cosi' restano croccanti."
  ],
  "nota": "Per la bimba togli l'erba cipollina e lascia i porri croccanti a parte come 'patatine': spesso piacciono. La crema di porri si prepara anche il giorno prima. Adattamenti rispetto alla fonte: dosi ridotte da 4 a 3 persone, farina 00 al posto della farina di riso, olio di arachide invece di girasole.",
  "varianti": "Variante economica e veloce: niente frittura, i porri croccanti si sostituiscono con pangrattato tostato in padella con un filo d'olio. Per i piu' piccoli si puo' usare fontina dolce al posto del taleggio.",
  "fonte": {
   "nome": "GialloZafferano - Risotto cremoso con porri e taleggio",
   "url": "https://ricette.giallozafferano.it/Risotto-cremoso-con-porri-e-taleggio.html"
  },
  "mese": 1
 },
 "gen2-straccetti-pollo-radicchio": {
  "nome": "Straccetti di pollo al radicchio e noci con patate arrosto",
  "emoji": "🍗",
  "tempo": 45,
  "costo": 2,
  "prot": [
   "bianca"
  ],
  "macro": {
   "p": "petto di pollo",
   "c": "patate arrosto",
   "v": "radicchio rosso"
  },
  "ingr": [
   [
    "Petto di pollo",
    450,
    "g",
    "c"
   ],
   [
    "Radicchio rosso",
    350,
    "g",
    "v"
   ],
   [
    "Noci",
    40,
    "g",
    "d"
   ],
   [
    "Aceto balsamico",
    2,
    "cucchiai",
    "d"
   ],
   [
    "Farina",
    3,
    "cucchiai",
    "d"
   ],
   [
    "Patate",
    650,
    "g",
    "v"
   ],
   [
    "Rosmarino",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio, prezzemolo secco",
  "passi": [
   "Accendi il forno a 220 C ventilato. Sbuccia le patate, tagliale a cubotti di 2 cm e condiscile in teglia con 3 cucchiai d'olio, sale e rosmarino tritato.",
   "Infornale per 35 minuti circa, mescolandole a meta' cottura, finche' sono dorate e croccanti.",
   "Pulisci il petto di pollo, tagliandolo a straccetti larghi come un dito e lunghi circa 5 cm. Taglia il radicchio a striscioline e trita grossolanamente le noci.",
   "In una padella larga scalda 2 cucchiai d'olio con uno spicchio d'aglio schiacciato. Aggiungi il radicchio, sala e pepa e cuoci a fuoco medio per 5-6 minuti. Mettilo da parte e togli l'aglio.",
   "Infarina il pollo e scuoti l'eccesso. Scalda ancora un po' d'olio nella stessa padella a fuoco vivo.",
   "Rosola gli straccetti per 3-4 minuti, mescolando spesso, finche' sono dorati e cotti all'interno; non farli stracuocere altrimenti si seccano.",
   "Rimetti il radicchio in padella, aggiungi le noci, regola di sale e pepe e prosegui 2 minuti.",
   "Irrora con l'aceto balsamico, fallo restringere per 30 secondi mescolando e spegni.",
   "Servi gli straccetti con le patate arrosto."
  ],
  "nota": "Per la bimba riduci il radicchio e aggiungi un cucchiaino di miele all'aceto se il sapore e' troppo deciso; le noci possono essere tritate finemente. Adattamenti rispetto alla fonte (2 persone): dosi per 3, glassa di balsamico sostituita da aceto balsamico ridotto in padella, aggiunte patate arrosto come carboidrato.",
  "varianti": "Economica: petto di tacchino al posto del pollo. Per bambini: straccetti solo con mele a cubetti al posto delle noci.",
  "fonte": {
   "nome": "GialloZafferano (blog) - Straccetti di pollo al radicchio e noci",
   "url": "https://blog.giallozafferano.it/pelledipollo/straccetti-di-pollo-al-radicchio-noci/"
  },
  "mese": 1
 },
 "gen2-arrosto-tacchino-pancetta": {
  "nome": "Arrosto di tacchino alla pancetta con patate e verdure al forno",
  "emoji": "🦃",
  "tempo": 125,
  "costo": 2,
  "prot": [
   "bianca",
   "salumi"
  ],
  "macro": {
   "p": "fesa di tacchino e pancetta",
   "c": "patate al forno",
   "v": "carote e sedano"
  },
  "ingr": [
   [
    "Fesa di tacchino intera",
    750,
    "g",
    "c"
   ],
   [
    "Pancetta a fettine sottili",
    100,
    "g",
    "c"
   ],
   [
    "Carote",
    2,
    "pz",
    "v"
   ],
   [
    "Sedano",
    2,
    "costa",
    "v"
   ],
   [
    "Patate",
    800,
    "g",
    "v"
   ],
   [
    "Rosmarino",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Vino bianco",
    100,
    "ml",
    "d"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, cipolla, dado vegetale",
  "passi": [
   "Accendi il forno a 180 C ventilato. Sala e pepa il tacchino, avvolgilo con la pancetta a fettine, aggiungi un rametto di rosmarino sotto lo spago e lega bene l'arrosto in modo che mantenga la forma.",
   "Rosola l'arrosto in una padella antiaderente con 2 cucchiai d'olio su tutti i lati per 8-10 minuti, finche' e' ben colorito.",
   "Sfuma con il vino e lascia evaporare 1-2 minuti, raschiando il fondo con un cucchiaio di legno.",
   "Taglia a pezzi grossi carote, sedano e mezza cipolla e disponili in una pirofila con un filo d'olio. Adagia l'arrosto sopra e versa il fondo di cottura.",
   "Copri con carta stagnola e inforna per 45 minuti; poi scopri e cuoci altri 30-35 minuti, girando l'arrosto un paio di volte e aggiungendo mezzo bicchiere di brodo se il fondo si asciuga.",
   "Nel frattempo sbuccia le patate, tagliale a tocchi, condiscile con olio, sale e rosmarino e inseriscile nel forno vicino all'arrosto dopo i primi 40 minuti, per circa 50 minuti.",
   "Controlla la cottura con un termometro: l'interno deve arrivare a 72-75 C. Se non hai il termometro, buca con uno stecchino: il succo deve uscire chiaro.",
   "Avvolgi l'arrosto in carta forno o stagnola e lascialo riposare almeno 20 minuti: la carne si asciuga meno al taglio.",
   "Elimina lo spago, affetta a fette sottili e servi con il fondo di cottura (anche frullato con le verdure) e le patate."
  ],
  "nota": "Si puo' cuocere anche il giorno prima e riscaldare le fette nel sughetto, cosi' restano morbide: le fette avanzate fanno un ottimo panino per il lunedi'. Adattamenti rispetto alla fonte (4-6 porzioni, 850 g, riposo 2 ore): carne e pancetta ridotte, tempo di cottura accorciato a circa 1h20, riposo ridotto a 20 minuti, aggiunte patate al forno.",
  "varianti": "Economica: sovracosce di tacchino disossate. Per bambini: fette sottili con solo il sughetto frullato.",
  "fonte": {
   "nome": "GialloZafferano (blog) - Arrosto di tacchino cotto al forno",
   "url": "https://blog.giallozafferano.it/pelledipollo/arrosto-di-tacchino-cotto-al-forno/"
  },
  "mese": 1
 },
 "gen2-calamari-zimino-bietole": {
  "nome": "Calamari in zimino con bietole e crostoni",
  "emoji": "🦑",
  "tempo": 55,
  "costo": 3,
  "prot": [
   "mare"
  ],
  "macro": {
   "p": "calamari",
   "c": "pane tostato",
   "v": "bietole"
  },
  "ingr": [
   [
    "Calamari",
    600,
    "g",
    "c"
   ],
   [
    "Bietole",
    900,
    "g",
    "v"
   ],
   [
    "Passata di pomodoro",
    250,
    "ml",
    "d"
   ],
   [
    "Pane",
    200,
    "g",
    "d"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio",
  "passi": [
   "Se i calamari sono surgelati, scongelali in frigo la sera prima. Puliscili eliminando la penna trasparente, gli occhi e il becco; sciacqua bene e asciuga con carta da cucina.",
   "Taglia il corpo ad anelli o a listarelle di 1 cm e i tentacoli a pezzi: se li lasci interi si induriscono.",
   "Pulisci le bietole eliminando le coste piu' dure e lavale in piu' acque. Lessale in poca acqua salata per 8-10 minuti, scolale, strizzale bene e tritale grossolanamente.",
   "Scalda in un tegame largo 4 cucchiai d'olio con 3 spicchi d'aglio interi schiacciati a fuoco medio per 2 minuti.",
   "Aggiungi i calamari ben asciutti e rosolali a fuoco vivo per 3-4 minuti, mescolando per far evaporare l'acqua rilasciata.",
   "Versa la passata, un pizzico di sale e pepe, abbassa la fiamma, copri a meta' e cuoci per 15 minuti.",
   "Aggiungi le bietole strizzate, mescola e cuoci altri 15-20 minuti a fuoco dolce, finche' i calamari sono teneri e il sughetto e' denso.",
   "Nel frattempo taglia il pane a fette, tostale in forno a 200 C per 5-6 minuti e strofina una faccia con uno spicchio d'aglio.",
   "Elimina l'aglio dal tegame, regola di sale, completa con prezzemolo tritato e servi con i crostoni e uno spicchio di limone."
  ],
  "nota": "Per la bimba taglia i calamari a pezzetti piccoli e servi molto poco sugo; i crostoni da intingere piacciono. Adattamenti rispetto alla fonte (4 persone, 800 g calamari, 1 kg bietole): dosi per 3, peperoncino omesso, pomodori sostituiti da passata, cottura allungata per tenerezza.",
  "varianti": "Economica: totani o seppie surgelate al posto dei calamari. Per bambini: aggiungi alla fine un cucchiaio di panna o ricotta per ammorbidire il sapore.",
  "fonte": {
   "nome": "GialloZafferano (blog) - Inzimino di calamari, ricetta toscana",
   "url": "https://blog.giallozafferano.it/vittoriaaifornelli/inzimino-di-calamari-ricetta-toscana/"
  },
  "mese": 1
 },
 "gen3-pasta-verza-salsiccia": {
  "nome": "Pasta con salsiccia e verza",
  "emoji": "🥬",
  "tempo": 35,
  "costo": 1,
  "prot": [
   "suino"
  ],
  "macro": {
   "p": "salsiccia fresca",
   "c": "pasta corta",
   "v": "cavolo verza"
  },
  "ingr": [
   [
    "Pasta corta",
    240,
    "g",
    "d"
   ],
   [
    "Salsiccia fresca",
    300,
    "g",
    "c"
   ],
   [
    "Cavolo verza",
    300,
    "g",
    "v"
   ],
   [
    "Parmigiano",
    40,
    "g",
    "l"
   ],
   [
    "Vino bianco",
    50,
    "ml",
    "d"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio",
  "passi": [
   "Elimina le foglie esterne rovinate della verza, togli la costa centrale dura e taglia le foglie a striscioline sottili di circa mezzo centimetro. Sciacquale e scolale bene.",
   "Togli il budello alla salsiccia e sbriciolala con le mani in una ciotola, cosi' si cuoce in modo uniforme e diventa piu' friabile.",
   "Metti a scaldare in una padella ampia 1 cucchiaio di olio con uno spicchio d'aglio schiacciato. Quando e' caldo aggiungi la salsiccia e fai rosolare a fiamma vivace per 5-6 minuti, mescolando, finche' e' dorata.",
   "Abbassa la fiamma, togli l'aglio, unisci la verza e sfuma con il vino bianco. Lascia evaporare per un minuto.",
   "Sala poco (la salsiccia e' gia' sapida), pepa e cuoci coperto a fiamma media per circa 10-12 minuti, mescolando ogni tanto e aggiungendo un mestolino d'acqua se si asciuga troppo. La verza deve restare morbida ma non sfatta.",
   "Intanto porta a ebollizione abbondante acqua, salala e cuoci la pasta scolandola 2 minuti prima del tempo indicato sulla confezione. Tieni da parte una tazza di acqua di cottura.",
   "Versa la pasta nella padella con il condimento e salta a fuoco vivo per 2 minuti, aggiungendo l'acqua di cottura a poco a poco per creare una cremina che leghi.",
   "Spegni il fuoco, manteca con meta' del parmigiano e mescola energicamente.",
   "Servi subito, con il resto del parmigiano a parte: questa pasta e' meglio calda e non si conserva bene."
  ],
  "nota": "Per la bimba lascia il peperoncino fuori (nella fonte c'e'): qui non e' previsto. Taglia la verza molto sottile cosi' si scioglie nel sugo e non si sente. Adattamenti rispetto alla fonte: dosi ridotte a 3 persone, pasta non integrale, salsiccia ridotta a 300 g e verza aumentata a 300 g per avere piu' verdura.",
  "varianti": "Per risparmiare sostituisci meta' della salsiccia con 2 patate a cubetti piccoli cotte insieme alla verza. Per la bimba, usa pasta corta tipo farfalle e meno pepe.",
  "fonte": {
   "nome": "GialloZafferano (blog A tavola con Tea) - Pasta con la verza e salsiccia",
   "url": "https://blog.giallozafferano.it/atavolacontea/ricetta-pasta-con-la-verza/"
  },
  "mese": 1
 },
 "gen3-pollo-crema-porri": {
  "nome": "Bocconcini di pollo al limone su crema di porri e patate",
  "emoji": "🍋",
  "tempo": 40,
  "costo": 2,
  "prot": [
   "bianca"
  ],
  "macro": {
   "p": "petto di pollo",
   "c": "patate",
   "v": "porri"
  },
  "ingr": [
   [
    "Petto di pollo",
    450,
    "g",
    "c"
   ],
   [
    "Porri",
    3,
    "pz",
    "v"
   ],
   [
    "Patate",
    400,
    "g",
    "v"
   ],
   [
    "Latte",
    250,
    "ml",
    "l"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ],
   [
    "Insalata a foglie",
    150,
    "g",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, dado vegetale",
  "passi": [
   "Pulisci i porri: elimina la radice e le foglie verdi piu' dure, incidili per il lungo e lavali accuratamente sotto l'acqua corrente perche' tra le foglie c'e' sempre terra. Affettali a rondelle sottili.",
   "Sbuccia le patate e tagliale a cubetti piccoli di circa 1,5 cm, cosi' cuociono in fretta.",
   "In un pentolino fai appassire i porri con 2 cucchiai di olio e un pizzico di sale per 5 minuti a fiamma dolce, senza farli colorire.",
   "Aggiungi le patate e copri quasi a filo con brodo caldo preparato con il dado (circa 500 ml). Cuoci coperto per 18-20 minuti, finche' le patate si schiacciano facilmente.",
   "Mentre le verdure cuociono taglia il petto di pollo a bocconcini di circa 2-3 cm e asciugalo con carta da cucina: asciutto si rosola meglio.",
   "Frulla le verdure con il frullatore a immersione aggiungendo il latte poco alla volta fino a una crema liscia e vellutata. Regola di sale e pepe e tieni al caldo a fuoco bassissimo.",
   "Scalda una padella larga con un filo d'olio e rosola il pollo a fiamma vivace per 4-5 minuti, girandolo, fino a doratura su tutti i lati. Non affollare la padella, altrimenti rilascia acqua.",
   "Aggiungi il succo di mezzo limone e un po' di scorza grattugiata, sala, pepa e cuoci ancora 2 minuti finche' il fondo si restringe.",
   "Versa la crema nei piatti fondi, adagia sopra il pollo e servi con un'insalata a foglie condita con olio, sale e qualche goccia di limone."
  ],
  "nota": "La crema di porri e' dolce e piace molto ai bambini; se la bimba non ama i pezzetti, frulla bene a lungo. Adattamenti rispetto alla fonte: dosi da 1 a 3 persone, latte vaccino al posto di quello vegetale, niente melograno (non necessario) e aggiunta di insalata come contorno fresco.",
  "varianti": "Variante economica: usa fesa di tacchino al posto del petto di pollo. Per i bambini ometti la scorza di limone e aggiungi un cucchiaio di parmigiano alla crema.",
  "fonte": {
   "nome": "GialloZafferano (blog Eat like a fuorisede) - Secondo natalizio con crema di porro, pollo al limone e melograno",
   "url": "https://blog.giallozafferano.it/eatlikeafuorisede/ricetta-secondo-natalizio-con-crema-di-porro-pollo-al-limone-e-melograno/"
  },
  "mese": 1
 },
 "gen3-tortino-patate-porri": {
  "nome": "Tortino di patate e porri con scamorza",
  "emoji": "🥔",
  "tempo": 45,
  "costo": 1,
  "prot": [
   "uova",
   "formaggi"
  ],
  "macro": {
   "p": "uova e scamorza",
   "c": "patate",
   "v": "porri e insalata"
  },
  "ingr": [
   [
    "Patate",
    600,
    "g",
    "v"
   ],
   [
    "Porri",
    300,
    "g",
    "v"
   ],
   [
    "Uova",
    2,
    "pz",
    "l"
   ],
   [
    "Scamorza",
    120,
    "g",
    "l"
   ],
   [
    "Parmigiano",
    40,
    "g",
    "l"
   ],
   [
    "Pangrattato",
    40,
    "g",
    "d"
   ],
   [
    "Burro",
    15,
    "g",
    "l"
   ],
   [
    "Insalata a foglie",
    150,
    "g",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe",
  "passi": [
   "Accendi il forno ventilato a 190 gradi. Sbuccia le patate, tagliale a pezzi regolari e mettile in acqua fredda salata.",
   "Porta a bollore e cuoci le patate per circa 12 minuti, finche' si infilzano senza fatica con una forchetta. Scolale bene.",
   "Nel frattempo pulisci i porri, tagliali a rondelle sottili e lavali bene per eliminare la terra.",
   "Cuoci i porri in padella con 2 cucchiai di olio, un pizzico di sale e un goccio d'acqua per 10 minuti a fiamma media, coperti, finche' sono morbidi e appena dorati.",
   "Schiaccia le patate con lo schiacciapatate in una ciotola e lasciale intiepidire un paio di minuti, cosi' le uova non si rapprendono.",
   "Aggiungi i porri, le uova, il parmigiano, la scamorza tagliata a dadini, un po' di pepe e 1 cucchiaio di pangrattato. Mescola fino a ottenere un impasto omogeneo e morbido.",
   "Imburra una pirofila (circa 20 cm), cospargila con un po' di pangrattato e versa l'impasto livellandolo con il dorso di un cucchiaio.",
   "Cospargi la superficie con il pangrattato rimasto e qualche fiocchetto di burro, poi cuoci per 25 minuti, finche' la superficie e' dorata.",
   "Lascia riposare 5 minuti prima di tagliare e servi con un'insalata a foglie condita con olio e sale."
  ],
  "nota": "Si puo' preparare al mattino e infornare la sera: basta aggiungere 5 minuti di cottura. Ottimo anche freddo il giorno dopo nel panino. Adattamenti rispetto alla fonte: dosi per 3 persone, pancetta sostituita con scamorza per avere la proteina da formaggio, 2 uova invece di 1.",
  "varianti": "Variante economica: sostituisci la scamorza con 100 g di formaggio filante da banco o ricotta. Per la bimba tagliala in quadratini e servila con un cucchiaio di passata.",
  "fonte": {
   "nome": "GialloZafferano (blog Pelle di pollo) - Sformato di patate e porri",
   "url": "https://blog.giallozafferano.it/pelledipollo/ricetta-sformato-di-patate-e-porri/"
  },
  "mese": 1
 },
 "gen3-orata-patate": {
  "nome": "Orata al forno con patate e finocchi",
  "emoji": "🐟",
  "tempo": 45,
  "costo": 3,
  "prot": [
   "pesce"
  ],
  "macro": {
   "p": "orata",
   "c": "patate",
   "v": "finocchi"
  },
  "ingr": [
   [
    "Orata (2 pesci da circa 400 g)",
    800,
    "g",
    "c"
   ],
   [
    "Patate",
    500,
    "g",
    "v"
   ],
   [
    "Finocchi",
    1,
    "pz",
    "v"
   ],
   [
    "Pangrattato",
    20,
    "g",
    "d"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, origano, aglio",
  "passi": [
   "Chiedi al pescivendolo di eviscerare e squamare le orate. Sciacqua bene i pesci dentro e fuori e asciugali con carta da cucina.",
   "Sbuccia le patate, tagliale a cubetti di circa 2 cm e sbollentale in acqua salata per 8 minuti, poi scolale.",
   "Accendi il forno statico a 200 gradi. Pulisci il finocchio, taglialo a spicchi sottili e lavalo.",
   "Ungi con olio una teglia e disponi i pesci, dopo aver fatto 2-3 tagli poco profondi sul dorso, cosi' il calore penetra meglio.",
   "Metti nella pancia di ogni pesce una fettina di limone e uno spicchio d'aglio.",
   "Disponi attorno ai pesci le patate e i finocchi, sala, spolvera con origano e pangrattato e condisci con un generoso giro d'olio.",
   "Versa mezzo bicchiere d'acqua sul bordo della teglia (non sul pesce) per tenere tutto morbido.",
   "Cuoci per 20-25 minuti, finche' la pelle e' dorata e la carne si stacca facilmente dalla lisca; a meta' cottura mescola le verdure.",
   "Servi i pesci interi o sfilettali al tavolo: togli la pelle, solleva il filetto e togli la lisca centrale con cura, controllando che non restino spine, soprattutto per la bimba."
  ],
  "nota": "Sfiletta tu il pesce e togli ogni spina prima di servire la bimba. Adattamenti rispetto alla fonte: dosi per 3 persone, pomodorini (fuori stagione) sostituiti da finocchi. Con filetti di orata surgelati i tempi scendono a 15 minuti di forno.",
  "varianti": "Variante economica: usa filetti di platessa o nasello surgelati a 200 gradi per 15 minuti. Per i bambini ometti l'origano e servi il limone a parte.",
  "fonte": {
   "nome": "GialloZafferano (blog La cucina di Loredana) - Orata al forno con patate",
   "url": "https://blog.giallozafferano.it/lacucinadiloredana/orata-al-forno-con-patate/"
  },
  "mese": 1
 },
 "gen3-gnocchi-gorgonzola": {
  "nome": "Gnocchi al gorgonzola con spinaci",
  "emoji": "🧀",
  "tempo": 25,
  "costo": 2,
  "prot": [
   "formaggi"
  ],
  "macro": {
   "p": "gorgonzola e parmigiano",
   "c": "gnocchi di patate",
   "v": "spinaci"
  },
  "ingr": [
   [
    "Gnocchi di patate",
    600,
    "g",
    "d"
   ],
   [
    "Gorgonzola dolce",
    150,
    "g",
    "l"
   ],
   [
    "Latte",
    100,
    "ml",
    "l"
   ],
   [
    "Burro",
    30,
    "g",
    "l"
   ],
   [
    "Spinaci surgelati",
    250,
    "g",
    "s"
   ],
   [
    "Parmigiano",
    30,
    "g",
    "l"
   ]
  ],
  "dispensa": "sale, pepe, aglio, olio extravergine",
  "passi": [
   "Metti a bollire una pentola di acqua salata e, in una padella, scalda un filo d'olio con uno spicchio d'aglio schiacciato.",
   "Aggiungi gli spinaci surgelati direttamente in padella, copri e cuoci per 8 minuti, finche' sono scongelati e l'acqua e' evaporata. Sala leggermente e togli l'aglio.",
   "In un'altra padella larga sciogli il burro a fuoco molto basso e unisci il gorgonzola a pezzetti, mescolando fino a farlo sciogliere.",
   "Versa il latte e mescola per qualche istante fino a ottenere una crema liscia. Se e' troppo densa, allunga con un cucchiaio d'acqua di cottura.",
   "Cuoci gli gnocchi in acqua bollente: sono pronti quando salgono a galla, dopo circa 2 minuti.",
   "Scolali con una schiumarola direttamente nella padella con la crema, tenendo il fuoco bassissimo.",
   "Unisci gli spinaci, mescola con delicatezza per un minuto in modo che gli gnocchi si insaporiscano e non si rompano.",
   "Spegni, aggiungi il parmigiano e un pizzico di pepe e mescola.",
   "Servi subito nei piatti caldi: la crema si addensa velocemente raffreddandosi."
  ],
  "nota": "Il gorgonzola dolce e' piu' delicato e cremoso: se la bimba lo trova forte, usane 100 g e aggiungi 50 g di stracchino. Adattamenti rispetto alla fonte: dosi per 3 persone, aggiunti spinaci surgelati per avere la verdura; il parmigiano della fonte compare solo nel procedimento, qui e' indicato in dose.",
  "varianti": "Variante economica: al posto del gorgonzola usa formaggio fuso o stracchino. Per la bimba usa solo stracchino e un pizzico di noce moscata.",
  "fonte": {
   "nome": "GialloZafferano (blog Valeria Ciccotti) - Gnocchi al gorgonzola",
   "url": "https://blog.giallozafferano.it/valeriaciccotti/gnocchi-al-gorgonzola/"
  },
  "mese": 1
 },
 "gen3-risotto-gamberi": {
  "nome": "Risotto ai gamberi con porri",
  "emoji": "🦐",
  "tempo": 60,
  "costo": 3,
  "prot": [
   "mare"
  ],
  "macro": {
   "p": "gamberi",
   "c": "riso",
   "v": "porri, carote e sedano"
  },
  "ingr": [
   [
    "Gamberi surgelati interi",
    450,
    "g",
    "s"
   ],
   [
    "Riso Carnaroli o Arborio",
    210,
    "g",
    "d"
   ],
   [
    "Porri",
    1,
    "pz",
    "v"
   ],
   [
    "Carote",
    1,
    "pz",
    "v"
   ],
   [
    "Sedano",
    1,
    "costa",
    "v"
   ],
   [
    "Burro",
    30,
    "g",
    "l"
   ],
   [
    "Parmigiano",
    30,
    "g",
    "l"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Vino bianco",
    60,
    "ml",
    "d"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio, cipolla",
  "passi": [
   "Scongela i gamberi in acqua fredda per 20 minuti. Sgusciali conservando teste e carapaci, elimina il filo intestinale scuro sul dorso e tieni 3 gamberi interi per la decorazione. Taglia gli altri a pezzetti da 1 cm.",
   "Prepara un fumetto veloce: in una pentola scalda 1 cucchiaio di olio e tosta teste e carapaci per 5 minuti. Aggiungi la carota, il sedano, un pezzetto di cipolla e uno spicchio d'aglio, e copri con 1 litro d'acqua.",
   "Porta a bollore e fai sobbollire per 25-30 minuti, poi filtra con un colino schiacciando bene i carapaci. Tieni il brodo caldo a fuoco basso.",
   "Pulisci il porro, lavalo e tritalo finemente. In una casseruola fallo appassire con 1 cucchiaio di olio e un pizzico di sale per 5 minuti.",
   "Aggiungi il riso e tostalo per 2 minuti mescolando finche' i chicchi sono caldi e traslucidi, poi sfuma con il vino bianco e lascia evaporare.",
   "Cuoci il riso aggiungendo il fumetto un mestolo alla volta, mescolando spesso: ci vogliono circa 16-18 minuti.",
   "Mentre il riso cuoce, rosola in padella i gamberi a pezzetti con un filo d'olio e il prezzemolo tritato per 2-3 minuti, poi salta anche i 3 gamberi interi per 2 minuti per lato. Sala.",
   "A fine cottura spegni il fuoco, unisci i gamberi a pezzetti con il loro fondo, il burro e il parmigiano e manteca con energia. Lascia riposare 1 minuto coperto.",
   "Servi decorando ogni piatto con un gambero intero, prezzemolo fresco e, a piacere, una grattata di scorza di limone."
  ],
  "nota": "Il fumetto e' la parte che da' sapore e costa pochissimo: si puo' preparare in anticipo e anche congelare. Nella fonte e' molto piu' elaborato (60 minuti, brandy, concentrato): qui e' semplificato e abbreviato. Aggiunto il porro come verdura di stagione. Controlla che nei gamberi non restino pezzi di guscio per la bimba.",
  "varianti": "Variante veloce: usa 400 g di code di gambero gia' sgusciate surgelate e brodo vegetale con il dado. Variante economica: sostituisci meta' dei gamberi con 200 g di calamari surgelati a rondelle.",
  "fonte": {
   "nome": "GialloZafferano (blog A tavola con Tea) - Risotto con gamberi surgelati o freschi",
   "url": "https://blog.giallozafferano.it/atavolacontea/ricetta-risotto-con-gamberi-surgelati-o-freschi/"
  },
  "mese": 1
 },
 "gen3-crespelle-porri": {
  "nome": "Rose di crespelle con prosciutto, fontina e porri",
  "emoji": "🌹",
  "tempo": 75,
  "costo": 2,
  "prot": [
   "formaggi",
   "salumi"
  ],
  "macro": {
   "p": "fontina e prosciutto cotto",
   "c": "crespelle",
   "v": "porri e insalata"
  },
  "ingr": [
   [
    "Farina",
    125,
    "g",
    "d"
   ],
   [
    "Uova",
    2,
    "pz",
    "l"
   ],
   [
    "Latte",
    650,
    "ml",
    "l"
   ],
   [
    "Burro",
    80,
    "g",
    "l"
   ],
   [
    "Prosciutto cotto",
    150,
    "g",
    "l"
   ],
   [
    "Fontina",
    150,
    "g",
    "l"
   ],
   [
    "Porri",
    2,
    "pz",
    "v"
   ],
   [
    "Parmigiano",
    40,
    "g",
    "l"
   ],
   [
    "Insalata a foglie",
    150,
    "g",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, noce moscata",
  "passi": [
   "Prepara la pastella: in una ciotola sbatti 2 uova con 250 ml di latte, poi aggiungi 125 g di farina setacciata, un pizzico di sale e 15 g di burro fuso, mescolando per non fare grumi. Lascia riposare 15 minuti.",
   "Intanto pulisci i porri, lavali bene e affettali sottili. Cuocili in padella con un cucchiaio d'olio, un pizzico di sale e un goccio d'acqua per 10 minuti, finche' sono morbidi. Lasciali raffreddare.",
   "Prepara la besciamella: sciogli 40 g di burro, aggiungi 40 g di farina e mescola per 1 minuto, poi versa 400 ml di latte caldo poco alla volta. Cuoci 6-8 minuti mescolando, sala e aggiungi una grattata di noce moscata. Falla intiepidire.",
   "Cuoci le crespelle in una padella antiaderente di circa 22 cm, appena imburrata, con un mestolino di pastella per volta: circa 1 minuto per lato. Dovrebbero uscirne 8.",
   "Taglia la fontina a fettine sottili. Accendi il forno ventilato a 180 gradi.",
   "Sovrapponi leggermente due crespelle, spalma un velo di besciamella, distribuisci prosciutto, fontina e un po' di porri, e arrotola stretto. Ripeti per ottenere 4 rotoli. Mettili in frigo 15 minuti per compattarli.",
   "Taglia ogni rotolo in 4 rocchetti alti circa 4 cm con un coltello affilato.",
   "Imburra una pirofila, versa un po' di besciamella sul fondo e sistema le rose con il taglio verso l'alto. Versa altra besciamella tra le rose senza coprirle, spolvera di parmigiano e aggiungi fiocchetti di burro.",
   "Cuoci per 20-25 minuti, accendendo il grill per gli ultimi 2 minuti. Fai riposare 5 minuti e servi con insalata a foglie."
  ],
  "nota": "Le crespelle si preparano la sera prima e si conservano in frigo separate da carta forno; il sabato sera si assembla e si inforna. La bimba puo' aiutare ad arrotolare. Adattamenti rispetto alla fonte: dosi della pastella e della besciamella aggiunte con ricetta base standard (la fonte le rimanda ad altre pagine), quantita' ridotte a 3 persone, aggiunti i porri per avere la verdura.",
  "varianti": "Variante economica: sostituisci la fontina con mozzarella ben sgocciolata. Per i bambini fai crespelle semplici arrotolate, con prosciutto e formaggio, senza porri.",
  "fonte": {
   "nome": "GialloZafferano (blog Renata Briano) - Nidi di crespelle al prosciutto e formaggio",
   "url": "https://blog.giallozafferano.it/renatabriano/ricetta-nidi-di-crespelle-al-prosciutto-e-formaggio/"
  },
  "mese": 1
 },
 "gen3-gulasch": {
  "nome": "Gulasch di manzo con purè di patate",
  "emoji": "🥘",
  "tempo": 150,
  "costo": 2,
  "prot": [
   "rossa"
  ],
  "macro": {
   "p": "manzo (spalla)",
   "c": "patate",
   "v": "cipolle e carote"
  },
  "ingr": [
   [
    "Manzo (spalla o collo)",
    600,
    "g",
    "c"
   ],
   [
    "Cipolle",
    400,
    "g",
    "v"
   ],
   [
    "Carote",
    2,
    "pz",
    "v"
   ],
   [
    "Patate",
    700,
    "g",
    "v"
   ],
   [
    "Farina",
    20,
    "g",
    "d"
   ],
   [
    "Concentrato di pomodoro",
    30,
    "g",
    "d"
   ],
   [
    "Paprika dolce",
    1,
    "cucchiai",
    "d"
   ],
   [
    "Vino rosso",
    90,
    "ml",
    "d"
   ],
   [
    "Burro",
    30,
    "g",
    "l"
   ],
   [
    "Latte",
    100,
    "ml",
    "l"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio, dado vegetale, alloro",
  "passi": [
   "Elimina dal manzo il grasso e le parti dure e taglialo a bocconcini di circa 3 cm. Infarinalo leggermente scuotendolo in un sacchetto con la farina: servira' a legare la salsa.",
   "Prepara circa 700 ml di brodo con il dado e tienilo caldo a fiamma bassa.",
   "Affetta le cipolle a striscioline e falle dorare in un tegame capiente con 3 cucchiai d'olio a fiamma bassa per 10 minuti, mescolando, finche' sono morbide e leggermente caramellate.",
   "Alza la fiamma, unisci i bocconcini di carne e rosolali per 5-6 minuti, girandoli, finche' hanno preso colore su tutti i lati.",
   "Aggiungi il concentrato di pomodoro e la paprika, mescola, poi sfuma con il vino rosso e lascia evaporare per 3-4 minuti. Sala e pepa.",
   "Versa abbastanza brodo da coprire la carne, abbassa la fiamma, metti il coperchio socchiuso e cuoci circa 1 ora e 20 minuti, aggiungendo brodo caldo man mano che si asciuga.",
   "Dopo 1 ora unisci le carote a rondelle, l'aglio tritato e una foglia di alloro e prosegui la cottura. A fine cottura la carne deve essere tenera e il sugo denso e cremoso; se serve restringilo a fiamma viva.",
   "Nel frattempo lessa le patate sbucciate per 25 minuti in acqua salata, scolale e schiacciale. Unisci il burro e il latte caldo e mescola fino a un purè liscio. Regola di sale.",
   "Servi il gulasch ben caldo accanto al purè, con il sugo versato sopra o a bordo piatto."
  ],
  "nota": "Il gulasch e' ancora piu' buono il giorno dopo: se vuoi puoi prepararlo il sabato e scaldarlo la domenica. La paprika e' dolce e non piccante, quindi adatta alla bimba. Adattamenti rispetto alla fonte: dosi ridotte a 3 persone, brodo ridotto a 700 ml, aggiunte le carote e il purè come contorno, cumino e maggiorana omessi per semplificare.",
  "varianti": "Variante economica: usa muscolo o biancostato al posto della spalla e allunga con piu' patate. Per la bimba frulla leggermente il sugo per nascondere le cipolle.",
  "fonte": {
   "nome": "GialloZafferano (blog Dulcis in forno) - Gulasch (gulash) di manzo",
   "url": "https://blog.giallozafferano.it/dulcisinforno/gulasch/"
  },
  "mese": 1
 },
 "gen3-zuppa-valdostana": {
  "nome": "Zuppa valdostana con verza e fontina",
  "emoji": "🧅",
  "tempo": 70,
  "costo": 2,
  "prot": [
   "formaggi"
  ],
  "macro": {
   "p": "fontina",
   "c": "pane raffermo",
   "v": "cavolo verza"
  },
  "ingr": [
   [
    "Pane",
    250,
    "g",
    "d"
   ],
   [
    "Cavolo verza",
    400,
    "g",
    "v"
   ],
   [
    "Fontina",
    225,
    "g",
    "l"
   ],
   [
    "Burro",
    40,
    "g",
    "l"
   ]
  ],
  "dispensa": "dado vegetale, sale, noce moscata",
  "passi": [
   "Prepara circa 800 ml di brodo con il dado vegetale e portalo a bollore. Accendi il forno statico a 200 gradi.",
   "Elimina le foglie esterne rovinate della verza, togli la costa dura centrale dalle foglie piu' grandi, lavala e tagliala a listarelle sottili.",
   "Immergi la verza nel brodo bollente per 3-4 minuti, poi scolala con una schiumarola, senza buttare il brodo.",
   "Taglia la fontina a fettine sottili e il pane raffermo a fette di circa mezzo centimetro.",
   "Imburra una pirofila di circa 20x25 cm e disponi sul fondo un primo strato di fette di pane, poi uno strato di verza e uno di fontina.",
   "Ripeti con un secondo strato di pane, premendolo bene per compattare, e termina con il resto della verza e della fontina.",
   "Versa il brodo caldo poco alla volta, in piu' punti, perche' penetri in tutti gli strati: ne serviranno circa 500-600 ml, a seconda del pane. La zuppa non deve restare liquida.",
   "Fai fondere il burro rimasto, versalo sulla superficie e aggiungi, se piace, un pizzico di noce moscata. Cuoci per 30-35 minuti, finche' il brodo e' assorbito e si forma una crosticina dorata.",
   "Sforna, lascia riposare 5 minuti e servi calda a quadrotti con un mestolo di brodo caldo a parte."
  ],
  "nota": "Si puo' assemblare nel pomeriggio e infornare mezz'ora prima di cena. E' un piatto unico: se la bimba ha ancora fame aggiungi mele e pere a fine cena. Adattamenti rispetto alla fonte: dosi per 3 persone, brodo di dado vegetale al posto di quello di manzo, cannella omessa e sostituita da noce moscata.",
  "varianti": "Variante economica: sostituisci meta' della fontina con scamorza o emmental. Per la bimba taglia la verza molto fine e prima di infornare aggiungi 50 g di prosciutto cotto a cubetti.",
  "fonte": {
   "nome": "GialloZafferano (blog Il chicco di mais) - Zuppa valdostana",
   "url": "https://blog.giallozafferano.it/ilchiccodimais/ricetta-zuppa-valdostana/"
  },
  "mese": 1
 },
 "gen4r-pasta-cavolfiore-taleggio": {
  "nome": "Conchiglie con crema di cavolfiore arrosto, taleggio e pangrattato alle olive",
  "emoji": "🥦",
  "tempo": 40,
  "costo": 2,
  "prot": [
   "formaggi"
  ],
  "macro": {
   "p": "taleggio",
   "c": "pasta",
   "v": "cavolfiore"
  },
  "ingr": [
   [
    "Pasta corta",
    240,
    "g",
    "d"
   ],
   [
    "Cavolfiore",
    450,
    "g",
    "v"
   ],
   [
    "Taleggio",
    90,
    "g",
    "l"
   ],
   [
    "Pangrattato",
    40,
    "g",
    "d"
   ],
   [
    "Olive taggiasche denocciolate",
    40,
    "g",
    "d"
   ],
   [
    "Rosmarino",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, aglio",
  "passi": [
   "Accendi il forno a 220 gradi (statico) e metti sul fuoco una pentola di acqua per la pasta.",
   "Dividi il cavolfiore in cimette piccole, cosi' cuociono in fretta; mettile su una teglia con olio, sale, uno spicchio d'aglio in camicia e qualche ago di rosmarino.",
   "Inforna il cavolfiore per 20-25 minuti, girandolo a meta', fino a farlo dorare bene agli orli.",
   "In una teglia a parte mescola il pangrattato con un filo d'olio, un pizzico di sale e rosmarino tritato; tostalo nello stesso forno per 8-10 minuti, finche' e' croccante, poi uniscilo alle olive tagliate grossolane.",
   "Frulla il cavolfiore arrostito (tenendo da parte qualche cimetta intera) con un mestolo di acqua calda, fino a una crema liscia, e versala in una padella capiente.",
   "Lessa la pasta in acqua salata e scolala al dente, tenendo una tazza di acqua di cottura.",
   "Salta la pasta nella crema di cavolfiore a fuoco basso, allungando con un po' di acqua di cottura per renderla morbida e cremosa.",
   "Spegni il fuoco, aggiungi il taleggio a dadini e le cimette tenute da parte e mescola finche' il formaggio si scioglie.",
   "Impiatta e cospargi con il pangrattato croccante alle olive."
  ],
  "nota": "Per la bimba lascia le olive a parte e la crema ben liscia: il cavolfiore arrostito e' molto dolce. Adattamenti rispetto alla fonte: dosi per 3 persone, forno piu' caldo e cimette piu' piccole per stare nei 45 minuti (la fonte cuoce 55 minuti).",
  "varianti": "Variante economica: taleggio sostituito da stracchino o da un po' di Parmigiano. Per un gusto piu' deciso usa il gorgonzola dolce.",
  "fonte": {
   "nome": "GialloZafferano - Pasta con cavolfiore e taleggio",
   "url": "https://ricette.giallozafferano.it/Pasta-con-cavolfiore-e-taleggio.html"
  },
  "mese": 1
 },
 "gen4-saltimbocca-tacchino-bietole": {
  "nome": "Saltimbocca di tacchino alla romana con bietole saltate e patate lesse",
  "emoji": "🦃",
  "tempo": 40,
  "costo": 2,
  "prot": [
   "bianca",
   "salumi"
  ],
  "macro": {
   "p": "fesa di tacchino e prosciutto crudo",
   "c": "patate",
   "v": "bietole"
  },
  "ingr": [
   [
    "Fesa di tacchino a fettine sottili",
    450,
    "g",
    "c"
   ],
   [
    "Prosciutto crudo",
    70,
    "g",
    "c"
   ],
   [
    "Salvia",
    8,
    "foglia",
    "v"
   ],
   [
    "Farina",
    30,
    "g",
    "d"
   ],
   [
    "Vino bianco",
    100,
    "ml",
    "d"
   ],
   [
    "Burro",
    30,
    "g",
    "l"
   ],
   [
    "Bietole",
    600,
    "g",
    "v"
   ],
   [
    "Patate",
    500,
    "g",
    "v"
   ],
   [
    "Limone",
    0.5,
    "pz",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio",
  "passi": [
   "Pela le patate, tagliale a tocchi di 3 cm e mettile in acqua fredda salata: da quando bolle servono circa 15 minuti. Falle partire subito.",
   "Lava le bietole, separa le coste dalle foglie e taglia tutto a pezzi grossi. Le coste cuociono piu' a lungo, quindi mettile in acqua bollente per 5 minuti prima delle foglie, poi aggiungi le foglie per altri 3 minuti.",
   "Scola le bietole, lasciale raffreddare un attimo e strizzale. Saranno poi ripassate in padella con olio e aglio.",
   "Se le fettine di tacchino non sono sottilissime, battile tra due fogli di carta forno con il batticarne fino a circa 5 mm di spessore.",
   "Su ogni fettina (circa 8) appoggia mezza fetta di prosciutto crudo e una foglia di salvia, e fissa con uno stuzzicadenti. Passa il lato senza prosciutto nella farina e scuoti l'eccesso.",
   "Sciogli il burro in una padella antiaderente a fuoco medio-alto e cuoci i saltimbocca 2 minuti con il lato del prosciutto verso il basso, poi girali. Lavorane pochi per volta cosi' non bollono.",
   "Sfuma con il vino bianco, sala pochissimo (il prosciutto e' gia' salato), pepa e cuoci altri 2 minuti finche' il vino si e' ristretto. Trasferisci i saltimbocca su un piatto caldo.",
   "Nella stessa padella aggiungi 5-6 cucchiai di acqua e fai ridurre un minuto raschiando il fondo, per ottenere una salsina. Versala sopra la carne.",
   "Ripassa le bietole in una padella con olio e uno spicchio d'aglio per 4-5 minuti, sala e finisci con qualche goccia di limone. Condisci le patate con olio e un po' di sale e porta tutto in tavola."
  ],
  "nota": "Togli gli stuzzicadenti prima di servire alla bimba. La fonte usa petto di pollo per 4 persone e 8 fette di crudo: qui uso fesa di tacchino ridotta a 3 persone (450 g), meta' prosciutto per fetta, burro quantificato (la fonte non lo indica) e aggiunto il contorno di bietole e patate.",
  "varianti": "Variante economica: usa petto di pollo al posto del tacchino. Per i bambini: omettere la salvia e passare la carne in un velo di pangrattato.",
  "fonte": {
   "nome": "GialloZafferano (blog Dulcis in forno) - Saltimbocca di pollo alla romana",
   "url": "https://blog.giallozafferano.it/dulcisinforno/saltimbocca-di-pollo-alla-romana/"
  },
  "mese": 1
 },
 "gen4-ceci-bietole-zimino": {
  "nome": "Ceci in zimino con bietole e crostoni",
  "emoji": "🥬",
  "tempo": 40,
  "costo": 1,
  "prot": [
   "legumi"
  ],
  "macro": {
   "p": "ceci",
   "c": "pane tostato",
   "v": "bietole, carota e sedano"
  },
  "ingr": [
   [
    "Ceci in scatola",
    480,
    "g",
    "d"
   ],
   [
    "Bietole",
    400,
    "g",
    "v"
   ],
   [
    "Carote",
    1,
    "pz",
    "v"
   ],
   [
    "Sedano",
    1,
    "costa",
    "v"
   ],
   [
    "Cipolle rosse",
    0.5,
    "pz",
    "v"
   ],
   [
    "Concentrato di pomodoro",
    2,
    "cucchiai",
    "d"
   ],
   [
    "Pane",
    180,
    "g",
    "d"
   ],
   [
    "Parmigiano",
    20,
    "g",
    "l"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio, dado vegetale",
  "passi": [
   "Prepara 800 ml di brodo sciogliendo un dado vegetale in acqua calda e tienilo a portata di mano sul fuoco basso.",
   "Scola i ceci, sciacquali sotto l'acqua corrente e lasciali sgocciolare: eliminano cosi' il sapore di salamoia.",
   "Pela la carota e tritala fine insieme al sedano e a mezza cipolla. Un trito piccolo si scioglie nella zuppa e piace anche ai bambini.",
   "Lava le bietole in piu' acque, separa le coste dalle foglie e taglia tutto a pezzi di 2-3 cm, coste in una ciotola e foglie in un'altra.",
   "In una pentola scalda 2 cucchiai di olio e fai appassire il trito per 5 minuti, mescolando. Aggiungi prima le coste per 3 minuti, poi le foglie fino a farle afflosciare.",
   "Unisci i ceci e il concentrato di pomodoro, mescola un minuto, poi copri a filo con il brodo caldo.",
   "Cuoci a fiamma medio-bassa per 20 minuti, con il coperchio socchiuso. Schiaccia un mestolo di ceci con la forchetta contro la parete per rendere la zuppa piu' cremosa.",
   "Intanto taglia il pane a fette, tostalo in forno a 200 gradi per 8 minuti o in padella e strofina su ogni fetta uno spicchio d'aglio.",
   "Servi la zuppa con un filo d'olio, pepe e parmigiano, e i crostoni accanto o sul fondo del piatto."
  ],
  "nota": "Con le scatole non serve ammollo: si risparmia un giorno. Prepara abbondante zuppa: il giorno dopo e' ancora piu' buona (non congelare, come dice la fonte). La fonte e' per 4 persone con 800 g di ceci e 400 g di bietole: l'ho ridotta a 3 persone con 480 g di ceci sgocciolati e aggiunto parmigiano e crostoni per completare il pasto.",
  "varianti": "Variante economica: ceci secchi lasciati in ammollo una notte e lessati 1 ora. Per i bambini: frulla meta' della zuppa per una crema liscia.",
  "fonte": {
   "nome": "GialloZafferano (blog Allacciate il grembiule) - Zimino di ceci",
   "url": "https://blog.giallozafferano.it/allacciateilgrembiule/zimino-di-ceci/"
  },
  "mese": 1
 },
 "gen4r-salmone-padella-verdure": {
  "nome": "Salmone in padella al lime con cime di rapa, cavolfiore e patate",
  "emoji": "🐟",
  "tempo": 40,
  "costo": 2,
  "prot": [
   "pesce"
  ],
  "macro": {
   "p": "salmone",
   "c": "patate",
   "v": "cime di rapa e cavolfiore"
  },
  "ingr": [
   [
    "Filetto di salmone",
    450,
    "g",
    "c"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ],
   [
    "Cime di rapa",
    300,
    "g",
    "v"
   ],
   [
    "Cavolfiore",
    250,
    "g",
    "v"
   ],
   [
    "Patate",
    400,
    "g",
    "v"
   ],
   [
    "Timo",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio",
  "passi": [
   "Taglia il salmone in tre tranci da 150 g, togli pelle e lische con una pinzetta e mettili in un piatto fondo con olio, sale, pepe, rametti di timo, scorza grattugiata e succo del limone; lascia marinare in frigo 15 minuti.",
   "Pela le patate, tagliale a tocchetti di 2 cm e mettile a cuocere in una pentola con acqua fredda salata per circa 12 minuti dal bollore, finche' si infilzano facilmente.",
   "Pulisci le cime di rapa eliminando i gambi duri e spezzettando le foglie; dividi il cavolfiore in cimette piccole.",
   "In una padella larga scalda olio con uno spicchio d'aglio e qualche rametto di timo per un minuto.",
   "Aggiungi cime di rapa e cavolfiore, mescola, versa 100 ml d'acqua, copri e cuoci a fuoco dolce per 12 minuti.",
   "Scola le patate e uniscile alle verdure, regola di sale, togli l'aglio e cuoci scoperto altri 5 minuti, schiacciando qualche patata per fare un po' di cremina.",
   "Scalda un filo d'olio in un'altra padella ben calda e adagia i tranci di salmone senza muoverli per circa 2 minuti a fuoco medio-alto.",
   "Girali delicatamente e cuocili altri 2 minuti: dentro devono restare appena rosati e morbidi.",
   "Servi il salmone sulle verdure con un filo d'olio a crudo e, se piace, ancora qualche goccia di limone."
  ],
  "nota": "Per la bimba cuoci il suo trancio 1 minuto in piu' e controlla bene le lische. Le cime di rapa sono un po' amarognole: per lei puoi aumentare la parte di cavolfiore e patate. Adattamenti rispetto alla fonte: lime sostituito dal limone, verdure ridotte e patate aggiunte come carboidrato, dosi per 3 persone.",
  "varianti": "Variante economica: salmone surgelato in tranci (scongelato in frigo la notte prima). Per i piu' piccoli, spezzetta il pesce e servilo con le patate schiacciate.",
  "fonte": {
   "nome": "GialloZafferano - Salmone in padella con verdure",
   "url": "https://ricette.giallozafferano.it/Salmone-in-padella-con-verdure.html"
  },
  "mese": 1
 },
 "gen4-frittata-spinaci": {
  "nome": "Frittata di spinaci morbida con pane e insalata",
  "emoji": "🍳",
  "tempo": 30,
  "costo": 1,
  "prot": [
   "uova",
   "formaggi"
  ],
  "macro": {
   "p": "uova e parmigiano",
   "c": "pane",
   "v": "spinaci e insalata"
  },
  "ingr": [
   [
    "Uova",
    6,
    "pz",
    "l"
   ],
   [
    "Spinaci surgelati",
    400,
    "g",
    "s"
   ],
   [
    "Parmigiano",
    60,
    "g",
    "l"
   ],
   [
    "Latte",
    40,
    "ml",
    "l"
   ],
   [
    "Pane",
    200,
    "g",
    "d"
   ],
   [
    "Insalata a foglie",
    150,
    "g",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, aglio",
  "passi": [
   "Accendi il forno a 200 gradi ventilato (serve solo per finire la frittata) e fodera con carta forno una pirofila da 22-24 cm.",
   "Metti gli spinaci surgelati in una padella con un cucchiaio d'olio e uno spicchio d'aglio, copri e cuoci a fuoco medio per 8 minuti, poi scopri e fai evaporare l'acqua per un paio di minuti.",
   "Togli l'aglio, sala poco e lascia intiepidire gli spinaci per 3-4 minuti, poi strizzali nel palmo e tritali con un coltello.",
   "In una ciotola sbatti leggermente le uova con una forchetta, senza montarle, e unisci latte, parmigiano e un pizzico di sale.",
   "Aggiungi gli spinaci al composto e amalgama bene, controlla il sale con cautela, perche' il parmigiano e' gia' sapido.",
   "Versa il composto nella pirofila foderata, livellalo e inforna per 15-18 minuti, finche' e' dorata sopra e soda al centro.",
   "Intanto scalda il pane in forno o in padella per qualche minuto e condisci l'insalata con olio e sale.",
   "Lascia riposare la frittata 3 minuti, poi sfornala con la carta e tagliala a quadrotti o a spicchi.",
   "Servi tiepida, con pane e insalata."
  ],
  "nota": "Versione al forno invece che in padella: non c'e' bisogno di girarla ed e' molto piu' veloce, per una cena feriale. Si conserva due giorni in frigo, ottima anche fredda nel panino. La fonte e' per 4-6 persone con 500 g di spinaci, 6 uova e 80 g di parmigiano: ho ridotto spinaci e formaggio, e aggiunto pane e insalata.",
  "varianti": "Variante economica: aggiungi una patata lessa a dadini per una frittata piu' sostanziosa. Per i bambini: tagliala a bastoncini da mangiare con le mani.",
  "fonte": {
   "nome": "GialloZafferano (blog Allacciate il grembiule) - Frittata di spinaci",
   "url": "https://blog.giallozafferano.it/allacciateilgrembiule/frittata-di-spinaci/"
  },
  "mese": 1
 },
 "gen4r-polpo-luciana": {
  "nome": "Polpo alla luciana con crostoni e broccoli saltati",
  "emoji": "🐙",
  "tempo": 100,
  "costo": 3,
  "prot": [
   "mare"
  ],
  "macro": {
   "p": "polpo",
   "c": "crostoni di pane",
   "v": "broccoli"
  },
  "ingr": [
   [
    "Polpo",
    700,
    "g",
    "c"
   ],
   [
    "Pelati",
    250,
    "g",
    "d"
   ],
   [
    "Passata di pomodoro",
    400,
    "g",
    "d"
   ],
   [
    "Olive di Gaeta denocciolate",
    40,
    "g",
    "d"
   ],
   [
    "Capperi sotto sale",
    20,
    "g",
    "d"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Pane",
    200,
    "g",
    "d"
   ],
   [
    "Broccoli",
    400,
    "g",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, aglio, peperoncino",
  "passi": [
   "Se il polpo e' surgelato, scongelalo in frigo la sera prima. Sciacqualo, togli becco e occhi (si puo' fare anche da crudo) e dissala i capperi sotto acqua corrente per qualche minuto.",
   "In una casseruola larga scalda un giro d'olio con 3 spicchi d'aglio schiacciati (e un pezzetto di peperoncino se piace) per un minuto.",
   "Aggiungi i pelati spezzettati con le mani e la passata, mescola e porta a bollore dolce.",
   "Unisci olive e capperi, poi adagia il polpo intero nel sugo, copri con il coperchio e fai sobbollire a fiamma bassa per circa 45 minuti.",
   "Controlla la cottura infilando una forchetta nella parte spessa dei tentacoli: deve entrare senza resistenza. Se serve, prosegui ancora 10 minuti.",
   "Estrai il polpo e tienilo al caldo; fai restringere il sugo a fiamma media per 10-15 minuti, finche' diventa denso.",
   "Nel frattempo cuoci i broccoli a cimette in acqua salata per 7 minuti e saltali in padella con olio e uno spicchio d'aglio. Taglia il pane a fette e tostalo in forno o in padella.",
   "Taglia il polpo a pezzi, rimettilo nel sugo caldo per un paio di minuti e cospargi con prezzemolo tritato.",
   "Servi in un piatto da portata con i crostoni per la scarpetta e i broccoli come contorno."
  ],
  "nota": "Per la bimba servi pezzetti piccoli di polpo con un po' di sugo, senza olive e capperi (toglili dalla sua porzione). Il sugo si conserva 2 giorni in frigo ed e' ottimo per condire la pasta il giorno dopo. Adattamenti rispetto alla fonte: pomodorini freschi (fuori stagione) sostituiti da pelati; dosi per 3 persone; aggiunti crostoni e broccoli come carboidrato e verdura.",
  "varianti": "Variante economica: moscardini o polpetti surgelati, che cuociono in 30-40 minuti. Per cuocere piu' in fretta puoi usare la pentola a pressione (circa 25 minuti).",
  "fonte": {
   "nome": "GialloZafferano - Polpo alla Luciana",
   "url": "https://ricette.giallozafferano.it/Polpo-alla-Luciana.html"
  },
  "mese": 1
 },
 "gen4-amatriciana": {
  "nome": "Bucatini all'amatriciana con finocchi crudi",
  "emoji": "🍝",
  "tempo": 40,
  "costo": 2,
  "prot": [
   "salumi",
   "formaggi"
  ],
  "macro": {
   "p": "guanciale e pecorino",
   "c": "bucatini",
   "v": "pomodoro e finocchi"
  },
  "ingr": [
   [
    "Bucatini",
    270,
    "g",
    "d"
   ],
   [
    "Guanciale",
    130,
    "g",
    "c"
   ],
   [
    "Pelati",
    400,
    "g",
    "d"
   ],
   [
    "Pecorino romano",
    60,
    "g",
    "l"
   ],
   [
    "Finocchi",
    2,
    "pz",
    "v"
   ],
   [
    "Limone",
    0.5,
    "pz",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe",
  "passi": [
   "Metti a scaldare l'acqua per la pasta in una pentola capiente. Il sugo e' pronto quasi nello stesso tempo, quindi non salarla ancora.",
   "Togli la cotenna al guanciale e taglialo a listarelle spesse circa 1 cm.",
   "Mettilo in una padella fredda e cuocilo a fuoco medio per circa 10 minuti, finche' e' dorato fuori e il grasso si e' sciolto.",
   "Con una schiumarola togli il guanciale e tienilo al caldo, lasciando il grasso nella padella.",
   "Versa i pelati, schiacciali con una forchetta, sala poco e cuoci coperto a fuoco basso per 20 minuti, mescolando ogni tanto. Per la bimba non aggiungere peperoncino: gli adulti possono aggiungerlo nel proprio piatto.",
   "Rimetti il guanciale nel sugo, tenendone qualche striscia da parte, e lascia insaporire per 3 minuti senza coperchio.",
   "Sala l'acqua e cuoci i bucatini al dente, scolandoli 1 minuto prima del tempo indicato, perche' scuociono in fretta. Conserva un mestolo di acqua di cottura.",
   "Salta la pasta nel sugo con meta' del pecorino e un po' di acqua di cottura, poi spegni il fuoco, aggiungi il resto del pecorino e il pepe. Intanto condisci i finocchi affettati sottili con limone, olio e sale.",
   "Servi subito, con le strisce di guanciale e un'altra spolverata di pecorino."
  ],
  "nota": "Il guanciale puo' essere sostituito dalla pancetta tesa se costa troppo. La fonte e' per 4 persone con 400 g di pasta, 200 g di guanciale e peperoncino: ho scalato a 3 persone, ridotto il guanciale, tolto il peperoncino per la bimba e aggiunto un contorno di finocchi crudi.",
  "varianti": "Variante economica: pancetta affumicata al posto del guanciale e grana al posto del pecorino. Per i bambini: usa pasta corta tipo rigatoni, piu' facile da mangiare.",
  "fonte": {
   "nome": "GialloZafferano (blog Dulcis in forno) - Bucatini all'amatriciana",
   "url": "https://blog.giallozafferano.it/dulcisinforno/bucatini-all-amatriciana/"
  },
  "mese": 1
 },
 "gen4-costine-forno-patate": {
  "nome": "Costine di maiale al forno con patate al rosmarino e insalata",
  "emoji": "🍖",
  "tempo": 80,
  "costo": 2,
  "prot": [
   "suino"
  ],
  "macro": {
   "p": "costine di maiale",
   "c": "patate",
   "v": "insalata"
  },
  "ingr": [
   [
    "Costine di maiale",
    1100,
    "g",
    "c"
   ],
   [
    "Patate",
    600,
    "g",
    "v"
   ],
   [
    "Rosmarino",
    2,
    "mazzetto",
    "v"
   ],
   [
    "Vino bianco",
    100,
    "ml",
    "d"
   ],
   [
    "Insalata a foglie",
    200,
    "g",
    "v"
   ],
   [
    "Limone",
    0.5,
    "pz",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, sale grosso, pepe, aglio",
  "passi": [
   "Accendi il forno a 200 gradi. Taglia le costine a pezzi da 2-3 costole, se non sono gia' separate.",
   "Porta a bollore una pentola d'acqua e immergi le costine per 3-4 minuti: serve a sciogliere il grasso in eccesso e a renderle piu' tenere. Scolale e asciugale bene con carta da cucina.",
   "Pela le patate, tagliale a fette di 1 cm circa, lavale e asciugale. Distribuiscile su una teglia con carta forno, con sale e un rametto di rosmarino.",
   "Appoggia le costine sulle patate, aggiungi sale grosso, pepe, l'altro rosmarino tritato e un paio di spicchi d'aglio non sbucciati.",
   "Versa un mestolino di acqua e il vino sul fondo della teglia e copri con alluminio per la prima parte, in modo che la carne non si secchi.",
   "Inforna per 45 minuti a 200 gradi, girando le costine ogni 15 minuti circa. Non servono grassi aggiunti: la carne ne rilascia abbastanza.",
   "Negli ultimi 15 minuti scopri la teglia: le costine devono diventare dorate e le patate croccanti. Se serve, aggiungi un goccio d'acqua.",
   "Controlla la cottura: la carne deve staccarsi facilmente dall'osso. In caso contrario prolunga di 10 minuti.",
   "Condisci l'insalata con olio, limone e sale e servi con le costine ben calde."
  ],
  "nota": "La fonte indica 45 minuti, ma i tempi variano con lo spessore delle costine: assaggia prima di servire. Alla bimba taglia la carne dall'osso. La fonte e' per 1 kg di costine e 500 g di patate per 4: ho aggiunto la sbollentatura, il vino bianco (citato senza dosi dalla fonte) e l'insalata fresca.",
  "varianti": "Variante economica: usa le puntine o la salsiccia a pezzi. Per i bambini: aggiungi una spennellata di miele diluito negli ultimi 10 minuti.",
  "fonte": {
   "nome": "GialloZafferano (blog Allacciate il grembiule) - Costine di maiale al forno con patate",
   "url": "https://blog.giallozafferano.it/allacciateilgrembiule/costine-di-maiale-al-forno/"
  },
  "mese": 1
 },
 "gen4-risotto-spinaci": {
  "nome": "Risotto cremoso agli spinaci",
  "emoji": "🍚",
  "tempo": 35,
  "costo": 1,
  "prot": [
   "formaggi"
  ],
  "macro": {
   "p": "parmigiano e burro",
   "c": "riso",
   "v": "spinaci"
  },
  "ingr": [
   [
    "Riso Carnaroli o Arborio",
    210,
    "g",
    "d"
   ],
   [
    "Spinaci surgelati",
    250,
    "g",
    "s"
   ],
   [
    "Cipolle rosse",
    0.5,
    "pz",
    "v"
   ],
   [
    "Burro",
    25,
    "g",
    "l"
   ],
   [
    "Parmigiano",
    50,
    "g",
    "l"
   ],
   [
    "Vino bianco",
    50,
    "ml",
    "d"
   ],
   [
    "Provola",
    80,
    "g",
    "l"
   ]
  ],
  "dispensa": "olio extravergine, sale, dado vegetale, pepe",
  "passi": [
   "Prepara circa 700 ml di brodo con un dado vegetale e tienilo vicino al fuoco, leggermente sobbollente.",
   "Metti gli spinaci surgelati in un pentolino con un mestolo di brodo e cuocili 8 minuti, poi scolali (conserva il liquido da usare nel brodo) e frullali grossolanamente o tritali al coltello.",
   "Trita finemente mezza cipolla e falla appassire in una pentola larga con un cucchiaio d'olio per 4-5 minuti, a fuoco dolce e senza farla colorire.",
   "Aggiungi il riso e tostalo per 2 minuti, finche' i chicchi diventano traslucidi e caldi al tatto.",
   "Sfuma con il vino e lascia evaporare, poi versa un mestolo di brodo alla volta, mescolando e aggiungendone altro solo quando il precedente e' assorbito.",
   "A meta' cottura (dopo circa 9 minuti) unisci gli spinaci e continua ad aggiungere brodo per altri 8-9 minuti, assaggiando per verificare la cottura.",
   "A riso quasi pronto, spegni il fuoco e manteca con burro e parmigiano, mescolando con energia per 1 minuto per ottenere una crema.",
   "Aggiungi la provola a dadini e copri per 2 minuti: si scioglie e rende il risotto filante.",
   "Servi subito, ben caldo, con altro parmigiano e una macinata di pepe per gli adulti."
  ],
  "nota": "Il risotto non aspetta: va servito appena mantecato. Se avanza, il giorno dopo si trasforma in polpettine in padella. La fonte e' per 4 persone con 300 g di riso e 200 g di spinaci: ho scalato a 3 persone e aggiunto il vino bianco e la provola, suggeriti come varianti.",
  "varianti": "Variante economica: ometti la provola e usa solo parmigiano. Per i bambini: frulla finemente gli spinaci cosi' il risotto diventa verde e liscio.",
  "fonte": {
   "nome": "GialloZafferano (blog Valeria Ciccotti) - Risotto agli spinaci",
   "url": "https://blog.giallozafferano.it/valeriaciccotti/risotto-agli-spinaci/"
  },
  "mese": 1
 },
 "feb1-pasta-radicchio-gorgonzola": {
  "nome": "Pasta con radicchio, gorgonzola e noci",
  "emoji": "🍝",
  "tempo": 30,
  "costo": 2,
  "prot": [
   "formaggi"
  ],
  "macro": {
   "p": "gorgonzola e noci",
   "c": "pasta corta",
   "v": "radicchio rosso"
  },
  "ingr": [
   [
    "Pasta corta",
    240,
    "g",
    "d"
   ],
   [
    "Radicchio rosso",
    300,
    "g",
    "v"
   ],
   [
    "Gorgonzola dolce",
    150,
    "g",
    "l"
   ],
   [
    "Latte",
    80,
    "ml",
    "l"
   ],
   [
    "Noci sgusciate",
    40,
    "g",
    "d"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, cipolla",
  "passi": [
   "Metti sul fuoco una pentola d'acqua per la pasta e porta a bollore: salala solo quando bolle.",
   "Elimina la base dura del radicchio, lavalo e taglialo a listarelle sottili; asciugalo bene.",
   "Trita mezza cipolla piccola e falla appassire 3 minuti in 3 cucchiai di olio a fuoco dolce, senza farla colorire.",
   "Unisci il radicchio, alza un po' la fiamma e stufalo 8-10 minuti mescolando, finche' e' morbido e ha perso il volume. Sala e pepa.",
   "Cuoci la pasta e scolala 1 minuto prima del tempo indicato, tenendo da parte una tazza di acqua di cottura.",
   "In un pentolino a fuoco bassissimo sciogli il gorgonzola a pezzetti con il latte, mescolando fino a una crema liscia (circa 4 minuti).",
   "Versa la crema sul radicchio, aggiungi la pasta e salta 1 minuto, allungando con acqua di cottura se serve per una salsa cremosa.",
   "Trita grossolanamente le noci e spargile sopra al momento di servire.",
   "Servi subito: la crema di gorgonzola si addensa in fretta raffreddandosi."
  ],
  "nota": "Per la bimba usa gorgonzola dolce e meta' dose di radicchio stufato a lungo, che diventa dolce; metti le noci a parte. Adattamento: la fonte e' per 4 persone (320 g di pasta, 300 g di gorgonzola), ho ridotto a 3 persone e dimezzato il gorgonzola per budget e delicatezza.",
  "varianti": "Economica: meta' gorgonzola e meta' ricotta o stracchino. Per bambini: sostituisci il gorgonzola con stracchino e ometti le noci.",
  "fonte": {
   "nome": "GialloZafferano (blog) - Pasta con radicchio, gorgonzola e noci",
   "url": "https://blog.giallozafferano.it/apparecchiatelatavola/pasta-con-radicchio-gorgonzola-e-noci/"
  },
  "mese": 2
 },
 "feb1-pollo-carciofi": {
  "nome": "Bocconcini di pollo ai carciofi con patate arrosto",
  "emoji": "🍗",
  "tempo": 45,
  "costo": 2,
  "prot": [
   "bianca"
  ],
  "macro": {
   "p": "petto di pollo",
   "c": "patate",
   "v": "carciofi"
  },
  "ingr": [
   [
    "Petto di pollo",
    450,
    "g",
    "c"
   ],
   [
    "Carciofi surgelati a spicchi",
    400,
    "g",
    "s"
   ],
   [
    "Patate",
    500,
    "g",
    "v"
   ],
   [
    "Farina",
    3,
    "cucchiai",
    "d"
   ],
   [
    "Vino bianco secco",
    100,
    "ml",
    "d"
   ],
   [
    "Rosmarino",
    2,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio, dado vegetale",
  "passi": [
   "Accendi il forno a 200 gradi. Sbuccia le patate e tagliale a tocchetti di 2-3 cm.",
   "Condisci le patate in teglia con 3 cucchiai di olio, sale e un rametto di rosmarino; infornale per 35-40 minuti, girandole a meta'.",
   "Taglia il petto di pollo a bocconcini di 2-3 cm, salali e passali nella farina scuotendo l'eccesso.",
   "Scalda 3 cucchiai di olio con uno spicchio d'aglio schiacciato e un rametto di rosmarino; togli dal fuoco un attimo per abbassare la temperatura, poi rimetti.",
   "Rosola il pollo 4-5 minuti, girandolo, finche' e' ben dorato su tutti i lati.",
   "Aggiungi i carciofi surgelati (non serve scongelarli), sala, pepa e cuoci a fiamma vivace 3 minuti.",
   "Sfuma con il vino bianco e lascia evaporare del tutto, poi versa mezzo bicchiere di brodo caldo (acqua e un po' di dado).",
   "Copri e cuoci a fuoco medio 12-15 minuti, finche' i carciofi sono teneri; scopri e fai restringere il fondo 2 minuti.",
   "Servi il pollo con i carciofi e il sugo accanto alle patate arrosto."
  ],
  "nota": "Per la bimba taglia il pollo piu' piccolo e togli il rosmarino; i carciofi stufati sono delicati e dolci. Adattamento: la fonte e' per 2 porzioni (300 g di pollo), ho portato a 450 g per 3; uso carciofi surgelati (ammessi dalla ricetta) per risparmiare 40 minuti di pulizia; ho aggiunto le patate arrosto come carboidrato.",
  "varianti": "Con 5-6 carciofi freschi (di stagione) il sapore e' piu' intenso. Per bambini: infarina il pollo e aggiungi un cucchiaio di panna a fine cottura.",
  "fonte": {
   "nome": "GialloZafferano (blog) - Ricetta pollo ai carciofi in padella",
   "url": "https://blog.giallozafferano.it/idolciditatam/ricetta-pollo-ai-carciofi-in-padella/"
  },
  "mese": 2
 },
 "feb1-zuppa-cavolo-nero": {
  "nome": "Zuppa di cavolo nero e fagioli cannellini",
  "emoji": "🥬",
  "tempo": 45,
  "costo": 1,
  "prot": [
   "legumi"
  ],
  "macro": {
   "p": "fagioli cannellini",
   "c": "pane",
   "v": "cavolo nero"
  },
  "ingr": [
   [
    "Cavolo nero",
    400,
    "g",
    "v"
   ],
   [
    "Fagioli cannellini in scatola",
    480,
    "g",
    "d"
   ],
   [
    "Pelati",
    200,
    "g",
    "d"
   ],
   [
    "Carote",
    1,
    "pz",
    "v"
   ],
   [
    "Sedano",
    1,
    "costa",
    "v"
   ],
   [
    "Pane",
    180,
    "g",
    "d"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio, cipolla, dado vegetale",
  "passi": [
   "Prepara 700 ml di brodo caldo sciogliendo il dado vegetale in acqua bollente.",
   "Elimina il gambo duro del cavolo nero, lava le foglie e tagliale a strisce larghe 2 cm.",
   "In una padella con 2 cucchiai di olio e uno spicchio d'aglio schiacciato cuoci il cavolo nero 10 minuti con un mestolo d'acqua e un pizzico di sale, finche' e' morbido.",
   "In una pentola capiente soffriggi in 3 cucchiai di olio mezza cipolla, la carota e il sedano tritati finemente per 5 minuti.",
   "Aggiungi i cannellini sgocciolati e sciacquati e i pelati schiacciati con la forchetta; copri con il brodo caldo.",
   "Cuoci a fuoco medio 12-15 minuti con coperchio socchiuso.",
   "Frulla con il minipimer 2-3 mestoli di zuppa direttamente nella pentola per renderla cremosa.",
   "Unisci il cavolo nero cotto, aggiusta di sale e pepe e fai insaporire 5 minuti, allungando con brodo se serve.",
   "Tosta le fette di pane e servi la zuppa calda sul pane, con un filo d'olio a crudo."
  ],
  "nota": "Per la bimba frulla la zuppa un po' di piu' (anche il cavolo): diventa una crema verde e il sapore e' meno deciso. Si prepara in anticipo e si riscalda: e' piu' buona il giorno dopo. Adattamento: la fonte e' per 2-3 porzioni (300 g di cavolo, 230 g di fagioli); ho aumentato per 3 adulti e aggiunto il pane tostato come carboidrato.",
  "varianti": "Economica: fagioli secchi ammollati e cotti la sera prima. Per bambini: aggiungi pastina nella zuppa frullata.",
  "fonte": {
   "nome": "GialloZafferano (blog) - Ricetta zuppa di cavolo nero e cannellini",
   "url": "https://blog.giallozafferano.it/pelledipollo/ricetta-zuppa-di-cavolo-nero-e-cannellini/"
  },
  "mese": 2
 },
 "feb1r-trota-cartoccio": {
  "nome": "Trota salmonata al cartoccio con patate, carote e porri",
  "emoji": "🐟",
  "tempo": 40,
  "costo": 2,
  "prot": [
   "pesce"
  ],
  "macro": {
   "p": "trota salmonata",
   "c": "patate",
   "v": "carote, porri"
  },
  "ingr": [
   [
    "Filetti di trota salmonata",
    450,
    "g",
    "c"
   ],
   [
    "Patate",
    300,
    "g",
    "v"
   ],
   [
    "Carote",
    150,
    "g",
    "v"
   ],
   [
    "Porri",
    150,
    "g",
    "v"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio",
  "passi": [
   "Accendi il forno statico a 200 gradi. Taglia tre fogli di carta forno e tre di alluminio, ciascuno lungo circa 40 cm: servono per i tre cartocci.",
   "Pela le patate e le carote e affettale a rondelle sottili, di 2-3 mm: piu' sono sottili e piu' cuociono in fretta. Un affettatore o una mandolina aiutano.",
   "Elimina la base e le foglie verdi dei porri, taglia il bianco a rondelle e sciacqualo bene sotto l'acqua per togliere la terra tra gli strati.",
   "Metti patate, carote e porri in una ciotola con 3 cucchiai di olio, sale, pepe e uno spicchio d'aglio tritato finissimo. Mescola bene.",
   "Passa i filetti di trota con le dita e togli con una pinzetta le lische che trovi. Salali e pepali leggermente.",
   "Su ogni foglio di carta forno (appoggiato sull'alluminio) forma un letto di verdure, appoggia sopra un filetto o due, qualche fetta di limone e un po' di prezzemolo tritato, poi un filo d'olio.",
   "Chiudi i cartocci piegando bene la carta e poi l'alluminio, in modo che non esca il vapore. Disponili su una teglia.",
   "Cuoci per circa 25 minuti, finche' le patate sono tenere (prova con una forchetta aprendo un cartoccio).",
   "Porta in tavola i cartocci chiusi e aprili a tavola, con attenzione al vapore bollente. Aggiungi una spruzzata di succo di limone."
  ],
  "nota": "Per la bimba apri il suo cartoccio e controlla di nuovo che non ci siano lische. Adattamento: la fonte usa trota intera con verdure e pomodori secchi, qui filetti e verdure di stagione (porri, carote) per accorciare i tempi a 40 minuti totali. I filetti di trota si trovano anche surgelati.",
  "varianti": "Economica: usa filetti di merluzzo o platessa surgelati. Per la bimba: solo patate e carote, senza porri.",
  "fonte": {
   "nome": "GialloZafferano - Trota al cartoccio",
   "url": "https://ricette.giallozafferano.it/Trota-al-cartoccio.html"
  },
  "mese": 2
 },
 "feb1-frittata-porri-scamorza": {
  "nome": "Frittata di porri e scamorza con pane e insalata",
  "emoji": "🍳",
  "tempo": 30,
  "costo": 1,
  "prot": [
   "uova",
   "formaggi"
  ],
  "macro": {
   "p": "uova e scamorza",
   "c": "pane",
   "v": "porri e insalata"
  },
  "ingr": [
   [
    "Uova",
    6,
    "pz",
    "l"
   ],
   [
    "Porri",
    350,
    "g",
    "v"
   ],
   [
    "Scamorza",
    100,
    "g",
    "l"
   ],
   [
    "Parmigiano",
    30,
    "g",
    "l"
   ],
   [
    "Latte",
    50,
    "ml",
    "l"
   ],
   [
    "Pane",
    150,
    "g",
    "d"
   ],
   [
    "Insalata a foglie",
    120,
    "g",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe",
  "passi": [
   "Elimina le radichette e la parte verde piu' scura dei porri, tagliali a meta' nel senso della lunghezza, lavali bene tra gli strati e affettali a rondelle sottili.",
   "In una padella antiaderente di 24 cm scalda 2 cucchiai di olio, aggiungi i porri, un pizzico di sale e 3 cucchiai d'acqua.",
   "Cuoci coperto a fuoco dolce 10 minuti, finche' sono morbidi e non colorati.",
   "Taglia la scamorza a dadini piccoli.",
   "Sbatti le uova con latte, Parmigiano, sale e pepe; unisci i porri tiepidi e la scamorza.",
   "Versa tutto nella padella ben calda e unta, cuoci coperto a fiamma bassa 6-7 minuti, finche' la base e' rappresa.",
   "Gira la frittata aiutandoti con un piatto e cuoci altri 3 minuti dall'altro lato.",
   "Nel frattempo scalda il pane e condisci l'insalata con olio e sale.",
   "Servi la frittata a spicchi, calda o tiepida, con pane e insalata."
  ],
  "nota": "Per la bimba la frittata si puo' tagliare a bastoncini da mangiare con le mani. Adattamento: la fonte usa 4 uova per 2 persone con mozzarelline, olive e pomodori secchi; ho usato 6 uova e scamorza e tolto olive e pomodori secchi (piu' economico e piu' adatto a una bimba).",
  "varianti": "Economica: sostituisci la scamorza con un altro formaggio avanzato. Per bambini: aggiungi prosciutto cotto a dadini.",
  "fonte": {
   "nome": "GialloZafferano (blog) - Ricetta frittata con porri e mozzarella",
   "url": "https://blog.giallozafferano.it/paola67/ricetta-frittata-con-porri-e-mozzarella/"
  },
  "mese": 2
 },
 "feb1-risotto-carciofi-stracchino": {
  "nome": "Risotto ai carciofi e stracchino",
  "emoji": "🍚",
  "tempo": 45,
  "costo": 2,
  "prot": [
   "formaggi"
  ],
  "macro": {
   "p": "stracchino e Parmigiano",
   "c": "riso",
   "v": "carciofi"
  },
  "ingr": [
   [
    "Riso Carnaroli o Arborio",
    210,
    "g",
    "d"
   ],
   [
    "Carciofi",
    4,
    "pz",
    "v"
   ],
   [
    "Stracchino",
    100,
    "g",
    "l"
   ],
   [
    "Parmigiano",
    40,
    "g",
    "l"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Burro",
    15,
    "g",
    "l"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio, dado vegetale",
  "passi": [
   "Prepara circa 1 litro di brodo vegetale con il dado e tienilo caldo sul fuoco.",
   "Riempi una ciotola di acqua con il succo di mezzo limone. Pulisci i carciofi eliminando le foglie esterne dure e le punte, taglia i cuori a spicchi sottili e i gambi a rondelle e mettili subito in acqua e limone.",
   "Scola i carciofi. In un tegame scalda 3 cucchiai di olio con uno spicchio d'aglio, aggiungi i carciofi, sala, pepa e sfuma con un mestolo di brodo.",
   "Cuoci coperto 12 minuti finche' sono teneri; metti da parte circa un terzo dei carciofi.",
   "Togli l'aglio, versa il riso nel tegame e tostalo 2 minuti mescolando.",
   "Cuoci il risotto per 16-18 minuti aggiungendo il brodo caldo un mestolo alla volta.",
   "Frulla i carciofi messi da parte con un po' di brodo fino a ottenere una crema e uniscila al riso negli ultimi 5 minuti.",
   "A fuoco spento manteca con stracchino, burro e Parmigiano; mescola energicamente e lascia riposare 1 minuto coperto.",
   "Servi con prezzemolo tritato e una macinata di pepe."
  ],
  "nota": "Per la bimba la crema di carciofi nasconde la parte amara: aumenta lo stracchino per un risotto piu' dolce. Adattamento: la fonte e' per 4 porzioni con 250 g di riso; ho portato a 210 g per 3 e aggiunto un po' di burro per la mantecatura.",
  "varianti": "Economica: carciofi surgelati (300 g). Per bambini: ometti il pepe e il limone nel brodo.",
  "fonte": {
   "nome": "GialloZafferano (blog) - Risotto con carciofi e stracchino",
   "url": "https://blog.giallozafferano.it/valeriaciccotti/risotto-con-carciofi-e-stracchino/"
  },
  "mese": 2
 },
 "feb1-focaccia-stracchino-cotto": {
  "nome": "Focaccia ripiena di stracchino e prosciutto cotto con insalata di finocchi",
  "emoji": "🥪",
  "tempo": 70,
  "costo": 2,
  "prot": [
   "formaggi",
   "salumi"
  ],
  "macro": {
   "p": "stracchino e prosciutto cotto",
   "c": "focaccia",
   "v": "finocchi crudi"
  },
  "ingr": [
   [
    "Farina",
    300,
    "g",
    "d"
   ],
   [
    "Stracchino",
    300,
    "g",
    "l"
   ],
   [
    "Prosciutto cotto",
    100,
    "g",
    "c"
   ],
   [
    "Finocchi",
    2,
    "pz",
    "v"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ],
   [
    "Farina di mais",
    2,
    "cucchiai",
    "d"
   ]
  ],
  "dispensa": "olio extravergine, sale",
  "passi": [
   "In una ciotola mescola 300 g di farina, 165 ml di acqua, 2 cucchiai di olio e un pizzico di sale; lavora 8-10 minuti fino a un impasto liscio ed elastico.",
   "Forma una palla, coprila con pellicola e lasciala riposare 30 minuti (senza lievito).",
   "Accendi il forno a 230 gradi. Ungi una teglia rotonda da 30-32 cm e spolverala con la farina di mais.",
   "Dividi l'impasto in due parti, una un po' piu' grande per la base, e stendile con il mattarello molto sottili (2 mm).",
   "Adagia la sfoglia piu' grande nella teglia, lasciando che sbordi, distribuisci lo stracchino a ciuffi e copri con il prosciutto cotto.",
   "Copri con la seconda sfoglia, sigilla i bordi arrotolandoli, rifila l'eccesso e pratica dei fori con la forchetta.",
   "Spennella la superficie con olio emulsionato con poca acqua e un pizzico di sale.",
   "Inforna in basso 10 minuti, poi sposta in alto e cuoci altri 8-10 minuti, finche' e' dorata.",
   "Nel frattempo affetta i finocchi finissimi e condiscili con limone, olio e sale; servi la focaccia tagliata a spicchi, tiepida."
  ],
  "nota": "Pasta senza lievito: niente attese lunghe, perfetta per il sabato sera. Per la bimba puoi fare dei piccoli spicchi e lasciare fuori l'insalata di finocchi se non la gradisce. Adattamento: la fonte e' per 4-6 persone con 400 g di farina e 400 g di stracchino; ho ridotto a 3 e aggiunto l'insalata di finocchi come verdura.",
  "varianti": "Economica: crescenza o mozzarella ben sgocciolata al posto dello stracchino. Per bambini: nel ripieno solo prosciutto cotto e mozzarella.",
  "fonte": {
   "nome": "GialloZafferano (blog) - Ricetta focaccia ripiena prosciutto e stracchino senza lievito",
   "url": "https://blog.giallozafferano.it/renatabriano/ricetta-focaccia-ripiena-prosciutto-e-stracchino-senza-lievito/"
  },
  "mese": 2
 },
 "feb1r-polpettone-spinaci": {
  "nome": "Polpettone di manzo ripieno di spinaci, prosciutto cotto e provola con patate al rosmarino",
  "emoji": "🥩",
  "tempo": 100,
  "costo": 2,
  "prot": [
   "rossa",
   "salumi",
   "formaggi"
  ],
  "macro": {
   "p": "macinato di manzo, prosciutto cotto e provola",
   "c": "patate",
   "v": "spinaci"
  },
  "ingr": [
   [
    "Macinato di manzo",
    550,
    "g",
    "c"
   ],
   [
    "Uova",
    1,
    "pz",
    "l"
   ],
   [
    "Parmigiano",
    60,
    "g",
    "l"
   ],
   [
    "Pangrattato",
    30,
    "g",
    "d"
   ],
   [
    "Spinaci surgelati",
    200,
    "g",
    "s"
   ],
   [
    "Prosciutto cotto",
    100,
    "g",
    "c"
   ],
   [
    "Provola",
    120,
    "g",
    "l"
   ],
   [
    "Patate",
    900,
    "g",
    "v"
   ],
   [
    "Rosmarino",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio, noce moscata",
  "passi": [
   "Cuoci gli spinaci surgelati in padella con un filo d'olio e uno spicchio d'aglio per circa 8 minuti, finche' l'acqua e' evaporata. Lasciali raffreddare del tutto e strizzali: se sono caldi o bagnati il polpettone si apre.",
   "In una ciotola impasta il macinato con l'uovo, il Parmigiano, il pangrattato, sale, pepe e un po' di noce moscata, fino a un composto omogeneo.",
   "Stendi l'impasto su un foglio di carta forno, bagnandoti le mani, formando un rettangolo di circa 25 x 35 cm.",
   "Copri la carne con le fette di prosciutto cotto, poi con gli spinaci freddi e infine con la provola a fette sottili o a dadini, lasciando libero un bordo di 2 cm.",
   "Aiutandoti con la carta forno arrotola il polpettone dal lato lungo, chiudi bene le estremita' e la giuntura, poi avvolgilo nella carta torcendo le punte come una caramella. Spennellalo con poco olio.",
   "Pela le patate, tagliale a cubetti di 2 cm e lessale 5 minuti in acqua salata. Scolale e condiscile con olio, sale, aglio e rosmarino tritati.",
   "Disponi le patate in una teglia con carta forno e metti al centro il polpettone avvolto. Cuoci in forno statico a 180 gradi per circa 55 minuti, girando le patate a meta' cottura.",
   "Apri la carta, rimetti il polpettone in forno col grill a 220 gradi per 5 minuti, finche' la superficie e' dorata.",
   "Lascialo riposare 10 minuti prima di affettarlo con un coltello ben affilato, cosi' il formaggio non esce e le fette restano intere."
  ],
  "nota": "Si prepara la mattina fino al passo 5 e si cuoce prima di pranzo. Adattamento: la fonte usa macinato misto di manzo e maiale con prosciutto e provolone, qui solo manzo, con spinaci (di stagione, surgelati per comodita') e provola, per avere un ripieno a piu' verdure. Evita la mozzarella: rilascia troppa acqua.",
  "varianti": "Per la bimba: ripieno solo di prosciutto cotto e provola, senza spinaci. Economica: usa formaggio filante in offerta al posto della provola.",
  "fonte": {
   "nome": "GialloZafferano - Polpettone ripieno",
   "url": "https://ricette.giallozafferano.it/Polpettone-ripieno.html"
  },
  "mese": 2
 },
 "feb1r-vellutata-cavolfiore-ceci": {
  "nome": "Vellutata di cavolfiore e curcuma con ceci croccanti",
  "emoji": "🥣",
  "tempo": 55,
  "costo": 1,
  "prot": [
   "legumi",
   "formaggi"
  ],
  "macro": {
   "p": "ceci e Parmigiano",
   "c": "patate e crostini di pane",
   "v": "cavolfiore, porro"
  },
  "ingr": [
   [
    "Cavolfiore",
    700,
    "g",
    "v"
   ],
   [
    "Patate",
    400,
    "g",
    "v"
   ],
   [
    "Porri",
    1,
    "pz",
    "v"
   ],
   [
    "Ceci in scatola",
    400,
    "g",
    "d"
   ],
   [
    "Pane",
    90,
    "g",
    "d"
   ],
   [
    "Parmigiano",
    40,
    "g",
    "l"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, curcuma, dado vegetale",
  "passi": [
   "Accendi il forno ventilato a 200 gradi. Scola i ceci, sciacquali e asciugali bene con un panno.",
   "Condisci i ceci con un cucchiaio d'olio, sale, pepe e un cucchiaino di curcuma. Stendili su una placca con carta forno e tostali per circa 20 minuti, mescolando a meta', finche' sono dorati.",
   "Intanto pulisci il cavolfiore e ricava le cimette. Pela le patate e tagliale a cubetti di 2 cm.",
   "Taglia il porro a rondelle, tenendo da parte il verde, e lavalo bene. Soffriggi le rondelle bianche con un giro d'olio in una pentola capiente per 3 minuti.",
   "Unisci patate e cavolfiore e fai rosolare per 5 minuti, mescolando. Versa circa 600 ml di acqua calda con mezzo dado vegetale (o l'acqua di cottura del verde del porro), copri e cuoci per 15-18 minuti.",
   "Taglia il pane a cubetti, condiscilo con un filo d'olio e un pizzico di sale e tostalo in forno insieme ai ceci per gli ultimi 8 minuti, per fare i crostini.",
   "Frulla la vellutata con il mixer a immersione fino a ottenere una crema liscia. Se e' troppo densa allunga con un po' di acqua calda.",
   "Servi nei piatti con un filo d'olio, un pizzico di curcuma, una macinata di pepe e una spolverata di Parmigiano.",
   "Completa con i ceci croccanti e i crostini sopra la crema, aggiunti all'ultimo momento perche' restino croccanti."
  ],
  "nota": "Per la bimba la curcuma e' delicata e colora di giallo: se non piace, mettine solo sui ceci e servi la crema piu' liscia. Adattamento: la fonte usa anche la zucca (fuori dalla lista di febbraio), qui tolta e sostituita con piu' cavolfiore e patate; porzioni ridotte per 3. La crema si prepara in anticipo e si scalda al momento.",
  "varianti": "Economica: ceci secchi ammollati e lessati al posto di quelli in scatola. Per la bimba: ceci passati insieme alla crema, crostini piccoli al formaggio.",
  "fonte": {
   "nome": "GialloZafferano - Vellutata di cavolfiore e curcuma con ceci croccanti",
   "url": "https://ricette.giallozafferano.it/Vellutata-di-cavolfiore-e-curcuma-con-ceci-croccanti.html"
  },
  "mese": 2
 },
 "feb2r-pasta-salmone-porri": {
  "nome": "Pasta al salmone con crema di porri e finocchi croccanti",
  "emoji": "🍝",
  "tempo": 45,
  "costo": 2,
  "prot": [
   "pesce"
  ],
  "macro": {
   "p": "salmone",
   "c": "pasta",
   "v": "porri, finocchi"
  },
  "ingr": [
   [
    "Pasta corta",
    240,
    "g",
    "d"
   ],
   [
    "Salmone fresco o surgelato (tranci)",
    200,
    "g",
    "c"
   ],
   [
    "Porri",
    300,
    "g",
    "v"
   ],
   [
    "Finocchi",
    200,
    "g",
    "v"
   ],
   [
    "Arance",
    1,
    "pz",
    "v"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, cipolla",
  "passi": [
   "Metti sul fuoco l'acqua per la pasta e, nel frattempo, taglia i porri a rondelle (solo la parte bianca e verde chiaro) e lavali bene. Trita mezza cipolla.",
   "In un tegame alto fai appassire la cipolla con un filo d'olio, aggiungi i porri e 400 ml d'acqua, sala e cuoci coperto a fiamma moderata per 20 minuti, finche' sono molto teneri.",
   "Affetta sottilmente i finocchi e saltali in padella con un filo d'olio per 3 minuti: devono restare croccanti. Mettili da parte.",
   "Grattugia la scorza dell'arancia e spremila. Togli la pelle e le lische al salmone con una pinzetta e tagliarlo in pezzi grossi (se e' surgelato scongelalo prima in frigo).",
   "Scotta il salmone in padella con un filo d'olio un paio di minuti per lato, versa il succo d'arancia, copri e cuoci per altri 6-8 minuti. Sfilaccialo con due cucchiai.",
   "Frulla i porri cotti con il mixer a immersione fino a ottenere una crema fluida, aggiungendo un po' d'acqua di cottura se serve.",
   "Cuoci la pasta in acqua salata, scolala al dente tenendo da parte un mestolo d'acqua e versala nel tegame con la crema di porri.",
   "Mescola a fuoco spento unendo l'acqua di cottura se serve, il prezzemolo tritato e una macinata di pepe.",
   "Impiatta con i finocchi croccanti, il salmone sfilacciato e un po' di scorza d'arancia grattugiata."
  ],
  "nota": "Per la bimba la crema di porri e' dolce e cremosa, il salmone sfilacciato e' facile da mangiare: togli prima bene ogni lisca. Adattamento: la fonte usa spaghetti ai 5 cereali e scalogno, qui pasta corta e cipolla di casa; tempo ridotto a 45 minuti cuocendo i porri subito.",
  "varianti": "Economica: usa tonno al naturale al posto del salmone. Per la bimba: senza scorza d'arancia e con un cucchiaio di ricotta nella crema.",
  "fonte": {
   "nome": "GialloZafferano - Pasta al salmone con crema di porri",
   "url": "https://ricette.giallozafferano.it/Pasta-al-salmone-con-crema-di-porri.html"
  },
  "mese": 2
 },
 "feb2-maiale-arancia-bietole": {
  "nome": "Medaglioni di maiale all'arancia con bietole saltate e patate",
  "emoji": "🍊",
  "tempo": 40,
  "costo": 2,
  "prot": [
   "suino"
  ],
  "macro": {
   "p": "filetto o lonza di maiale",
   "c": "patate",
   "v": "bietole"
  },
  "ingr": [
   [
    "Filetto o lonza di maiale",
    500,
    "g",
    "c"
   ],
   [
    "Arance",
    2,
    "pz",
    "v"
   ],
   [
    "Farina",
    30,
    "g",
    "d"
   ],
   [
    "Burro",
    20,
    "g",
    "l"
   ],
   [
    "Bietole",
    600,
    "g",
    "v"
   ],
   [
    "Patate",
    500,
    "g",
    "v"
   ],
   [
    "Rosmarino",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio",
  "passi": [
   "Accendi il forno a 200 gradi. Sbuccia le patate, tagliale a cubetti, condiscile con olio, sale e rosmarino e infornale per 30 minuti girandole a meta'.",
   "Pulisci le bietole: separa le coste dalle foglie, lavale bene e taglia le coste a pezzetti.",
   "Lessa le bietole in acqua salata per 8-10 minuti (le coste 3 minuti prima delle foglie), scolale e strizzale.",
   "Spremi un'arancia (circa 120 ml di succo) e gratta un po' di scorza dall'altra; l'altra arancia sbucciala e tagliala a spicchi per decorare.",
   "Taglia il filetto a fette alte poco piu' di 1 cm, schiacciale appena e infarinale scuotendo l'eccesso.",
   "Sciogli il burro con un cucchiaio d'olio in padella larga e rosola i medaglioni 2-3 minuti per lato a fuoco vivace; salali.",
   "Versa il succo d'arancia, aggiungi la scorza e cuoci altri 3-4 minuti finche' si forma una salsina lucida.",
   "In un'altra padella scalda olio e aglio e salta le bietole 4 minuti con un pizzico di sale.",
   "Impiatta con la salsa, gli spicchi d'arancia, le bietole e le patate."
  ],
  "nota": "Per la bimba la carne e' tenera e dolce, ottima con la salsina. Adattamento: la fonte e' un medaglione di filetto con arancia (500 g per 3 persone); contorno di bietole e patate aggiunto da noi. Si puo' usare lonza piu' economica, battendola bene.",
  "varianti": "Economica: fettine di lonza o arista al posto del filetto. Per bambini: solo succo d'arancia, senza scorza.",
  "fonte": {
   "nome": "GialloZafferano (blog) - Medaglioni di filetto di maiale all'arancia",
   "url": "https://blog.giallozafferano.it/pattyeisuoipiatti/ricetta-medaglioni-di-filetto-di-maiale-allarancia/"
  },
  "mese": 2
 },
 "feb2-sformato-bietole-scamorza": {
  "nome": "Sformato di bietole, ricotta e scamorza",
  "emoji": "🥬",
  "tempo": 45,
  "costo": 1,
  "prot": [
   "formaggi",
   "uova"
  ],
  "macro": {
   "p": "ricotta, uova e scamorza",
   "c": "pane",
   "v": "bietole"
  },
  "ingr": [
   [
    "Bietole",
    700,
    "g",
    "v"
   ],
   [
    "Ricotta",
    200,
    "g",
    "l"
   ],
   [
    "Uova",
    2,
    "pz",
    "l"
   ],
   [
    "Scamorza",
    100,
    "g",
    "l"
   ],
   [
    "Parmigiano",
    30,
    "g",
    "l"
   ],
   [
    "Pangrattato",
    20,
    "g",
    "d"
   ],
   [
    "Pane",
    150,
    "g",
    "d"
   ],
   [
    "Insalata a foglie",
    150,
    "g",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, noce moscata, aglio",
  "passi": [
   "Accendi il forno a 190 gradi ventilato e metti a bollire una pentola d'acqua salata.",
   "Pulisci e lava le bietole, tagliale a pezzi grossi (coste incluse) e lessale 7-8 minuti.",
   "Scolale, lasciale intiepidire e strizzale con forza: meno acqua c'e', piu' lo sformato sta in piedi.",
   "Tritale grossolanamente e saltale 2 minuti in padella con un filo d'olio e uno spicchio d'aglio, poi elimina l'aglio.",
   "In una ciotola mescola ricotta, uova, parmigiano, sale, pepe e un pizzico di noce moscata; unisci le bietole.",
   "Ungi una pirofila (circa 22 cm) e spolverala di pangrattato; versa meta' composto, distribuisci la scamorza a dadini e copri con il resto.",
   "Spolvera con pangrattato e un filo d'olio e inforna per 20-25 minuti, gli ultimi 3 con il grill per gratinare.",
   "Lascia riposare 5 minuti, taglia a quadrati e servi con il pane e un'insalata condita.",
   "Gli avanzi si mangiano anche freddi, il giorno dopo."
  ],
  "nota": "Adattamento: la fonte (6 porzioni, 800 g di coste, prosciutto cotto e scamorza) e' stata ridotta a 3 persone, tolto il prosciutto e aggiunta ricotta; pane e insalata per completare il pasto. Per la bimba tagli a bastoncini da mangiare con le mani.",
  "varianti": "Economica: sostituire la scamorza con emmental o mozzarella. Per bambini: aggiungere prosciutto cotto a dadini.",
  "fonte": {
   "nome": "GialloZafferano (blog) - Sformato di bietole e ricotta gratinato",
   "url": "https://blog.giallozafferano.it/ritaamordicucina/sformato-di-bietole-e-ricotta-gratinato/"
  },
  "mese": 2
 },
 "feb2-spada-ghiotta": {
  "nome": "Pesce spada alla ghiotta con patate",
  "emoji": "🐟",
  "tempo": 40,
  "costo": 3,
  "prot": [
   "pesce"
  ],
  "macro": {
   "p": "pesce spada",
   "c": "patate",
   "v": "pomodoro e insalata"
  },
  "ingr": [
   [
    "Pesce spada (anche surgelato)",
    450,
    "g",
    "c"
   ],
   [
    "Passata di pomodoro",
    300,
    "ml",
    "d"
   ],
   [
    "Olive verdi denocciolate",
    40,
    "g",
    "d"
   ],
   [
    "Capperi sotto sale",
    20,
    "g",
    "d"
   ],
   [
    "Patate",
    500,
    "g",
    "v"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Insalata a foglie",
    150,
    "g",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, cipolla",
  "passi": [
   "Se il pesce spada e' surgelato, scongelalo in frigo dalla sera prima; tamponalo con carta da cucina.",
   "Dissala i capperi sciacquandoli e tienili 10 minuti in acqua fredda.",
   "Sbuccia le patate, tagliale a tocchetti e mettile a lessare in acqua salata per 15 minuti (oppure al forno con olio).",
   "Tritane finemente mezza cipolla e falla appassire in padella larga con 3 cucchiai d'olio per 5 minuti.",
   "Unisci olive e capperi e lasciali insaporire un minuto.",
   "Versa la passata, un pizzico di sale e cuoci 8-10 minuti a fuoco medio-alto finche' si restringe.",
   "Adagia le fette di pesce nel sugo ben vicine, copri e cuoci 12-15 minuti girandole a meta', mantenendo la fiamma media.",
   "Scola le patate e condiscile con olio e prezzemolo tritato.",
   "Servi il pesce con il sugo, le patate e l'insalata."
  ],
  "nota": "Adattamento stagionale: la fonte usa anche pomodorini freschi, qui sostituiti da passata (piu' sugo). Per la bimba servi il pesce con poco sugo e senza olive e capperi nella sua porzione. Dosi della fonte (800 g per 4) ridotte a 450 g.",
  "varianti": "Economica: palombo o halibut surgelato al posto del pesce spada. Per bambini: sugo frullato liscio.",
  "fonte": {
   "nome": "GialloZafferano (blog) - Pesce spada alla ghiotta",
   "url": "https://blog.giallozafferano.it/allacciateilgrembiule/pesce-spada-alla-ghiotta/"
  },
  "mese": 2
 },
 "feb2-fave-cavolo-nero": {
  "nome": "Purè di fave alla pugliese con cavolo nero saltato",
  "emoji": "🫘",
  "tempo": 45,
  "costo": 1,
  "prot": [
   "legumi"
  ],
  "macro": {
   "p": "fave secche decorticate",
   "c": "pane tostato",
   "v": "cavolo nero"
  },
  "ingr": [
   [
    "Fave secche decorticate",
    220,
    "g",
    "d"
   ],
   [
    "Cavolo nero",
    500,
    "g",
    "v"
   ],
   [
    "Pane",
    200,
    "g",
    "d"
   ],
   [
    "Peperoncino secco",
    1,
    "pz",
    "d"
   ],
   [
    "Alloro",
    1,
    "foglia",
    "d"
   ]
  ],
  "dispensa": "olio extravergine, sale, aglio",
  "passi": [
   "Sciacqua le fave decorticate (non serve ammollo) e mettile in pentola a pressione con acqua fredda a coprire e una foglia di alloro, senza sale.",
   "Cuocile 20 minuti dal fischio (in pentola normale servono circa 50 minuti, schiumando ogni tanto: parti prima).",
   "Nel frattempo pulisci il cavolo nero togliendo la costa dura centrale e taglia le foglie a strisce.",
   "Sbollentale in acqua salata 5 minuti e scolale.",
   "Salta il cavolo in padella con 3 cucchiai d'olio, aglio schiacciato e un pezzetto di peperoncino per 5-6 minuti, regolando di sale.",
   "Quando le fave sono cotte aggiungi il sale ancora calde, scolale tenendo un po' d'acqua di cottura.",
   "Frullale con il minipimer fino a crema liscia, aggiungendo acqua di cottura se e' troppo densa, e un filo d'olio crudo.",
   "Tosta le fette di pane in forno o in padella.",
   "Servi il purè tiepido con il cavolo nero accanto e il pane tostato."
  ],
  "nota": "Adattamento: la fonte usa cicoria catalogna (1 kg per 4 persone); qui sostituita con cavolo nero di stagione. Per la bimba togli il peperoncino e servi il purè come crema da spalmare sul pane. Il purè si prepara in anticipo e si riscalda.",
  "varianti": "Economica: aggiungere una patata alle fave per piu' volume. Per bambini: cavolo nero in chips croccanti al forno.",
  "fonte": {
   "nome": "GialloZafferano (blog) - Purè di fave e cicoria ricetta pugliese",
   "url": "https://blog.giallozafferano.it/lareginadelfocolare/pure-di-fave-e-cicoria-ricetta-pugliese/"
  },
  "mese": 2
 },
 "feb2-risotto-rape-rosse": {
  "nome": "Risotto alle rape rosse e gorgonzola",
  "emoji": "🍚",
  "tempo": 40,
  "costo": 2,
  "prot": [
   "formaggi"
  ],
  "macro": {
   "p": "gorgonzola e parmigiano",
   "c": "riso",
   "v": "rape rosse (barbabietola)"
  },
  "ingr": [
   [
    "Riso Carnaroli o Arborio",
    210,
    "g",
    "d"
   ],
   [
    "Rape rosse cotte",
    300,
    "g",
    "v"
   ],
   [
    "Gorgonzola dolce",
    100,
    "g",
    "l"
   ],
   [
    "Parmigiano",
    40,
    "g",
    "l"
   ],
   [
    "Burro",
    30,
    "g",
    "l"
   ],
   [
    "Noci sgusciate",
    30,
    "g",
    "d"
   ],
   [
    "Insalata a foglie",
    150,
    "g",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, cipolla, dado vegetale",
  "passi": [
   "Prepara circa 800 ml di brodo con il dado e tienilo caldo a fuoco basso.",
   "Frulla 200 g di rape rosse cotte con un mestolo di brodo fino a una crema liscia; taglia le altre 100 g a dadini piccoli.",
   "Trita mezza cipolla e falla appassire con meta' del burro e un cucchiaio d'olio per 4 minuti.",
   "Aggiungi il riso e tostalo 2 minuti mescolando, finche' i chicchi diventano traslucidi.",
   "Cuoci aggiungendo un mestolo di brodo alla volta, mescolando spesso, per circa 10 minuti.",
   "Unisci la crema di rape e i dadini e continua con il brodo per altri 6-7 minuti fino a cottura al dente.",
   "Spegni, manteca con burro rimasto, parmigiano e meta' del gorgonzola a pezzetti; copri e lascia riposare 2 minuti.",
   "Servi con il gorgonzola restante a ciuffetti e le noci spezzettate; accompagna con l'insalata."
  ],
  "nota": "Adattamento: le rape rosse sono la barbabietola precotta in busta (si trova al banco frigo); la fonte usa 350 g di riso e 350 g di barbabietola per 4. Il colore rosa fucsia piace molto alle bambine; per lei gorgonzola ridotto e noci tritate finissime.",
  "varianti": "Economica: sostituire il gorgonzola con formaggio spalmabile. Per bambini: solo parmigiano e burro.",
  "fonte": {
   "nome": "GialloZafferano (blog) - Ricetta risotto barbabietola e gorgonzola",
   "url": "https://blog.giallozafferano.it/ilcaldosaporedelsud/ricetta-risotto-barbabietola-e-gorgonzola/"
  },
  "mese": 2
 },
 "feb2-tacchino-carciofi": {
  "nome": "Straccetti di tacchino con carciofi e patate al forno",
  "emoji": "🥘",
  "tempo": 45,
  "costo": 2,
  "prot": [
   "bianca"
  ],
  "macro": {
   "p": "fesa di tacchino",
   "c": "patate",
   "v": "carciofi"
  },
  "ingr": [
   [
    "Fesa di tacchino a fettine",
    450,
    "g",
    "c"
   ],
   [
    "Carciofi",
    4,
    "pz",
    "v"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ],
   [
    "Farina",
    25,
    "g",
    "d"
   ],
   [
    "Patate",
    600,
    "g",
    "v"
   ],
   [
    "Rosmarino",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio",
  "passi": [
   "Accendi il forno a 200 gradi. Sbuccia le patate, tagliale a spicchi, condiscile con olio, sale e rosmarino e infornale per 35 minuti, girandole a meta'.",
   "Riempi una ciotola d'acqua con il succo di mezzo limone.",
   "Pulisci i carciofi eliminando le foglie esterne dure, le punte e il gambo (se tenero pelalo e tienilo), tagliali a spicchi sottili e mettili subito nell'acqua acidulata.",
   "Taglia il tacchino a striscioline, infarinale leggermente e scuoti l'eccesso.",
   "In padella larga scalda 3 cucchiai d'olio con uno spicchio d'aglio e rosola le striscioline a fuoco vivace 3-4 minuti, poi tienile da parte.",
   "Nella stessa padella unisci i carciofi scolati, sala, aggiungi mezzo bicchiere d'acqua calda e cuoci coperto 10-12 minuti.",
   "Rimetti il tacchino in padella, insaporisci 2 minuti con il succo dell'altro mezzo limone e il prezzemolo tritato.",
   "Servi caldo con le patate."
  ],
  "nota": "Adattamento: la fonte e' una ricetta rapidissima (10 minuti); abbiamo aggiunto una cottura dei carciofi prima di rimettere il tacchino per renderli teneri, e le patate come contorno. Per la bimba taglia le strisce piu' piccole.",
  "varianti": "Economica: carciofi surgelati a spicchi. Per bambini: tacchino impanato e carciofi a parte.",
  "fonte": {
   "nome": "GialloZafferano (blog) - Straccetti di tacchino con carciofi",
   "url": "https://blog.giallozafferano.it/golosofia/straccetti-di-tacchino-con-carciofi-ricetta-gustosissima/"
  },
  "mese": 2
 },
 "feb2-coniglio-patate-cavolfiore": {
  "nome": "Coniglio al forno con patate e cavolfiore",
  "emoji": "🐇",
  "tempo": 80,
  "costo": 2,
  "prot": [
   "bianca"
  ],
  "macro": {
   "p": "coniglio",
   "c": "patate",
   "v": "cavolfiore"
  },
  "ingr": [
   [
    "Coniglio a pezzi",
    1000,
    "g",
    "c"
   ],
   [
    "Patate",
    800,
    "g",
    "v"
   ],
   [
    "Cavolfiore",
    500,
    "g",
    "v"
   ],
   [
    "Cipolle",
    1,
    "pz",
    "v"
   ],
   [
    "Vino bianco",
    100,
    "ml",
    "d"
   ],
   [
    "Alloro",
    4,
    "foglia",
    "d"
   ],
   [
    "Rosmarino",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio",
  "passi": [
   "Accendi il forno a 200 gradi e lava il coniglio sotto l'acqua fredda, poi asciugalo bene.",
   "Sbuccia le patate e tagliale a pezzi di dimensioni simili; affetta la cipolla.",
   "In una teglia capiente metti patate, cipolla, olio abbondante, sale, pepe e aglio in camicia e mescola.",
   "Aggiungi i pezzi di coniglio, mescola di nuovo per condire carne e patate, poi bagna con il vino bianco.",
   "Distribuisci alloro e rosmarino e stendi tutto in modo che i pezzi non si sovrappongano troppo.",
   "Inforna per 30 minuti, poi gira coniglio e patate.",
   "Aggiungi le cimette di cavolfiore condite con olio e sale negli spazi liberi e prosegui per altri 25-30 minuti finche' la carne e' dorata e si stacca dall'osso.",
   "Se si asciuga troppo aggiungi un mestolino di acqua calda; lascia riposare 5 minuti e servi."
  ],
  "nota": "Adattamento: la fonte e' per 4 persone con 600 g di coniglio e 800 g di patate; qui 1 kg di coniglio con osso per 3 persone, cottura di 55-60 minuti (invece di 45) e cavolfiore aggiunto come verdura. Per la bimba togli l'osso dai suoi pezzi.",
  "varianti": "Economica: cosce di pollo al posto del coniglio. Per bambini: patate schiacciate con la forchetta.",
  "fonte": {
   "nome": "GialloZafferano (blog) - Coniglio al forno con patate",
   "url": "https://blog.giallozafferano.it/ilcaldosaporedelsud/coniglio-al-forno-con-patate/"
  },
  "mese": 2
 },
 "feb2-calamari-ripieni": {
  "nome": "Calamari ripieni al forno con insalata di finocchi e arance",
  "emoji": "🦑",
  "tempo": 50,
  "costo": 3,
  "prot": [
   "mare"
  ],
  "macro": {
   "p": "calamari",
   "c": "pangrattato e pane del ripieno",
   "v": "finocchi e arance"
  },
  "ingr": [
   [
    "Calamari (anche surgelati)",
    600,
    "g",
    "c"
   ],
   [
    "Pangrattato",
    150,
    "g",
    "d"
   ],
   [
    "Pane",
    50,
    "g",
    "d"
   ],
   [
    "Parmigiano",
    30,
    "g",
    "l"
   ],
   [
    "Vino bianco",
    30,
    "ml",
    "d"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Finocchi",
    2,
    "pz",
    "v"
   ],
   [
    "Arance",
    2,
    "pz",
    "v"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, aglio",
  "passi": [
   "Se i calamari sono surgelati scongelali per qualche ora in frigo; accendi il forno a 190 gradi ventilato.",
   "Pulisci i calamari: stacca testa e tentacoli, togli la cartilagine interna e la pelle, sciacqua le sacche e tieni le pinne.",
   "Taglia a pezzetti tentacoli e pinne.",
   "Ammolla la mollica di pane in poca acqua e strizzala; in una ciotola mescola tentacoli, pangrattato, mollica, parmigiano, prezzemolo tritato, mezzo spicchio d'aglio tritato, vino, 3 cucchiai d'olio e sale fino a un composto compatto.",
   "Riempi le sacche per due terzi con il ripieno (si gonfiano in cottura) e chiudile con uno stuzzicadenti.",
   "Disponili su teglia con carta forno, cospargi col ripieno avanzato, un filo d'olio e inforna 15-20 minuti, a seconda della grandezza.",
   "Intanto taglia i finocchi a velo, sbuccia le arance al vivo a spicchi e condisci con olio, sale e succo di limone.",
   "Servi i calamari caldi con il limone e l'insalata."
  ],
  "nota": "Adattamento: la fonte cuoce 10 minuti per calamari piccoli; qui 15-20 per calamari medi. Aggiunta l'insalata di finocchi e arance di stagione. Per la bimba taglia i calamari a rondelle spesse.",
  "varianti": "Economica: totani surgelati. Per bambini: ripieno senza aglio e vino.",
  "fonte": {
   "nome": "GialloZafferano (blog) - Calamari ripieni al forno",
   "url": "https://blog.giallozafferano.it/valeriaciccotti/calamari-ripieni-al-forno/"
  },
  "mese": 2
 },
 "feb3-pasta-salsiccia-cavolonero": {
  "nome": "Pasta con salsiccia e cavolo nero",
  "emoji": "🍝",
  "tempo": 40,
  "costo": 1,
  "prot": [
   "suino"
  ],
  "macro": {
   "p": "salsiccia fresca",
   "c": "pasta corta",
   "v": "cavolo nero"
  },
  "ingr": [
   [
    "Pasta corta",
    240,
    "g",
    "d"
   ],
   [
    "Salsiccia fresca",
    300,
    "g",
    "c"
   ],
   [
    "Cavolo nero",
    250,
    "g",
    "v"
   ],
   [
    "Parmigiano",
    30,
    "g",
    "l"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio",
  "passi": [
   "Lava il cavolo nero, strappa le foglie dalla costa centrale dura (che si scarta) e tagliale a strisce larghe circa 2 cm.",
   "Porta a bollore una pentola capiente di acqua, salala e lessa il cavolo nero per 8-10 minuti, finche' e' tenero.",
   "Scolalo con la schiumarola, senza buttare l'acqua: servira' per cuocere la pasta e per allungare il condimento.",
   "Togli la pelle alla salsiccia e sbriciolala con le mani; falla rosolare a fuoco medio in una padella larga con un filo d'olio e uno spicchio d'aglio schiacciato per 6-7 minuti, rompendola con il cucchiaio.",
   "Elimina l'aglio, unisci il cavolo nero ben scolato e lascialo insaporire 5 minuti, aggiungendo un mestolino della sua acqua se il fondo si asciuga troppo.",
   "Cala la pasta nella stessa acqua del cavolo (riportata a bollore) e cuocila 1-2 minuti meno di quanto dice la confezione.",
   "Scola la pasta tenendo mezza tazza d'acqua e saltala in padella con il condimento per 1 minuto a fiamma vivace, aggiungendo l'acqua di cottura a cucchiaiate fino a una cremina.",
   "Spegni il fuoco, spolvera con il Parmigiano e una macinata di pepe, mescola e porta subito in tavola."
  ],
  "nota": "Per la bimba tritare finemente il cavolo nero con il mixer a immersione prima di unirlo, cosi' il sugo e' piu' morbido; usare salsiccia non piccante. Adattamento: la fonte e' per 4 con 350 g di pasta, qui dosi per 3 e Parmigiano finale.",
  "varianti": "Variante economica: meta' salsiccia e meta' cavolo nero in piu', con una patata a dadini cotta insieme al cavolo. Per i piu' piccoli, una cucchiaiata di ricotta nel piatto per ammorbidire.",
  "fonte": {
   "nome": "GialloZafferano (blog) - Pasta con salsiccia e cavolo nero",
   "url": "https://blog.giallozafferano.it/paola67/ricetta-pasta-con-salsiccia-e-cavolo-nero/"
  },
  "mese": 2
 },
 "feb3-involtini-pollo-radicchio": {
  "nome": "Involtini di pollo con radicchio e provola, patate al forno",
  "emoji": "🍗",
  "tempo": 45,
  "costo": 2,
  "prot": [
   "bianca",
   "formaggi"
  ],
  "macro": {
   "p": "petto di pollo e provola",
   "c": "patate",
   "v": "radicchio"
  },
  "ingr": [
   [
    "Petto di pollo a fette",
    450,
    "g",
    "c"
   ],
   [
    "Provola affumicata",
    120,
    "g",
    "l"
   ],
   [
    "Radicchio rosso",
    200,
    "g",
    "v"
   ],
   [
    "Patate",
    600,
    "g",
    "v"
   ],
   [
    "Rosmarino",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, origano, aglio",
  "passi": [
   "Accendi il forno a 220 gradi statico. Sbuccia le patate, tagliale a spicchi, condiscile in una teglia con olio, sale, rosmarino e uno spicchio d'aglio e infornale subito per 35 minuti, girandole a meta'.",
   "Taglia il radicchio a strisce sottili e fallo appassire in padella con un filo d'olio per 4-5 minuti, con sale e pepe; deve restare un po' croccante. Lascialo intiepidire.",
   "Batti leggermente le 6-8 fettine di pollo tra due fogli di carta forno per assottigliarle e uniformarle, poi salale, pepale e spolverale di origano.",
   "Taglia la provola a bastoncini sottili.",
   "Su ogni fettina metti un cucchiaio di radicchio e un bastoncino di provola, arrotola stretto e fissa con uno stuzzicadenti.",
   "Scalda in una padella antiaderente un filo d'olio con un rametto di rosmarino e rosola gli involtini a fuoco medio-vivace per 3 minuti, girandoli per dorarli su tutti i lati.",
   "Abbassa la fiamma, copri e cuoci altri 6-8 minuti, finche' il pollo e' cotto dentro e la provola si e' ammorbidita.",
   "Togli gli stuzzicadenti, servi gli involtini con le patate croccanti e il fondo di cottura sopra."
  ],
  "nota": "Per la bimba togliere gli stuzzicadenti prima di servire e tagliare l'involtino a rondelle. Adattamento: la fonte usa speck e provola e cuoce solo 5 minuti; qui il ripieno e' radicchio e provola (niente speck), con cottura coperta piu' lunga e patate al forno per completare il piatto. Fonte per 4 persone, dosi riportate a 3.",
  "varianti": "Variante economica: fesa di tacchino al posto del pollo e mozzarella ben scolata al posto della provola. Per i piu' piccoli: sostituire il radicchio con prosciutto cotto.",
  "fonte": {
   "nome": "GialloZafferano (blog) - Involtini di pollo con speck e provola (adattata con radicchio)",
   "url": "https://blog.giallozafferano.it/ricettechepassione/involtini-di-pollo-con-speck-e-provola/"
  },
  "mese": 2
 },
 "feb3r-flan-cavolfiore-mozzarella": {
  "nome": "Flan di cavolfiore e patate con cuore di mozzarella",
  "emoji": "🥦",
  "tempo": 45,
  "costo": 1,
  "prot": [
   "uova",
   "formaggi"
  ],
  "macro": {
   "p": "uova, mozzarella e Parmigiano",
   "c": "patate e pangrattato",
   "v": "cavolfiore"
  },
  "ingr": [
   [
    "Cavolfiore",
    600,
    "g",
    "v"
   ],
   [
    "Patate",
    300,
    "g",
    "v"
   ],
   [
    "Uova",
    2,
    "pz",
    "l"
   ],
   [
    "Parmigiano",
    60,
    "g",
    "l"
   ],
   [
    "Mozzarella",
    250,
    "g",
    "l"
   ],
   [
    "Burro",
    15,
    "g",
    "l"
   ],
   [
    "Pangrattato",
    30,
    "g",
    "d"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, noce moscata",
  "passi": [
   "Accendi il forno statico a 200 gradi. Scola la mozzarella tagliandola a fette sottili e lasciala su carta assorbente, cosi' perde il latte in eccesso.",
   "Pulisci il cavolfiore e ricava cimette piccole. Pela le patate e tagliale a cubetti di circa 1 cm, cosi' cuociono in fretta.",
   "Porta a bollore una pentola con acqua salata, lessa le patate e il cavolfiore insieme per circa 12 minuti, finche' si schiacciano facilmente. Scolali bene.",
   "Schiaccia le verdure ancora calde con uno schiacciapatate o una forchetta, lasciando qualche pezzettino per la consistenza. Lascia intiepidire 5 minuti.",
   "Unisci le uova, il Parmigiano, sale, pepe e una grattata di noce moscata e mescola bene.",
   "Imburra una pirofila (circa 20 x 25 cm) e cospargila con meta' del pangrattato. Distribuisci meta' del composto e livellalo.",
   "Copri con la mozzarella e poi con il resto del composto. Spolvera con il pangrattato rimasto, qualche fiocchetto di burro e un filo d'olio.",
   "Cuoci per 20 minuti e finisci con 3 minuti di grill finche' la superficie e' dorata.",
   "Lascia riposare 5 minuti, cospargi di prezzemolo tritato e servi a quadrotti con un contorno di insalata."
  ],
  "nota": "Si prepara a pezzetti per mangiarlo anche freddo domani a scuola o al lavoro. Adattamento: la fonte (Sformato di cavolfiore, GialloZafferano) usa 800 g di cavolfiore, 400 g di patate e 375 g di mozzarella e cuoce 40 minuti piu' 75; qui dosi ridotte per 3 e verdure a cubetti piccoli per stare in 45 minuti.",
  "varianti": "Con provola o scamorza al posto della mozzarella. Per la bimba: cuoci in stampini da muffin, a porzioni individuali.",
  "fonte": {
   "nome": "GialloZafferano - Sformato di cavolfiore",
   "url": "https://ricette.giallozafferano.it/Sformato-di-cavolfiore.html"
  },
  "mese": 2
 },
 "feb3s-polpette-nasello": {
  "nome": "Polpette di nasello al limone al forno con patate e broccoli saltati",
  "emoji": "🐟",
  "tempo": 45,
  "costo": 1,
  "prot": [
   "pesce"
  ],
  "macro": {
   "p": "nasello (anche surgelato) e uovo",
   "c": "mollica di pane e patate",
   "v": "broccoli"
  },
  "ingr": [
   [
    "Filetti di nasello surgelati",
    450,
    "g",
    "s"
   ],
   [
    "Pane",
    80,
    "g",
    "d"
   ],
   [
    "Uova",
    1,
    "pz",
    "l"
   ],
   [
    "Parmigiano",
    45,
    "g",
    "l"
   ],
   [
    "Pangrattato",
    50,
    "g",
    "d"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ],
   [
    "Patate",
    500,
    "g",
    "v"
   ],
   [
    "Broccoli",
    400,
    "g",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio",
  "passi": [
   "Fai scongelare i filetti di nasello in frigorifero (o in acqua fredda nel sacchetto per 30 minuti), poi asciugali molto bene con carta da cucina: se restano bagnati le polpette non si compattano.",
   "Accendi il forno statico a 200 gradi. Pela le patate, tagliale a tocchetti di 2 cm, condiscile in una teglia con 3 cucchiai di olio e sale e infornale subito: ci vorranno circa 30 minuti, girandole a meta'.",
   "Elimina la crosta dal pane e sbriciola la mollica. Trita il prezzemolo e gratta la scorza di meta' limone, senza arrivare alla parte bianca che e' amara.",
   "Frulla il nasello con la mollica fino a ottenere un impasto omogeneo, anche un po' granuloso. Trasferiscilo in una ciotola e unisci l'uovo, il parmigiano, il prezzemolo, la scorza di limone, sale e pepe. Mescola bene.",
   "Con le mani leggermente umide forma circa 18 polpette grandi come una noce, poi passale nel pangrattato premendo per farlo aderire su tutta la superficie.",
   "Disponi le polpette su una teglia foderata di carta forno, irrorale con un filo d'olio e infornale insieme alle patate quando queste hanno gia' fatto 10 minuti. Cuoci per circa 22-24 minuti, girando le polpette a meta' cottura, finche' sono dorate.",
   "Intanto pulisci i broccoli e dividili in cimette. Lessali in acqua salata per 6-7 minuti, scolali e saltali per 3 minuti in padella con un filo d'olio e uno spicchio d'aglio schiacciato.",
   "Spremi un po' di succo di limone sulle polpette appena sfornate, regola di sale e porta in tavola con le patate croccanti e i broccoli.",
   "Se avanzano, le polpette si possono conservare in frigorifero fino a 24 ore e si riscaldano bene in forno."
  ],
  "nota": "Le polpette sono morbide e delicate: ottime per la bimba, che spesso le preferisce al pesce intero perche' senza lische. Adattamenti rispetto alla fonte: nasello al posto del merluzzo, dosi portate a 3 persone, aggiunti patate e broccoli come contorno.",
  "varianti": "Per i piu' piccoli si puo' servire le polpette con un velo di yogurt greco e limone al posto della salsa; versione economica con pesce surgelato in blocco.",
  "fonte": {
   "nome": "GialloZafferano (blog La cucina di Loredana) - Polpette di merluzzo al forno, adattata con nasello",
   "url": "https://blog.giallozafferano.it/lacucinadiloredana/ricetta-polpette-di-merluzzo/"
  },
  "mese": 2
 },
 "feb3-scamorza-radicchio-crostoni": {
  "nome": "Scamorza fusa con radicchio, pere e noci su crostoni",
  "emoji": "🧀",
  "tempo": 25,
  "costo": 2,
  "prot": [
   "formaggi"
  ],
  "macro": {
   "p": "scamorza affumicata",
   "c": "pane",
   "v": "radicchio e pere"
  },
  "ingr": [
   [
    "Scamorza",
    250,
    "g",
    "l"
   ],
   [
    "Radicchio rosso",
    300,
    "g",
    "v"
   ],
   [
    "Pane",
    250,
    "g",
    "d"
   ],
   [
    "Pere",
    2,
    "pz",
    "v"
   ],
   [
    "Noci",
    40,
    "g",
    "d"
   ],
   [
    "Aceto balsamico",
    1,
    "cucchiai",
    "d"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio",
  "passi": [
   "Accendi il forno a 200 gradi con il grill. Taglia il pane a fette spesse e tostale 3 minuti per lato.",
   "Lava il radicchio e taglialo a strisce di 1 cm; sbuccia le pere e tagliane una a spicchi sottili (l'altra servira' cruda a fine pasto).",
   "Scalda in una padella un filo d'olio con uno spicchio d'aglio schiacciato; unisci il radicchio e cuocilo a fuoco vivace 4-5 minuti con sale e pepe, finche' e' appassito ma non sfatto.",
   "Aggiungi gli spicchi di pera e l'aceto balsamico e lascia sfumare un minuto; spegni e togli l'aglio.",
   "Taglia la scamorza a fette spesse circa 1 cm e adagiala sui crostoni.",
   "Distribuisci sopra il radicchio con le pere e passa in forno sotto il grill 5-6 minuti, finche' la scamorza fonde e va in leggera crosticina.",
   "Trita grossolanamente le noci, cospargile sopra e servi subito, caldo e filante."
  ],
  "nota": "Per la bimba omettere l'aceto balsamico e le noci tritate (servirle intere solo se non ha allergie), e tagliare i crostoni a pezzetti. Adattamento: la fonte e' un radicchio gratinato con mandorle e mollica; qui e' trasformato in piatto unico veloce su pane tostato, con pere e noci e senza passaggi lunghi.",
  "varianti": "Variante economica: provola o mozzarella al posto della scamorza. Per i piu' piccoli: sostituire il radicchio con spinaci surgelati saltati.",
  "fonte": {
   "nome": "GialloZafferano (blog) - Radicchio gratinato al forno con scamorza (adattata)",
   "url": "https://blog.giallozafferano.it/pelledipollo/radicchio-gratinato-al-forno-con-scamorza/"
  },
  "mese": 2
 },
 "feb3-linguine-totani-carciofi": {
  "nome": "Linguine con totani e carciofi",
  "emoji": "🦑",
  "tempo": 40,
  "costo": 2,
  "prot": [
   "mare"
  ],
  "macro": {
   "p": "totani surgelati",
   "c": "linguine",
   "v": "carciofi"
  },
  "ingr": [
   [
    "Linguine",
    240,
    "g",
    "d"
   ],
   [
    "Totani surgelati",
    350,
    "g",
    "s"
   ],
   [
    "Carciofi",
    3,
    "pz",
    "v"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ],
   [
    "Pomodorini secchi sott'olio",
    40,
    "g",
    "d"
   ],
   [
    "Passata di pomodoro",
    100,
    "ml",
    "d"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio",
  "passi": [
   "Scongela i totani in frigorifero per qualche ora (o in acqua fredda 30 minuti), sciacquali, asciugali e tagliali a listarelle di 1-2 cm.",
   "Riempi una ciotola di acqua fredda con il succo di mezzo limone. Pulisci i carciofi eliminando le foglie esterne dure, le punte e la barbetta interna, poi tagliali a fettine sottili e tienili a bagno.",
   "Porta a bollore l'acqua per la pasta, salala e tieni da parte la pasta.",
   "In una padella larga scalda 3 cucchiai d'olio con uno spicchio d'aglio schiacciato, unisci i carciofi scolati e i pomodorini secchi a pezzetti e cuoci a fuoco medio 8 minuti, con un mestolino d'acqua calda.",
   "Aggiungi i totani, alza la fiamma per 2 minuti e poi unisci la passata; cuoci coperto 15 minuti a fuoco basso, finche' i totani sono morbidi.",
   "Cuoci le linguine 1-2 minuti meno del tempo indicato e scolale tenendo un po' d'acqua.",
   "Salta le linguine nel condimento per 1-2 minuti, bagnando con l'acqua di cottura se serve.",
   "Fuori dal fuoco aggiungi prezzemolo tritato, una macinata di pepe e un filo d'olio a crudo."
  ],
  "nota": "Per la bimba tagliare i totani a pezzettini piccoli e omettere il peperoncino (qui non presente). Adattamento: la fonte e' per 2 porzioni con 180 g di pasta e senza pomodoro; qui dosi per 3 con linguine, un po' di passata per un sugo piu' morbido e totani cotti a lungo per ammorbidirli.",
  "varianti": "Variante economica: calamari o seppie surgelati e carciofi surgelati. Per i piu' piccoli: tritare i carciofi finemente a mo' di crema.",
  "fonte": {
   "nome": "GialloZafferano (blog) - Pasta con totani e carciofi",
   "url": "https://blog.giallozafferano.it/cottoinunclick/pasta-con-totani-e-carciofi-primo-piatto-di-mare/"
  },
  "mese": 2
 },
 "feb3-crespelle-radicchio": {
  "nome": "Crespelle al radicchio, prosciutto cotto e scamorza gratinate",
  "emoji": "🥞",
  "tempo": 70,
  "costo": 2,
  "prot": [
   "formaggi",
   "salumi"
  ],
  "macro": {
   "p": "scamorza e prosciutto cotto",
   "c": "crespelle",
   "v": "radicchio"
  },
  "ingr": [
   [
    "Uova",
    2,
    "pz",
    "l"
   ],
   [
    "Latte",
    700,
    "ml",
    "l"
   ],
   [
    "Farina",
    190,
    "g",
    "d"
   ],
   [
    "Burro",
    90,
    "g",
    "l"
   ],
   [
    "Radicchio rosso",
    300,
    "g",
    "v"
   ],
   [
    "Prosciutto cotto",
    100,
    "g",
    "c"
   ],
   [
    "Scamorza",
    150,
    "g",
    "l"
   ],
   [
    "Parmigiano",
    50,
    "g",
    "l"
   ],
   [
    "Cipolle",
    1,
    "pz",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, noce moscata",
  "passi": [
   "Prepara la pastella: sbatti le uova con un pizzico di sale, unisci 300 ml di latte e 120 g di farina setacciata poco alla volta, poi 20 g di burro fuso. Lascia riposare 30 minuti in frigorifero.",
   "Cuoci le crespelle in una padella antiaderente di 20-22 cm leggermente imburrata, 1 minuto per lato, con un mestolino di pastella per volta, fino a ottenerne 8-9; impilale su un piatto.",
   "Prepara il ripieno: fai appassire mezza cipolla tritata in un filo d'olio, unisci il radicchio a strisce e cuoci 6-8 minuti finche' e' asciutto, con sale e pepe. Intiepidisci e unisci il prosciutto cotto a striscioline e la scamorza a cubetti.",
   "Prepara la besciamella: sciogli 40 g di burro, aggiungi 40 g di farina e tostala 1 minuto, poi versa 400 ml di latte caldo a poco a poco mescolando; cuoci 6 minuti finche' si addensa, con sale e noce moscata.",
   "Accendi il forno a 190 gradi. Unisci al ripieno 3-4 cucchiai di besciamella e meta' del Parmigiano.",
   "Farcisci ogni crespella con due cucchiai di ripieno e piegala in quattro a triangolo oppure arrotolala.",
   "Disponi le crespelle in una pirofila imburrata, copri con la besciamella rimasta, spolvera di Parmigiano e qualche fiocchetto di burro.",
   "Cuoci 20 minuti, con grill negli ultimi 3, e lascia riposare 5 minuti prima di servire."
  ],
  "nota": "Le crespelle si possono preparare la mattina e farcire la sera. Per la bimba tagliare il radicchio piu' fine e, se amaro, mescolarlo con piu' prosciutto. Adattamento: la fonte usa speck e scamorza affumicata per 4; qui prosciutto cotto, quantita' ridotte per 3.",
  "varianti": "Variante economica: ripieno di ricotta e spinaci surgelati al posto del radicchio. Per i piu' piccoli: solo prosciutto cotto e formaggio.",
  "fonte": {
   "nome": "GialloZafferano (blog) - Crespelle radicchio, speck e scamorza (adattata)",
   "url": "https://blog.giallozafferano.it/ilricettariodellevergare/ricetta-crespelle-radicchio-speck-scamorza/"
  },
  "mese": 2
 },
 "feb3s-bollito-salsa-verde": {
  "nome": "Bollito di manzo con salsa verde, patate e carote",
  "emoji": "🍲",
  "tempo": 200,
  "costo": 2,
  "prot": [
   "rossa"
  ],
  "macro": {
   "p": "manzo (cappello del prete o reale)",
   "c": "patate",
   "v": "carote, sedano, cipolla, porri"
  },
  "ingr": [
   [
    "Manzo per bollito (reale o cappello del prete)",
    900,
    "g",
    "c"
   ],
   [
    "Ossa di manzo con midollo",
    1,
    "pz",
    "c"
   ],
   [
    "Cipolle",
    1,
    "pz",
    "v"
   ],
   [
    "Carote",
    5,
    "pz",
    "v"
   ],
   [
    "Sedano",
    2,
    "costa",
    "v"
   ],
   [
    "Porri",
    1,
    "pz",
    "v"
   ],
   [
    "Patate",
    600,
    "g",
    "v"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Uova",
    2,
    "pz",
    "l"
   ],
   [
    "Pane",
    50,
    "g",
    "d"
   ],
   [
    "Acciughe sott'olio",
    3,
    "pz",
    "d"
   ],
   [
    "Capperi sotto sale",
    1,
    "cucchiai",
    "d"
   ],
   [
    "Aceto di vino bianco",
    40,
    "ml",
    "d"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio, cipolla",
  "passi": [
   "Metti in una pentola alta e capiente 4 litri di acqua fredda con la cipolla, 2 carote, il sedano e il porro tagliati grossolanamente e un pizzico di sale; porta a bollore.",
   "Quando bolle, immergi la carne e l'osso: il liquido e' gia' caldo, cosi' le fibre si chiudono e la carne resta piu' saporita. Schiuma con una schiumarola le impurita' che salgono nei primi 10 minuti.",
   "Abbassa la fiamma al minimo, copri a meta' e cuoci per circa 2 ore e 30 minuti, finche' la forchetta entra senza sforzo nel pezzo di carne.",
   "Mentre la carne cuoce prepara la salsa verde: sodo le 2 uova (8-9 minuti), raffredda e prendi solo i tuorli. Metti la mollica del pane a bagno nell'aceto per 10 minuti e poi strizzala.",
   "Trita finemente prezzemolo (circa 60 g di foglie), capperi dissalati, acciughe e meta' spicchio d'aglio senza anima; unisci tuorli sbriciolati, mollica, sale e pepe e versa a filo 80 ml di olio. Lascia riposare almeno 1 ora a temperatura ambiente.",
   "Un'ora prima della fine cottura, pela 3 carote e le patate e tagliale a pezzi grandi: lessale a parte in una pentola con un po' di brodo prelevato dalla pentola principale, per circa 25-30 minuti.",
   "Spegni, lascia riposare la carne 10 minuti nel suo brodo, poi estraila e affettala a fette di 1 cm, tagliando contro le fibre.",
   "Servi le fette calde con un mestolino di brodo, le verdure lessate e la salsa verde a parte.",
   "Il brodo avanzato si conserva e si usa per un risotto o per tortellini il giorno dopo; la carne avanzata e' buona fredda in insalata o in polpette."
  ],
  "nota": "Piatto da preparare con calma la domenica: la carne si puo' cuocere anche il giorno prima e riscaldare nel brodo. Per la bimba servi la salsa verde in poca quantita' (ha acciughe e capperi) oppure solo con un filo d'olio. Adattamenti rispetto alla fonte: aggiunti porri e patate e la salsa verde da un'altra ricetta, tutto riportato a 3 persone.",
  "varianti": "Variante economica: usa solo muscolo o biancostato. Per la bimba, salsa leggera senza acciughe e capperi, solo prezzemolo, pane, olio e un goccio di limone.",
  "fonte": {
   "nome": "GialloZafferano (blog Cucinoperpassione) - Bollito di manzo, con salsa verde del blog A tavola con te",
   "url": "https://blog.giallozafferano.it/cucinoperpassione/ricetta-bollito-di-manzo/"
  },
  "mese": 2
 },
 "feb3s-zuppa-orzo-cannellini": {
  "nome": "Zuppa di orzo, porri e cannellini con parmigiano",
  "emoji": "🥣",
  "tempo": 50,
  "costo": 1,
  "prot": [
   "legumi",
   "formaggi"
  ],
  "macro": {
   "p": "cannellini e parmigiano",
   "c": "orzo perlato e patate",
   "v": "porri, carote, sedano, spinaci"
  },
  "ingr": [
   [
    "Orzo perlato",
    180,
    "g",
    "d"
   ],
   [
    "Cannellini in barattolo",
    240,
    "g",
    "d"
   ],
   [
    "Porri",
    1,
    "pz",
    "v"
   ],
   [
    "Carote",
    2,
    "pz",
    "v"
   ],
   [
    "Sedano",
    1,
    "costa",
    "v"
   ],
   [
    "Patate",
    200,
    "g",
    "v"
   ],
   [
    "Spinaci surgelati",
    150,
    "g",
    "s"
   ],
   [
    "Passata di pomodoro",
    1,
    "cucchiai",
    "d"
   ],
   [
    "Parmigiano",
    50,
    "g",
    "l"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, dado vegetale, cipolla",
  "passi": [
   "Pulisci i porri eliminando la parte verde piu' dura, tagliali a rondelle sottili e lavali bene in acqua fredda, perche' trattengono sempre della terra tra gli strati.",
   "Pela le carote e le patate e taglia insieme al sedano a dadini piccoli, cosi' cuociono nello stesso tempo dell'orzo.",
   "In una pentola scalda 3 cucchiai di olio con un po' di cipolla tritata e i porri; fai appassire a fuoco dolce per 5 minuti senza colorire.",
   "Aggiungi carote, sedano e patate, mescola per 3 minuti, poi unisci un cucchiaio di passata di pomodoro e lascia insaporire altri 2 minuti.",
   "Versa 1,2 litri di acqua calda in cui hai sciolto un cucchiaino di dado vegetale e porta a bollore; cuoci coperto a fiamma dolce per 10 minuti.",
   "Aggiungi l'orzo risciacquato e prosegui per circa 25 minuti, mescolando ogni tanto e aggiungendo un mestolo d'acqua se si asciuga troppo.",
   "Scola i cannellini, sciacquali e uniscili alla zuppa con gli spinaci surgelati negli ultimi 8 minuti, schiacciando una parte dei fagioli con la forchetta per rendere la zuppa piu' cremosa.",
   "Spegni, unisci meta' del parmigiano e regola di sale e pepe; lascia riposare 5 minuti.",
   "Servi in ciotole con il parmigiano rimasto e un filo d'olio a crudo, accompagnando con pane tostato."
  ],
  "nota": "Si puo' preparare in anticipo: l'orzo continua ad assorbire e, il giorno dopo, e' piu' un minestrone denso; aggiungi acqua calda quando la scaldi. Adattamenti rispetto alla fonte: niente zucchina (fuori stagione), aggiunti porri, cannellini, spinaci e parmigiano per le proteine; dosi per 3 persone.",
  "varianti": "Per la bimba frulla meta' della zuppa per una consistenza vellutata; versione economica con fagioli secchi ammollati.",
  "fonte": {
   "nome": "GialloZafferano (blog Clapfood) - Zuppa d'orzo e verdure, adattata",
   "url": "https://blog.giallozafferano.it/clapfood/ricetta-zuppa-dorzo-e-verdure/"
  },
  "mese": 2
 },
 "feb4-pasta-crema-porri": {
  "nome": "Pasta con crema di porri, formaggio fresco e parmigiano",
  "emoji": "🍝",
  "tempo": 30,
  "costo": 1,
  "prot": [
   "formaggi"
  ],
  "macro": {
   "p": "formaggio fresco spalmabile e Parmigiano",
   "c": "pasta",
   "v": "porri"
  },
  "ingr": [
   [
    "Pasta corta",
    240,
    "g",
    "d"
   ],
   [
    "Porri",
    3,
    "pz",
    "v"
   ],
   [
    "Formaggio spalmabile",
    100,
    "g",
    "l"
   ],
   [
    "Parmigiano",
    40,
    "g",
    "l"
   ],
   [
    "Burro",
    15,
    "g",
    "l"
   ],
   [
    "Insalata a foglie",
    150,
    "g",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe",
  "passi": [
   "Elimina le radichette e la parte verde piu' dura dei porri, tagliali a meta' per il lungo e sciacquali bene tra gli strati, dove si nasconde la terra. Affettali a rondelle sottili.",
   "In un tegame largo scalda un cucchiaio di olio con il burro a fiamma dolce. Quando il burro e' sciolto unisci i porri, salali e pepali, e lasciali appassire per 2 minuti mescolando.",
   "Versa mezzo bicchiere di acqua, copri e cuoci a fuoco basso per circa 10 minuti, finche' i porri sono molto morbidi e quasi disfatti.",
   "Intanto porta a bollore abbondante acqua, salala e metti da parte un mestolo di acqua di cottura prima di scolare la pasta.",
   "Cuoci la pasta e scolala 1 minuto prima del tempo indicato sulla confezione.",
   "Frulla i porri con il formaggio spalmabile e meta' del Parmigiano, aggiungendo un cucchiaio alla volta di acqua di cottura fino a una crema liscia e vellutata.",
   "Rimetti la crema nel tegame, aggiungi la pasta scolata e saltala a fuoco vivace per un minuto, allungando con acqua di cottura se asciuga troppo.",
   "Spegni, spolvera con il Parmigiano rimasto e una macinata di pepe, e servi subito.",
   "Condisci l'insalata con olio e sale e portala a tavola come contorno fresco."
  ],
  "nota": "La crema e' dolce e senza pezzi: piace molto ai bambini. Si prepara in anticipo e si scalda in padella. Adattamento: dosi portate a 3 persone, con 240 g di pasta e un po' piu' di formaggio per una crema piu' ricca; aggiunta l'insalata come contorno.",
  "varianti": "Per i piu' grandi aggiungi dadini di speck saltati in padella; versione economica con ricotta al posto del formaggio spalmabile.",
  "fonte": {
   "nome": "Blog GialloZafferano (cucinaprediletta) - Pasta con crema di porri",
   "url": "https://blog.giallozafferano.it/cucinaprediletta/pasta-con-crema-di-porri/"
  },
  "mese": 2
 },
 "feb4-straccetti-radicchio": {
  "nome": "Straccetti di manzo al radicchio con patate arrosto",
  "emoji": "🥩",
  "tempo": 40,
  "costo": 2,
  "prot": [
   "rossa"
  ],
  "macro": {
   "p": "fettine di manzo",
   "c": "patate",
   "v": "radicchio"
  },
  "ingr": [
   [
    "Fettine di manzo",
    450,
    "g",
    "c"
   ],
   [
    "Radicchio",
    1,
    "pz",
    "v"
   ],
   [
    "Patate",
    600,
    "g",
    "v"
   ],
   [
    "Amido di mais",
    1,
    "cucchiai",
    "d"
   ],
   [
    "Salsa di soia",
    2,
    "cucchiai",
    "d"
   ],
   [
    "Rosmarino",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio",
  "passi": [
   "Accendi il forno a 220 gradi. Pela le patate, tagliale a tocchetti, conditele con olio, sale e rosmarino e mettile in una teglia in un solo strato.",
   "Inforna le patate per 30-35 minuti, girandole a meta' cottura, finche' sono dorate e croccanti.",
   "Taglia le fettine di manzo a striscioline larghe un dito, mettile in una ciotola con la salsa di soia, un giro di olio, uno spicchio di aglio schiacciato e l'amido di mais. Lasciale riposare 15 minuti.",
   "Nel frattempo elimina il torsolo del radicchio, taglialo a listarelle e lavalo.",
   "Scalda bene una padella larga con un filo di olio e salta il radicchio a fiamma vivace per 3-4 minuti, finche' si ammorbidisce. Salalo appena e mettilo da parte.",
   "Nella stessa padella, ben calda, rosola la carne in due volte per un paio di minuti, mescolando di continuo, cosi' resta tenera e non butta acqua.",
   "Rimetti il radicchio in padella con la carne e salta tutto insieme per 1 minuto. Assaggia e aggiusta di sale solo se serve, la soia e' gia' saporita.",
   "Servi gli straccetti ben caldi con le patate arrosto."
  ],
  "nota": "Per la bimba lascia il radicchio un po' piu' cotto, cosi' perde l'amaro. Adattamento: la fonte usa carota e zucchine; qui le verdure sono sostituite dal radicchio di stagione e aggiunte patate arrosto come carboidrato. Fonte: pagina del blog con la tecnica di marinatura della carne.",
  "varianti": "Con petto di pollo o tacchino a strisce al posto del manzo; per addolcire il radicchio aggiungi un cucchiaino di miele o succo d'arancia.",
  "fonte": {
   "nome": "Blog GialloZafferano (pelledipollo) - Straccetti di manzo con verdure (adattata al radicchio)",
   "url": "https://blog.giallozafferano.it/pelledipollo/ricetta-straccetti-di-manzo-con-verdure/"
  },
  "mese": 2
 },
 "feb4-zuppa-ceci-cavolo-nero": {
  "nome": "Zuppa di ceci e cavolo nero con crostini",
  "emoji": "🥬",
  "tempo": 45,
  "costo": 1,
  "prot": [
   "legumi"
  ],
  "macro": {
   "p": "ceci",
   "c": "patate e crostini di pane",
   "v": "cavolo nero, carota, sedano"
  },
  "ingr": [
   [
    "Ceci in scatola",
    480,
    "g",
    "d"
   ],
   [
    "Cavolo nero",
    400,
    "g",
    "v"
   ],
   [
    "Patate",
    400,
    "g",
    "v"
   ],
   [
    "Carote",
    1,
    "pz",
    "v"
   ],
   [
    "Sedano",
    1,
    "costa",
    "v"
   ],
   [
    "Rosmarino",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Pane",
    150,
    "g",
    "d"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, cipolla, dado vegetale",
  "passi": [
   "Scola i ceci e sciacquali sotto l'acqua corrente. Se usi quelli secchi devono essere ammollati e cotti la sera prima.",
   "Trita finemente cipolla, carota e sedano. Falli appassire in 3 cucchiai di olio per 5 minuti, aggiungendo un rametto di rosmarino.",
   "Pela le patate, tagliale a dadini e uniscile al soffritto. Lasciale insaporire un paio di minuti.",
   "Elimina la costa centrale dura del cavolo nero, taglia le foglie a listarelle, lavale e uniscile alle patate insieme ai ceci.",
   "Copri con circa 1 litro di brodo caldo preparato con il dado vegetale, sala, pepa e cuoci a fiamma bassa con il coperchio per 30 minuti, finche' patate e cavolo sono morbidi.",
   "Prendi un mestolo di zuppa con ceci e patate e frullalo con il frullatore a immersione, poi rimettilo in pentola: la zuppa diventa piu' cremosa.",
   "Taglia il pane a cubetti e tostalo in forno a 200 gradi per 8 minuti con un filo di olio, oppure in padella.",
   "Servi la zuppa calda con un filo di olio a crudo, pepe e i crostini."
  ],
  "nota": "Per la bimba frulla meta' della zuppa, cosi' il cavolo nero e' meno evidente. Adattamento: ceci in scatola per rientrare nei 45 minuti; aggiunti i crostini di pane come carboidrato; dosi della fonte (4 porzioni) ridotte leggermente.",
  "varianti": "Variante economica con ceci secchi cotti il giorno prima; per i grandi aggiungi una scorza di Parmigiano nella zuppa e peperoncino.",
  "fonte": {
   "nome": "Blog GialloZafferano (lericettedisimo) - Zuppa di ceci e cavolo nero",
   "url": "https://blog.giallozafferano.it/lericettedisimo/ricetta-zuppa-di-ceci-e-cavolo-nero/"
  },
  "mese": 2
 },
 "feb4-branzino-arancia": {
  "nome": "Branzino in tegame con finocchi, arancia e patate",
  "emoji": "🐟",
  "tempo": 45,
  "costo": 3,
  "prot": [
   "pesce"
  ],
  "macro": {
   "p": "branzino",
   "c": "patate",
   "v": "finocchi e arancia"
  },
  "ingr": [
   [
    "Branzino intero",
    3,
    "pz",
    "c"
   ],
   [
    "Finocchi",
    2,
    "pz",
    "v"
   ],
   [
    "Arance",
    3,
    "pz",
    "v"
   ],
   [
    "Patate",
    500,
    "g",
    "v"
   ],
   [
    "Olive nere",
    40,
    "g",
    "d"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe",
  "passi": [
   "Chiedi al pescivendolo di squamare e pulire 3 branzini da circa 300 g; a casa sciacquali bene dentro e fuori e asciugali.",
   "Con il pelapatate ricava 2-3 strisce di scorza da un'arancia (solo la parte arancione). Taglia a spicchi la polpa di un'arancia e spremi le altre due per avere circa 200 ml di succo.",
   "Inserisci nel ventre di ogni pesce un pezzetto di scorza e uno spicchio di arancia, poi sala leggermente dentro e fuori.",
   "Affetta i finocchi a fettine sottili e le patate pelate a rondelle di 4 mm. Metti in un tegame largo 3 cucchiai di olio e rosola finocchi, patate, olive e la scorza rimasta per 5 minuti.",
   "Appoggia i branzini sulle verdure, copri con il coperchio e fai prendere colore 4-5 minuti per lato.",
   "Versa il succo d'arancia, abbassa la fiamma, copri e cuoci a fuoco dolce circa 25 minuti, girando i pesci a meta' cottura e bagnando con il fondo.",
   "Se le patate non sono morbide, prolunga la cottura di qualche minuto e togli il coperchio per far restringere il fondo.",
   "Servi i branzini interi (o sfilettati al tavolo) con le verdure e il sughetto all'arancia."
  ],
  "nota": "Per la bimba sfiletta il pesce e controlla con cura le lische. Adattamento: la fonte e' per 2 persone (2 branzini); qui 3 pesci piccoli, con aggiunta di patate a fette sottili per avere il carboidrato nella stessa pentola; versione in tegame per stare nei 45 minuti.",
  "varianti": "Con orate al posto dei branzini o, per spendere meno, con filetti di platessa surgelata e 20 minuti di cottura; senza olive per i bambini.",
  "fonte": {
   "nome": "Blog GialloZafferano (pattyeisuoipiatti) - Branzino in tegame con finocchi e arancia",
   "url": "https://blog.giallozafferano.it/pattyeisuoipiatti/ricetta-branzino-in-tegame-con-finocchi-e-arancia/"
  },
  "mese": 2
 },
 "feb4r-uova-strapazzate-carciofi": {
  "nome": "Uova strapazzate cremose con carciofi e Parmigiano su crostoni",
  "emoji": "🍳",
  "tempo": 25,
  "costo": 1,
  "prot": [
   "uova"
  ],
  "macro": {
   "p": "uova e Parmigiano",
   "c": "pane",
   "v": "carciofi e insalata di arance e finocchi"
  },
  "ingr": [
   [
    "Uova",
    6,
    "pz",
    "l"
   ],
   [
    "Carciofi surgelati",
    400,
    "g",
    "s"
   ],
   [
    "Parmigiano",
    40,
    "g",
    "l"
   ],
   [
    "Pane",
    180,
    "g",
    "d"
   ],
   [
    "Finocchi",
    1,
    "pz",
    "v"
   ],
   [
    "Arance",
    1,
    "pz",
    "v"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio",
  "passi": [
   "Scalda il forno a 200 C. Taglia il pane a fette e disponile su una teglia; tostale 6-7 minuti finche' sono dorate.",
   "Scongela leggermente i carciofi surgelati e, se grandi, tagliali a spicchi sottili; asciugali con carta da cucina.",
   "Scalda 2 cucchiai d'olio in una padella antiaderente con uno spicchio d'aglio schiacciato e salta i carciofi a fuoco vivace 8-10 minuti, finche' sono dorati e teneri; salali e togli l'aglio.",
   "Prepara l'insalata: affetta il finocchio sottilissimo, pela l'arancia al vivo a spicchi e condisci con olio, sale e un po' del succo di arancia.",
   "Rompi le uova in una ciotola, aggiungi il Parmigiano grattugiato, sale e pepe e sbatti appena con la forchetta.",
   "Abbassa il fuoco al minimo sotto i carciofi e versa le uova nella padella.",
   "Mescola con una spatola in continuazione, raccogliendo dal bordo al centro, per 3-4 minuti: devono restare morbide e cremose, non asciutte; spegni quando sono ancora un po' lucide, perche' finiscono di rapprendersi col calore residuo.",
   "Dividi le uova sulle fette di pane tostato, aggiungi prezzemolo tritato e una macinata di pepe.",
   "Servi subito con l'insalata di finocchi e arance."
  ],
  "nota": "Per la bimba taglia i carciofi a pezzetti piccolissimi o frullali nelle uova. Adattamento: la fonte e' per 2 persone con 200 g di carciofi gia' cotti e uova direttamente in padella; qui dosi per 3, carciofi surgelati e Parmigiano per un piatto piu' saporito.",
  "varianti": "Economica: sostituisci i carciofi con spinaci surgelati. Per bambini: strapazzate al solo Parmigiano, carciofi serviti a parte.",
  "fonte": {
   "nome": "GialloZafferano (blog) - Carciofi con uova strapazzate",
   "url": "https://blog.giallozafferano.it/latatipasticciona/ricetta-carciofi-con-uova-strapazzate/"
  },
  "mese": 2
 },
 "feb4s-moscardini-patate-olive": {
  "nome": "Moscardini in umido con patate e olive, con cime di rapa saltate",
  "emoji": "🐙",
  "tempo": 100,
  "costo": 2,
  "prot": [
   "mare"
  ],
  "macro": {
   "p": "moscardini",
   "c": "patate e pane",
   "v": "cime di rapa"
  },
  "ingr": [
   [
    "Moscardini puliti",
    800,
    "g",
    "c"
   ],
   [
    "Pelati",
    250,
    "g",
    "d"
   ],
   [
    "Patate",
    500,
    "g",
    "v"
   ],
   [
    "Olive nere denocciolate",
    40,
    "g",
    "d"
   ],
   [
    "Vino bianco",
    80,
    "ml",
    "d"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Cime di rapa",
    500,
    "g",
    "v"
   ],
   [
    "Pane",
    150,
    "g",
    "d"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio, cipolla",
  "passi": [
   "Se i moscardini non sono gia' puliti dal pescivendolo, elimina interiora, occhi e becco, sciacquali bene sotto acqua corrente e asciugali; quelli piu' grossi tagliali a meta'.",
   "In un tegame largo scalda 4 cucchiai di olio con mezza cipolla affettata sottile e uno spicchio d'aglio; fai appassire 4 minuti.",
   "Unisci i moscardini e rosolali a fiamma vivace per 5 minuti: rilasceranno acqua. Sfuma con il vino bianco e lascia evaporare.",
   "Copri, abbassa la fiamma al minimo e cuoci 30 minuti senza aggiungere acqua: i moscardini cuociono nel loro liquido.",
   "Aggiungi i pelati schiacciati e cuoci coperto altri 30 minuti, controllando che il fondo non si attacchi; se serve aggiungi un mestolino di acqua calda.",
   "Pela le patate, tagliale a tocchi di 3 cm e uniscile al tegame con un bicchiere d'acqua calda; cuoci per 25-30 minuti, finche' le patate sono tenere e la salsa si e' addensata.",
   "Intanto pulisci le cime di rapa tenendo le cime e le foglie tenere, lessale 5 minuti in acqua salata, scolale e saltale 5 minuti in padella con olio e uno spicchio d'aglio.",
   "A fine cottura unisci le olive tritate e metti sul fuoco senza coperchio per 5 minuti per restringere il sugo; cospargi di prezzemolo tritato.",
   "Servi caldo con fette di pane tostato per la scarpetta e le cime di rapa a parte."
  ],
  "nota": "Il segreto per moscardini morbidi e' la cottura lunga e lenta a fuoco basso; in pentola a pressione bastano 35 minuti. La bimba potrebbe preferire patate e sugo, senza olive. Adattamenti rispetto alle fonti: unite la versione con patate e quella con olive, aggiunte le cime di rapa di stagione, dosi per 3 persone.",
  "varianti": "Versione piu' economica con totani surgelati; per la bimba lascia fuori olive e peperoncino e servi su una fetta di pane tostato.",
  "fonte": {
   "nome": "GialloZafferano (blog Il caldo sapore del sud) - Moscardini in umido con le patate, con olive dal blog Anna Torte",
   "url": "https://blog.giallozafferano.it/ilcaldosaporedelsud/ricetta-moscardini-in-umido-con-le-patate/"
  },
  "mese": 2
 },
 "feb4-gateau-patate": {
  "nome": "Gateau di patate con salame e provola, insalata di finocchi",
  "emoji": "🥔",
  "tempo": 100,
  "costo": 2,
  "prot": [
   "salumi",
   "formaggi",
   "uova"
  ],
  "macro": {
   "p": "salame, provola e uova",
   "c": "patate",
   "v": "finocchi in insalata"
  },
  "ingr": [
   [
    "Patate",
    1000,
    "g",
    "v"
   ],
   [
    "Uova",
    2,
    "pz",
    "l"
   ],
   [
    "Parmigiano",
    70,
    "g",
    "l"
   ],
   [
    "Burro",
    40,
    "g",
    "l"
   ],
   [
    "Latte",
    50,
    "ml",
    "l"
   ],
   [
    "Salame",
    150,
    "g",
    "c"
   ],
   [
    "Provola",
    200,
    "g",
    "l"
   ],
   [
    "Pangrattato",
    50,
    "g",
    "d"
   ],
   [
    "Finocchi",
    2,
    "pz",
    "v"
   ],
   [
    "Arance",
    1,
    "pz",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, noce moscata",
  "passi": [
   "Lessa le patate intere con la buccia in acqua fredda salata, a partire da freddo, per 30-40 minuti, finche' una forchetta entra senza sforzo.",
   "Sbuccia le patate ancora calde e schiacciale con lo schiacciapatate. Aggiungi burro, latte, meta' del Parmigiano, sale, pepe e noce moscata e mescola.",
   "Lascia intiepidire l'impasto, poi unisci le uova una alla volta, mescolando fino a un composto omogeneo.",
   "Accendi il forno a 190 gradi statico. Scola bene la provola se e' bagnata e tagliala a dadini; taglia il salame a pezzetti.",
   "Imburra uno stampo da 22-24 cm e cospargilo di pangrattato. Stendi sul fondo poco piu' di meta' delle patate, facendole salire un po' sui bordi.",
   "Distribuisci salame e provola al centro, lasciando 1-2 cm liberi dal bordo, poi copri con le patate rimaste e livella.",
   "Spolvera con pangrattato e Parmigiano rimasto, aggiungi un filo di olio e inforna nella parte medio-bassa per 35-40 minuti, con gli ultimi 3-5 minuti sotto il grill per gratinare.",
   "Lascia riposare 15-20 minuti prima di tagliare, cosi' la provola non esce.",
   "Intanto affetta i finocchi sottilissimi, uniscili a spicchi di arancia pelata a vivo, olio e sale: l'insalata fresca bilancia il gateau."
  ],
  "nota": "Si prepara anche al mattino e si inforna la sera. Adattamento: dosi della fonte (stampo 22-24 cm) per 3 persone con un avanzo per il pranzo successivo; aggiunta l'insalata di finocchi e arance come verdura.",
  "varianti": "Con prosciutto cotto al posto del salame per la bimba; con mozzarella ben scolata invece della provola per spendere meno.",
  "fonte": {
   "nome": "Blog GialloZafferano (ricettepanedolci) - Torta di patate con provola e salame",
   "url": "https://blog.giallozafferano.it/ricettepanedolci/torta-di-patate-con-provola-e-salame/"
  },
  "mese": 2
 },
 "feb4-lonza-latte": {
  "nome": "Arrosto di lonza di maiale al latte con patate e porri",
  "emoji": "🐖",
  "tempo": 150,
  "costo": 2,
  "prot": [
   "suino"
  ],
  "macro": {
   "p": "lonza di maiale",
   "c": "patate",
   "v": "porri, carota, sedano"
  },
  "ingr": [
   [
    "Lonza di maiale",
    900,
    "g",
    "c"
   ],
   [
    "Latte",
    800,
    "ml",
    "l"
   ],
   [
    "Carote",
    1,
    "pz",
    "v"
   ],
   [
    "Sedano",
    1,
    "costa",
    "v"
   ],
   [
    "Burro",
    40,
    "g",
    "l"
   ],
   [
    "Farina",
    15,
    "g",
    "d"
   ],
   [
    "Rosmarino",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Salvia",
    4,
    "foglia",
    "v"
   ],
   [
    "Patate",
    700,
    "g",
    "v"
   ],
   [
    "Porri",
    2,
    "pz",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio, cipolla",
  "passi": [
   "Fai legare la lonza dal macellaio o legala con lo spago da cucina, infilando sotto rosmarino e salvia. Salala e pepala e lasciala a temperatura ambiente per 20 minuti.",
   "In una pentola a bordo alto scalda 2 cucchiai di olio e 30 g di burro e rosola la carne su tutti i lati per 8-10 minuti, finche' si forma una crosticina dorata.",
   "Unisci carota, sedano e mezza cipolla tritati e lasciali appassire 3-4 minuti attorno al pezzo di carne.",
   "Versa il latte caldo fino a meta' altezza della carne. Porta a bollore, abbassa la fiamma al minimo e cuoci a coperchio socchiuso per 1 ora e 20 minuti circa, girando e bagnando il pezzo ogni 15 minuti. Il latte si rapprende, ed e' normale.",
   "Mentre l'arrosto cuoce, pela le patate e tagliale a tocchetti, taglia i porri a rondelle e cuocili in forno a 200 gradi con olio, sale e rosmarino per 40 minuti, girandoli a meta'.",
   "Quando il centro della carne raggiunge 72 gradi (o il succo che esce e' chiaro), toglila e avvolgila nella stagnola per almeno 20-30 minuti.",
   "Frulla il fondo di cottura con il frullatore a immersione e passalo al colino. In un pentolino sciogli 10 g di burro, unisci la farina, poi la salsa e cuoci 8-10 minuti fino a una crema piuttosto densa.",
   "Taglia la carne a fette di 1 cm, copri con la salsa e servi con le patate e i porri arrosto."
  ],
  "nota": "Cottura in pentola sul fornello, senza bisogno del forno per la carne, quindi si puo' lasciare in sottofondo. Si puo' preparare il giorno prima: affettata e scaldata nella sua salsa e' ancora piu' tenera. Adattamento: 900 g di carne per 3 persone con avanzi; vino bianco della fonte omesso (c'e' la bimba) e aggiunti patate e porri arrosto come contorno.",
  "varianti": "Con arista al posto della lonza; economica: usa il fondo come condimento per la pasta il giorno dopo.",
  "fonte": {
   "nome": "Blog GialloZafferano (lhofattoio) - Arrosto di maiale al latte tenerissimo",
   "url": "https://blog.giallozafferano.it/lhofattoio/ricetta-arrosto-di-maiale-al-latte-tenerissimo/"
  },
  "mese": 2
 },
 "feb4r-risotto-cavolfiore": {
  "nome": "Risotto al cavolfiore con pancetta croccante e Parmigiano",
  "emoji": "🍚",
  "tempo": 45,
  "costo": 1,
  "prot": [
   "formaggi",
   "salumi"
  ],
  "macro": {
   "p": "Parmigiano e pancetta",
   "c": "riso",
   "v": "cavolfiore"
  },
  "ingr": [
   [
    "Cavolfiore",
    700,
    "g",
    "v"
   ],
   [
    "Riso Carnaroli o Arborio",
    240,
    "g",
    "d"
   ],
   [
    "Cipolle",
    1,
    "pz",
    "v"
   ],
   [
    "Pancetta affumicata a cubetti",
    80,
    "g",
    "c"
   ],
   [
    "Parmigiano",
    50,
    "g",
    "l"
   ],
   [
    "Burro",
    20,
    "g",
    "l"
   ],
   [
    "Dado vegetale",
    1,
    "pz",
    "d"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, dado vegetale",
  "passi": [
   "Prepara circa 800 ml di brodo vegetale caldo con il dado e tienilo sul fuoco basso.",
   "Dividi il cavolfiore in cimette e lessale in acqua salata per circa 10 minuti, finche' sono tenere; scola tenendo da parte un po' di acqua di cottura.",
   "Salta le cimette in padella con un filo d'olio, sale e pepe per 3-4 minuti, poi frullane circa due terzi con un mestolo di brodo fino a ottenere una crema; tieni da parte le altre intere.",
   "Scalda la pancetta in una padella senza grassi e rosolala fino a farla diventare croccante; scolala su carta assorbente.",
   "Soffriggi la cipolla tritata finemente con 2 cucchiai d'olio a fuoco dolce per 5 minuti, aggiungi il riso e tostalo 2 minuti mescolando.",
   "Versa il brodo a mestoli, aspettando che sia assorbito prima di aggiungerne altro, mescolando spesso, per 16-18 minuti circa.",
   "Tre minuti prima della fine unisci la crema di cavolfiore e le cimette intere tenute da parte.",
   "Spegni il fuoco, manteca con burro e Parmigiano e lascia riposare 2 minuti coperto.",
   "Servi con la pancetta croccante sopra e una macinata di pepe."
  ],
  "nota": "Per la bimba servi una porzione prima di aggiungere la pancetta, che puo' mettere lei stessa se vuole. Adattamento: dosi ridotte a 3 persone rispetto alla fonte (4 porzioni con 300 g di riso), pancetta affumicata dalla versione classica.",
  "varianti": "Economica: senza pancetta (versione light con solo Parmigiano). Per bambini: un pizzico di curcuma nel riso lo rende giallo e simpatico.",
  "fonte": {
   "nome": "GialloZafferano (blog) - Risotto al cavolfiore",
   "url": "https://blog.giallozafferano.it/fornoefornelli/risotto-al-cavolfiore/"
  },
  "mese": 2
 },
 "mar1-pasta-carciofi-scamorza": {
  "nome": "Fusilli ai carciofi, menta e scamorza affumicata",
  "emoji": "🍝",
  "tempo": 45,
  "costo": 2,
  "prot": [
   "formaggi"
  ],
  "macro": {
   "p": "scamorza affumicata e ricotta",
   "c": "fusilli",
   "v": "carciofi"
  },
  "ingr": [
   [
    "Pasta corta",
    240,
    "g",
    "d"
   ],
   [
    "Carciofi",
    5,
    "pz",
    "v"
   ],
   [
    "Scalogno",
    1,
    "pz",
    "v"
   ],
   [
    "Menta",
    8,
    "foglia",
    "v"
   ],
   [
    "Scamorza affumicata",
    120,
    "g",
    "l"
   ],
   [
    "Ricotta",
    100,
    "g",
    "l"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe",
  "passi": [
   "Riempi una ciotola con acqua fredda e il succo di mezzo limone: servira' a tenere a bagno i carciofi man mano che li pulisci, cosi' non anneriscono.",
   "Pulisci i carciofi: togli le foglie esterne dure fino ad arrivare a quelle chiare, spunta la cima, pela il gambo e tagliali a meta'. Elimina la barba interna con un coltellino e affetta il tutto sottilmente. Rimetti le fettine nell'acqua acidulata (15 minuti).",
   "Trita lo scalogno e fallo appassire a fuoco dolce in 3 cucchiai di olio per 3 minuti, senza farlo colorire.",
   "Scola i carciofi, uniscili allo scalogno, alza un attimo la fiamma e rosolali 3 minuti. Aggiungi mezzo bicchiere d'acqua e un pizzico di sale, copri e cuoci a fuoco medio-basso 15 minuti, finche' sono morbidi.",
   "Intanto porta a bollore l'acqua per la pasta e taglia la scamorza a dadini piccoli. Metti la ricotta in una ciotola e ammorbidiscila con un cucchiaio di acqua di cottura.",
   "Preleva un terzo dei carciofi cotti e frullali con un mestolino di acqua di cottura della pasta fino a ottenere una crema liscia.",
   "Cuoci la pasta al dente (segui i minuti della confezione), scolala tenendo da parte una tazza di acqua di cottura.",
   "Versa la pasta nella padella con i carciofi interi, aggiungi la crema, la ricotta e un po' di acqua di cottura; manteca 2 minuti a fuoco basso. Spegni, unisci la scamorza a dadini: filera' appena con il calore.",
   "Completa con menta spezzettata a mano, pepe, un filo d'olio e una grattata di scorza di limone. Servi subito."
  ],
  "nota": "Per la bimba frulla meta' dei carciofi invece di un terzo: il piatto diventa piu' cremoso e i pezzetti si notano meno. Adattamenti rispetto alla fonte (Pasta ai carciofi): dosi ridotte a 3, aggiunta di scamorza e ricotta per avere la proteina dei formaggi, scalogno e menta mantenuti.",
  "varianti": "Versione economica: sostituisci la scamorza con della mozzarella o con 40 g di parmigiano grattugiato. Per la bimba: ometti la menta e il pepe.",
  "fonte": {
   "nome": "GialloZafferano - Pasta ai carciofi",
   "url": "https://ricette.giallozafferano.it/Pasta-ai-carciofi.html"
  },
  "mese": 3
 },
 "mar1s-tacchino-porri": {
  "nome": "Bocconcini di tacchino ai porri e vino bianco con patate novelle",
  "emoji": "🦃",
  "tempo": 40,
  "costo": 2,
  "prot": [
   "bianca"
  ],
  "macro": {
   "p": "Tacchino",
   "c": "Patate novelle",
   "v": "Porri e insalata a foglie"
  },
  "ingr": [
   [
    "Fesa di tacchino a bocconcini",
    480,
    "g",
    "c"
   ],
   [
    "Porri",
    3,
    "pz",
    "v"
   ],
   [
    "Patate",
    500,
    "g",
    "v"
   ],
   [
    "Farina",
    30,
    "g",
    "d"
   ],
   [
    "Vino bianco secco",
    80,
    "ml",
    "d"
   ],
   [
    "Salvia",
    4,
    "foglia",
    "v"
   ],
   [
    "Rosmarino",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Insalata a foglie",
    120,
    "g",
    "v"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe",
  "passi": [
   "Lava le patate novelle senza sbucciarle e tagliale a spicchi; mettile in una teglia con olio, sale, pepe e rosmarino.",
   "Inforna a 200 gradi per 30 minuti, girandole a meta' cottura, finche' sono dorate fuori e morbide dentro.",
   "Intanto pulisci i porri: elimina la parte verde scura e le radici, incidi nel senso della lunghezza e sciacqua bene tra gli strati, poi affettali a rondelle di mezzo centimetro.",
   "Stufa i porri in una padella larga con un filo d'olio, un pizzico di sale e un mestolino d'acqua, coperti, a fuoco medio-basso per 10-12 minuti, finche' diventano teneri e quasi cremosi.",
   "Taglia il tacchino a bocconcini di 2-3 cm, asciugali con carta da cucina e infarinali, scuotendo l'eccesso.",
   "In una seconda padella scalda un filo d'olio con la salvia e rosola i bocconcini a fuoco vivace 4-5 minuti, a pezzi non troppo ammassati cosi' si dorano e non si lessano.",
   "Sfuma con il vino bianco, lascia evaporare 1 minuto, poi unisci i porri stufati e un mestolino d'acqua calda.",
   "Cuoci a fuoco basso 8-10 minuti, finche' il fondo si addensa e diventa una cremina; spremi qualche goccia di limone e assaggia di sale.",
   "Servi con le patate novelle e l'insalata condita con olio e limone."
  ],
  "nota": "Per la bimba taglia i bocconcini piu' piccoli e frulla con il minimo di liquido un cucchiaio di porri se non ama i pezzetti. Adattamento rispetto alla fonte: quantita' portate a 3 persone, bocconcini al posto delle scaloppine, aggiunti patate novelle e insalata come contorno; i porri si possono stufare in anticipo.",
  "varianti": "Variante economica: usa fettine di petto di pollo al posto del tacchino. Per la bimba: sfuma con brodo vegetale al posto del vino.",
  "fonte": {
   "nome": "GialloZafferano (blog cluster87) - Scaloppine di tacchino al vino bianco (con porri)",
   "url": "https://blog.giallozafferano.it/cluster87/ricetta-scaloppine-di-tacchino-al-vino-bianco/"
  },
  "mese": 3
 },
 "mar1r-risi-bisi": {
  "nome": "Risi e bisi veneti con insalata di rucola e ravanelli",
  "emoji": "🌱",
  "tempo": 40,
  "costo": 1,
  "prot": [
   "legumi",
   "salumi"
  ],
  "macro": {
   "p": "piselli e pancetta",
   "c": "riso",
   "v": "piselli, rucola, ravanelli"
  },
  "ingr": [
   [
    "Piselli surgelati",
    450,
    "g",
    "s"
   ],
   [
    "Riso Carnaroli o Arborio",
    210,
    "g",
    "d"
   ],
   [
    "Pancetta tesa",
    50,
    "g",
    "c"
   ],
   [
    "Burro",
    30,
    "g",
    "l"
   ],
   [
    "Parmigiano",
    40,
    "g",
    "l"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Insalata a foglie",
    120,
    "g",
    "v"
   ],
   [
    "Ravanelli",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, cipolla, dado vegetale",
  "passi": [
   "Prepara 1,2 litri di brodo vegetale sciogliendo il dado in acqua calda e tienilo sul fuoco basso, sempre a sobbollire.",
   "Trita finemente mezza cipolla e riduci la pancetta a dadini piccolissimi; lava e trita un bel ciuffo di prezzemolo.",
   "In una pentola larga scalda un cucchiaio di olio con meta' del burro, aggiungi la cipolla e falla appassire a fuoco dolce per 8 minuti, senza farla scurire.",
   "Unisci la pancetta e il prezzemolo e lasciali insaporire 2 minuti, poi versa i piselli ancora surgelati e mescola per un minuto.",
   "Aggiungi due mestoli di brodo, copri e cuoci 5 minuti, finche' i piselli sono teneri. Se vuoi un piatto piu' cremoso schiaccia con la forchetta un paio di cucchiai di piselli direttamente nella pentola.",
   "Versa il riso e mescola per un minuto, poi copri con il brodo caldo (circa 3 mestoli in piu'). Cuoci 14-16 minuti a fuoco medio, mescolando spesso e aggiungendo brodo man mano.",
   "Il piatto finale deve restare morbido e 'all'onda', piu' vicino a una minestra densa che a un risotto asciutto: tieni sempre un dito di brodo sopra il riso.",
   "Spegni il fuoco, manteca con il burro rimasto e il Parmigiano, mescola con energia, copri e lascia riposare 2 minuti.",
   "Intanto condisci la rucola e i ravanelli affettati sottili con olio, sale e qualche goccia di limone se piace; serviti a parte come contorno fresco."
  ],
  "nota": "La ricetta originale veneta usa piselli freschi con i baccelli (cottura molto lunga per il brodo di baccelli): qui e' adattata ai piselli surgelati, che a marzo vanno benissimo e riducono il tempo a 40 minuti. Per la bimba la pancetta si puo' lasciare in dadini piccoli o omettere; il resto e' tutto morbido. Il riso e' Carnaroli o Arborio invece del Vialone Nano.",
  "varianti": "Versione vegetariana senza pancetta, con un filo d'olio al posto del burro; per i bambini frullare meta' dei piselli per una crema piu' liscia.",
  "fonte": {
   "nome": "GialloZafferano - Risi e bisi",
   "url": "https://ricette.giallozafferano.it/Risi-e-bisi.html"
  },
  "mese": 3
 },
 "mar1r-sogliola-mugnaia": {
  "nome": "Sogliola alla mugnaia con patate novelle e spinaci saltati",
  "emoji": "🐟",
  "tempo": 40,
  "costo": 2,
  "prot": [
   "pesce"
  ],
  "macro": {
   "p": "sogliola",
   "c": "patate novelle",
   "v": "spinaci"
  },
  "ingr": [
   [
    "Sogliole pulite",
    3,
    "pz",
    "c"
   ],
   [
    "Farina",
    60,
    "g",
    "d"
   ],
   [
    "Burro",
    60,
    "g",
    "l"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Patate",
    600,
    "g",
    "v"
   ],
   [
    "Spinaci freschi",
    400,
    "g",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio",
  "passi": [
   "Fatti dare dal pescivendolo 3 sogliole da circa 250 g gia' pulite e spellate (oppure usa 6-8 filetti di sogliola o platessa surgelati, scongelati). Sciacquale e asciugale bene con carta da cucina.",
   "Lava le patate novelle con tutta la buccia, tagliale in quarti e lessale in acqua salata per 15-18 minuti, finche' una forchetta entra facilmente. Scolale.",
   "Lava gli spinaci e cuocili in una padella ampia con uno spicchio d'aglio e un filo d'olio, coperti, per 4-5 minuti: devono appassire nella loro acqua. Togli l'aglio, salali e tienili al caldo.",
   "Spargi la farina su un piatto e infarina le sogliole da entrambi i lati, scuotendo l'eccesso: lo strato deve essere sottilissimo, altrimenti la salsa diventa pastosa.",
   "Fai sciogliere meta' del burro in una padella larga a fuoco medio-alto, fino a farlo spumeggiare ma non bruciare. Adagia le sogliole (se non ci stanno cuocile in due volte).",
   "Cuoci 4-5 minuti per lato, girandole con delicatezza con una spatola larga e bagnandole con il burro fuso. Trasferiscile su un piatto caldo.",
   "Nella padella con il fondo aggiungi il resto del burro, la scorza grattugiata e il succo del limone, un pizzico di sale e pepe. Emulsiona a fuoco spento per 30 secondi.",
   "Salta le patate nella stessa padella o in una a parte con un filo d'olio per 3 minuti, cosi' si dorano un po' e prendono sapore.",
   "Cospargi il pesce con prezzemolo tritato, irrora con la salsa e servi subito con spinaci e patate. Per la bimba sfiletta tu il pesce con attenzione, togliendo ogni lisca."
  ],
  "nota": "La ricetta ufficiale e' per 4 persone con 4 sogliole da 300 g: qui e' ridotta a 3 sogliole piu' piccole e completata con patate novelle e spinaci per avere un piatto completo. Si puo' usare pesce surgelato in filetti. Servire subito, il pesce alla mugnaia non si riscalda bene.",
  "varianti": "Economica: filetti di platessa surgelati al posto delle sogliole intere. Per i bambini: salsa solo burro e limone, senza scorza.",
  "fonte": {
   "nome": "GialloZafferano - Sogliola alla mugnaia",
   "url": "https://ricette.giallozafferano.it/Sogliola-alla-mugnaia.html"
  },
  "mese": 3
 },
 "mar1r-omelette-spinaci-ricotta": {
  "nome": "Omelette ripiena di spinaci, ricotta e mozzarella con pane e insalata",
  "emoji": "🍳",
  "tempo": 25,
  "costo": 1,
  "prot": [
   "uova",
   "formaggi"
  ],
  "macro": {
   "p": "uova, ricotta e mozzarella",
   "c": "pane",
   "v": "spinaci, insalata"
  },
  "ingr": [
   [
    "Uova",
    6,
    "pz",
    "l"
   ],
   [
    "Spinaci freschi",
    450,
    "g",
    "v"
   ],
   [
    "Ricotta",
    150,
    "g",
    "l"
   ],
   [
    "Mozzarella",
    125,
    "g",
    "l"
   ],
   [
    "Burro",
    20,
    "g",
    "l"
   ],
   [
    "Pane",
    150,
    "g",
    "d"
   ],
   [
    "Insalata a foglie",
    120,
    "g",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe",
  "passi": [
   "Lava gli spinaci e mettili in una padella larga con un filo d'olio, senza altra acqua: copri e cuoci 5 minuti, mescolando una volta, finche' sono appassiti.",
   "Scopri, aggiungi il burro e un pizzico di sale e fai evaporare tutta l'acqua per 3-4 minuti. Tritali grossolanamente e lasciali intiepidire.",
   "Taglia la mozzarella a dadini e mettila a scolare in un colino per qualche minuto; trita finemente gli spinaci se la bimba preferisce pezzetti piccoli.",
   "Rompi le uova in una ciotola con sale, pepe e un cucchiaio di olio e sbattile con la forchetta per un minuto.",
   "Per ogni omelette (ne servono 2 o 3 piccole) scalda una padella antiaderente da 20-24 cm con un velo d'olio e versa un terzo delle uova a fuoco medio.",
   "Quando i bordi si rapprendono, tira il bordo verso il centro con una spatola per far scendere l'uovo liquido; cuoci finche' la superficie e' ancora leggermente lucida (circa 2 minuti).",
   "Distribuisci su meta' omelette un terzo di spinaci, di ricotta a cucchiaiate e di mozzarella, richiudi a mezzaluna, copri e cuoci 1 minuto a fuoco basso perche' il formaggio fonda.",
   "Ripeti con le altre omelette, tenendo le prime al caldo coperte con un piatto.",
   "Servi con il pane (anche tostato) e l'insalata condita con olio e sale."
  ],
  "nota": "A differenza della frittata, qui il ripieno si mette dentro l'uovo ripiegato, cosi' resta morbida e cuoce in pochi minuti: e' pronta in 25 minuti. Dosi triplicate dalla fonte per 3 persone, con uova aumentate a 6; gli spinaci freschi si possono sostituire con 350 g di surgelati ben strizzati.",
  "varianti": "Versione con prosciutto cotto nel ripieno per la bimba; economica: solo ricotta e Parmigiano al posto della mozzarella.",
  "fonte": {
   "nome": "GialloZafferano (blog Cucino per passione) - Omelette spinaci e ricotta",
   "url": "https://blog.giallozafferano.it/cucinoperpassione/ricetta-omelette-spinaci-e-ricotta/"
  },
  "mese": 3
 },
 "mar1-risotto-porri-speck": {
  "nome": "Risotto ai porri con speck croccante",
  "emoji": "🍚",
  "tempo": 40,
  "costo": 2,
  "prot": [
   "salumi",
   "formaggi"
  ],
  "macro": {
   "p": "speck e parmigiano",
   "c": "riso",
   "v": "porri"
  },
  "ingr": [
   [
    "Riso Carnaroli o Arborio",
    210,
    "g",
    "d"
   ],
   [
    "Porri",
    300,
    "g",
    "v"
   ],
   [
    "Speck",
    80,
    "g",
    "c"
   ],
   [
    "Burro",
    50,
    "g",
    "l"
   ],
   [
    "Parmigiano",
    40,
    "g",
    "l"
   ],
   [
    "Vino bianco",
    80,
    "ml",
    "d"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, dado vegetale",
  "passi": [
   "Prepara 800 ml di brodo con il dado vegetale e tienilo a leggero sobbollire in un pentolino.",
   "Pulisci i porri eliminando radici e parte verde, tagliali a meta', lavali bene tra gli strati e affettali a rondelle sottili.",
   "Taglia lo speck a listarelle. Scaldalo in una padella antiaderente senza olio per 3-4 minuti a fuoco medio, finche' diventa croccante; mettilo da parte su carta assorbente.",
   "In una casseruola sciogli 20 g di burro con 1 cucchiaio di olio e cuoci i porri a fuoco medio-basso per 8 minuti con un pizzico di sale, finche' sono teneri e dorati.",
   "Aggiungi il riso e tostalo 2 minuti mescolando, finche' i chicchi diventano traslucidi.",
   "Sfuma con il vino bianco e lascialo evaporare del tutto.",
   "Cuoci il riso per circa 16 minuti, aggiungendo un mestolo di brodo caldo alla volta solo quando il precedente e' stato assorbito, e mescolando spesso.",
   "Spegni il fuoco, unisci 30 g di burro freddo e il parmigiano e manteca energicamente; copri e lascia riposare 1 minuto per ottenere un risotto all'onda.",
   "Servi cosparso di speck croccante e una macinata di pepe."
  ],
  "nota": "Lo speck e' gia' molto saporito: non salare troppo il risotto. Adattamenti rispetto alla fonte (Risotto ai porri): dosi per 3, aggiunta dello speck croccante come proteina, burro di mantecatura ridotto.",
  "varianti": "Versione economica: prosciutto cotto a dadini al posto dello speck. Per la bimba: vino sfumato bene (si perde l'alcol) oppure sostituito da brodo.",
  "fonte": {
   "nome": "GialloZafferano - Risotto ai porri",
   "url": "https://ricette.giallozafferano.it/Risotto-ai-porri.html"
  },
  "mese": 3
 },
 "mar1-rotolo-bietole-scamorza": {
  "nome": "Rotolo rustico di pasta pizza con bietole, scamorza e prosciutto cotto",
  "emoji": "🥖",
  "tempo": 150,
  "costo": 2,
  "prot": [
   "formaggi",
   "salumi"
  ],
  "macro": {
   "p": "scamorza, ricotta e prosciutto cotto",
   "c": "impasto di farina",
   "v": "bietole"
  },
  "ingr": [
   [
    "Farina",
    300,
    "g",
    "d"
   ],
   [
    "Lievito di birra secco",
    1,
    "bustina",
    "d"
   ],
   [
    "Bietole",
    500,
    "g",
    "v"
   ],
   [
    "Scamorza",
    150,
    "g",
    "l"
   ],
   [
    "Prosciutto cotto",
    120,
    "g",
    "c"
   ],
   [
    "Ricotta",
    100,
    "g",
    "l"
   ],
   [
    "Uova",
    1,
    "pz",
    "l"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio, zucchero",
  "passi": [
   "Sciogli il lievito secco con 1 cucchiaino di zucchero in 180 ml di acqua tiepida. Versalo sulla farina insieme a 2 cucchiai di olio e 1 cucchiaino di sale e impasta 10 minuti, finche' e' liscio ed elastico.",
   "Forma una palla, mettila in una ciotola unta, copri con un canovaccio e lascia lievitare 1 ora e mezza in un luogo tiepido (il forno spento con la luce accesa va benissimo), finche' raddoppia.",
   "Mentre lievita, lava le bietole, stacca le coste piu' dure e tagliale a striscioline. Lessale in acqua salata per 6-7 minuti, scolale, lasciale raffreddare e strizzale molto bene con le mani: l'acqua in eccesso renderebbe il rotolo molle.",
   "Ripassa le bietole in padella con un filo d'olio e uno spicchio d'aglio per 3 minuti, poi fai intiepidire e mescola con la ricotta, sale e pepe. Taglia la scamorza a fettine sottili.",
   "Accendi il forno a 200 gradi. Stendi l'impasto su un foglio di carta da forno in un rettangolo di circa 30x40 cm.",
   "Spalma il composto di bietole e ricotta lasciando 2 cm liberi ai bordi, distribuisci il prosciutto cotto e la scamorza.",
   "Arrotola partendo dal lato lungo, aiutandoti con la carta, e sigilla bene i bordi pizzicandoli. Adagia il rotolo sulla teglia con la chiusura verso il basso.",
   "Spennella con l'uovo sbattuto, pratica qualche taglietto in superficie e cuoci 30-35 minuti, finche' e' dorato.",
   "Lascia intiepidire 10 minuti prima di affettare a fette spesse 2 cm."
  ],
  "nota": "Si puo' preparare l'impasto al mattino e lasciarlo lievitare in frigorifero. Adattamenti rispetto alla fonte (Rotolo di frittata con prosciutto e scamorza, di cui riprendo il ripieno prosciutto cotto e scamorza): al posto del rotolo di frittata con besciamella uso un impasto lievitato e aggiungo le bietole di stagione. Non esiste una pagina ufficiale identica, questa e' la piu' vicina.",
  "varianti": "Per fare prima usa un rotolo di pasta per pizza pronto. Per la bimba: tieni le bietole in quantita' ridotta e raddoppia la ricotta.",
  "fonte": {
   "nome": "GialloZafferano - Rotolo di frittata con prosciutto e scamorza (ricetta piu' vicina, ripieno ripreso)",
   "url": "https://ricette.giallozafferano.it/Rotolo-di-frittata-con-prosciutto-e-scamorza.html"
  },
  "mese": 3
 },
 "mar1-roast-beef-novelle-funghi": {
  "nome": "Roast beef alle erbe con patate novelle e funghi",
  "emoji": "🥩",
  "tempo": 90,
  "costo": 3,
  "prot": [
   "rossa"
  ],
  "macro": {
   "p": "roast beef di manzo",
   "c": "patate novelle",
   "v": "funghi champignon e insalata"
  },
  "ingr": [
   [
    "Roast beef di manzo (girello o scottona)",
    700,
    "g",
    "c"
   ],
   [
    "Patate novelle",
    500,
    "g",
    "v"
   ],
   [
    "Funghi champignon",
    250,
    "g",
    "v"
   ],
   [
    "Rosmarino",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Salvia",
    6,
    "foglia",
    "v"
   ],
   [
    "Alloro",
    3,
    "foglia",
    "v"
   ],
   [
    "Insalata a foglie",
    150,
    "g",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale grosso e fino, pepe, aglio",
  "passi": [
   "Tira fuori la carne dal frigorifero 1 ora prima di cucinarla, cosi' cuoce in modo uniforme. Accendi il forno a 160 gradi.",
   "Elimina l'eccesso di grasso dal pezzo di carne. Trita finemente rosmarino e salvia (ne servono 2 cucchiai) e mescolali a 2 cucchiai di olio e 6 g di sale.",
   "Massaggia la carne con il composto di erbe su tutta la superficie e legala con lo spago da cucina se non e' compatta.",
   "Lava le patate novelle senza sbucciarle e tagliale in spicchi. Pulisci i funghi con un panno umido e tagliali a meta' o in quarti.",
   "Metti patate e funghi in una teglia con olio, sale, pepe, l'alloro, qualche rametto di rosmarino e uno spicchio d'aglio in camicia. Mescola con le mani.",
   "Metti la teglia di verdure sul ripiano basso e la carne sulla griglia sopra (con una vaschetta sotto per raccogliere i succhi) oppure nella stessa teglia in un angolo. Cuoci 40-45 minuti per un roast beef rosato (58-60 gradi al cuore se hai il termometro).",
   "Se vuoi una crosticina, negli ultimi 5 minuti alza il forno a 220 gradi. Intanto mescola le verdure a meta' cottura.",
   "Spegni, avvolgi la carne in un foglio di alluminio e lasciala riposare 10-15 minuti: i succhi si distribuiscono e le fette restano tenere.",
   "Affetta la carne molto sottile contro fibra con un coltello affilato, irrorala con il fondo di cottura e servi con le verdure e l'insalata."
  ],
  "nota": "Il termometro da cucina e' utile, ma senza puoi tagliare un pezzetto: al centro deve essere rosa chiaro. Per la bimba cuoci un paio di fette in piu' a fine cottura in padella finche' non sono piu' rosa. Adattamenti rispetto alla fonte (Roast beef al forno con funghi e patate): dose ridotta a 700 g, funghi champignon al posto dei porcini (meno costosi), cottura in forno senza sonda.",
  "varianti": "Variante economica: arrosto di fesa di vitello o di manzo da cuocere 1 ora a 170 gradi. Avanzi: fette sottili in panino con insalata e salsa allo yogurt.",
  "fonte": {
   "nome": "GialloZafferano - Roast beef al forno con funghi e patate",
   "url": "https://ricette.giallozafferano.it/Roast-beef-al-forno-con-funghi-e-patate.html"
  },
  "mese": 3
 },
 "mar1-vellutata-piselli-crostini": {
  "nome": "Vellutata di piselli con crostini al parmigiano",
  "emoji": "🥣",
  "tempo": 35,
  "costo": 1,
  "prot": [
   "legumi",
   "formaggi"
  ],
  "macro": {
   "p": "piselli e parmigiano",
   "c": "patata e crostini di pane",
   "v": "piselli e cipolla"
  },
  "ingr": [
   [
    "Piselli surgelati",
    600,
    "g",
    "s"
   ],
   [
    "Patate",
    150,
    "g",
    "v"
   ],
   [
    "Parmigiano",
    60,
    "g",
    "l"
   ],
   [
    "Pane",
    120,
    "g",
    "d"
   ],
   [
    "Menta",
    4,
    "foglia",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, cipolla, dado vegetale",
  "passi": [
   "Prepara 600 ml di brodo con il dado vegetale e tienilo caldo. Affetta finemente mezza cipolla e sbuccia la patata tagliandola a dadini di 1 cm.",
   "In una pentola scalda 2 cucchiai di olio e fai appassire la cipolla a fuoco dolce per 5 minuti, senza farla colorire.",
   "Aggiungi la patata e cuocila 2 minuti, poi unisci i piselli ancora surgelati, sala e pepa e mescola per 3 minuti.",
   "Versa il brodo caldo fino quasi a coprire tutto, abbassa la fiamma e cuoci coperto per 15-18 minuti, finche' patata e piselli sono teneri.",
   "Nel frattempo accendi il grill del forno. Taglia il pane a cubetti, condiscili con un filo d'olio e 20 g di parmigiano grattugiato e tostali 5-6 minuti, girandoli una volta, finche' sono dorati.",
   "Frulla la zuppa con il mixer a immersione, aggiungendo del brodo se serve, fino a una crema liscia. Per renderla piu' vellutata puoi passarla al colino.",
   "Rimetti sul fuoco 2 minuti e assaggia di sale. Unisci 20 g di parmigiano e mescola.",
   "Servi in ciotole con i crostini, la menta spezzettata, scaglie del parmigiano rimasto e un filo d'olio crudo."
  ],
  "nota": "Ottima anche fredda il giorno dopo. Adattamenti rispetto alla fonte (Vellutata di piselli): piselli surgelati (ammessi dalla ricetta), una patata per rendere piu' densa la crema al posto della panna, crostini di pane al formaggio per aggiungere carboidrati e proteine.",
  "varianti": "Per la bimba: servi con i crostini a forma di quadratini e senza menta. Variante piu' sostanziosa: aggiungi un cucchiaio di ricotta al centro di ogni ciotola.",
  "fonte": {
   "nome": "GialloZafferano - Vellutata di piselli",
   "url": "https://ricette.giallozafferano.it/Vellutata-di-piselli.html"
  },
  "mese": 3
 },
 "mar2-pasta-carciofi-tonno": {
  "nome": "Linguine con carciofi, tonno e limone",
  "emoji": "🍝",
  "tempo": 40,
  "costo": 2,
  "prot": [
   "pesce"
  ],
  "macro": {
   "p": "tonno sott'olio",
   "c": "linguine",
   "v": "carciofi"
  },
  "ingr": [
   [
    "Linguine",
    240,
    "g",
    "d"
   ],
   [
    "Carciofi",
    5,
    "pz",
    "v"
   ],
   [
    "Tonno sott'olio",
    150,
    "g",
    "d"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio",
  "passi": [
   "Riempi una ciotola di acqua fredda e spremici mezzo limone: servira' a tenere i carciofi senza farli annerire.",
   "Pulisci i carciofi: stacca le foglie esterne dure finche' compaiono quelle chiare e tenere, taglia via circa un terzo della punta, pela il gambo e togli l'eventuale barbetta interna.",
   "Taglia ogni carciofo a meta' e poi a fettine sottili; riduci il gambo a cubetti. Mettili subito nell'acqua acidulata.",
   "Metti a scaldare l'acqua per la pasta e, intanto, in una padella larga scalda 3 cucchiai di olio con 2 spicchi di aglio schiacciati a fuoco dolce.",
   "Scola i carciofi, uniscili in padella con sale e pepe e cuoci a fuoco medio per 10-12 minuti, bagnando con un mestolino di acqua calda se si asciugano troppo; devono diventare teneri e un po' dorati.",
   "Butta le linguine nell'acqua salata e scolale 1-2 minuti prima del tempo indicato sulla confezione, tenendo da parte una tazza di acqua di cottura.",
   "Quando i carciofi sono morbidi aggiungi il tonno sgocciolato e sbriciolato, lascia insaporire 2-3 minuti e togli l'aglio.",
   "Trasferisci la pasta in padella, aggiungi un po' di acqua di cottura e salta a fiamma vivace per un minuto fino a ottenere una salsina cremosa.",
   "Fuori dal fuoco unisci prezzemolo tritato e la scorza grattugiata del limone (solo la parte gialla), mescola e servi subito."
  ],
  "nota": "Per la bimba tieni da parte la sua porzione prima di aggiungere il pepe e taglia i carciofi molto sottili cosi' si sciolgono nella pasta. Rispetto alla fonte le dosi sono ridotte da 4 a 3 persone (320 g di linguine diventano 240 g, 720 g di carciofi puliti circa 5 carciofi, tonno da 200 a 150 g). Con i carciofi surgelati il piatto si fa in 25 minuti.",
  "varianti": "Versione economica: carciofi surgelati e un po' di pangrattato tostato in padella al posto di parte del tonno. Per i bambini: pasta corta tipo sedanini, carciofi frullati a crema con un po' di acqua di cottura.",
  "fonte": {
   "nome": "GialloZafferano - Pasta con carciofi, tonno e limone",
   "url": "https://ricette.giallozafferano.it/Pasta-carciofi-tonno-e-limone.html"
  },
  "mese": 3
 },
 "mar2-involtini-lonza-agrumi": {
  "nome": "Involtini di lonza agli agrumi con patate novelle",
  "emoji": "🍋",
  "tempo": 45,
  "costo": 2,
  "prot": [
   "suino"
  ],
  "macro": {
   "p": "lonza di maiale",
   "c": "patate novelle e mollica di pane",
   "v": "agretti"
  },
  "ingr": [
   [
    "Lonza di maiale a fette",
    450,
    "g",
    "c"
   ],
   [
    "Pane",
    100,
    "g",
    "d"
   ],
   [
    "Arance",
    1,
    "pz",
    "v"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Patate",
    500,
    "g",
    "v"
   ],
   [
    "Agretti",
    400,
    "g",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio",
  "passi": [
   "Accendi il forno statico a 200 gradi. Lava le patate novelle senza sbucciarle e tagliale a spicchi piccoli di 2-3 cm.",
   "Condisci le patate in una teglia con 2 cucchiai di olio, sale e pepe; infornale subito: ci vorranno circa 30 minuti, girandole a meta'.",
   "Prepara il ripieno: togli la crosta al pane, taglia la mollica a pezzi e frullala con prezzemolo, la scorza grattugiata di arancia e limone, 3 cucchiai di olio, sale e pepe fino a ottenere un composto sbriciolato.",
   "Batti le fette di lonza tra due fogli di carta forno con il batticarne, fino a farle sottili circa mezzo centimetro; dovresti ottenerne 6-8.",
   "Sala leggermente la carne, distribuisci il ripieno lasciandone da parte un paio di cucchiai, arrotola ogni fetta e fermala con uno stecchino.",
   "Disponi gli involtini in una pirofila unta, cospargili con il ripieno tenuto da parte e un filo di olio. Infornali accanto alle patate quando mancano 18-20 minuti (la lonza sottile non deve asciugarsi).",
   "Pulisci gli agretti: taglia le radici, elimina le parti rovinate e lavali in piu' acque. Lessali in acqua salata per 4-5 minuti, poi scolali bene.",
   "Salta gli agretti per 2 minuti in padella con un filo d'olio e uno spicchio d'aglio; spremi sopra qualche goccia di succo di arancia.",
   "Sforna, togli gli stecchini e servi gli involtini con le patate novelle e gli agretti."
  ],
  "nota": "Gli involtini si possono preparare e arrotolare al mattino e tenere in frigo coperti. Per la bimba omettere il pepe e togliere gli stecchini prima di servire. Adattamenti: la fonte e' per 8 involtini (700 g di lonza), qui 450 g per 3; aggiunti patate novelle e agretti come contorno per completare il piatto; erbe aromatiche ridotte al solo prezzemolo. Se non trovi gli agretti usa spinaci o bietole.",
  "varianti": "Economica: fettine di arista o scaloppine di maiale e contorno di spinaci surgelati. Per bambini: ripieno solo con pane, prezzemolo e Parmigiano, senza scorze.",
  "fonte": {
   "nome": "GialloZafferano - Involtini di lonza al limone",
   "url": "https://ricette.giallozafferano.it/Involtini-di-lonza-al-limone.html"
  },
  "mese": 3
 },
 "mar2r-malfatti-burro-salvia": {
  "nome": "Malfatti di ricotta e spinaci al burro e salvia con insalata di ravanelli",
  "emoji": "🥬",
  "tempo": 40,
  "costo": 1,
  "prot": [
   "formaggi",
   "uova"
  ],
  "macro": {
   "p": "Ricotta, uovo e Parmigiano",
   "c": "Farina dei malfatti",
   "v": "Spinaci, ravanelli e rucola"
  },
  "ingr": [
   [
    "Spinaci surgelati",
    450,
    "g",
    "s"
   ],
   [
    "Ricotta",
    250,
    "g",
    "l"
   ],
   [
    "Uova",
    1,
    "pz",
    "l"
   ],
   [
    "Farina",
    70,
    "g",
    "d"
   ],
   [
    "Parmigiano",
    50,
    "g",
    "l"
   ],
   [
    "Burro",
    60,
    "g",
    "l"
   ],
   [
    "Salvia",
    8,
    "foglia",
    "v"
   ],
   [
    "Noce moscata",
    1,
    "pz",
    "d"
   ],
   [
    "Ravanelli",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Rucola",
    80,
    "g",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, limone",
  "passi": [
   "Scongela e cuoci gli spinaci in padella con un filo d'olio, un pizzico di sale e noce moscata per 6-7 minuti, finche' l'acqua e' evaporata.",
   "Lasciali raffreddare qualche minuto, poi strizzali con forza in un canovaccio: devono essere asciuttissimi o l'impasto resta molle.",
   "Tritali finemente al coltello e mettili in una ciotola con la ricotta ben scolata, l'uovo, meta' del Parmigiano, sale, pepe e un po' di noce moscata.",
   "Aggiungi la farina un poco alla volta fino a un impasto morbido ma modellabile; non esagerare, altrimenti i malfatti vengono duri.",
   "Porta a bollore una pentola larga d'acqua salata. Con le mani infarinate forma delle quenelle allungate grandi come un tappo e adagiale su un vassoio infarinato.",
   "Prova a cuocere un malfatto: se si sfalda aggiungi un cucchiaio di farina all'impasto.",
   "Sciogli il burro in una padella con la salvia a fuoco dolce, senza farlo scurire.",
   "Cala i malfatti a pochi per volta nell'acqua che sobbolle piano; quando salgono a galla (2-3 minuti) scolali con la schiumarola e passali nel burro; spolvera con il Parmigiano rimasto.",
   "Condisci ravanelli a fettine e rucola con olio, sale e limone e servi accanto."
  ],
  "nota": "Si possono preparare e infarinare al mattino e cuocere la sera: tieni il vassoio in frigo. Adattamento: spinaci surgelati al posto dei freschi (piu' comodo e rapido), dosi ridotte a 3 persone, aggiunta l'insalata di stagione.",
  "varianti": "Per la bimba: condisci con un po' di passata di pomodoro invece del burro e salvia. Variante: gratinali 5 minuti in forno con una manciata di Parmigiano.",
  "fonte": {
   "nome": "GialloZafferano (blog annatorte) - Malfatti ricotta e spinaci",
   "url": "https://blog.giallozafferano.it/annatorte/ricetta-malfatti-ricotta-e-spinaci/"
  },
  "mese": 3
 },
 "mar2r-trota-piselli-menta": {
  "nome": "Filetti di trota in padella con piselli, menta e patate novelle",
  "emoji": "🐟",
  "tempo": 40,
  "costo": 2,
  "prot": [
   "pesce"
  ],
  "macro": {
   "p": "Trota salmonata",
   "c": "Patate novelle",
   "v": "Piselli"
  },
  "ingr": [
   [
    "Filetti di trota salmonata",
    450,
    "g",
    "c"
   ],
   [
    "Piselli surgelati",
    250,
    "g",
    "s"
   ],
   [
    "Patate",
    450,
    "g",
    "v"
   ],
   [
    "Menta fresca",
    6,
    "foglia",
    "v"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, cipolla, aglio",
  "passi": [
   "Lava le patate novelle e tagliale a tocchetti di circa 2 cm senza sbucciarle.",
   "Affetta finemente mezza cipolla e falla appassire in una padella ampia con 2 cucchiai d'olio e un cucchiaio d'acqua per 3-4 minuti.",
   "Unisci i piselli surgelati e le patate, sala, aggiungi un mestolino d'acqua calda, copri e cuoci a fuoco medio 15-18 minuti, aggiungendo acqua se serve, finche' le patate si infilzano facilmente.",
   "Intanto controlla i filetti di trota con le dita e togli le lische rimaste con una pinzetta; asciugali con carta da cucina e salali leggermente.",
   "Spingi le verdure ai lati della padella (o spostale in una ciotola calda) e scalda un filo d'olio in modo che si veda il fondo.",
   "Adagia i filetti dalla parte della pelle e cuocili a fuoco medio per 4-5 minuti senza muoverli, cosi' la pelle diventa croccante.",
   "Girali con una spatola larga e cuoci altri 2-3 minuti; il pesce e' pronto quando la carne e' opaca e si sfalda.",
   "Spegni, unisci la menta spezzettata, prezzemolo tritato e il succo di limone; amalgama delicatamente con le verdure e il fondo di cottura.",
   "Servi subito, con un giro d'olio crudo."
  ],
  "nota": "Per la bimba controlla due volte le lische; la dolcezza dei piselli e' ben accetta. Adattamento rispetto alla fonte: cottura piu' breve delle verdure con patate a tocchetti piccoli per stare nei 40 minuti, aggiunti limone e menta.",
  "varianti": "Variante economica: filetti di merluzzo surgelato (cuoci 3 minuti per lato). Se la menta non piace, usa solo prezzemolo.",
  "fonte": {
   "nome": "GialloZafferano (blog rilassarsicucinando) - Trota con piselli e patate",
   "url": "https://blog.giallozafferano.it/rilassarsicucinando/trota-con-piselli-e-patate/"
  },
  "mese": 3
 },
 "mar2r-insalata-cannellini-uova": {
  "nome": "Insalata tiepida di cannellini con uova, ravanelli e rucola",
  "emoji": "🫘",
  "tempo": 25,
  "costo": 1,
  "prot": [
   "legumi",
   "uova"
  ],
  "macro": {
   "p": "Fagioli cannellini e uova",
   "c": "Pane e patate novelle",
   "v": "Ravanelli, rucola, carote"
  },
  "ingr": [
   [
    "Fagioli cannellini in scatola",
    480,
    "g",
    "d"
   ],
   [
    "Uova",
    4,
    "pz",
    "l"
   ],
   [
    "Patate",
    300,
    "g",
    "v"
   ],
   [
    "Ravanelli",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Rucola",
    80,
    "g",
    "v"
   ],
   [
    "Carote",
    1,
    "pz",
    "v"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ],
   [
    "Pane",
    150,
    "g",
    "d"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, cipolla",
  "passi": [
   "Lava le patate novelle, tagliale a tocchetti e cuocile in acqua salata 10-12 minuti dal bollore, fino a quando sono tenere.",
   "In un altro pentolino porta a bollore l'acqua per le uova (mentre le patate cuociono): immergile con delicatezza e cuocile 9 minuti dal bollore.",
   "Raffredda le uova sotto acqua fredda corrente, sgusciale e tagliale in quarti.",
   "Scola e sciacqua i cannellini; scaldali 3 minuti in padella con un filo d'olio, un pizzico di sale e uno spicchio d'aglio a fuoco basso, solo per renderli tiepidi.",
   "Affetta i ravanelli sottilmente, taglia la carota a julienne e lava la rucola.",
   "Prepara il condimento con 4 cucchiai d'olio, il succo di mezzo limone, sale, pepe e prezzemolo tritato; aggiungi un po' di cipolla tritata finissima se piace.",
   "Condisci in una ciotola grande i cannellini tiepidi, le patate e le verdure crude.",
   "Aggiungi la rucola solo all'ultimo per non farla appassire e disponi sopra le uova.",
   "Servi con pane tostato in padella o in forno."
  ],
  "nota": "Si prepara in anticipo: tieni condimento e rucola separati e unisci prima di servire. Adattamento rispetto alla fonte: niente cetrioli, pomodorini e mais (fuori stagione); aggiunti uova, patate novelle, ravanelli e rucola di marzo, e fagioli serviti tiepidi.",
  "varianti": "Variante: sostituisci i cannellini con ceci in scatola. Per la bimba: ometti ravanelli e rucola, usa carota e uovo sodo.",
  "fonte": {
   "nome": "GialloZafferano (blog lacucinadiloredana) - Insalata di fagioli cannellini",
   "url": "https://blog.giallozafferano.it/lacucinadiloredana/ricetta-insalata-di-fagioli-cannellini/"
  },
  "mese": 3
 },
 "mar2-risotto-asparagi": {
  "nome": "Risotto agli asparagi con crema di gambi e punte croccanti",
  "emoji": "🌿",
  "tempo": 55,
  "costo": 2,
  "prot": [
   "formaggi"
  ],
  "macro": {
   "p": "Parmigiano e burro",
   "c": "riso Carnaroli",
   "v": "asparagi"
  },
  "ingr": [
   [
    "Riso Carnaroli o Arborio",
    210,
    "g",
    "d"
   ],
   [
    "Asparagi",
    600,
    "g",
    "v"
   ],
   [
    "Parmigiano",
    40,
    "g",
    "l"
   ],
   [
    "Burro",
    30,
    "g",
    "l"
   ],
   [
    "Carote",
    1,
    "pz",
    "v"
   ],
   [
    "Sedano",
    1,
    "costa",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, cipolla, dado vegetale",
  "passi": [
   "Lava gli asparagi e spezza il fondo duro di ciascuno: si rompe da solo nel punto in cui la parte tenera diventa legnosa. Se i gambi sono grossi pelali con il pelapatate.",
   "Metti in una pentola 1,2 litri di acqua con la carota, la costa di sedano, un pezzo di cipolla, i fondi duri degli asparagi e un po' di dado; falla sobbollire 30 minuti per ottenere un brodo profumato, poi filtralo.",
   "Taglia le punte degli asparagi (circa 4 cm) e sbollentale 2 minuti in acqua salata; passale in acqua fredda. Affetta il resto dei gambi a rondelle.",
   "In una padella scalda un filo di olio con mezza cipolla tritata, unisci meta' delle rondelle, sala e cuoci 5 minuti con un mestolo di brodo. Lascia intiepidire e frulla fino a una crema verde.",
   "In un tegame largo tosta il riso 3 minuti a secco con un pizzico di sale, poi bagna con il brodo caldo un mestolo alla volta, mescolando ogni tanto.",
   "A meta' cottura (circa 9 minuti) unisci le rondelle rimaste; 3 minuti prima del termine aggiungi la crema di asparagi tenendone da parte 2 cucchiai.",
   "Spegni, lascia riposare coperto 2 minuti e manteca con burro freddo a pezzetti e Parmigiano, mescolando con energia per renderlo all'onda.",
   "Servi con un cucchiaio di crema, le punte e una macinata di pepe."
  ],
  "nota": "Gli asparagi verdi iniziano ad arrivare a meta' marzo: scegli quelli sodi con le punte chiuse; se non li trovi freschi usa quelli surgelati (500 g). Alla bimba servi il risotto con la crema ma senza pepe. Adattamenti: dosi da 4 a 3 persone (riso 320 g diventa 210 g); cipolla al posto dello scalogno; Parmigiano al posto del Grana Padano; brodo fatto con i fondi degli asparagi per non buttare niente.",
  "varianti": "Economica: asparagi surgelati e solo Parmigiano senza burro. Per bambini: crema liscia e punte tagliate piccolissime.",
  "fonte": {
   "nome": "GialloZafferano - Risotto agli asparagi",
   "url": "https://ricette.giallozafferano.it/Risotto-agli-asparagi.html"
  },
  "mese": 3
 },
 "mar2r-pollo-birra-cipolle": {
  "nome": "Pollo alla birra e cipolle rosse con patate novelle e rucola",
  "emoji": "🍺",
  "tempo": 80,
  "costo": 1,
  "prot": [
   "bianca"
  ],
  "macro": {
   "p": "Pollo a pezzi",
   "c": "Patate novelle",
   "v": "Cipolle rosse e rucola"
  },
  "ingr": [
   [
    "Sovracosce e cosce di pollo a pezzi",
    850,
    "g",
    "c"
   ],
   [
    "Cipolle rosse",
    2,
    "pz",
    "v"
   ],
   [
    "Birra chiara",
    200,
    "ml",
    "d"
   ],
   [
    "Patate",
    500,
    "g",
    "v"
   ],
   [
    "Rosmarino",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Salvia",
    4,
    "foglia",
    "v"
   ],
   [
    "Farina",
    30,
    "g",
    "d"
   ],
   [
    "Rucola",
    80,
    "g",
    "v"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe",
  "passi": [
   "Elimina la pelle in eccesso e le eventuali piume dal pollo, asciugalo e infarinalo leggermente, scuotendo la farina in eccesso.",
   "Affetta le cipolle a mezzaluna sottili.",
   "In una casseruola larga scalda 3 cucchiai d'olio con rosmarino e salvia e rosola i pezzi di pollo 8-10 minuti, girandoli, finche' sono dorati su tutti i lati.",
   "Unisci le cipolle, sala, pepa e falle appassire 5 minuti mescolando.",
   "Versa la birra, alza la fiamma un minuto per far sfumare l'alcol, poi copri e cuoci a fuoco bassissimo.",
   "Dopo 20 minuti aggiungi le patate novelle lavate e tagliate a tocchi, spingendole nel fondo; riempi con acqua calda se si asciuga troppo.",
   "Prosegui la cottura coperta per altri 30-35 minuti, girando di tanto in tanto, finche' il pollo e' tenerissimo e le patate cotte.",
   "Togli il coperchio per gli ultimi 5 minuti per restringere il sugo.",
   "Servi con la rucola condita con olio, sale e limone."
  ],
  "nota": "L'alcol della birra evapora con la lunga cottura: va bene per la bimba. Adattamento rispetto alla fonte: dosi per 3 persone, patate novelle cotte direttamente nel fondo cosi' non serve un contorno a parte, aggiunta insalata di rucola.",
  "varianti": "Variante economica: solo sovracosce. Variante per la bimba: togli le cipolle e servi con il fondo frullato come salsa.",
  "fonte": {
   "nome": "GialloZafferano (blog annal) - Pollo alla birra e cipolle",
   "url": "https://blog.giallozafferano.it/annal/pollo-alla-birra-e-cipolle/"
  },
  "mese": 3
 },
 "mar2r-faraona-forno": {
  "nome": "Faraona al forno con patate novelle, pancetta e carciofi",
  "emoji": "🍗",
  "tempo": 100,
  "costo": 3,
  "prot": [
   "bianca",
   "salumi"
  ],
  "macro": {
   "p": "Faraona",
   "c": "Patate novelle",
   "v": "Carciofi"
  },
  "ingr": [
   [
    "Faraona a pezzi",
    1300,
    "g",
    "c"
   ],
   [
    "Patate",
    700,
    "g",
    "v"
   ],
   [
    "Pancetta a cubetti",
    80,
    "g",
    "c"
   ],
   [
    "Carciofi",
    3,
    "pz",
    "v"
   ],
   [
    "Vino bianco secco",
    250,
    "ml",
    "d"
   ],
   [
    "Rosmarino",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio",
  "passi": [
   "Taglia la faraona a pezzi, se non lo e' gia': 8 pezzi con ossa; asciugala bene.",
   "Mettila in una ciotola con 100 ml di vino bianco, 2 cucchiai d'olio, aglio, rosmarino, sale e pepe e lasciala marinare in frigo 30-40 minuti.",
   "Scalda il forno a 190 gradi ventilato. Pulisci i carciofi eliminando le foglie esterne dure e la punta, tagliali a spicchi e tienili in acqua e limone.",
   "Lava le patate novelle e tagliale a pezzi di 3 cm.",
   "Ungi una teglia ampia e distribuisci le patate, i carciofi sgocciolati e i cubetti di pancetta; condisci con sale, olio e rosmarino.",
   "Adagia i pezzi di faraona sopra le verdure, con la pelle verso l'alto, versa il liquido della marinata.",
   "Inforna per 30 minuti, poi bagna con meta' del vino rimasto e prosegui altri 30 minuti.",
   "Bagna con il vino che resta, abbassa a 180 gradi e cuoci 15-20 minuti, finche' la pelle e' dorata e la carne si stacca facilmente dall'osso.",
   "Lascia riposare 10 minuti coperta da un foglio prima di servire con il fondo di cottura."
  ],
  "nota": "Facile da preparare al mattino fino al punto 6. Per la bimba scegli i pezzi di petto o coscia e togli la pelle. Adattamento rispetto alla fonte: niente Marsala (marinata piu' breve con solo vino bianco), dosi per 3 persone, aggiunti carciofi di stagione.",
  "varianti": "Variante economica: cosce e sovracosce di pollo al posto della faraona. Variante: aggiungi buccia di limone e salvia alla marinata.",
  "fonte": {
   "nome": "GialloZafferano (blog renatabriano) - Faraona al forno con patate",
   "url": "https://blog.giallozafferano.it/renatabriano/faraona-al-forno-con-patate/"
  },
  "mese": 3
 },
 "mar2r-cozze-gratinate": {
  "nome": "Cozze gratinate al forno con insalata di finocchi e arance e pane",
  "emoji": "🦪",
  "tempo": 55,
  "costo": 2,
  "prot": [
   "mare"
  ],
  "macro": {
   "p": "Cozze",
   "c": "Pane e pangrattato",
   "v": "Finocchi e arance"
  },
  "ingr": [
   [
    "Cozze",
    1500,
    "g",
    "c"
   ],
   [
    "Pangrattato",
    120,
    "g",
    "d"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Finocchi",
    2,
    "pz",
    "v"
   ],
   [
    "Arance",
    2,
    "pz",
    "v"
   ],
   [
    "Pane",
    150,
    "g",
    "d"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio",
  "passi": [
   "Pulisci le cozze sotto acqua corrente: raschia i gusci con un coltellino ed elimina il bisso tirandolo con decisione; scarta quelle aperte o rotte.",
   "In una padella larga scalda 3 cucchiai d'olio con uno spicchio d'aglio, aggiungi le cozze e copri a fuoco vivace: dopo 4-5 minuti si aprono; togli quelle aperte man mano.",
   "Filtra l'acqua di cottura con un colino a maglie fitte e conservala.",
   "Stacca le cozze dal guscio, tieni solo una meta' per cozza con il mollusco attaccato.",
   "Mescola pangrattato, prezzemolo tritato, un trito di aglio, 4 cucchiai d'olio, un pizzico di pepe e tanta acqua di cottura quanto basta per ottenere un composto umido e cremoso; assaggia prima di salare.",
   "Disponi le cozze su una teglia con carta forno e coprile con il composto, premendolo bene.",
   "Inforna a 200 gradi ventilato per 12-15 minuti finche' la superficie e' dorata; gli ultimi 2 minuti puoi attivare il grill.",
   "Intanto prepara l'insalata: affetta sottilissimi i finocchi e taglia a vivo le arance, condisci con olio, sale e un po' di succo d'arancia.",
   "Servi le cozze calde con l'insalata e il pane, anche tostato."
  ],
  "nota": "Non preparare le cozze gratinate in anticipo e non riscaldarle, diventano gommose. Per la bimba ometti il pepe e togli le cozze troppo grosse. Adattamento: dosi per cena principale (500 g di cozze nella fonte sono un antipasto per 4), con insalata e pane aggiunti.",
  "varianti": "Variante: aggiungi una manciata di Parmigiano al pangrattato. Variante economica: aumenta l'insalata e riduci le cozze a 1 kg.",
  "fonte": {
   "nome": "GialloZafferano (blog cucinoperpassione) - Cozze gratinate al forno",
   "url": "https://blog.giallozafferano.it/cucinoperpassione/cozze-gratinate-al-forno/"
  },
  "mese": 3
 },
 "mar3-mezze-maniche-carciofi": {
  "nome": "Mezze maniche con salsiccia e carciofi",
  "emoji": "🍝",
  "tempo": 40,
  "costo": 2,
  "prot": [
   "suino",
   "formaggi"
  ],
  "macro": {
   "p": "salsiccia fresca e formaggio fresco spalmabile",
   "c": "pasta corta",
   "v": "carciofi"
  },
  "ingr": [
   [
    "Pasta corta",
    240,
    "g",
    "d"
   ],
   [
    "Salsiccia fresca",
    220,
    "g",
    "c"
   ],
   [
    "Carciofi",
    4,
    "pz",
    "v"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ],
   [
    "Formaggio fresco spalmabile",
    80,
    "g",
    "l"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Parmigiano",
    30,
    "g",
    "l"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio",
  "passi": [
   "Riempi una ciotola d'acqua fredda e spremici mezzo limone. Pulisci i carciofi togliendo le foglie esterne dure, tagliando le punte e sbucciando il gambo; dividili in spicchi sottili e mettili subito in acqua acidulata perche' non anneriscano (10 minuti).",
   "Scalda 3 cucchiai d'olio in una padella larga con uno spicchio d'aglio schiacciato. Scola i carciofi, uniscili e fai rosolare 2-3 minuti a fuoco vivace.",
   "Aggiungi un mestolino d'acqua calda e un pizzico di sale, copri e cuoci a fuoco basso circa 15 minuti, finche' i carciofi sono teneri ma interi. Togli l'aglio.",
   "Nel frattempo togli il budello alla salsiccia e sgranala con le mani. Rosolala a parte in un'altra padella antiaderente, senza grassi aggiunti, per 6-7 minuti fino a doratura.",
   "Metti a bollire abbondante acqua e portala a ebollizione; sala e butta la pasta, cuocendola 1 minuto in meno rispetto alla confezione. Conserva un paio di mestoli di acqua di cottura.",
   "Unisci la salsiccia ai carciofi e mescola. In una tazza sciogli il formaggio spalmabile con un mestolo di acqua di cottura fino a ottenere una crema liscia.",
   "Scola la pasta e versala nella padella con carciofi e salsiccia; aggiungi la crema di formaggio e salta il tutto a fuoco vivo per un minuto, allungando con acqua di cottura se serve.",
   "Spegni, aggiungi prezzemolo tritato, pepe e il parmigiano grattugiato; mescola e servi subito, ben cremosa."
  ],
  "nota": "Per la bimba togli il pepe e taglia i carciofi a pezzetti piccoli: con la crema di formaggio piacciono quasi sempre. Adattamenti: la fonte usa mezze maniche senza glutine per 4 persone; qui dosi per 3, pasta normale, parmigiano finale aggiunto. I carciofi si puliscono anche la sera prima tenendoli in acqua e limone in frigo.",
  "varianti": "Variante economica: sostituisci meta' dei carciofi con carciofi surgelati a spicchi (non serve ammollo). Variante bimbi: usa stracchino al posto del formaggio spalmabile.",
  "fonte": {
   "nome": "GialloZafferano (blog Zero Glutine) - Pasta cremosa con salsiccia e carciofi",
   "url": "https://blog.giallozafferano.it/zeroglutine/pasta-cremosa-con-salsiccia-e-carciofi/"
  },
  "mese": 3
 },
 "mar3r-pollo-senape": {
  "nome": "Petto di pollo alla senape con patate novelle e spinaci",
  "emoji": "🍗",
  "tempo": 35,
  "costo": 2,
  "prot": [
   "bianca"
  ],
  "macro": {
   "p": "petto di pollo",
   "c": "patate novelle",
   "v": "spinaci"
  },
  "ingr": [
   [
    "Petto di pollo",
    500,
    "g",
    "c"
   ],
   [
    "Panna fresca",
    150,
    "ml",
    "l"
   ],
   [
    "Senape dolce",
    1,
    "cucchiai",
    "d"
   ],
   [
    "Vino bianco",
    50,
    "ml",
    "d"
   ],
   [
    "Patate",
    600,
    "g",
    "v"
   ],
   [
    "Spinaci freschi",
    350,
    "g",
    "v"
   ],
   [
    "Farina",
    20,
    "g",
    "d"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, cipolla, aglio",
  "passi": [
   "Lava le patate novelle con la buccia, tagliale a spicchi e lessale in acqua salata 15 minuti circa, finche' sono quasi tenere. Scolale.",
   "Taglia il petto di pollo a bocconcini di 2-3 cm e infarinali leggermente, scuotendo l'eccesso: la farina aiuta a dorare e a legare la salsa.",
   "Trita fine un quarto di cipolla e falla appassire per 3 minuti in una padella larga con 2 cucchiai di olio.",
   "Alza la fiamma, unisci il pollo e rosolalo 5 minuti girandolo su tutti i lati, salando e pepando.",
   "Sfuma con il vino bianco e lascia evaporare 1 minuto. Abbassa la fiamma, sciogli la senape nella panna e versala sul pollo.",
   "Copri e cuoci 7-8 minuti, poi scopri e fai restringere la salsa 2 minuti finche' vela il cucchiaio.",
   "Intanto fai saltare le patate lesse in un'altra padella con un filo d'olio e uno spicchio d'aglio per 6-7 minuti, finche' hanno una crosticina.",
   "Nella stessa padella (o una terza) cuoci gli spinaci lavati e coperti 4-5 minuti, poi salali e scolali dall'acqua in eccesso.",
   "Servi il pollo con la sua salsa accanto a patate e spinaci."
  ],
  "nota": "Dalla fonte (petto di pollo alla senape, 4 persone) ho tolto la pancetta affumicata e ridotto la panna, per un sapore piu' delicato adatto alla bimba; la senape dolce e' meno piccante di quella di Digione. Ho aggiunto patate novelle e spinaci per completare il piatto. Si puo' preparare il pollo in anticipo e scaldarlo con un goccio di latte.",
  "varianti": "Economica: latte al posto della panna con un cucchiaino di farina in piu'. Per i bimbi: senape ridotta a mezzo cucchiaio.",
  "fonte": {
   "nome": "GialloZafferano (blog Il chicco di mais) - Petto di pollo alla senape",
   "url": "https://blog.giallozafferano.it/ilchiccodimais/ricetta-petto-di-pollo-alla-senape/"
  },
  "mese": 3
 },
 "mar3-tortino-bietole": {
  "nome": "Tortino di bietole, ricotta e uova con pane raffermo",
  "emoji": "🥬",
  "tempo": 50,
  "costo": 1,
  "prot": [
   "uova",
   "formaggi"
  ],
  "macro": {
   "p": "uova e ricotta",
   "c": "pane raffermo",
   "v": "bietole"
  },
  "ingr": [
   [
    "Bietole",
    700,
    "g",
    "v"
   ],
   [
    "Ricotta",
    250,
    "g",
    "l"
   ],
   [
    "Uova",
    3,
    "pz",
    "l"
   ],
   [
    "Pane",
    150,
    "g",
    "d"
   ],
   [
    "Parmigiano",
    40,
    "g",
    "l"
   ],
   [
    "Pangrattato",
    30,
    "g",
    "d"
   ],
   [
    "Insalata a foglie",
    150,
    "g",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio",
  "passi": [
   "Accendi il forno a 190 gradi ventilato. Lava molto bene le bietole, elimina le parti dure delle coste e tagliale a pezzi.",
   "Scalda un giro d'olio in una padella larga con uno spicchio d'aglio. Aggiungi le bietole con un pizzico di sale e un goccio d'acqua calda e cuocile 8-10 minuti, finche' sono tenere.",
   "Trasferiscile in una ciotola e lasciale intiepidire; se restano molto bagnate, strizzale con il dorso di un cucchiaio e poi tritale grossolanamente.",
   "Taglia il pane a cubetti piccoli e tienilo da parte.",
   "Aggiungi alle bietole le uova, la ricotta, il parmigiano, il pane a cubetti, sale e pepe; mescola bene fino a un composto omogeneo e ben compatto.",
   "Ungi una pirofila (circa 22 cm) con olio, spolverala con un po' di pangrattato e versa il composto, livellando con un cucchiaio.",
   "Cospargi la superficie con il resto del pangrattato e un filo d'olio. Inforna per 25-30 minuti, finche' si forma una crosticina dorata.",
   "Lascia riposare 5-10 minuti prima di tagliare a quadrotti; accompagna con insalata a foglie condita con olio e limone."
  ],
  "nota": "Piatto che si prepara in anticipo e si riscalda, ottimo per organizzarsi. Per la bimba taglia a bastoncini: si mangia anche con le mani. Adattamenti: la fonte e' per 2 persone con 1 uovo e 250 g di bietole; qui dosi per 3, con piu' uova per fare un vero piatto unico.",
  "varianti": "Variante economica: usa spinaci surgelati (400 g) al posto delle bietole. Variante bimbi: aggiungi dadini di prosciutto cotto o provola all'impasto.",
  "fonte": {
   "nome": "GialloZafferano (blog Pelle di Pollo) - Tortino di bietole e ricotta con pane raffermo",
   "url": "https://blog.giallozafferano.it/pelledipollo/ricetta-tortino-di-bietole-e-ricotta-con-pane-raffermo/"
  },
  "mese": 3
 },
 "mar3-merluzzo-finocchi": {
  "nome": "Merluzzo gratinato al forno con finocchi e patate novelle",
  "emoji": "🐟",
  "tempo": 45,
  "costo": 2,
  "prot": [
   "pesce"
  ],
  "macro": {
   "p": "merluzzo",
   "c": "patate novelle e pangrattato",
   "v": "finocchi"
  },
  "ingr": [
   [
    "Merluzzo surgelato",
    450,
    "g",
    "s"
   ],
   [
    "Finocchi",
    3,
    "pz",
    "v"
   ],
   [
    "Pangrattato",
    60,
    "g",
    "d"
   ],
   [
    "Parmigiano",
    40,
    "g",
    "l"
   ],
   [
    "Patate",
    400,
    "g",
    "v"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio, origano",
  "passi": [
   "Fai scongelare il merluzzo in frigorifero dalla sera prima (o per 1 ora in acqua fredda dentro il sacchetto). Accendi il forno statico a 190 gradi.",
   "Lava le patate novelle e tagliale a rondelle di mezzo centimetro con la buccia; lessale 5 minuti in acqua salata e scolale: cuoceranno poi insieme al pesce.",
   "Pulisci i finocchi togliendo la base, il gambo e le foglie esterne rovinate; tagliali a meta' e poi a fettine sottili. Conserva i ciuffi verdi.",
   "Asciuga il merluzzo con carta da cucina e tagliale a pezzi di circa 4 cm.",
   "In una ciotola mescola pangrattato, parmigiano, prezzemolo tritato, scorza grattugiata del limone, origano, pepe e un pizzico di sale.",
   "In un'altra ciotola condisci finocchi, patate e pesce con 3 cucchiai d'olio, quindi unisci il composto di pangrattato e mescola finche' tutto e' ben ricoperto.",
   "Oliera una pirofila grande, distribuisci il composto in uno strato non troppo alto e irrora con un filo d'olio.",
   "Inforna per 25-30 minuti, finche' la superficie e' dorata e i finocchi sono teneri; servi con spicchi di limone e i ciuffi di finocchio."
  ],
  "nota": "Piatto unico senza bisogno di altro contorno. Per la bimba controlla che nel pesce non restino lische. Adattamenti: la fonte non ha patate ne' limone (500 g di merluzzo per 4 persone); qui dosi per 3, con patate novelle pre-lessate e profumo di limone e origano in stile siciliano.",
  "varianti": "Variante economica: usa nasello o platessa surgelati. Variante bimbi: tieni i pezzi di pesce interi e impanali come fossero cotolette.",
  "fonte": {
   "nome": "GialloZafferano (blog La cucina di Loredana) - Finocchi e merluzzo al forno",
   "url": "https://blog.giallozafferano.it/lacucinadiloredana/ricetta-finocchi-e-merluzzo-al-forno/"
  },
  "mese": 3
 },
 "mar3-mozzarella-carrozza": {
  "nome": "Mozzarella in carrozza al forno con insalata di arance e finocchi",
  "emoji": "🧀",
  "tempo": 30,
  "costo": 2,
  "prot": [
   "formaggi",
   "uova"
  ],
  "macro": {
   "p": "mozzarella e uova",
   "c": "pancarre'",
   "v": "arance, finocchi e insalata"
  },
  "ingr": [
   [
    "Mozzarella",
    300,
    "g",
    "l"
   ],
   [
    "Pancarre'",
    12,
    "pz",
    "d"
   ],
   [
    "Uova",
    3,
    "pz",
    "l"
   ],
   [
    "Farina",
    50,
    "g",
    "d"
   ],
   [
    "Pangrattato",
    80,
    "g",
    "d"
   ],
   [
    "Finocchi",
    1,
    "pz",
    "v"
   ],
   [
    "Arance",
    2,
    "pz",
    "v"
   ],
   [
    "Insalata a foglie",
    100,
    "g",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe",
  "passi": [
   "Taglia la mozzarella a fette di circa mezzo centimetro e lasciala scolare su carta da cucina, tamponandola bene: meno latte rilascia, meno la carrozza si apre. Accendi il forno a 200 gradi.",
   "Prepara tre piatti fondi: farina, uova sbattute con un pizzico di sale, pangrattato (puoi mescolarlo con un cucchiaio di olio).",
   "Ritaglia dal pancarre' 12 fette senza crosta; su 6 fette metti la mozzarella lasciando 5 mm liberi dai bordi, chiudi con le altre 6 e premi bene i bordi.",
   "Taglia ogni sandwich in due triangoli. Passa nella farina, poi nell'uovo e infine nel pangrattato; ripeti uovo e pangrattato una seconda volta per una panatura che tiene bene.",
   "Disponi i triangoli su teglia con carta forno, irrorali con un filo d'olio e cuoci 12-15 minuti, girandoli a meta', finche' sono dorati.",
   "Mentre cuociono prepara l'insalata: sbuccia le arance al vivo e tagliale a spicchi, affetta finemente il finocchio e mescola con l'insalata a foglie.",
   "Condisci con olio, sale, pepe e il succo che e' rimasto dalle arance.",
   "Servi le carrozze appena sfornate, filanti, con l'insalata fresca a fianco."
  ],
  "nota": "Piatto da bambini per eccellenza; l'insalata di arance e finocchi porta la vitamina C di stagione. Adattamenti: la fonte frigge in olio a 160-170 gradi (12 pezzi); qui la cottura e' al forno per rapidita' e leggerezza, con piu' pangrattato. Per i tempi stretti puoi preparare le carrozze fino al passaggio nel pangrattato anche al mattino e tenerle in frigo.",
  "varianti": "Variante economica: mozzarella da pizza (piu' asciutta e meno cara). Variante napoletana: una fetta di prosciutto cotto dentro ogni carrozza.",
  "fonte": {
   "nome": "GialloZafferano (blog Millegrammi) - Mozzarella in carrozza",
   "url": "https://blog.giallozafferano.it/millegrammi/ricetta-mozzarella-in-carrozza/"
  },
  "mese": 3
 },
 "mar3-paccheri-calamari-agretti": {
  "nome": "Paccheri con calamari e agretti",
  "emoji": "🦑",
  "tempo": 40,
  "costo": 2,
  "prot": [
   "mare"
  ],
  "macro": {
   "p": "calamari",
   "c": "paccheri",
   "v": "agretti e pomodoro"
  },
  "ingr": [
   [
    "Paccheri",
    240,
    "g",
    "d"
   ],
   [
    "Calamari",
    450,
    "g",
    "c"
   ],
   [
    "Agretti",
    400,
    "g",
    "v"
   ],
   [
    "Passata di pomodoro",
    200,
    "g",
    "d"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio",
  "passi": [
   "Pulisci gli agretti tagliando le radici rosse e la parte bianca finale; lavali in piu' acque e strizzali. Se i calamari sono surgelati, scongelali del tutto, sciacquali e asciugali; tagliali ad anelli e i tentacoli a pezzi.",
   "Porta a bollore una pentola capiente con acqua salata: servira' sia per gli agretti sia per la pasta.",
   "Lessa gli agretti 3-4 minuti e scolali con la schiumarola (tieni l'acqua!); passali sotto acqua fredda per mantenere il colore e tritali grossolanamente.",
   "In una padella larga scalda 3 cucchiai d'olio con uno spicchio d'aglio sbucciato privato dell'anima. Aggiungi i calamari e rosolali a fuoco alto 2 minuti.",
   "Versa la passata, aggiusta di sale, abbassa e cuoci 15 minuti a fuoco dolce, finche' i calamari sono teneri e il sugo si e' ristretto (non fermare la cottura a meta', altrimenti diventano gommosi).",
   "Cuoci i paccheri nell'acqua degli agretti per il tempo della confezione meno 2 minuti; conserva un mestolo di acqua di cottura.",
   "Aggiungi gli agretti al sugo, scola i paccheri direttamente in padella e salta 1-2 minuti, allungando con l'acqua di cottura.",
   "Togli l'aglio, spolvera con prezzemolo tritato, scorza di limone e un filo d'olio a crudo; servi subito."
  ],
  "nota": "Gli agretti danno una nota leggermente acidula e sono tipici del Sud e del Centro in primavera; se non li trovi usa spinaci freschi o bietole. Per la bimba tieni i calamari tagliati piccoli e senza peperoncino. Adattamenti: la fonte e' pasta al sugo di calamari (600 g di calamari, 320 g di pasta per 4); qui dosi per 3 e aggiunta di agretti e limone.",
  "varianti": "Variante economica: calamari surgelati e passata normale. Variante bimbi: pasta corta (mezze maniche) e agretti frullati nel sugo.",
  "fonte": {
   "nome": "GialloZafferano (blog Allacciate il grembiule) - Pasta al sugo di calamari (agretti aggiunti)",
   "url": "https://blog.giallozafferano.it/allacciateilgrembiule/ricetta-pasta-al-sugo-di-calamari/"
  },
  "mese": 3
 },
 "mar3-crespelle-porri": {
  "nome": "Crespelle al forno con ricotta, prosciutto cotto e porri",
  "emoji": "🥞",
  "tempo": 70,
  "costo": 2,
  "prot": [
   "formaggi",
   "salumi"
  ],
  "macro": {
   "p": "ricotta, mozzarella e prosciutto cotto",
   "c": "crespelle di farina",
   "v": "porri"
  },
  "ingr": [
   [
    "Uova",
    3,
    "pz",
    "l"
   ],
   [
    "Latte",
    650,
    "ml",
    "l"
   ],
   [
    "Farina",
    190,
    "g",
    "d"
   ],
   [
    "Burro",
    60,
    "g",
    "l"
   ],
   [
    "Ricotta",
    250,
    "g",
    "l"
   ],
   [
    "Prosciutto cotto",
    150,
    "g",
    "c"
   ],
   [
    "Mozzarella",
    250,
    "g",
    "l"
   ],
   [
    "Porri",
    2,
    "pz",
    "v"
   ],
   [
    "Parmigiano",
    40,
    "g",
    "l"
   ],
   [
    "Insalata a foglie",
    150,
    "g",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, noce moscata",
  "passi": [
   "Prepara la pastella: sbatti 2 uova con un pizzico di sale, aggiungi 100 g di farina setacciata e versa a filo 250 ml di latte mescolando per evitare grumi. Copri e lascia riposare 15 minuti in frigorifero.",
   "Pulisci i porri, tieni la parte bianca e verde chiaro, tagliali a rondelle fini e falli appassire 10 minuti in padella con un filo d'olio e un goccio d'acqua, finche' sono morbidi. Sala leggermente e lasciali intiepidire.",
   "Scalda una padella antiaderente da 24 cm, ungila con una noce di burro e versa un mestolo scarso di pastella, ruotando per stenderla sottile. Cuoci 1 minuto per lato; ottieni circa 8 crespelle.",
   "Prepara la besciamella: sciogli 40 g di burro, aggiungi 60 g di farina e mescola 1 minuto, poi versa a filo 400 ml di latte caldo; cuoci mescolando 6-8 minuti, sala e profuma con noce moscata.",
   "Mescola la ricotta con i porri, un pizzico di pepe e meta' del parmigiano. Taglia a dadini la mozzarella (dopo averla fatta scolare) e il prosciutto cotto.",
   "Farcisci ogni crespella con un cucchiaio di ricotta ai porri, un po' di prosciutto e mozzarella, quindi chiudila a portafoglio.",
   "Accendi il forno a 180 gradi. Stendi un velo di besciamella nella pirofila imburrata, disponi le crespelle in fila, copri con la besciamella restante e il parmigiano rimasto.",
   "Cuoci 15 minuti ventilato a 180 gradi e poi 5 minuti in modalita' grill per gratinare. Lascia riposare 5 minuti e servi con insalata a foglie."
  ],
  "nota": "Puoi preparare le crespelle il giorno prima e conservarle in frigo con carta forno tra una e l'altra; il sabato basta farcirle e infornarle. Adattamenti: la fonte non ha porri (6 crespelle con ricotta, prosciutto e 3 mozzarelle); qui porri di stagione per piu' verdura e dosi per 3 con besciamella fatta in casa.",
  "varianti": "Variante economica: ometti la besciamella e copri con passata di pomodoro e parmigiano. Variante bimbi: sostituisci i porri con piselli surgelati.",
  "fonte": {
   "nome": "GialloZafferano (blog Ricettiamo con Mary) - Crespelle con ricotta e prosciutto cotto (porri aggiunti)",
   "url": "https://blog.giallozafferano.it/ricettiamoconmary/crespelle-con-ricotta-e-prosciutto-cotto/"
  },
  "mese": 3
 },
 "mar3-genovese-napoletana": {
  "nome": "Genovese napoletana di manzo con ziti e piselli",
  "emoji": "🧅",
  "tempo": 180,
  "costo": 2,
  "prot": [
   "rossa"
  ],
  "macro": {
   "p": "manzo (muscolo o spalla)",
   "c": "ziti",
   "v": "cipolle e piselli"
  },
  "ingr": [
   [
    "Manzo per brasato (muscolo o spalla)",
    600,
    "g",
    "c"
   ],
   [
    "Cipolle dorate",
    1200,
    "g",
    "v"
   ],
   [
    "Carote",
    1,
    "pz",
    "v"
   ],
   [
    "Sedano",
    1,
    "costa",
    "v"
   ],
   [
    "Ziti",
    240,
    "g",
    "d"
   ],
   [
    "Piselli surgelati",
    250,
    "g",
    "s"
   ],
   [
    "Pecorino",
    50,
    "g",
    "l"
   ],
   [
    "Vino bianco",
    250,
    "ml",
    "d"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe",
  "passi": [
   "Pela le cipolle e affettale sottili (circa 3-4 mm); ci vorra' un po' di tempo, quindi usa una mandolina o fai asciugare le lacrime con un bicchiere d'acqua accanto al tagliere. Tritra carota e sedano.",
   "In una pentola larga e bassa dal fondo pesante scalda 6 cucchiai d'olio; aggiungi cipolle, carota e sedano con un pizzico di sale e fai appassire 5 minuti mescolando.",
   "Aggiungi la carne in un unico pezzo, rosolala 5 minuti a fuoco vivace, poi copri con coperchio e cuoci a fuoco medio-basso 1 ora: le cipolle devono sciogliersi nel loro liquido, senza aggiungere acqua.",
   "Quando le cipolle sono trasparenti e il liquido si e' asciugato, versa meta' del vino e cuoci a fuoco bassissimo con coperchio socchiuso 40 minuti, mescolando ogni tanto e raschiando il fondo.",
   "Aggiungi il resto del vino, pepe e sale e prosegui per altri 40 minuti: il sugo deve diventare scuro, cremoso e quasi bruno. Se si asciuga troppo aggiungi un mestolo d'acqua calda.",
   "Togli la carne, tagliala a fette spesse e tienila al caldo coperta con il suo sugo. Cuoci intanto i piselli surgelati 5 minuti in acqua salata o nella pentola, poi condiscili con olio.",
   "Spezza gli ziti a mano in 3-4 pezzi, cuocili al dente, scolali e mantecali con la meta' del sugo di cipolle, un mestolo d'acqua di cottura e il pecorino.",
   "Servi prima gli ziti, poi la carne con il sugo restante e i piselli come contorno."
  ],
  "nota": "Il piatto e' molto morbido e saporito: per la bimba frulla leggermente il sugo e taglia la carne a dadini. Adattamenti: la fonte usa 2 kg di cipolle rosse, 1 kg di vitello, strutto e 600 g di ziti per 6 persone; qui dosi per 3 con manzo, solo olio e piselli di stagione a contorno. Ricetta ottima da preparare in anticipo e riscaldare.",
  "varianti": "Variante economica: usa 500 g di manzo e aumenta le cipolle. Variante bimbi: sostituisci gli ziti con rigatoni e ometti il pepe.",
  "fonte": {
   "nome": "GialloZafferano (blog Le ricette di Marci) - Genovese napoletana originale",
   "url": "https://blog.giallozafferano.it/lericettedimarci13/ricetta-genovese-napoletana-originale-spiegata-passo-dopo-passo/"
  },
  "mese": 3
 },
 "mar3-minestra-bietole-cannellini": {
  "nome": "Minestra di bietole e fagioli cannellini con crostoni",
  "emoji": "🍲",
  "tempo": 50,
  "costo": 1,
  "prot": [
   "legumi",
   "formaggi"
  ],
  "macro": {
   "p": "fagioli cannellini e pecorino",
   "c": "pane tostato",
   "v": "bietole, carote, cipolla"
  },
  "ingr": [
   [
    "Bietole",
    700,
    "g",
    "v"
   ],
   [
    "Fagioli cannellini precotti",
    480,
    "g",
    "d"
   ],
   [
    "Carote",
    2,
    "pz",
    "v"
   ],
   [
    "Cipolle dorate",
    1,
    "pz",
    "v"
   ],
   [
    "Pane",
    180,
    "g",
    "d"
   ],
   [
    "Pecorino",
    40,
    "g",
    "l"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio, dado vegetale",
  "passi": [
   "Pulisci le bietole lavandole in piu' acque e separa le coste dalle foglie; taglia le coste a tocchetti e le foglie a larghe strisce.",
   "Sbollenta le bietole in acqua bollente salata 3-4 minuti, scolale e tienile da parte.",
   "Trita grossolanamente cipolla e carote e falle rosolare in 4 cucchiai d'olio in un tegame capiente, 5 minuti, mescolando.",
   "Scola e sciacqua i cannellini e aggiungili al soffritto insieme alle bietole sgocciolate.",
   "Versa 700 ml di acqua calda con mezzo dado, aggiusta di sale e pepe, copri e cuoci a fiamma bassa 30 minuti.",
   "Schiaccia con il dorso del mestolo una parte dei fagioli nel tegame per rendere la minestra piu' cremosa.",
   "Fai tostare il pane a fette in forno o in padella, strofinalo con uno spicchio d'aglio e spezzettalo in crostoni.",
   "Servi la minestra nei piatti con un filo d'olio a crudo, qualche goccia di limone, pecorino grattugiato e i crostoni."
  ],
  "nota": "Per la bimba frulla leggermente meta' della minestra e servi i crostoni a parte. Adattamenti: la fonte usa 1 kg di bietole e 300 g di fagioli secchi per 4 persone; qui dosi per 3 con fagioli gia' cotti (niente ammollo), brodo, pecorino e crostoni per completare il pasto. Si scalda bene il giorno dopo.",
  "varianti": "Variante economica: fagioli secchi cotti nella pentola a pressione (circa 50 minuti dopo un ammollo notturno). Variante bimbi: aggiungi pastina nel brodo.",
  "fonte": {
   "nome": "GialloZafferano (blog Le ricette di Matilde) - Minestra di bietole e cannellini",
   "url": "https://blog.giallozafferano.it/lericettedimatilde/2017/10/minestra-di-bietole-e-cannellini.html"
  },
  "mese": 3
 },
 "mar4-pasta-carciofi-scamorza": {
  "nome": "Pasta gratinata ai carciofi, scamorza e ricotta",
  "emoji": "🍝",
  "tempo": 45,
  "costo": 2,
  "prot": [
   "formaggi"
  ],
  "macro": {
   "p": "scamorza, ricotta e parmigiano",
   "c": "pasta corta",
   "v": "carciofi"
  },
  "ingr": [
   [
    "Pasta corta",
    240,
    "g",
    "d"
   ],
   [
    "Carciofi surgelati (cuori)",
    250,
    "g",
    "s"
   ],
   [
    "Scamorza",
    150,
    "g",
    "l"
   ],
   [
    "Ricotta",
    150,
    "g",
    "l"
   ],
   [
    "Parmigiano",
    40,
    "g",
    "l"
   ],
   [
    "Vino bianco secco",
    80,
    "ml",
    "d"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio",
  "passi": [
   "Accendi il forno ventilato a 180 gradi e imburra una teglia da 20x25 cm. Metti a bollire l'acqua per la pasta in una pentola capiente.",
   "Prendi i cuori di carciofo surgelati direttamente dal freezer e tagliali a fettine sottili: da congelati si affettano meglio se li lasci 5 minuti a temperatura ambiente.",
   "In una padella larga scalda 2 cucchiai di olio con uno spicchio d'aglio schiacciato. Aggiungi i carciofi e falli insaporire 3 minuti a fiamma vivace.",
   "Sfuma con il vino bianco, aggiungi un pizzico di sale e un rametto di prezzemolo intero, copri e cuoci a fiamma media per 12 minuti, finche' i carciofi sono morbidi. Togli aglio e prezzemolo.",
   "Intanto cuoci la pasta in acqua salata scolandola 3 minuti prima del tempo indicato, perche' finira' in forno. Tieni da parte una tazza di acqua di cottura.",
   "Stempera la ricotta con 3-4 cucchiai di acqua di cottura fino a ottenere una crema liscia (sostituisce la besciamella). Taglia la scamorza a dadini o fette sottili.",
   "Condisci la pasta con i carciofi, la crema di ricotta e meta' del parmigiano, mescolando con delicatezza.",
   "Versa meta' della pasta nella teglia, distribuisci la scamorza, copri con la pasta rimasta e spolvera con il parmigiano restante.",
   "Inforna per 15-18 minuti, finche' in superficie si forma una crosticina dorata. Lascia intiepidire 5 minuti prima di servire."
  ],
  "nota": "Piatto che piace alla bimba perche' filante; se non ama i carciofi frullane meta' nella crema di ricotta. Adattamenti rispetto alla fonte: besciamella sostituita da ricotta e acqua di pasta per stare nei 45 minuti, dosi ridotte da 4 a 3 persone, carciofi surgelati senza scongelamento. Puoi preparare la teglia al mattino e infornarla la sera.",
  "varianti": "Economica: provola dolce o mozzarella ben scolata al posto della scamorza. Per la bimba: aggiungi 80 g di prosciutto cotto a dadini.",
  "fonte": {
   "nome": "GialloZafferano (blog Ricette di Tina) - Pasta carciofi e scamorza al forno",
   "url": "https://blog.giallozafferano.it/ricetteditina/pasta-carciofi-e-scamorza-al-forno/"
  },
  "mese": 3
 },
 "mar4-straccetti-rucola-grana": {
  "nome": "Straccetti di manzo con rucola e grana e patate novelle",
  "emoji": "🥩",
  "tempo": 35,
  "costo": 2,
  "prot": [
   "rossa"
  ],
  "macro": {
   "p": "fettine di manzo e grana",
   "c": "patate novelle",
   "v": "rucola"
  },
  "ingr": [
   [
    "Fettine di manzo (girello o fesa)",
    450,
    "g",
    "c"
   ],
   [
    "Rucola",
    60,
    "g",
    "v"
   ],
   [
    "Parmigiano",
    50,
    "g",
    "l"
   ],
   [
    "Vino bianco secco",
    50,
    "ml",
    "d"
   ],
   [
    "Farina",
    20,
    "g",
    "d"
   ],
   [
    "Patate",
    600,
    "g",
    "v"
   ],
   [
    "Rosmarino",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio",
  "passi": [
   "Lava le patate novelle senza sbucciarle (la buccia e' sottile), tagliale a spicchi di 2 cm e mettile in una teglia con 2 cucchiai di olio, sale, rosmarino e uno spicchio d'aglio in camicia.",
   "Inforna a 220 gradi ventilato per 25-30 minuti, mescolando a meta' cottura, finche' sono dorate fuori e tenere dentro.",
   "Intanto pulisci le fettine dai nervetti e tagliale a strisce larghe un dito, lunghe circa 6 cm.",
   "Metti la farina in un sacchetto, aggiungi la carne e agita; poi scuoti le strisce in un colino per eliminare la farina in eccesso.",
   "Lava e asciuga bene la rucola; con un pelapatate ricava scaglie di parmigiano.",
   "Scalda 2 cucchiai di olio in una padella larga antiaderente a fiamma alta. Rosola la carne in due infornate per 2 minuti ciascuna, cosi' non rilascia acqua e non bolle.",
   "Rimetti tutta la carne in padella, sala, sfuma con il vino e lascia evaporare 1 minuto: la farina creera' una cremina leggera.",
   "Spegni il fuoco, aggiungi pepe e porta in tavola con la rucola e le scaglie di parmigiano sopra, da mescolare al momento per non farla appassire.",
   "Servi con le patate novelle appena sfornate."
  ],
  "nota": "Per la bimba servi la carne tagliata piu' corta e la rucola a parte o sostituita da insalata morbida. Adattamenti: grana sostituito da parmigiano, vitello da fettine di manzo economiche, dosi da 2 a 3 persone con aggiunta di patate novelle al forno come contorno. Non cuocere troppo la carne, altrimenti indurisce.",
  "varianti": "Economica: fettine di tacchino al posto del manzo. Per bambini: omettere la rucola e servire con scaglie di parmigiano e un filo di limone.",
  "fonte": {
   "nome": "GialloZafferano (blog Studenti ai fornelli) - Straccetti rucola e grana",
   "url": "https://blog.giallozafferano.it/studentiaifornelli/ricetta-straccetti-rucola-e-grana/"
  },
  "mese": 3
 },
 "mar4-polpette-lenticchie": {
  "nome": "Polpette di lenticchie al forno con insalata di finocchi e arance",
  "emoji": "🟤",
  "tempo": 45,
  "costo": 1,
  "prot": [
   "legumi"
  ],
  "macro": {
   "p": "lenticchie",
   "c": "pangrattato e pane",
   "v": "finocchi e arance"
  },
  "ingr": [
   [
    "Lenticchie lessate in scatola",
    400,
    "g",
    "d"
   ],
   [
    "Concentrato di pomodoro",
    2,
    "cucchiai",
    "d"
   ],
   [
    "Pangrattato",
    100,
    "g",
    "d"
   ],
   [
    "Pane",
    150,
    "g",
    "d"
   ],
   [
    "Finocchi",
    2,
    "pz",
    "v"
   ],
   [
    "Arance",
    2,
    "pz",
    "v"
   ],
   [
    "Limone",
    1,
    "pz",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio, origano",
  "passi": [
   "Scola le lenticchie e sciacquale sotto acqua fredda finche' l'acqua e' limpida; asciugale bene con un canovaccio.",
   "Frullale con il concentrato di pomodoro e 2 cucchiai di olio fino a una crema densa e un po' granulosa.",
   "Versa la crema in una ciotola, aggiungi uno spicchio d'aglio tritato finissimo, sale, pepe e origano.",
   "Incorpora 60 g di pangrattato un po' alla volta fino a ottenere un impasto compatto che non si attacca alle mani; se e' molle aggiungine un poco.",
   "Forma 15-18 polpettine grandi come una noce e passale nel pangrattato rimasto. Mettile su una teglia con carta forno e lasciale in frigorifero 15 minuti: restano piu' compatte.",
   "Nel frattempo accendi il forno a 200 gradi. Condisci le polpette con un filo d'olio e infornale per 20 minuti, girandole a meta' cottura.",
   "Prepara l'insalata: affetta i finocchi sottilissimi, sbuccia le arance a vivo e taglia le fette a spicchietti. Condisci con succo di limone, olio e sale.",
   "Scalda il pane 5 minuti nel forno accanto alle polpette per servirlo croccante.",
   "Porta in tavola le polpette ben calde con l'insalata fresca."
  ],
  "nota": "Piatto economico e adatto ai bambini: le polpette si possono congelare gia' cotte e scaldare in forno. Adattamenti rispetto alla fonte: dosi da 2 a 3 persone, riposo ridotto da 30 a 15 minuti per rientrare nei 45 minuti, aggiunti insalata di finocchi e arance e pane per completare il pasto.",
  "varianti": "Servile anche al sugo con passata di pomodoro. Per bambini: insalata di sole arance e carote grattugiate.",
  "fonte": {
   "nome": "GialloZafferano (blog Lydia in cucina) - Polpette lenticchie al forno",
   "url": "https://blog.giallozafferano.it/lydiaincucina/ricetta-polpette-lenticchie-al-forno/"
  },
  "mese": 3
 },
 "mar4-merluzzo-agretti": {
  "nome": "Merluzzo al limone con agretti e patate novelle",
  "emoji": "🐟",
  "tempo": 40,
  "costo": 2,
  "prot": [
   "pesce"
  ],
  "macro": {
   "p": "filetti di merluzzo",
   "c": "patate novelle",
   "v": "agretti, carote e sedano"
  },
  "ingr": [
   [
    "Filetti di merluzzo surgelati",
    450,
    "g",
    "s"
   ],
   [
    "Carote",
    100,
    "g",
    "v"
   ],
   [
    "Sedano",
    1,
    "costa",
    "v"
   ],
   [
    "Limone",
    2,
    "pz",
    "v"
   ],
   [
    "Farina",
    10,
    "g",
    "d"
   ],
   [
    "Agretti",
    400,
    "g",
    "v"
   ],
   [
    "Patate",
    500,
    "g",
    "v"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio, cipolla",
  "passi": [
   "Pela le patate novelle, tagliale a tocchetti e mettile a lessare in acqua salata per 15 minuti, poi scolale.",
   "Pulisci gli agretti tagliando le radichette rossastre e lavali in piu' acque; lessali 5 minuti in acqua salata e scolali, strizzandoli bene.",
   "Taglia carota, sedano e un quarto di cipolla a cubetti piccolissimi e tritane il prezzemolo.",
   "In una padella larga fai appassire le verdure con 2 cucchiai di olio a fiamma bassa per 8 minuti, con un po' di prezzemolo.",
   "Appoggia i filetti ancora surgelati sulle verdure, sala e pepa leggermente; cuoci a fiamma dolce 3 minuti per lato.",
   "Aggiungi un goccio d'acqua, copri e cuoci altri 4 minuti.",
   "Mescola in un bicchiere il succo di 1 limone con 40 ml di acqua e la farina; versa nella padella, alza un poco la fiamma e cuoci 3 minuti girando il pesce con delicatezza: si forma una salsina cremosa.",
   "In un'altra padella salta gli agretti con un cucchiaio di olio e uno spicchio d'aglio per 3 minuti, poi unisci le patate e falle dorare 3 minuti.",
   "Finisci il pesce con la scorza grattugiata del secondo limone e prezzemolo fresco, e servi con il contorno."
  ],
  "nota": "Il pesce surgelato va cotto senza scongelare per non perdere acqua; controlla comunque che non resti nessuna lisca. Adattamenti: amido di mais sostituito da farina, dosi da 2-4 a 3 persone, aggiunti agretti e patate novelle come contorno di stagione. Se gli agretti non si trovano usa spinaci freschi.",
  "varianti": "Economica: nasello o platessa surgelati. Per bambini: pesce servito senza verdure tritate, con patate schiacciate e limone a parte.",
  "fonte": {
   "nome": "GialloZafferano (blog Piovono ricette) - Filetti di merluzzo al limone",
   "url": "https://blog.giallozafferano.it/piovonoricette/ricetta-filetti-di-merluzzo-al-limone/"
  },
  "mese": 3
 },
 "mar4r-uova-ripiene-rucola": {
  "nome": "Uova sode ripiene di tonno, piselli e cous cous con insalata di rucola e ravanelli",
  "emoji": "🥚",
  "tempo": 30,
  "costo": 1,
  "prot": [
   "uova",
   "pesce"
  ],
  "macro": {
   "p": "uova e tonno",
   "c": "cous cous e pane",
   "v": "piselli, rucola, ravanelli"
  },
  "ingr": [
   [
    "Uova",
    8,
    "pz",
    "l"
   ],
   [
    "Tonno sott'olio",
    80,
    "g",
    "d"
   ],
   [
    "Cous cous",
    40,
    "g",
    "d"
   ],
   [
    "Piselli surgelati",
    80,
    "g",
    "s"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Rucola",
    100,
    "g",
    "v"
   ],
   [
    "Ravanelli",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Pane",
    120,
    "g",
    "d"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio",
  "passi": [
   "Metti le uova in un pentolino con acqua fredda, portale a bollore e cuocile 9 minuti per avere tuorli sodi ma non secchi (la fonte ne usa 7 per tuorli morbidi, ma per il ripieno servono compatti).",
   "Scolale e passale sotto acqua fredda con qualche cubetto di ghiaccio per 3-4 minuti, cosi' si sgusciano senza strapparsi.",
   "Metti il cous cous in una ciotola con un pizzico di sale e un cucchiaio di olio, versa 40 ml di acqua bollente, copri e lascia gonfiare 5 minuti, poi sgrana con la forchetta.",
   "Cuoci i piselli surgelati in padella con un filo d'olio e uno spicchio d'aglio per 6-7 minuti, salali e schiacciali grossolanamente con la forchetta; togli l'aglio.",
   "Sgusciale le uova, tagliale a meta' per il lungo e raccogli i tuorli in una ciotola.",
   "Schiaccia i tuorli con il tonno ben sgocciolato, aggiungi cous cous, piselli, prezzemolo tritato, pepe e un cucchiaio di olio; mescola fino a un composto compatto e assaggia per il sale.",
   "Riempi gli albumi con un cucchiaino, formando un piccolo cucchiaio colmo su ciascuno.",
   "Condisci rucola e ravanelli affettati con olio e sale e adagiali nei piatti con le uova.",
   "Servi con fette di pane tostato; le uova si possono preparare in anticipo e tenere in frigo fino a mezz'ora prima di servire."
  ],
  "nota": "Dalla ricetta GialloZafferano 'Uova ripiene di primavera' ho tolto peperoni e zucchine (fuori stagione a marzo) e le ho sostituite con i piselli surgelati; ho aumentato le uova a 8 per 3 persone e aggiunto insalata e pane come piatto completo. Per la bimba si possono fare uova ripiene solo con tuorlo, piselli e un po' di ricotta.",
  "varianti": "Senza tonno: ripieno con ricotta, prezzemolo e un poco di Parmigiano. Economica: solo 50 g di tonno e piu' piselli.",
  "fonte": {
   "nome": "GialloZafferano - Uova ripiene di primavera",
   "url": "https://ricette.giallozafferano.it/Uova-ripiene.html"
  },
  "mese": 3
 },
 "mar4r-insalata-polpo-patate": {
  "nome": "Insalata tiepida di polpo e patate novelle con rucola",
  "emoji": "🐙",
  "tempo": 130,
  "costo": 3,
  "prot": [
   "mare"
  ],
  "macro": {
   "p": "polpo",
   "c": "patate novelle",
   "v": "rucola, sedano, limone"
  },
  "ingr": [
   [
    "Polpo pulito",
    800,
    "g",
    "c"
   ],
   [
    "Patate",
    600,
    "g",
    "v"
   ],
   [
    "Limone",
    2,
    "pz",
    "v"
   ],
   [
    "Prezzemolo",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Sedano",
    1,
    "costa",
    "v"
   ],
   [
    "Rucola",
    100,
    "g",
    "v"
   ],
   [
    "Alloro",
    3,
    "foglia",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio, dado vegetale",
  "passi": [
   "Se il polpo e' surgelato, scongelalo in frigo la sera prima. Sciacqualo bene sotto l'acqua corrente e controlla che sia ben pulito.",
   "In una pentola capiente porta a bollore circa 2 litri d'acqua con un quarto di dado vegetale (senza sale), la costa di sedano e 3 foglie di alloro.",
   "Immergi il polpo tenendolo per la testa e ripetilo 3 volte, tirandolo fuori ogni volta per 3-4 secondi: i tentacoli si arricciano. Poi immergilo del tutto.",
   "Abbassa la fiamma, copri e cuoci a sobbollire dolcemente per 40-45 minuti (circa 25 minuti ogni 500 g circa). E' pronto quando una forchetta penetra senza resistenza nella parte piu' spessa.",
   "Spegni, lascia raffreddare nel suo brodo, coperto, per almeno 1 ora: cosi' resta tenero e morbido.",
   "Nel frattempo lava le patate novelle con tutta la buccia, mettile in acqua fredda salata e cuocile 20-25 minuti dal bollore, finche' sono tenere. Scolale e lasciale intiepidire, poi tagliale a tocchetti.",
   "Scola il polpo e taglialo a rondelle e tocchetti, lasciando interi i tentacoli piu' piccoli; non togliere la pellicina rosata, e' parte del gusto.",
   "Prepara il condimento emulsionando il succo di 2 limoni, 4 cucchiai di olio, sale, pepe e prezzemolo tritato.",
   "Unisci polpo e patate ancora tiepidi con il condimento, mescola con delicatezza e servi sopra un letto di rucola condita con un filo d'olio."
  ],
  "nota": "Ho ridotto le dosi a 800 g di polpo per 3 persone (il polpo perde molto peso in cottura). Il polpo surgelato e' gia' pulito e piu' tenero. Si puo' cuocere anche il giorno prima e condire solo prima di servire. Per la bimba tagliarlo in pezzetti molto piccoli. Il tempo totale include il riposo del polpo nel brodo.",
  "varianti": "Con olive taggiasche e capperi per chi li ama; economica: meta' polpo e meta' patate in piu'.",
  "fonte": {
   "nome": "GialloZafferano (blog La cucina di Fefe) - Insalata di polpo e patate ricetta base",
   "url": "https://blog.giallozafferano.it/lacucinadifefe/insalata-di-polpo-e-patate-ricetta-base/"
  },
  "mese": 3
 },
 "mar4-pasta-piselli-pancetta": {
  "nome": "Pasta cremosa con piselli e pancetta",
  "emoji": "🥓",
  "tempo": 30,
  "costo": 1,
  "prot": [
   "salumi"
  ],
  "macro": {
   "p": "pancetta e parmigiano",
   "c": "pasta corta",
   "v": "piselli e insalata"
  },
  "ingr": [
   [
    "Pasta corta",
    270,
    "g",
    "d"
   ],
   [
    "Piselli surgelati",
    250,
    "g",
    "s"
   ],
   [
    "Pancetta dolce a cubetti",
    150,
    "g",
    "c"
   ],
   [
    "Rosmarino",
    1,
    "mazzetto",
    "v"
   ],
   [
    "Parmigiano",
    40,
    "g",
    "l"
   ],
   [
    "Insalata a foglie",
    150,
    "g",
    "v"
   ],
   [
    "Ravanelli",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, cipolla, dado vegetale",
  "passi": [
   "Prepara 1,2 litri di brodo sciogliendo il dado vegetale in acqua bollente e tienilo caldo a fuoco basso.",
   "Trita finemente mezza cipolla e gli aghi di un rametto di rosmarino.",
   "In una pentola larga scalda un filo di olio e fai appassire la cipolla per 3 minuti a fiamma dolce.",
   "Aggiungi la pancetta e il rosmarino e rosola 3 minuti, mescolando, finche' la pancetta e' dorata.",
   "Unisci i piselli surgelati e un mestolo di brodo, copri e cuoci 5 minuti.",
   "Versa un altro po' di brodo, porta a bollore, aggiungi la pasta e cuocila come un risotto, mescolando spesso e aggiungendo brodo caldo man mano, per circa 10 minuti.",
   "Quando la pasta e' al dente deve risultare cremosa e non asciutta: aggiungi brodo se serve.",
   "Spegni il fuoco, regola di sale, pepa e manteca con il parmigiano grattugiato.",
   "Servi con un'insalata di ravanelli e foglie condita con olio e sale."
  ],
  "nota": "Cucinare la pasta direttamente nel brodo la rende cremosa senza panna e fa risparmiare una pentola. Adattamenti rispetto alla fonte: dosi da 4 a 3 persone, brodo di dado vegetale invece che di carne, aggiunta di insalata di ravanelli come contorno.",
  "varianti": "Economica: prosciutto cotto a dadini al posto della pancetta. Per bambini: ometti il rosmarino e frulla meta' dei piselli.",
  "fonte": {
   "nome": "GialloZafferano (blog Cucina prediletta) - Pasta con piselli e pancetta",
   "url": "https://blog.giallozafferano.it/cucinaprediletta/pasta-con-piselli-e-pancetta/"
  },
  "mese": 3
 },
 "mar4r-stinco-maiale-forno": {
  "nome": "Stinco di maiale al forno con patate novelle e finocchi",
  "emoji": "🍖",
  "tempo": 210,
  "costo": 2,
  "prot": [
   "suino"
  ],
  "macro": {
   "p": "stinco di maiale",
   "c": "patate novelle",
   "v": "finocchi"
  },
  "ingr": [
   [
    "Stinco di maiale",
    1600,
    "g",
    "c"
   ],
   [
    "Patate",
    800,
    "g",
    "v"
   ],
   [
    "Finocchi",
    2,
    "pz",
    "v"
   ],
   [
    "Vino bianco",
    150,
    "ml",
    "d"
   ],
   [
    "Rosmarino",
    2,
    "mazzetto",
    "v"
   ],
   [
    "Salvia",
    4,
    "foglia",
    "v"
   ],
   [
    "Alloro",
    2,
    "foglia",
    "v"
   ],
   [
    "Cipolle",
    1,
    "pz",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio, dado vegetale",
  "passi": [
   "Prepara 400 ml di brodo con mezzo dado vegetale e tienilo caldo. Scalda il forno statico a 160 gradi.",
   "Asciuga bene i 2 stinchi (da circa 800 g l'uno), salali e pepali ovunque. Rosolali in una casseruola con 3 cucchiai di olio per circa 10 minuti, girandoli per dorare tutti i lati.",
   "Aggiungi la cipolla a spicchi, 2 spicchi d'aglio schiacciati, mezzo mazzetto di rosmarino, la salvia e l'alloro; lasciali insaporire 2 minuti, poi sfuma con il vino e fai evaporare.",
   "Trasferisci gli stinchi con il fondo in una teglia capiente, aggiungi 200 ml di brodo caldo, copri con alluminio e inforna per 2 ore, girandoli e bagnandoli con il sughetto a meta' cottura.",
   "Pela le patate e tagliale a pezzi grandi; elimina le foglie dure dei finocchi e tagliali a spicchi. Condisci tutto con olio, sale, un rametto di rosmarino e uno spicchio d'aglio.",
   "Dopo le 2 ore togli l'alluminio, disponi patate e finocchi attorno alla carne in un unico strato e alza il forno a 200 gradi.",
   "Prosegui per 45-60 minuti girando le verdure a meta' e bagnando ogni tanto la carne con il fondo; aggiungi un goccio di brodo se asciuga troppo. La carne e' pronta quando e' tenerissima e si stacca dall'osso.",
   "Fai riposare gli stinchi 10 minuti coperti. Filtra il fondo, sgrassalo e fallo restringere 5 minuti in un pentolino per ottenere una salsa.",
   "Servi la carne a fette staccate dall'osso, con le verdure e un cucchiaio di salsa."
  ],
  "nota": "La ricetta di partenza prevede patate in cottura finale e 4 persone: ho calcolato 2 stinchi per 3 persone (anche con osso c'e' spazio per il bis) e aggiunto i finocchi arrosto come contorno. Si puo' cuocere meta' del tempo il giorno prima e finire la domenica. Per la bimba togliere la cotenna.",
  "varianti": "Con birra chiara al posto del vino; economica: cosce di pollo e maiale mescolati in stessa teglia.",
  "fonte": {
   "nome": "GialloZafferano (blog Renata Briano) - Stinco di maiale al forno con patate",
   "url": "https://blog.giallozafferano.it/renatabriano/ricetta-stinco-di-maiale-al-forno-con-patate/"
  },
  "mese": 3
 },
 "mar4s-risotto-cime-rapa-salsiccia": {
  "nome": "Risotto con cime di rapa, salsiccia e scamorza affumicata",
  "emoji": "🍚",
  "tempo": 45,
  "costo": 2,
  "prot": [
   "suino",
   "formaggi"
  ],
  "macro": {
   "p": "Salsiccia e scamorza",
   "c": "Riso",
   "v": "Cime di rapa"
  },
  "ingr": [
   [
    "Riso Carnaroli o Arborio",
    210,
    "g",
    "d"
   ],
   [
    "Cime di rapa",
    450,
    "g",
    "v"
   ],
   [
    "Salsiccia fresca",
    150,
    "g",
    "c"
   ],
   [
    "Scamorza affumicata",
    70,
    "g",
    "l"
   ],
   [
    "Vino bianco secco",
    60,
    "ml",
    "d"
   ]
  ],
  "dispensa": "olio extravergine, sale, aglio, cipolla, peperoncino",
  "passi": [
   "Pulisci le cime di rapa: elimina le parti dure del gambo e tieni foglie, cimette e gambi teneri; lavale bene.",
   "Scottale in abbondante acqua salata 4-5 minuti, scolale con la schiumarola e conserva l'acqua di cottura calda: sara' il tuo brodo.",
   "Strizza le cime e tritale grossolanamente.",
   "Togli il budello alla salsiccia, sgranala e rosolala in padella con un filo d'olio 5 minuti, sfumala con il vino e mettila da parte.",
   "Nella stessa padella scalda olio, uno spicchio d'aglio e un pizzico di peperoncino, poi salta le cime 3-4 minuti e togli l'aglio.",
   "In una casseruola fai appassire mezza cipolla tritata con un filo d'olio, aggiungi il riso e tostalo 2 minuti fino a farlo diventare traslucido.",
   "Bagna con l'acqua di cottura delle cime, un mestolo per volta, cuocendo 16-17 minuti e mescolando spesso.",
   "Tre minuti prima della fine unisci cime e salsiccia; a fuoco spento manteca con un filo d'olio e la scamorza tagliata a dadini piccoli.",
   "Copri e lascia riposare 2 minuti finche' la scamorza fila, poi servi."
  ],
  "nota": "Per la bimba ometti il peperoncino e tieni piu' scamorza che salsiccia nel suo piatto. Adattamento rispetto alla fonte: dosi per 3 persone, cipolla al posto del cipollotto, aggiunto l'aglio nelle cime.",
  "varianti": "Variante vegetariana: ometti la salsiccia e aggiungi altra scamorza e qualche noce. Variante con acciughe: 2 filetti sciolti nell'olio con le cime.",
  "fonte": {
   "nome": "GialloZafferano (blog piovonoricette) - Risotto con cime di rapa e salsiccia",
   "url": "https://blog.giallozafferano.it/piovonoricette/ricetta-risotto-con-cime-di-rapa-e-salsiccia/"
  },
  "mese": 3
 }
};

const SETTIMANE = [
 {
  "nome": "Settimana 1",
  "giorni": [
   {
    "cena": "pollo-limone"
   },
   {
    "cena": "bistecche-maiale"
   },
   {
    "cena": "zuppa-lenticchie"
   },
   {
    "cena": "merluzzo-livornese"
   },
   {
    "cena": "zucchine-tonno"
   },
   {
    "pranzo": "risotto-zucca",
    "cena": "pizza"
   },
   {
    "pranzo": "lasagne",
    "cena": "frittata-forno"
   }
  ]
 },
 {
  "nome": "Settimana 2",
  "giorni": [
   {
    "cena": "penne-norma"
   },
   {
    "cena": "polpette-pure"
   },
   {
    "cena": "gnocchi-sorrentina"
   },
   {
    "cena": "platessa-spinaci"
   },
   {
    "cena": "pasta-ceci"
   },
   {
    "pranzo": "risotto-salsiccia",
    "cena": "cotolette-tacchino"
   },
   {
    "pranzo": "pollo-arrosto",
    "cena": "spaghetti-vongole"
   }
  ]
 },
 {
  "nome": "Settimana 3",
  "giorni": [
   {
    "cena": "orecchiette-broccoli"
   },
   {
    "cena": "pollo-yogurt"
   },
   {
    "cena": "torta-salata"
   },
   {
    "cena": "salmone-erbe"
   },
   {
    "cena": "piadine-casa"
   },
   {
    "pranzo": "risotto-pescatora",
    "cena": "calzoni"
   },
   {
    "pranzo": "spezzatino-polenta",
    "cena": "minestrone"
   }
  ]
 },
 {
  "nome": "Settimana 4",
  "giorni": [
   {
    "cena": "rigatoni-ricotta"
   },
   {
    "cena": "tacchino-piselli"
   },
   {
    "cena": "pasta-fagioli"
   },
   {
    "cena": "pesce-cartoccio"
   },
   {
    "cena": "uova-purgatorio"
   },
   {
    "pranzo": "piselli-seppie",
    "cena": "carbonara"
   },
   {
    "pranzo": "arista-maiale",
    "cena": "risotto-funghi"
   }
  ]
 }
];

const MENU_NUOVI = {
 "1": {
  "nome": "Menu di gennaio",
  "settimane": [
   {
    "nome": "Settimana 1",
    "giorni": [
     {
      "cena": "gen1-pasta-zucca-provola"
     },
     {
      "cena": "gen1-pollo-arancia"
     },
     {
      "cena": "gen1-ribollita"
     },
     {
      "cena": "gen1-merluzzo-olive-limone"
     },
     {
      "cena": "gen1-uova-cocotte-spinaci"
     },
     {
      "pranzo": "gen1-risotto-agrumi",
      "cena": "gen1-torta-zucca-speck"
     },
     {
      "pranzo": "gen1-brasato-pure",
      "cena": "gen1-vellutata-porri"
     }
    ]
   },
   {
    "nome": "Settimana 2",
    "giorni": [
     {
      "cena": "gen2-orecchiette-cime-rapa"
     },
     {
      "cena": "gen2-lonza-radicchio-scamorza"
     },
     {
      "cena": "gen2-sformato-carciofi-patate"
     },
     {
      "cena": "gen2-orata-carciofi-patate"
     },
     {
      "cena": "gen2-polpette-ceci-spinaci"
     },
     {
      "pranzo": "gen2r-risotto-porri-taleggio",
      "cena": "gen2-straccetti-pollo-radicchio"
     },
     {
      "pranzo": "gen2-arrosto-tacchino-pancetta",
      "cena": "gen2-calamari-zimino-bietole"
     }
    ]
   },
   {
    "nome": "Settimana 3",
    "giorni": [
     {
      "cena": "gen3-pasta-verza-salsiccia"
     },
     {
      "cena": "gen3-pollo-crema-porri"
     },
     {
      "cena": "gen3-tortino-patate-porri"
     },
     {
      "cena": "gen3-orata-patate"
     },
     {
      "cena": "gen3-gnocchi-gorgonzola"
     },
     {
      "pranzo": "gen3-risotto-gamberi",
      "cena": "gen3-crespelle-porri"
     },
     {
      "pranzo": "gen3-gulasch",
      "cena": "gen3-zuppa-valdostana"
     }
    ]
   },
   {
    "nome": "Settimana 4",
    "giorni": [
     {
      "cena": "gen4r-pasta-cavolfiore-taleggio"
     },
     {
      "cena": "gen4-saltimbocca-tacchino-bietole"
     },
     {
      "cena": "gen4-ceci-bietole-zimino"
     },
     {
      "cena": "gen4r-salmone-padella-verdure"
     },
     {
      "cena": "gen4-frittata-spinaci"
     },
     {
      "pranzo": "gen4r-polpo-luciana",
      "cena": "gen4-amatriciana"
     },
     {
      "pranzo": "gen4-costine-forno-patate",
      "cena": "gen4-risotto-spinaci"
     }
    ]
   }
  ]
 },
 "2": {
  "nome": "Menu di febbraio",
  "settimane": [
   {
    "nome": "Settimana 1",
    "giorni": [
     {
      "cena": "feb1-pasta-radicchio-gorgonzola"
     },
     {
      "cena": "feb1-pollo-carciofi"
     },
     {
      "cena": "feb1-zuppa-cavolo-nero"
     },
     {
      "cena": "feb1r-trota-cartoccio"
     },
     {
      "cena": "feb1-frittata-porri-scamorza"
     },
     {
      "pranzo": "feb1-risotto-carciofi-stracchino",
      "cena": "feb1-focaccia-stracchino-cotto"
     },
     {
      "pranzo": "feb1r-polpettone-spinaci",
      "cena": "feb1r-vellutata-cavolfiore-ceci"
     }
    ]
   },
   {
    "nome": "Settimana 2",
    "giorni": [
     {
      "cena": "feb2r-pasta-salmone-porri"
     },
     {
      "cena": "feb2-maiale-arancia-bietole"
     },
     {
      "cena": "feb2-sformato-bietole-scamorza"
     },
     {
      "cena": "feb2-spada-ghiotta"
     },
     {
      "cena": "feb2-fave-cavolo-nero"
     },
     {
      "pranzo": "feb2-risotto-rape-rosse",
      "cena": "feb2-tacchino-carciofi"
     },
     {
      "pranzo": "feb2-coniglio-patate-cavolfiore",
      "cena": "feb2-calamari-ripieni"
     }
    ]
   },
   {
    "nome": "Settimana 3",
    "giorni": [
     {
      "cena": "feb3-pasta-salsiccia-cavolonero"
     },
     {
      "cena": "feb3-involtini-pollo-radicchio"
     },
     {
      "cena": "feb3r-flan-cavolfiore-mozzarella"
     },
     {
      "cena": "feb3s-polpette-nasello"
     },
     {
      "cena": "feb3-scamorza-radicchio-crostoni"
     },
     {
      "pranzo": "feb3-linguine-totani-carciofi",
      "cena": "feb3-crespelle-radicchio"
     },
     {
      "pranzo": "feb3s-bollito-salsa-verde",
      "cena": "feb3s-zuppa-orzo-cannellini"
     }
    ]
   },
   {
    "nome": "Settimana 4",
    "giorni": [
     {
      "cena": "feb4-pasta-crema-porri"
     },
     {
      "cena": "feb4-straccetti-radicchio"
     },
     {
      "cena": "feb4-zuppa-ceci-cavolo-nero"
     },
     {
      "cena": "feb4-branzino-arancia"
     },
     {
      "cena": "feb4r-uova-strapazzate-carciofi"
     },
     {
      "pranzo": "feb4s-moscardini-patate-olive",
      "cena": "feb4-gateau-patate"
     },
     {
      "pranzo": "feb4-lonza-latte",
      "cena": "feb4r-risotto-cavolfiore"
     }
    ]
   }
  ]
 },
 "3": {
  "nome": "Menu di marzo",
  "settimane": [
   {
    "nome": "Settimana 1",
    "giorni": [
     {
      "cena": "mar1-pasta-carciofi-scamorza"
     },
     {
      "cena": "mar1s-tacchino-porri"
     },
     {
      "cena": "mar1r-risi-bisi"
     },
     {
      "cena": "mar1r-sogliola-mugnaia"
     },
     {
      "cena": "mar1r-omelette-spinaci-ricotta"
     },
     {
      "pranzo": "mar1-risotto-porri-speck",
      "cena": "mar1-rotolo-bietole-scamorza"
     },
     {
      "pranzo": "mar1-roast-beef-novelle-funghi",
      "cena": "mar1-vellutata-piselli-crostini"
     }
    ]
   },
   {
    "nome": "Settimana 2",
    "giorni": [
     {
      "cena": "mar2-pasta-carciofi-tonno"
     },
     {
      "cena": "mar2-involtini-lonza-agrumi"
     },
     {
      "cena": "mar2r-malfatti-burro-salvia"
     },
     {
      "cena": "mar2r-trota-piselli-menta"
     },
     {
      "cena": "mar2r-insalata-cannellini-uova"
     },
     {
      "pranzo": "mar2-risotto-asparagi",
      "cena": "mar2r-pollo-birra-cipolle"
     },
     {
      "pranzo": "mar2r-faraona-forno",
      "cena": "mar2r-cozze-gratinate"
     }
    ]
   },
   {
    "nome": "Settimana 3",
    "giorni": [
     {
      "cena": "mar3-mezze-maniche-carciofi"
     },
     {
      "cena": "mar3r-pollo-senape"
     },
     {
      "cena": "mar3-tortino-bietole"
     },
     {
      "cena": "mar3-merluzzo-finocchi"
     },
     {
      "cena": "mar3-mozzarella-carrozza"
     },
     {
      "pranzo": "mar3-paccheri-calamari-agretti",
      "cena": "mar3-crespelle-porri"
     },
     {
      "pranzo": "mar3-genovese-napoletana",
      "cena": "mar3-minestra-bietole-cannellini"
     }
    ]
   },
   {
    "nome": "Settimana 4",
    "giorni": [
     {
      "cena": "mar4-pasta-carciofi-scamorza"
     },
     {
      "cena": "mar4-straccetti-rucola-grana"
     },
     {
      "cena": "mar4-polpette-lenticchie"
     },
     {
      "cena": "mar4-merluzzo-agretti"
     },
     {
      "cena": "mar4r-uova-ripiene-rucola"
     },
     {
      "pranzo": "mar4r-insalata-polpo-patate",
      "cena": "mar4-pasta-piselli-pancetta"
     },
     {
      "pranzo": "mar4r-stinco-maiale-forno",
      "cena": "mar4s-risotto-cime-rapa-salsiccia"
     }
    ]
   }
  ]
 }
};

const GIORNI = [
 "Lunedì",
 "Martedì",
 "Mercoledì",
 "Giovedì",
 "Venerdì",
 "Sabato",
 "Domenica"
];
