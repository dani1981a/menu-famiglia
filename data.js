/* Dati del menu: ricette (per 3 persone: 2 adulti + 1 bambina di 7 anni) e piano di 4 settimane.
   Ingredienti: [nome, quantità, unità, reparto]
   Reparti: v = frutta e verdura, c = carne e pesce, s = surgelati, l = latticini e uova, d = pane, pasta e dispensa
   Le ricette con "riserva: true" non sono nel piano: servono come alternative per il pulsante "Cambia".
   Nel piano ogni ricetta compare una sola volta in 4 settimane (28 giorni), quindi mai a meno di 15 giorni di distanza. */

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

const GIORNI = [
 "Lunedì",
 "Martedì",
 "Mercoledì",
 "Giovedì",
 "Venerdì",
 "Sabato",
 "Domenica"
];
