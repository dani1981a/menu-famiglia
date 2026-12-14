/* Dati del menu: ricette (per 3 persone: 2 adulti + 1 bambina di 7 anni) e piano di 4 settimane.
   Ingredienti: [nome, quantità, unità, reparto]
   Reparti: v = frutta e verdura, c = carne e pesce, s = surgelati, l = latticini e uova, d = pane, pasta e dispensa
   Le ricette con "riserva: true" non sono nel piano: servono come alternative per il pulsante "Cambia".
   Nel piano ogni ricetta compare una sola volta in 4 settimane (28 giorni), quindi mai a meno di 15 giorni di distanza. */

const REPARTI = {
 "v": "Frutta e verdura",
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
  "nome": "Scaloppine di pollo al limone con patate al rosmarino e fagiolini",
  "emoji": "🍋",
  "tempo": 40,
  "costo": 2,
  "prot": [
   "bianca"
  ],
  "macro": {
   "p": "Petto di pollo",
   "c": "Patate al rosmarino",
   "v": "Fagiolini e limone"
  },
  "ingr": [
   [
    "Petto di pollo a fettine",
    400,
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
    "Fagiolini",
    300,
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
    20,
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
  "dispensa": "olio extravergine, sale, pepe, aglio, dado vegetale",
  "passi": [
   "Accendi il forno a 220 gradi ventilato. Sbuccia le patate, tagliale a tocchetti di 2 cm e sciacquale sotto l'acqua fredda per togliere l'amido in eccesso, poi asciugale bene con un canovaccio: da asciutte diventano croccanti.",
   "Metti le patate su una teglia con 3 cucchiai di olio, sale, due spicchi d'aglio in camicia e un ciuffo di rosmarino tritato grossolanamente. Mescola con le mani e inforna per 30-35 minuti, girandole a meta' cottura. Sono pronte quando sono dorate fuori e morbide se le punzecchi con una forchetta.",
   "Porta a bollore una pentola d'acqua salata. Spunta i fagiolini e lessali per 8-10 minuti, finche' si lasciano mordere ma non sono piu' croccanti. Scolali e tienili da parte con un filo d'olio e una grattata di scorza di limone.",
   "Se le fettine di pollo sono spesse, appiattiscile con un batticarne o il fondo di un pentolino fino a circa 5 mm: cuoceranno in fretta e resteranno tenere. Salale leggermente.",
   "Spremi i limoni (circa 100 ml di succo) e filtra il succo. Passa le fettine nella farina da entrambi i lati e scuoti via l'eccesso, altrimenti la salsa verra' pastosa.",
   "Scalda in una larga padella antiaderente 2 cucchiai d'olio e meta' del burro a fuoco medio-alto. Rosola le fettine 2 minuti per lato, poche alla volta per non abbassare la temperatura, finche' sono dorate. Toglile dal fuoco su un piatto.",
   "Nella stessa padella, a fuoco medio, versa il succo di limone con 50 ml di acqua e un pizzico di dado sciolto: raschia il fondo con un cucchiaio di legno per recuperare i succhi di cottura. Lascia ridurre 2 minuti.",
   "Spegni il fuoco, aggiungi il burro rimasto e mescola per far diventare la salsa lucida e leggermente cremosa. Rimetti le scaloppine nella salsa per 1 minuto girandole, cosi' si insaporiscono ma non si asciugano.",
   "Cospargi con prezzemolo tritato e un po' di scorza di limone e servi subito con le patate e i fagiolini."
  ],
  "nota": "Per la bimba taglia le scaloppine a striscioline e lascia la scorza di limone a parte per chi la gradisce. I fagiolini si possono lessare anche la sera prima.",
  "varianti": "Variante economica: usa fesa di tacchino al posto del petto di pollo. Per i bambini: impana le fettine con uovo e pangrattato e cuocile in forno insieme alle patate.",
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
    "Bistecche di maiale (lonza o arista)",
    450,
    "g",
    "c"
   ],
   [
    "Passata di pomodoro",
    400,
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
    "Capperi sotto sale",
    1,
    "pz",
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
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio, origano, aceto o limone per l'insalata",
  "passi": [
   "Accendi il forno a 220 gradi ventilato. Pela le patate, tagliale a spicchi regolari, sciacquale e asciugale bene. Condiscile in teglia con olio, sale e rosmarino tritato.",
   "Inforna le patate per 30-35 minuti, girandole una volta. Dovranno risultare dorate e croccanti ai bordi.",
   "Intanto prepara il sugo: in una padella ampia scalda 2 cucchiai d'olio con 2 spicchi d'aglio schiacciati a fuoco dolce per 1 minuto, senza farli bruciare.",
   "Versa la passata, aggiungi un pizzico di sale e un cucchiaino di origano e cuoci a fuoco medio per 10 minuti, finche' il sugo si restringe e perde l'acidita'. Se usi i capperi, sciacquali bene e uniscili ora, tritati.",
   "Mentre il sugo cuoce, togli le bistecche dal frigo e incidi con dei piccoli tagli il bordo di grasso, cosi' non si arricciano in cottura. Asciugale con carta da cucina.",
   "Scalda una padella a parte con un filo d'olio a fuoco vivace e rosola le bistecche 2 minuti per lato, finche' sono ben colorate. Il maiale e' magro e diventa stopposo se cotto troppo.",
   "Trasferisci le bistecche nel sugo, abbassa la fiamma e cuoci coperto per 8-10 minuti girandole a meta': sono pronte quando il cuore non e' piu' rosato e la carne cede alla pressione di un dito.",
   "Spegni, spolvera con prezzemolo tritato e lascia riposare 2 minuti coperto. Condisci l'insalata con olio, sale e un goccio di limone.",
   "Servi le bistecche con il loro sugo, le patate e l'insalata: il sugo e' perfetto per la scarpetta."
  ],
  "nota": "Per la bimba taglia la carne a pezzetti e servi il sugo ben morbido, senza capperi. Le patate possono andare in forno mentre prepari tutto il resto.",
  "varianti": "Variante economica: usa fettine di lonza sottili (5 minuti nel sugo). Per i bambini: aggiungi una fetta di mozzarella sopra la carne negli ultimi 2 minuti con il coperchio.",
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
   "v": "Carote, sedano e spinaci"
  },
  "ingr": [
   [
    "Lenticchie secche piccole",
    200,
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
    "Sedano",
    2,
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
    60,
    "ml",
    "d"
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
   "Metti le lenticchie in un colino e sciacquale sotto l'acqua corrente controllando che non ci siano sassolini. Le lenticchie piccole non richiedono ammollo.",
   "Prepara il soffritto: trita finemente mezza cipolla, le carote e il sedano. Falli appassire in una pentola capiente con 3 cucchiai d'olio a fuoco medio-basso per 6-7 minuti, mescolando, finche' sono morbidi e profumati.",
   "Unisci le patate a cubetti da 1 cm e la passata, mescola un minuto, poi versa le lenticchie e 1,2 litri di acqua calda con mezzo cucchiaino di dado vegetale.",
   "Porta a bollore, abbassa la fiamma, aggiungi un rametto di rosmarino e cuoci a coperchio socchiuso per 25-30 minuti. Non salare troppo presto: il sale a inizio cottura indurisce le bucce.",
   "Nel frattempo accendi il forno a 200 gradi. Taglia il pane a cubetti o fette, condiscilo con olio, sale e uno spicchio d'aglio schiacciato e fallo tostare 8-10 minuti finche' e' dorato e croccante.",
   "Dopo 20 minuti di cottura aggiungi gli spinaci surgelati direttamente nella zuppa: bastano 8-10 minuti per scongelarli e cuocerli.",
   "Assaggia una lenticchia: deve essere tenera ma non sfatta. Regola di sale e pepe. Se la zuppa e' troppo liquida, cuoci a pentola scoperta per qualche minuto.",
   "Per una consistenza piu' cremosa, togli il rosmarino e frulla con il minipimer 3-4 mestoli di zuppa direttamente nella pentola, poi mescola.",
   "Servi nelle ciotole con un filo d'olio crudo, una spolverata di Parmigiano e i crostoni a parte, cosi' restano croccanti."
  ],
  "nota": "Per la bimba frulla di piu' la zuppa e servila tiepida con i crostoni a stuzzichino. Avanza bene: il giorno dopo e' ancora piu' buona, ma allungala con un po' d'acqua.",
  "varianti": "Variante economica: sostituisci gli spinaci con una carota in piu'. Per i bambini: aggiungi pastina piccola negli ultimi 8 minuti e passa tutta la zuppa.",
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
    500,
    "g",
    "s"
   ],
   [
    "Passata di pomodoro",
    300,
    "ml",
    "d"
   ],
   [
    "Pomodorini",
    200,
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
    "Olive nere denocciolate",
    40,
    "g",
    "d"
   ],
   [
    "Capperi sotto sale",
    1,
    "pz",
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
  "dispensa": "olio extravergine, sale, pepe, aglio, cipolla, peperoncino se gradito",
  "passi": [
   "Fai scongelare i filetti di merluzzo in frigo dalla sera prima (oppure sigillati in acqua fredda per 30 minuti). Tamponali con carta da cucina: l'acqua in eccesso renderebbe il sugo slavato.",
   "Pela le patate, tagliale a cubetti di 2 cm e lessale in acqua salata per 12-15 minuti, finche' si infilzano facilmente con la forchetta. Scolale e tienile da parte.",
   "In una padella larga a bordi alti scalda 3 cucchiai d'olio con 2 spicchi d'aglio schiacciati e un pezzetto di peperoncino, a fuoco dolce per 1-2 minuti.",
   "Aggiungi i pomodorini tagliati a meta' e cuocili a fuoco vivace per 3 minuti finche' si ammorbidiscono, poi versa la passata e un mestolino d'acqua. Cuoci 10 minuti a fiamma media.",
   "Unisci le olive e i capperi ben sciacquati dal sale. Assaggia prima di aggiustare di sale: capperi e olive sono gia' salati.",
   "Infarina leggermente i filetti per non farli sfaldare e adagiali nel sugo senza sovrapporli troppo. Cuoci a fuoco dolce e coperchio socchiuso per 8-10 minuti, girandoli una sola volta con delicatezza.",
   "Aggiungi le patate lesse nel sugo negli ultimi 3 minuti per farle insaporire. Il pesce e' cotto quando la polpa e' bianca e si separa in lamelle sotto la forchetta.",
   "Spegni, cospargi con abbondante prezzemolo tritato e un filo d'olio a crudo. Lascia riposare 2 minuti coperto.",
   "Servi con l'insalata condita con olio e limone, e del pane per la scarpetta."
  ],
  "nota": "Per la bimba controlla con attenzione che non ci siano lische e togli le olive dal suo piatto. Il piatto e' ancora migliore il giorno dopo: si puo' preparare in anticipo e scaldare.",
  "varianti": "Variante economica: usa il nasello surgelato al posto del merluzzo. Per i bambini: salta il peperoncino, le olive e i capperi.",
  "fonte": {
   "nome": "GialloZafferano - Baccalà alla livornese",
   "url": "https://ricette.giallozafferano.it/Baccala-alla-livornese.html"
  }
 },
 "zucchine-tonno": {
  "nome": "Pasta con zucchine, tonno e pomodorini confit",
  "emoji": "🍝",
  "tempo": 40,
  "costo": 2,
  "prot": [
   "pesce"
  ],
  "macro": {
   "p": "Tonno sott'olio",
   "c": "Pasta",
   "v": "Zucchine e pomodorini"
  },
  "ingr": [
   [
    "Pasta corta",
    280,
    "g",
    "d"
   ],
   [
    "Zucchine",
    400,
    "g",
    "v"
   ],
   [
    "Pomodorini",
    300,
    "g",
    "v"
   ],
   [
    "Tonno sott'olio",
    160,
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
   ],
   [
    "Parmigiano",
    20,
    "g",
    "l"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio, zucchero",
  "passi": [
   "Accendi il forno a 170 gradi ventilato. Taglia i pomodorini a meta' e disponili con il taglio verso l'alto su una teglia con carta forno.",
   "Condisci i pomodorini con 3 cucchiai d'olio, un pizzico di sale, mezzo cucchiaino di zucchero (toglie l'acidita'), uno spicchio d'aglio in camicia e un po' di origano o prezzemolo. Inforna per 25-30 minuti finche' sono avvizziti e leggermente caramellati ai bordi: questo e' il confit.",
   "Intanto lava le zucchine, eliminando le punte, e tagliale a rondelle sottili o a dadini piccoli. Piu' sono piccole, piu' si cuociono in fretta e diventano cremose.",
   "Scalda in una padella larga 2 cucchiai d'olio con uno spicchio d'aglio. Aggiungi le zucchine con un pizzico di sale e cuoci a fuoco medio-alto per 8-10 minuti mescolando poco, per farle dorare invece di lessarle. Schiaccia con la forchetta circa un quarto delle zucchine per ottenere una cremina.",
   "Porta a bollore abbondante acqua, salala e cuoci la pasta per 2 minuti meno del tempo indicato sulla confezione. Conserva una tazza di acqua di cottura prima di scolare.",
   "Scola il tonno dall'olio e sbriciolalo con la forchetta. Togli l'aglio dalla padella delle zucchine e unisci il tonno solo a fuoco spento: il tonno non va cotto, altrimenti diventa asciutto.",
   "Versa la pasta nella padella delle zucchine, aggiungi un mestolino di acqua di cottura e salta a fuoco vivace per 1-2 minuti, finche' la pasta e' al dente e il condimento la avvolge in modo cremoso.",
   "Unisci i pomodorini confit con il loro olio, la scorza grattugiata del limone, il prezzemolo tritato e il Parmigiano. Mescola e servi subito."
  ],
  "nota": "Per la bimba schiaccia piu' zucchine per un condimento cremoso e metti i pomodorini a parte. I pomodorini confit si possono preparare il giorno prima e si conservano in frigo.",
  "varianti": "Variante economica: usa pomodorini al naturale e tonno in scatola grande. Per i bambini: frulla meta' delle zucchine in crema cosi' non si vedono i pezzetti.",
  "fonte": {
   "nome": "GialloZafferano (blog) - Pasta zucchine e tonno",
   "url": "https://blog.giallozafferano.it/lacucinadimarge/ricetta-pasta-zucchine-e-tonno/"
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
    "Zucca a pezzi",
    500,
    "g",
    "v"
   ],
   [
    "Speck a fette",
    80,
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
    "Burro",
    25,
    "g",
    "l"
   ],
   [
    "Vino bianco secco",
    60,
    "ml",
    "d"
   ],
   [
    "Insalata a foglie",
    120,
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
  "dispensa": "olio extravergine, sale, pepe, cipolla, dado vegetale, aceto o limone per l'insalata",
  "passi": [
   "Prepara il brodo: porta a bollore circa 1 litro di acqua con un cucchiaino di dado vegetale e tienilo a fuoco minimo accanto al risotto. Il brodo deve essere sempre caldo per non interrompere la cottura del riso.",
   "Pulisci la zucca eliminando buccia, semi e filamenti e tagliala a dadini di 1 cm. Tieni da parte un quarto dei dadini e frulla il resto piu' avanti.",
   "Taglia lo speck a listarelle. Mettilo in una padella antiaderente fredda senza grassi e scaldalo a fuoco medio per 4-5 minuti, girandolo, finche' e' croccante e ha rilasciato il suo grasso. Scolalo su carta assorbente.",
   "In una casseruola larga soffriggi mezza cipolla tritata finissima con 2 cucchiai d'olio a fuoco dolce per 5 minuti, senza farla scurire. Aggiungi tutta la zucca e cuoci 10 minuti con un mestolo di brodo finche' e' morbida.",
   "Schiaccia con la forchetta o frulla con il minipimer circa meta' della zucca direttamente nel pentolino, lasciando qualche pezzetto: darai al risotto colore e cremosita' naturale.",
   "Alza la fiamma, versa il riso e tostalo 2 minuti mescolando, finche' i chicchi sono caldi e traslucidi ai bordi. Sfuma con il vino e lascia evaporare completamente.",
   "Aggiungi il brodo un mestolo alla volta, mescolando spesso e aspettando che il precedente sia assorbito. Cuoci 16-18 minuti a fiamma medio-bassa. Il riso e' pronto quando e' al dente e il risotto e' cremoso, 'all'onda'.",
   "Spegni il fuoco e manteca: aggiungi il burro freddo a pezzetti e il Parmigiano, mescola energicamente e lascia riposare coperto 2 minuti.",
   "Servi il risotto con lo speck croccante sbriciolato sopra, una macinata di pepe e qualche ago di rosmarino tritato. Accompagna con l'insalata condita con olio, sale e aceto."
  ],
  "nota": "Per la bimba lo speck croccante si puo' servire a parte come patatine: di solito lo adora. Se il risotto si asciuga troppo, allungalo con un mestolo di brodo caldo prima di servirlo.",
  "varianti": "Variante economica: usa pancetta a cubetti al posto dello speck. Per i bambini: sostituisci il vino con altro brodo e usa solo Parmigiano.",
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
   "v": "Pomodoro, zucchine e insalata"
  },
  "ingr": [
   [
    "Farina",
    500,
    "g",
    "d"
   ],
   [
    "Lievito di birra fresco (cubetto, ne servono 2 g)",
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
    "Zucchine",
    200,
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
  "dispensa": "olio extravergine, sale, origano, zucchero, aceto o limone per l'insalata",
  "passi": [
   "Il giorno prima (o 18-24 ore prima di cena): sciogli 2 g di lievito fresco (una piccola briciola grande come un pisello) in 325 ml di acqua fredda con una punta di zucchero. In una ciotola grande versa la farina, aggiungi l'acqua con il lievito e impasta 2-3 minuti, finche' non c'e' piu' farina asciutta.",
   "Lascia riposare l'impasto 20 minuti coperto, poi aggiungi 12 g di sale (circa 2 cucchiaini) e un cucchiaio d'olio e impasta 8-10 minuti sul piano finche' e' liscio ed elastico. Se e' molto appiccicoso, bagnati le mani invece di aggiungere farina.",
   "Fai 2-3 giri di pieghe: tira un lembo dell'impasto e ripiegalo verso il centro, ruotando la ciotola di un quarto di giro e ripetendo 4 volte. Falle a distanza di 30 minuti l'una dall'altra, per rinforzare la maglia glutinica.",
   "Copri la ciotola con pellicola o un piatto e lascia lievitare a temperatura ambiente (circa 20 gradi) per 2 ore, poi trasferisci in frigorifero per 16-20 ore. La lunga lievitazione rende la pizza leggera, digeribile e piena di aroma.",
   "Al momento di cena, 2-3 ore prima, togli l'impasto dal frigo, dividilo in 3 panetti con il tarocco, formali a palla e mettili in contenitori infarinati, ben coperti. Falli rinvenire a temperatura ambiente finche' raddoppiano di volume.",
   "Accendi il forno al massimo (250 gradi o piu', statico) con la teglia o la pietra dentro, per almeno 40 minuti. Il forno ben caldo e' il segreto del bordo gonfio e alveolato.",
   "Prepara il condimento: mescola la passata con un pizzico di sale, un filo d'olio e origano, senza cuocerla. Taglia la mozzarella a dadini e falla sgocciolare su carta assorbente un'ora in frigo, per evitare che la pizza si bagni. Affetta le zucchine a rondelle sottili.",
   "Stendi ogni panetto con le dita su un piano infarinato, partendo dal centro e lasciando il bordo piu' alto, senza usare il mattarello. Distribuisci la passata, inforna e cuoci 7-9 minuti. A meta' cottura aggiungi mozzarella e, a scelta, zucchine o prosciutto cotto.",
   "Sforna quando il bordo e' dorato e il fondo croccante. Aggiungi a fine cottura il prosciutto cotto se non l'hai usato prima, un filo d'olio e servi subito con l'insalata condita."
  ],
  "nota": "Il tempo indicato e' quello attivo: l'impasto va preparato il giorno prima, con 18-24 ore di lievitazione. La bimba puo' stendere e condire la sua pizza con le faccine di prosciutto.",
  "varianti": "Variante economica: solo pomodoro e mozzarella (margherita). Per i bambini: usa il prosciutto cotto e mais come decorazione, senza origano.",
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
  "tempo": 120,
  "costo": 2,
  "prot": [
   "rossa",
   "suino",
   "formaggi"
  ],
  "macro": {
   "p": "Ragu' di carne e Parmigiano",
   "c": "Sfoglia di pasta all'uovo",
   "v": "Soffritto di verdure e insalata"
  },
  "ingr": [
   [
    "Lasagne all'uovo secche",
    200,
    "g",
    "d"
   ],
   [
    "Macinato misto di manzo e maiale",
    300,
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
    300,
    "ml",
    "d"
   ],
   [
    "Vino rosso",
    80,
    "ml",
    "d"
   ],
   [
    "Burro",
    50,
    "g",
    "l"
   ],
   [
    "Farina",
    45,
    "g",
    "d"
   ],
   [
    "Latte",
    600,
    "ml",
    "l"
   ],
   [
    "Parmigiano",
    70,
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
  "dispensa": "olio extravergine, sale, pepe, cipolla, noce moscata, dado vegetale, aceto o limone per l'insalata",
  "passi": [
   "Prepara il soffritto: trita finissimi mezza cipolla, la carota e il sedano (tritare piccolo e' fondamentale, si devono sciogliere nel ragu'). Falli appassire in una casseruola con 3 cucchiai d'olio e 15 g di burro a fuoco medio-basso per 10 minuti.",
   "Alza la fiamma, aggiungi il macinato e sgranalo con un cucchiaio di legno. Lascia rosolare senza mescolare troppo, finche' tutta l'acqua e' evaporata e la carne comincia a sfrigolare e a colorirsi.",
   "Sfuma con il vino rosso e fai evaporare. Aggiungi la passata, un mestolo di acqua calda con un pizzico di dado, sale e pepe. Abbassa al minimo, coperchio socchiuso, e cuoci 60-70 minuti, mescolando ogni tanto e aggiungendo un goccio d'acqua se si asciuga. Alla fine il ragu' deve essere denso e senza liquido in eccesso.",
   "Mentre il ragu' sobbolle prepara la besciamella: fai sciogliere 35 g di burro in un pentolino, aggiungi la farina e mescola con la frusta 1 minuto a fuoco basso (roux). Versa il latte freddo, un po' alla volta, mescolando senza sosta per evitare i grumi.",
   "Porta a leggero bollore e cuoci 5-7 minuti mescolando, finche' la besciamella vela il cucchiaio. Aggiusta con sale e una grattata di noce moscata. Se si formano grumi, passala con il frullatore a immersione.",
   "Accendi il forno a 180 gradi statico. Se la pasta richiede precottura leggi la confezione: molte sfoglie secche vanno direttamente in teglia. In quel caso rendi la besciamella un po' piu' liquida con un goccio di latte.",
   "Imburra una teglia 20x25 cm. Spalma sul fondo un mestolo di ragu' e un cucchiaio di besciamella, poi alterna: sfoglia, ragu', besciamella, Parmigiano grattugiato. Ripeti per 4-5 strati, finendo con besciamella abbondante, Parmigiano e qualche fiocchetto di burro.",
   "Copri con carta alluminio e cuoci 25 minuti, poi togli la copertura e cuoci altri 15 minuti finche' la superficie e' dorata a macchie e il bordo e' croccante. Per una crosticina in piu' usa il grill gli ultimi 3 minuti.",
   "Lascia riposare le lasagne 10-15 minuti fuori dal forno: si compattano e si tagliano in porzioni nette. Servi con l'insalata condita con olio, sale e aceto."
  ],
  "nota": "Il ragu' si puo' fare anche il giorno prima: e' ancora piu' buono e il pomeriggio del weekend si risparmiano 70 minuti. Per la bimba taglia porzioni piccole e lasciale intiepidire bene.",
  "varianti": "Variante economica: macinato solo di maiale e passata al posto del vino. Per i bambini: aggiungi al ragu' una carota grattugiata in piu' per renderlo piu' dolce.",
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
  "nome": "Frittata al forno con zucchine, patate e provola",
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
   "v": "Zucchine e pomodorini"
  },
  "ingr": [
   [
    "Uova",
    6,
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
    "Zucchine",
    300,
    "g",
    "v"
   ],
   [
    "Provola affumicata",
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
    "Pane",
    100,
    "g",
    "d"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, cipolla, origano",
  "passi": [
   "Accendi il forno a 180 gradi ventilato. Pela le patate e affettale sottilmente (3 mm, meglio con la mandolina). Lava le zucchine e tagliale a rondelle sottili.",
   "Fai appassire mezza cipolla affettata sottile in una padella larga antiaderente con 3 cucchiai d'olio per 4 minuti a fuoco medio-basso. Aggiungi le patate e cuoci coperto 10 minuti, mescolando ogni tanto: devono essere quasi tenere ma non fatte a pezzi.",
   "Unisci le zucchine, sala e prosegui per 8 minuti a fuoco medio senza coperchio finche' le verdure sono morbide e leggermente dorate. Spegni e lascia intiepidire 5 minuti: se le verdure sono bollenti cuoceranno subito l'uovo.",
   "Taglia la provola a dadini piccoli e togli parte della sua acqua con carta da cucina. Rompi le uova in una ciotola grande e sbattile con il Parmigiano, il prezzemolo tritato, sale e pepe, senza montarle: devono solo essere uniformi.",
   "Unisci le verdure intiepidite e meta' della provola al composto di uova e mescola con delicatezza.",
   "Fodera con carta forno bagnata e strizzata una teglia rotonda di 24 cm (o oliala bene). Versa il composto e distribuisci sopra la provola rimasta.",
   "Cuoci nel ripiano centrale per 25-30 minuti. La frittata e' pronta quando e' gonfia e dorata e uno stecchino infilato al centro esce pulito, senza uovo liquido.",
   "Intanto taglia i pomodorini a spicchi e condiscili con olio, sale e origano. Tosta le fette di pane se vuoi servirle come accompagnamento.",
   "Sforna, lascia riposare 5 minuti e poi taglia a spicchi. Servi tiepida con l'insalata di pomodorini e il pane."
  ],
  "nota": "Perfetta anche tiepida o fredda il giorno dopo, nel panino o nella lunchbox. Per la bimba taglia a quadrotti piccoli e lascia che spezzetti lei stessa la provola filante.",
  "varianti": "Variante economica: sostituisci la provola con scamorza o mozzarella e aggiungi un pizzico di Parmigiano. Per i bambini: aggiungi prosciutto cotto a dadini.",
  "fonte": {
   "nome": "GialloZafferano - Frittata di zucchine al forno",
   "url": "https://ricette.giallozafferano.it/Frittata-di-zucchine-al-forno.html"
  },
  "foto": {
   "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Frittata02.jpg/960px-Frittata02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "pagina": "https://commons.wikimedia.org/wiki/File:Frittata02.jpg",
   "autore": "fir0002  flagstaffotos [at] gmail.com\n\t\tCanon 20D + Canon 17-40mm f/4 L",
   "lic": "GFDL 1.2"
  }
 },
 "penne-norma": {
  "nome": "Pasta alla Norma con melanzane e ricotta salata",
  "emoji": "🍆",
  "tempo": 40,
  "costo": 1,
  "prot": [
   "formaggi"
  ],
  "macro": {
   "p": "ricotta salata",
   "c": "pasta",
   "v": "melanzane, pomodoro, basilico"
  },
  "ingr": [
   [
    "Pasta corta",
    250,
    "g",
    "d"
   ],
   [
    "Melanzane",
    500,
    "g",
    "v"
   ],
   [
    "Passata di pomodoro",
    400,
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
    "Basilico",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "Olio extravergine, olio di semi di arachide per friggere, aglio, sale, pepe, zucchero (un pizzico)",
  "passi": [
   "Lava le melanzane, elimina il picciolo e tagliale a cubetti di circa 2 cm, lasciando la buccia. Mettile in uno scolapasta con una bella presa di sale e lasciale riposare 15 minuti: perdono l'acqua amara e assorbono meno olio in frittura.",
   "Nel frattempo prepara il sugo: in un tegame largo scalda 3 cucchiai di olio extravergine con 1 spicchio d'aglio schiacciato a fuoco dolce per 1 minuto, senza farlo scurire.",
   "Versa la passata, aggiungi 3-4 foglie di basilico spezzettate, un pizzico di sale e uno di zucchero (corregge l'acidita' e piace ai bambini). Cuoci a fuoco basso, semicoperto, per 15-20 minuti finche' il sugo si restringe e l'olio affiora in superficie. Poi togli l'aglio.",
   "Strizza le melanzane tamponandole con carta da cucina. Scalda in una padella dai bordi alti circa 2 cm di olio di arachide: e' pronto quando un cubetto vi sfrigola subito (circa 170 gradi).",
   "Friggi le melanzane a piccoli lotti, a fuoco medio-vivace, 4-5 minuti per lotto, girandole spesso, fino a doratura uniforme. Scolale su carta assorbente e salale appena un poco.",
   "Porta a bollore abbondante acqua salata e cuoci la pasta 1 minuto in meno rispetto al tempo indicato sulla confezione. Prima di scolare tieni da parte mezzo bicchiere di acqua di cottura.",
   "Scola la pasta e versala nel tegame del sugo, a fuoco medio, insieme a meta' delle melanzane e a un goccio di acqua di cottura. Mescola energicamente per 1 minuto: la pasta deve risultare lucida e ben legata, non asciutta.",
   "Impiatta con le melanzane rimaste sopra, una generosa grattugiata di ricotta salata (con una grattugia a fori grandi) e foglie di basilico fresco spezzate a mano. Servi subito."
  ],
  "nota": "Per la bimba taglia le melanzane piu' piccole, cosi' si sciolgono nel sugo, e grattugia la ricotta salata finissima. Puoi friggere le melanzane in anticipo e scaldarle nel sugo all'ultimo.",
  "varianti": "Versione leggera e economica: melanzane al forno a 220 gradi per 25 minuti con poco olio invece che fritte. Per i bimbi diffidenti: frulla meta' del sugo con le melanzane.",
  "fonte": {
   "nome": "GialloZafferano (blog Patty e i suoi piatti)",
   "url": "https://blog.giallozafferano.it/pattyeisuoipiatti/pasta-alla-norma-ricetta-tradizionale/"
  },
  "foto": {
   "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Pasta_alla_Norma_-_Wiki_Loves_Sicilia.jpg/960px-Pasta_alla_Norma_-_Wiki_Loves_Sicilia.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "pagina": "https://commons.wikimedia.org/wiki/File:Pasta_alla_Norma_-_Wiki_Loves_Sicilia.jpg",
   "autore": "8w9d",
   "lic": "CC0"
  }
 },
 "polpette-pure": {
  "nome": "Polpette al sugo con pure' di patate",
  "emoji": "🍝",
  "tempo": 45,
  "costo": 2,
  "prot": [
   "rossa",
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
    350,
    "g",
    "c"
   ],
   [
    "Pane",
    60,
    "g",
    "d"
   ],
   [
    "Latte",
    160,
    "ml",
    "l"
   ],
   [
    "Uova",
    1,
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
    "Piselli surgelati",
    200,
    "g",
    "s"
   ]
  ],
  "dispensa": "Olio extravergine, aglio, cipolla, sale, pepe, noce moscata (facoltativa)",
  "passi": [
   "Pela le patate, tagliale a tocchi regolari e mettile in una pentola con acqua fredda salata. Porta a bollore e cuoci 20-25 minuti, finche' una forchetta entra senza resistenza.",
   "Intanto ammolla la mollica del pane, privata della crosta e sbriciolata, in 60 ml di latte per 5 minuti, poi strizzala bene con le mani.",
   "In una ciotola amalgama carne, pane strizzato, uovo, 40 g di parmigiano, prezzemolo tritato fine, sale e pepe. Impasta rapidamente, senza maltrattare troppo la carne, che altrimenti indurisce.",
   "Forma polpette grandi come una noce (circa 18-20), bagnandoti le mani per non farle attaccare. Per la bimba falle piccole: sono piu' facili da mangiare.",
   "In un tegame scalda 2 cucchiai di olio con mezza cipolla tritata finissima e fai appassire 3 minuti a fuoco dolce. Versa la passata, mezzo bicchiere d'acqua e un pizzico di sale; porta a leggero bollore.",
   "Immergi le polpette nel sugo caldo senza rosolarle (restano piu' morbide), copri e cuoci a fuoco dolce 20-25 minuti, voltandole una sola volta con delicatezza. Sono pronte quando all'interno non c'e' piu' traccia di rosa.",
   "A 5 minuti dalla fine unisci i piselli surgelati direttamente al sugo e continua la cottura a pentola semi-coperta.",
   "Scola le patate e schiacciale subito, ancora calde, con lo schiacciapatate. Rimetti sul fuoco spento con 30 g di burro, 100 ml di latte caldo, 30 g di parmigiano, sale e un'idea di noce moscata; mescola con forza fino a un composto cremoso.",
   "Servi le polpette con il loro sugo e i piselli accanto a una generosa porzione di pure'."
  ],
  "nota": "L'impasto delle polpette si puo' preparare il giorno prima e tenere in frigo; il pure' si scalda con un goccio di latte. Per la bimba lascia il pure' un po' piu' morbido.",
  "varianti": "Economica: meta' manzo e meta' suino macinato. Per bimbi: aggiungi 2 cucchiai di ricotta all'impasto per polpette ancora piu' soffici.",
  "fonte": {
   "nome": "GialloZafferano (blog Dulcisinforno)",
   "url": "https://blog.giallozafferano.it/dulcisinforno/polpette-al-sugo/"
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
   "v": "pomodoro, basilico, insalata"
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
    450,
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
    30,
    "g",
    "l"
   ],
   [
    "Basilico",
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
    "Pomodorini",
    150,
    "g",
    "v"
   ]
  ],
  "dispensa": "Olio extravergine, aglio, cipolla, sale, pepe, aceto o limone per condire",
  "passi": [
   "Taglia la mozzarella a dadini e mettila a scolare in un colino per 15-20 minuti (meglio ancora se la prepari prima): se e' troppo umida rilascia acqua e il piatto diventa brodoso.",
   "Accendi il forno a 220 gradi in modalita' statica, con la griglia nella parte alta. Metti a bollire una pentola capiente di acqua salata.",
   "Prepara il sugo: soffriggi dolcemente in una larga padella 3 cucchiai di olio con mezza cipolla tritata finissima per 3 minuti, versa la passata, sala, aggiungi qualche foglia di basilico e cuoci 12 minuti a fuoco medio-basso.",
   "Lessa gli gnocchi in piccole quantita', per non raffreddare l'acqua: sono pronti 20-30 secondi dopo che sono tornati a galla. Scolali con la schiumarola direttamente nel sugo.",
   "Mescola delicatamente per condirli, poi aggiungi meta' della mozzarella e meta' del basilico spezzettato. Il sugo deve essere abbastanza fluido, perche' in forno si asciuga.",
   "Trasferisci in una pirofila o in 3 coccette individuali, copri con la mozzarella rimasta e il parmigiano grattugiato. Una pioggia di olio a filo sopra aiuta la doratura.",
   "Inforna per 8-10 minuti, finche' la mozzarella e' filante e in superficie compaiono macchie dorate. Se vuoi una crosticina in piu', accendi il grill per gli ultimi 2 minuti, controllando a vista.",
   "Mentre gratina, condisci l'insalata con i pomodorini a spicchi, olio, sale e un goccio di limone. Lascia riposare gli gnocchi 3 minuti fuori dal forno prima di servirli, accompagnati dall'insalata."
  ],
  "nota": "Si puo' assemblare tutto la mattina e infornare la sera: aggiungi 3-4 minuti di cottura. Aspetta qualche minuto prima di servire la bimba, la mozzarella resta rovente.",
  "varianti": "Economica: usa gnocchi surgelati o confezionati (sono ottimi) e fiordilatte al posto della mozzarella di bufala. Per bimbi: aggiungi dadini di prosciutto cotto nel sugo.",
  "fonte": {
   "nome": "GialloZafferano (blog Amici in cucina)",
   "url": "https://blog.giallozafferano.it/amicincucina/ricetta-gnocchi-alla-sorrentina-la-ricetta-originale-napoletana/"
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
    250,
    "g",
    "c"
   ],
   [
    "Radicchio rosso",
    300,
    "g",
    "v"
   ],
   [
    "Vino bianco secco",
    100,
    "ml",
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
    25,
    "g",
    "l"
   ]
  ],
  "dispensa": "Olio extravergine, cipolla, dado vegetale (per il brodo), sale, pepe",
  "passi": [
   "Prepara 1 litro di brodo vegetale sciogliendo il dado in acqua calda e tienilo sempre sul fuoco a sobbollire: un brodo bollente non interrompe la cottura del riso.",
   "Lava il radicchio, elimina il torsolo e affettalo a strisce sottili. Sbuccia la salsiccia e sgranala con le mani.",
   "In una padella ampia scalda 1 cucchiaio d'olio e rosola la salsiccia sgranata a fuoco medio-alto per 5-6 minuti, schiacciandola con la forchetta, finche' e' ben colorita. Tienine da parte un cucchiaio per decorare e trasferisci il resto in un piatto, lasciando il grasso in padella.",
   "Nello stesso grasso soffriggi mezza cipolla tritata finissima per 4 minuti a fuoco dolce, poi unisci il radicchio e fallo appassire 4-5 minuti, regolando di sale: si ammorbidisce e perde un po' dell'amaro.",
   "Alza la fiamma, versa il riso e tostalo per 2 minuti mescolando, finche' i chicchi diventano traslucidi ai bordi e sono caldi al tatto. Sfuma con il vino e lascia evaporare completamente.",
   "Aggiungi un mestolo di brodo alla volta, mescolando spesso e aspettando che sia quasi assorbito prima del successivo. La cottura dura circa 16-18 minuti a fuoco medio.",
   "A meta' cottura rimetti nel risotto la salsiccia. Assaggia il riso un paio di minuti prima del tempo: deve essere cotto fuori ma ancora un po' sodo al centro (al dente) e il risotto deve risultare all'onda, cioe' fluido.",
   "Spegni il fuoco e manteca con burro freddo a pezzetti e parmigiano, mescolando con vigore per 1 minuto. Copri e lascia riposare 2 minuti.",
   "Servi in piatti piani, decorando con la salsiccia tenuta da parte e una macinata di pepe."
  ],
  "nota": "Il radicchio ben appassito e' meno amaro: per la bimba aggiungine un po' meno e lascia piu' formaggio. Usa salsiccia non piccante.",
  "varianti": "Economica: sostituisci meta' salsiccia con un porro o una zucchina a dadini. Per bimbi: sostituisci il radicchio con zucca a cubetti, e' piu' dolce.",
  "fonte": {
   "nome": "GialloZafferano (blog I dolci di Tatam)",
   "url": "https://blog.giallozafferano.it/idolciditatam/risotto-al-radicchio-e-salsiccia/"
  }
 },
 "cotolette-tacchino": {
  "nome": "Cotolette di tacchino al forno con patate e insalata",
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
   "v": "insalata e pomodorini"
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
    120,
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
    "Latte",
    100,
    "ml",
    "l"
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
    "Insalata a foglie",
    150,
    "g",
    "v"
   ],
   [
    "Pomodorini",
    150,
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
  "dispensa": "Olio extravergine, aglio, sale, pepe, paprika dolce (facoltativa)",
  "passi": [
   "Metti le fette di tacchino in una ciotola con il latte e un pizzico di sale e lasciale a bagno 20 minuti: il latte rende la carne magra piu' tenera.",
   "Accendi il forno a 200 gradi ventilato. Pela le patate, tagliale a tocchetti di 2-3 cm e sciacquale per eliminare un po' di amido. Asciugale bene.",
   "Condisci le patate in una teglia con 3 cucchiai di olio, sale, rosmarino tritato e uno spicchio d'aglio con la buccia. Inforna sul ripiano basso per 45-50 minuti, mescolando a meta'.",
   "Se le fette sono spesse, battile leggermente con il batticarne fra due fogli di carta forno fino a circa 5-6 mm, per una cottura uniforme.",
   "Prepara tre piatti fondi: uno con farina (facoltativa), uno con le uova sbattute con un pizzico di sale e uno con pangrattato mescolato a parmigiano e a un po' di paprika. Scola e tampona le fette.",
   "Passa ogni fetta nell'uovo e poi nel pangrattato, premendo bene con le mani per farlo aderire. Adagiale su una teglia rivestita di carta forno e spruzzale con un filo d'olio.",
   "Inforna le cotolette sul ripiano alto quando le patate sono a 20 minuti dalla fine. Cuocile 18-20 minuti, girandole a meta' e ungendo di nuovo; sono pronte quando sono dorate e il succo e' limpido, non rosato.",
   "Intanto lava l'insalata, taglia i pomodorini e condiscili con olio, sale e succo di limone poco prima di servire.",
   "Fai riposare le cotolette 2 minuti, servile con le patate croccanti, l'insalata e uno spicchio di limone."
  ],
  "nota": "Si possono panare in anticipo e tenere in frigo; infornale solo al momento. Per la bimba taglia le cotolette a strisce, come dei finger food.",
  "varianti": "Economica: fettine di petto di pollo al posto del tacchino. Per bimbi: ripassale con un cucchiaio di ketchup o un velo di crema di formaggio.",
  "fonte": {
   "nome": "GialloZafferano (blog Il caldo sapore del Sud)",
   "url": "https://blog.giallozafferano.it/ilcaldosaporedelsud/cotolette-di-tacchino-al-forno/"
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
    "Limone",
    1,
    "pz",
    "v"
   ]
  ],
  "dispensa": "Olio extravergine, aglio, cipolla, sale, pepe, vino bianco o brodo di dado per bagnare",
  "passi": [
   "Tira fuori il pollo dal frigo 30 minuti prima, elimina le interiora dalla cavita', passalo sotto acqua fredda e asciugalo molto bene, anche dentro: la pelle asciutta diventa croccante.",
   "Accendi il forno a 200 gradi statico. Trita finemente rosmarino e salvia con 2 spicchi d'aglio, quindi mescola con 4 cucchiai d'olio, sale e pepe.",
   "Strofina il pollo con meta' del composto, anche sotto la pelle del petto, che puoi sollevare con le dita. Metti nella pancia mezzo limone tagliato, qualche rametto di rosmarino e uno spicchio d'aglio. Lega le zampe con uno spago da cucina.",
   "Pela patate e carote e tagliale a pezzi di 3-4 cm (le carote in modo che cuociano in tempi simili alle patate). Condiscile con il resto del composto di erbe, sale e mezza cipolla a spicchi.",
   "Disponi le verdure sul fondo di una teglia capiente e appoggia il pollo sopra, con il petto verso l'alto. Versa mezzo bicchiere di acqua o vino bianco sul fondo.",
   "Inforna per 20 minuti a 200 gradi, poi abbassa a 180 e continua per un'altra ora circa. Ogni 20 minuti bagna il pollo con il suo fondo e mescola le verdure.",
   "Il pollo e' cotto quando una coscia punta con uno stecchino rilascia un liquido limpido e, con un termometro, i 75 gradi sono raggiunti nel punto piu' spesso. Se la pelle scurisce troppo, coprila con un foglio di alluminio.",
   "Negli ultimi 10 minuti porta il forno a 220 gradi (o grill) per far dorare bene pelle e patate.",
   "Spegni e lascia riposare il pollo 10 minuti coperto con alluminio, cosi' i succhi si redistribuiscono. Trincialo a pezzi e servilo con le verdure e il fondo di cottura."
  ],
  "nota": "Le erbe si possono preparare e spalmare la sera prima, lasciando il pollo scoperto in frigo: la pelle verra' ancora piu' croccante. Gli avanzi sono ottimi freddi o sfilacciati in insalata per l'indomani.",
  "varianti": "Economica: usa 4-5 sovracosce di pollo, risparmi e cuoci in 50 minuti. Per bimbi: elimina l'aglio e usa solo una punta di rosmarino.",
  "fonte": {
   "nome": "GialloZafferano (blog Rilassarsi cucinando)",
   "url": "https://blog.giallozafferano.it/rilassarsicucinando/arrosto-di-pollo-con-patate/"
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
  "tempo": 50,
  "costo": 3,
  "prot": [
   "mare"
  ],
  "macro": {
   "p": "vongole",
   "c": "spaghetti",
   "v": "pomodorini e insalata"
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
    1000,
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
    "Pomodorini",
    150,
    "g",
    "v"
   ],
   [
    "Insalata a foglie",
    150,
    "g",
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
   "Metti le vongole a spurgare per almeno 30 minuti (meglio un'ora) in una ciotola con acqua fredda e 30 g di sale grosso per litro, al buio. Non lasciarle in acqua dolce: muoiono.",
   "Sciacquale bene sotto acqua corrente, strofinandole fra loro, e scarta quelle con il guscio rotto o aperte che non si richiudono al tatto.",
   "In una padella larga con coperchio scalda 4 cucchiai d'olio con 2 spicchi d'aglio schiacciati (e il peperoncino per gli adulti) a fuoco dolce per 2 minuti, senza far dorare l'aglio.",
   "Alza la fiamma, versa le vongole, copri e dopo 1 minuto sfuma con il vino. Cuoci con il coperchio per 3-4 minuti, scuotendo la padella, finche' tutte le vongole sono aperte. Elimina quelle rimaste chiuse.",
   "Spegni il fuoco, togli l'aglio e filtra il liquido con un colino a maglie fitte per eliminare ogni granello di sabbia. Tieni da parte meta' delle vongole sgusciate e il resto con il guscio per scenografia.",
   "Intanto porta a bollore abbondante acqua con poco sale (le vongole sono gia' salate) e cuoci gli spaghetti 3 minuti meno dei tempi indicati.",
   "Scola gli spaghetti e versali nella padella con il liquido filtrato e, se vuoi, qualche pomodorino a meta'. Cuoci a fiamma vivace per 2-3 minuti, mescolando e scuotendo, finche' la pasta e' al dente e il sugo si e' fatto cremoso. Aggiungi un po' di acqua di cottura se asciuga.",
   "Fuori dal fuoco, unisci le vongole, prezzemolo tritato, un filo d'olio crudo e una macinata di pepe. Condisci l'insalata con olio, sale e limone e servila a parte.",
   "Porta in tavola subito: la pasta alle vongole va mangiata calda, e non si serve il formaggio."
  ],
  "nota": "Per la bimba sguscia le vongole e togli ogni residuo di guscio; se le trova troppo gommose, tagliale a pezzetti. Il pane per la scarpetta del sughetto e' un piacere da non perdere.",
  "varianti": "Economica: usa vongole surgelate sgusciate o in busta (15 minuti di scongelamento) oppure telline. Per bimbi: versione in bianco, senza vino e con piu' prezzemolo fresco.",
  "fonte": {
   "nome": "GialloZafferano (blog Il chicco di mais)",
   "url": "https://blog.giallozafferano.it/ilchiccodimais/spaghetti-alle-vongole-il-segreto-per-farli-cremosi/"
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
   "p": "salsiccia di maiale e Parmigiano",
   "c": "orecchiette e pangrattato",
   "v": "broccoli"
  },
  "ingr": [
   [
    "Orecchiette",
    250,
    "g",
    "d"
   ],
   [
    "Broccoli",
    500,
    "g",
    "v"
   ],
   [
    "Salsiccia fresca",
    250,
    "g",
    "c"
   ],
   [
    "Pangrattato",
    30,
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
  "dispensa": "olio extravergine, sale, aglio, peperoncino (facoltativo, solo per gli adulti)",
  "passi": [
   "Metti sul fuoco una pentola capiente con 3 litri d'acqua. Intanto pulisci i broccoli: stacca le cimette, taglia i gambi duri e pela quelli piu' teneri, poi riduci tutto a pezzetti di 2-3 cm. Lavali e scolali.",
   "Quando l'acqua bolle, salala (circa 20 g di sale grosso) e butta i broccoli. Cuocili 6-7 minuti dal bollore: devono essere morbidi ma ancora verdi vivo. Non scolare l'acqua, ti servira' per la pasta.",
   "Mentre i broccoli cuociono, togli il budello alla salsiccia e sgranala con le mani o con una forchetta. In una padella ampia scalda 1 cucchiaio d'olio con 1 spicchio d'aglio schiacciato a fuoco medio e fai rosolare la salsiccia per 6-8 minuti, rompendo i pezzi, finche' diventa dorata e in padella restano pochi liquidi.",
   "Con una schiumarola pesca meta' dei broccoli dalla pentola e uniscili alla salsiccia. Schiacciali un po' con il dorso della forchetta: in questo modo si sfaldano e creano una cremina che avvolge la pasta. Elimina l'aglio.",
   "Porta di nuovo a bollore l'acqua dei broccoli e cuoci le orecchiette per il tempo scritto sulla confezione meno 1 minuto (di solito 10-12 minuti). Nel frattempo, in un padellino a fuoco basso, tosta il pangrattato con un cucchiaio d'olio per 3 minuti, mescolando, fino a doratura.",
   "Prima di scolare, preleva 1 mestolo d'acqua di cottura. Scola le orecchiette e versale nella padella con salsiccia e broccoli, a fuoco vivo.",
   "Manteca 1-2 minuti aggiungendo un po' di acqua di cottura, poco alla volta, finche' il condimento diventa cremoso e lega la pasta. Spegni, aggiungi il Parmigiano e mescola.",
   "Impiatta e cospargi con il pangrattato tostato, che da' una nota croccante. Aggiungi un filo d'olio a crudo e, solo per gli adulti, un po' di peperoncino."
  ],
  "nota": "Per la bimba schiaccia bene i broccoli nel condimento: cosi' li mangia senza accorgersene. Puoi cuocere i broccoli e rosolare la salsiccia anche il giorno prima.",
  "varianti": "Economica: sostituisci la salsiccia con 150 g di pancetta a cubetti. Per i bimbi: salsiccia dolce e niente peperoncino, con una manciata di Parmigiano in piu'.",
  "fonte": {
   "nome": "GialloZafferano (blog Cucino per passione)",
   "url": "https://blog.giallozafferano.it/cucinoperpassione/orecchiette-con-broccoli-e-salsiccia/"
  }
 },
 "pollo-yogurt": {
  "nome": "Pollo allo yogurt speziato con riso basmati e verdure",
  "emoji": "🍗",
  "tempo": 45,
  "costo": 2,
  "prot": [
   "bianca"
  ],
  "macro": {
   "p": "petto di pollo e yogurt",
   "c": "riso basmati",
   "v": "zucchine e carote"
  },
  "ingr": [
   [
    "Petto di pollo",
    400,
    "g",
    "c"
   ],
   [
    "Yogurt bianco intero",
    125,
    "g",
    "l"
   ],
   [
    "Riso basmati",
    200,
    "g",
    "d"
   ],
   [
    "Zucchine",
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
    8,
    "g",
    "d"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio, cipolla, dado vegetale",
  "passi": [
   "Taglia il pollo a bocconcini di 2-3 cm, eliminando le parti bianche e nervose. In una ciotola mescola lo yogurt, il curry dolce (4 g), il succo di mezzo limone, 1 spicchio d'aglio tritato finissimo, sale e 1 cucchiaio d'olio. Aggiungi il pollo, mescola e lascia marinare 15 minuti a temperatura ambiente.",
   "Intanto prepara le verdure: pela le carote e tagliale a rondelle sottili di 3 mm, taglia le zucchine a mezze rondelle. Trita mezza cipolla.",
   "Risciacqua il riso basmati sotto l'acqua fredda finche' l'acqua diventa quasi limpida: elimina l'amido e lo rende sgranato. Mettilo in una pentola con 1 cucchiaio d'olio e tostalo 1 minuto, poi versa 360 ml d'acqua calda e mezzo cucchiaino di sale.",
   "Copri e cuoci il riso a fuoco dolcissimo per 10 minuti dalla ripresa del bollore. Spegni senza sollevare il coperchio e lascialo riposare altri 8 minuti: assorbira' tutta l'acqua e sara' soffice.",
   "In una padella larga fai appassire la cipolla con 2 cucchiai d'olio per 3 minuti. Aggiungi le carote e cuoci 4 minuti, poi le zucchine con un pizzico di curry e sale. Fai saltare a fuoco vivace per 6-7 minuti: devono restare leggermente croccanti. Mettile da parte coperte.",
   "Nella stessa padella scalda 1 cucchiaio d'olio a fuoco vivo. Scola leggermente i bocconcini dall'eccesso di marinata e rosolali 4-5 minuti girandoli, finche' sono dorati su ogni lato.",
   "Abbassa il fuoco, versa la marinata rimasta con 3 cucchiai d'acqua e cuoci coperto per 5-6 minuti. Il pollo e' cotto quando, tagliando un pezzo, e' bianco all'interno e il succo e' trasparente. La salsa deve diventare una crema leggera: se si separa, e' perche' il fuoco e' troppo alto.",
   "Sgrana il riso con una forchetta. Servi il pollo con la sua salsa sopra il riso e le verdure di fianco, con uno spicchio di limone."
  ],
  "nota": "Per la bimba usa curry dolce e non piccante: lo yogurt rende il pollo morbidissimo e la salsa ricorda quella delle crocchette. Puoi marinare il pollo la mattina in frigo per un sapore piu' intenso.",
  "varianti": "Economica: usa cosce di pollo disossate al posto del petto. Per i bimbi: riduci il curry a un pizzico e aggiungi 1 cucchiaino di miele alla marinata.",
  "fonte": {
   "nome": "GialloZafferano (blog Rita amor di cucina)",
   "url": "https://blog.giallozafferano.it/ritaamordicucina/ricetta-del-pollo-allo-yogurt-e-spezie/"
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
    "Uova",
    2,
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
  "dispensa": "olio extravergine, sale, pepe, aglio, noce moscata",
  "passi": [
   "Accendi il forno statico a 200 C. Togli la pasta sfoglia dal frigo, cosi' si ammorbidisce e si srotola senza spaccarsi.",
   "Metti gli spinaci surgelati ancora congelati in una padella con 1 cucchiaio d'olio e 1 spicchio d'aglio schiacciato. Copri e cuoci a fuoco medio per 8 minuti, poi scopri e fai evaporare l'acqua per altri 3 minuti, mescolando.",
   "Trasferisci gli spinaci in un colino, elimina l'aglio e strizzali bene premendo con un cucchiaio. Questo e' il trucco per non avere una torta bagnata: devono risultare asciutti. Tritali grossolanamente con un coltello.",
   "In una ciotola lavora la ricotta con una forchetta, aggiungi 2 uova (tieni da parte 1 cucchiaio di uovo sbattuto se vuoi spennellare), il Parmigiano, una grattata di noce moscata, sale e pepe. Unisci gli spinaci e mescola bene.",
   "Srotola la sfoglia con la sua carta forno dentro una teglia da 24 cm, lasciando il bordo che sporge. Bucherella il fondo con una forchetta.",
   "Versa il ripieno e livellalo. Ripiega il bordo verso l'interno, in modo rustico, e spennella la pasta con un po' di uovo o latte per farla dorare.",
   "Inforna nel terzo basso del forno e cuoci 25-30 minuti, finche' il bordo e' ben dorato e il ripieno e' sodo: se scuoti la teglia non deve ondeggiare.",
   "Lascia riposare 5 minuti prima di tagliare, cosi' il ripieno si compatta. Servi con insalata condita con olio e sale e il pane."
  ],
  "nota": "Si prepara il ripieno la sera prima e si inforna al volo. La bimba puo' aiutarti a ripiegare il bordo e a spennellare.",
  "varianti": "Economica: usa 150 g di pasta sfoglia fatta con farina e olio (pasta matta) o sfoglia gia' pronta in offerta. Per i bimbi: aggiungi 80 g di prosciutto cotto a dadini nel ripieno.",
  "fonte": {
   "nome": "GialloZafferano (blog Pelle di pollo)",
   "url": "https://blog.giallozafferano.it/pelledipollo/ricetta-torta-salata-con-ricotta-e-spinaci/"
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
   "v": "rucola e pomodorini"
  },
  "ingr": [
   [
    "Farina",
    300,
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
    "Lievito istantaneo per torte salate",
    0.5,
    "bustina",
    "d"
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
    "Pomodorini",
    200,
    "g",
    "v"
   ]
  ],
  "dispensa": "sale, olio extravergine, acqua tiepida",
  "passi": [
   "Versa a fontana sul piano di lavoro 300 g di farina con mezza bustina di lievito istantaneo e 1 cucchiaino raso di sale (circa 6 g). Aggiungi lo strutto a pezzetti, a temperatura ambiente.",
   "Strofina farina e strutto tra le dita finche' non senti piu' grumi e il composto sembra sabbia grossa. E' il passaggio che rende la piadina friabile e morbida.",
   "Versa a poco a poco circa 150 ml d'acqua tiepida impastando. Lavora 5-6 minuti finche' l'impasto e' liscio, elastico e non appiccica. Se e' secco aggiungi acqua a cucchiaini, se e' molle un po' di farina.",
   "Forma una palla, avvolgila nella pellicola e lasciala riposare 20 minuti a temperatura ambiente: senza questo riposo si ritira quando la stendi.",
   "Intanto lava la rucola e tagliali a meta' i pomodorini, condendoli con olio e un pizzico di sale. Tieni pronti stracchino e prosciutto.",
   "Dividi l'impasto in 6 palline da circa 80 g. Stendi ciascuna con il mattarello in un disco sottile di 2-3 mm (circa 20 cm), con un po' di farina sul piano. Bucherella con una forchetta per evitare grosse bolle.",
   "Scalda bene una padella antiaderente o una piastra a fuoco medio-alto, senza olio. Cuoci ogni piadina 1 minuto e mezzo per lato: sono pronte quando compaiono macchioline scure e qualche bolla. Se si bruciano troppo presto, abbassa il fuoco. Tienile impilate coperte da un canovaccio, restano morbide.",
   "Spalma meta' di ciascuna piadina calda con lo stracchino (che si scioglie), aggiungi prosciutto, rucola e pomodorini, chiudi a mezzaluna e servi subito."
  ],
  "nota": "L'impasto si stende in un attimo: la bimba puo' formare le palline e decidere il ripieno della sua. Le piadine avanzate si congelano tra fogli di carta forno.",
  "varianti": "Senza strutto: usa 50 ml di olio extravergine e 100 ml di acqua e mezzo bicchiere di latte. Per i bimbi: ripieno di sola mozzarella e prosciutto, rucola a parte.",
  "fonte": {
   "nome": "GialloZafferano (blog Dulcis in forno)",
   "url": "https://blog.giallozafferano.it/dulcisinforno/piadina-romagnola/"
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
  "tempo": 60,
  "costo": 3,
  "prot": [
   "mare"
  ],
  "macro": {
   "p": "frutti di mare",
   "c": "riso",
   "v": "zucchine e pomodorini"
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
    400,
    "g",
    "s"
   ],
   [
    "Zucchine",
    200,
    "g",
    "v"
   ],
   [
    "Pomodorini",
    150,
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
   ],
   [
    "Burro",
    20,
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
  "dispensa": "olio extravergine, sale, pepe, aglio, cipolla, dado vegetale",
  "passi": [
   "Scongela i frutti di mare in frigo la notte prima o per 1 ora in una ciotola d'acqua fredda. Scolali e tamponali bene con carta assorbente: l'acqua in eccesso renderebbe il risotto slavato.",
   "Prepara 900 ml di brodo vegetale con il dado e tienilo caldo a fuoco basso. Taglia le zucchine a cubetti da 1 cm e i pomodorini a quarti. Trita finemente mezza cipolla e un po' di prezzemolo.",
   "In una padella larga scalda 2 cucchiai d'olio con 1 spicchio d'aglio schiacciato. Aggiungi i frutti di mare, alza il fuoco e fai saltare 2-3 minuti, poi sfuma con 40 ml di vino. Quando e' evaporato togli meta' dei frutti di mare con il loro liquido e tienili da parte, e lascia gli altri in padella a cuocere altri 3 minuti.",
   "In una casseruola scalda 2 cucchiai d'olio e fai appassire la cipolla per 4 minuti a fuoco dolce, senza farla scurire. Aggiungi il riso e tostalo 2 minuti mescolando: i chicchi devono diventare caldi e traslucidi, con il centro ancora bianco.",
   "Sfuma con i restanti 40 ml di vino e lascialo evaporare del tutto. Unisci la passata, i pomodorini, le zucchine e il contenuto della padella dei frutti di mare cotti per 3 minuti (senza l'aglio).",
   "Cuoci aggiungendo il brodo a mestoli, solo quando il precedente e' stato assorbito, mescolando spesso e tenendo la fiamma media. Il risotto cuoce circa 16-18 minuti.",
   "Due minuti prima della fine unisci i frutti di mare tenuti da parte con il loro liquido: cuocendo poco restano morbidi e non gommosi.",
   "Spegni, aggiungi il burro freddo a pezzetti e mescola energicamente per 1 minuto: e' la mantecatura che rende il risotto all'onda. Copri e lascia riposare 2 minuti. Cospargi con prezzemolo e scorza di limone grattugiata e servi subito."
  ],
  "nota": "Il risotto e' pronto quando e' cremoso e il chicco ha ancora un piccolo cuore al dente. Non usare formaggio su questo risotto, copre il sapore del mare.",
  "varianti": "Economica: usa un mix di frutti di mare in offerta e aggiungi 100 g di gamberetti surgelati sgusciati. Per i bimbi: taglia i frutti di mare piccoli e leva i pezzi piu' gommosi dal piatto della bimba.",
  "fonte": {
   "nome": "GialloZafferano (blog Sapore di Arianna)",
   "url": "https://blog.giallozafferano.it/saporediarianna/risotto-ai-frutti-di-mare-surgelati-cremoso/"
  }
 },
 "calzoni": {
  "nome": "Calzoni al forno ripieni di prosciutto cotto, mozzarella e ricotta con insalata",
  "emoji": "🥟",
  "tempo": 120,
  "costo": 2,
  "prot": [
   "salumi",
   "formaggi"
  ],
  "macro": {
   "p": "prosciutto cotto, mozzarella e ricotta",
   "c": "impasto da pizza",
   "v": "insalata, carote e pomodorini"
  },
  "ingr": [
   [
    "Farina",
    400,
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
    200,
    "g",
    "l"
   ],
   [
    "Passata di pomodoro",
    100,
    "ml",
    "d"
   ],
   [
    "Parmigiano",
    30,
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
    "Pomodorini",
    150,
    "g",
    "v"
   ],
   [
    "Carote",
    100,
    "g",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, zucchero, origano",
  "passi": [
   "In una ciotola sciogli il lievito di birra secco (7 g) in 250 ml d'acqua tiepida con 1 cucchiaino di zucchero e attendi 5 minuti. Aggiungi 400 g di farina, 1 cucchiaino di sale e 2 cucchiai d'olio.",
   "Impasta 8-10 minuti sul piano infarinato finche' e' liscio, elastico e si stacca dalle mani. Se e' troppo appiccicoso aggiungi farina a cucchiai.",
   "Forma una palla, mettila in una ciotola unta, copri con pellicola e lascia lievitare in un luogo tiepido (forno spento con la luce accesa) per 1 ora, finche' raddoppia di volume.",
   "Prepara il ripieno: scola la mozzarella tagliata a dadini e lasciala in un colino 30 minuti, altrimenti rilascia acqua. Mescola la ricotta con il Parmigiano, pepe e un pizzico di sale. Taglia il prosciutto cotto a striscioline.",
   "Accendi il forno a 220 C (statico) con una teglia dentro. Sgonfia l'impasto, dividilo in 4 parti e stendi ciascuna in un disco di 20 cm di diametro e 3-4 mm di spessore.",
   "Spalma poca passata sulla meta' di ogni disco, lasciando 2 cm di bordo libero. Aggiungi ricotta, mozzarella, prosciutto e un pizzico di origano. Non esagerare con il ripieno, o i calzoni si aprono in cottura.",
   "Inumidisci il bordo con un dito bagnato, ripiega il disco a mezzaluna e sigilla premendo e ripiegando il bordo (o con i rebbi di una forchetta). Fai 2 forellini sulla superficie per fare uscire il vapore e spennella con olio.",
   "Metti i calzoni su carta forno sulla teglia calda e cuoci 18-20 minuti, finche' sono gonfi e dorati. Lasciali intiepidire 5 minuti, perche' la mozzarella interna e' bollente.",
   "Servi con insalata mista condita con olio, sale e pomodorini a spicchi e carote a julienne."
  ],
  "nota": "Prepara l'impasto di mattina: lievita lentamente in frigo e ti serve solo stenderlo. La bimba puo' farcire un calzone mini tutto suo.",
  "varianti": "Economica: usa l'impasto della pizza comprato dal panettiere e mozzarella per pizza a cubetti. Per i bimbi: ripieno di sola ricotta e prosciutto, senza pomodoro.",
  "fonte": {
   "nome": "GialloZafferano (blog La cucina di Vane)",
   "url": "https://blog.giallozafferano.it/lacucinadivane/ricetta-calzone-al-forno/"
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
  "tempo": 120,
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
    "Spezzatino di manzo",
    500,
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
    "Carote",
    150,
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
    200,
    "ml",
    "d"
   ],
   [
    "Farina",
    15,
    "g",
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
   "Asciuga bene i pezzi di manzo con carta assorbente: la carne umida non rosola, lessa. Infarinali leggermente passandoli in 15 g di farina e scuoti l'eccesso.",
   "Trita finemente mezza cipolla, la carota e il sedano. In una casseruola dal fondo spesso scalda 3 cucchiai d'olio e fai appassire il trito per 5 minuti a fuoco dolce, finche' e' morbido e dorato.",
   "Alza il fuoco e aggiungi la carne a meta' alla volta, per non abbassare la temperatura. Falla rosolare 8-10 minuti, girandola, finche' ogni lato e' ben colorito: questo da' il sapore profondo allo spezzatino.",
   "Versa la passata diluita con un mestolo d'acqua calda, aggiungi un rametto di rosmarino, sale e pepe. Porta a leggero bollore, copri e cuoci a fuoco bassissimo per 60-70 minuti, mescolando ogni tanto e aggiungendo acqua calda (o brodo) se asciuga troppo.",
   "Dopo un'ora controlla la carne: e' pronta quando si taglia con la forchetta senza resistenza. Se e' ancora dura prolunga di 15-20 minuti. Aggiungi i piselli surgelati e cuoci altri 15 minuti scoperto, facendo restringere il sugo.",
   "Mentre lo spezzatino finisce, prepara la polenta: porta a bollore 900 ml d'acqua con 1 cucchiaio di sale. Versa a pioggia 220 g di farina per polenta mescolando con una frusta per evitare i grumi.",
   "Abbassa la fiamma e cuoci mescolando spesso con un cucchiaio di legno per il tempo indicato sulla confezione (da 8 minuti per la precotta a 40 per la tradizionale). E' pronta quando si stacca dalle pareti della pentola. Unisci il Parmigiano e un filo d'olio.",
   "Servi la polenta calda in piatti fondi con lo spezzatino e il suo sugo sopra."
  ],
  "nota": "Lo spezzatino e' ancora piu' buono il giorno dopo: preparalo in anticipo e scaldalo piano. Per la bimba taglia la carne in pezzetti piccoli con il cucchiaio.",
  "varianti": "Economica: usa muscolo o reale di manzo, che cuoce di piu' ma costa meno. Per i bimbi: sostituisci la polenta con purè di patate cremoso.",
  "fonte": {
   "nome": "GialloZafferano (blog Dulcis in forno)",
   "url": "https://blog.giallozafferano.it/dulcisinforno/spezzatino-di-manzo/"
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
  "tempo": 90,
  "costo": 1,
  "prot": [
   "legumi",
   "formaggi"
  ],
  "macro": {
   "p": "fagioli, piselli e formaggio dei crostoni",
   "c": "orzo, patate e pane",
   "v": "carote, zucchine, sedano e piselli"
  },
  "ingr": [
   [
    "Orzo perlato",
    120,
    "g",
    "d"
   ],
   [
    "Fagioli cannellini cotti",
    240,
    "g",
    "d"
   ],
   [
    "Patate",
    250,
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
    "Zucchine",
    200,
    "g",
    "v"
   ],
   [
    "Sedano",
    2,
    "costa",
    "v"
   ],
   [
    "Piselli surgelati",
    100,
    "g",
    "s"
   ],
   [
    "Passata di pomodoro",
    100,
    "ml",
    "d"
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
    40,
    "g",
    "l"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio, cipolla, dado vegetale",
  "passi": [
   "Pela le patate e le carote, lava le zucchine e il sedano. Taglia tutte le verdure a cubetti di circa 1 cm: la dimensione uniforme garantisce la stessa cottura. Trita mezza cipolla.",
   "Scola i fagioli cannellini dal liquido e sciacquali sotto l'acqua fredda per eliminare il sapore del liquido di conserva.",
   "In una pentola alta scalda 3 cucchiai d'olio e fai appassire cipolla, sedano e carote per 6 minuti a fuoco medio. Aggiungi le patate e cuoci altri 2 minuti, poi unisci la passata e mescola.",
   "Versa 1,5 litri d'acqua calda con 1 cucchiaio di dado vegetale, porta a bollore, copri e cuoci a fuoco dolce per 30 minuti.",
   "Aggiungi l'orzo perlato (non serve ammollo), le zucchine e meta' dei fagioli. Cuoci altri 25-30 minuti, mescolando ogni tanto: se la zuppa si addensa troppo, allunga con acqua calda.",
   "Schiaccia gli altri fagioli con una forchetta e uniscili con i piselli surgelati 10 minuti prima della fine: i fagioli schiacciati danno cremosita' al brodo.",
   "Prepara i crostoni: accendi il grill del forno a 200 C. Taglia il pane a fette spesse 1 cm, condiscile con un filo d'olio e coprile con mozzarella a fettine e Parmigiano grattugiato.",
   "Gratina 5-6 minuti sotto il grill, finche' il formaggio e' fuso e dorato. Controlla spesso perche' si brucia in fretta.",
   "Il minestrone e' pronto quando l'orzo e' tenero e le verdure sono morbide ma non sfatte. Spegni, aggiusta di sale, aggiungi un filo d'olio a crudo e lascia riposare 5 minuti. Servi caldo con i crostoni."
  ],
  "nota": "Il minestrone migliora il giorno dopo e si congela in porzioni: cucinane il doppio. La bimba puo' intingere i crostoni nella zuppa.",
  "varianti": "Economica: usa fagioli secchi ammollati (piu' economici) e verdure di stagione. Per i bimbi: frulla meta' del minestrone per renderlo cremoso e nascondere le verdure.",
  "fonte": {
   "nome": "GialloZafferano (blog Adatta la ricetta)",
   "url": "https://blog.giallozafferano.it/adattalaricetta/zuppa-di-verdure-e-legumi-con-orzo/"
  },
  "foto": {
   "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Minestrone_soup.jpg/960px-Minestrone_soup.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "pagina": "https://commons.wikimedia.org/wiki/File:Minestrone_soup.jpg",
   "autore": "Katrin Morenz from Aachen, Deutschland",
   "lic": "CC BY-SA 2.0"
  }
 },
 "rigatoni-ricotta": {
  "nome": "Rigatoni al pomodoro e ricotta infornata",
  "emoji": "🍝",
  "tempo": 45,
  "costo": 1,
  "prot": [
   "formaggi"
  ],
  "macro": {
   "p": "Ricotta e mozzarella",
   "c": "Rigatoni",
   "v": "Zucchine e pomodoro"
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
    "Zucchine",
    300,
    "g",
    "v"
   ],
   [
    "Basilico",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, cipolla, zucchero",
  "passi": [
   "Accendi il forno a 200 gradi statico. Metti sul fuoco una pentola capiente con 3 litri d'acqua: servira' per la pasta.",
   "Trita finemente mezza cipolla e falla appassire in 3 cucchiai d'olio a fuoco dolce per 5 minuti, senza farla colorire. Se si scurisce diventa amara.",
   "Lava le zucchine, tagliale a cubetti di circa un centimetro e uniscile alla cipolla. Alza la fiamma a media e rosolale 5 minuti, mescolando, finche' sono appena dorate ai bordi.",
   "Versa la passata, mezzo cucchiaino di zucchero per togliere l'acidita', un pizzico di sale e qualche foglia di basilico spezzata. Cuoci con coperchio socchiuso per 12 minuti: il sugo deve restare fluido ma non acquoso.",
   "Intanto sala l'acqua e lessa i rigatoni dandogli solo meta' del tempo scritto sulla confezione, circa 6-7 minuti: finiranno la cottura nel forno. Scolali tenendo da parte un mestolino di acqua di cottura.",
   "In una ciotola lavora la ricotta con una forchetta, un pizzico di sale, pepe e due cucchiai di Parmigiano finche' e' cremosa. Taglia la mozzarella a dadini e falla sgocciolare su un colino.",
   "Unisci i rigatoni al sugo, aggiungi meta' della ricotta e la mozzarella e mescola, allungando con un po' di acqua di cottura se e' asciutto. Versa in una teglia unta.",
   "Distribuisci sopra il resto della ricotta a cucchiaiate, spolvera con il Parmigiano rimasto e inforna per 12-15 minuti, fino a quando la superficie e' dorata e ai bordi il sugo borbotta.",
   "Fai riposare 5 minuti fuori dal forno: la pasta si assesta e si taglia a porzioni senza sfaldarsi. Completa con basilico fresco."
  ],
  "nota": "Per la bimba puoi frullare le zucchine nel sugo con il minipimer, cosi' le mangia senza accorgersene. Puoi preparare la teglia al mattino e infornarla la sera, aggiungendo 5 minuti.",
  "varianti": "Economica: sostituisci la mozzarella con un po' di Parmigiano in piu'; per i bimbi: pasta piu' piccola, tipo mezze maniche, e sugo frullato.",
  "fonte": {
   "nome": "Fatto in casa da Benedetta - Rigatoni al forno",
   "url": "https://www.fattoincasadabenedetta.it/ricetta/rigatoni-al-forno/"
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
   "v": "Piselli, carota e sedano"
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
    500,
    "g",
    "v"
   ],
   [
    "Piselli surgelati",
    250,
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
    "Sedano",
    1,
    "costa",
    "v"
   ],
   [
    "Passata di pomodoro",
    200,
    "ml",
    "d"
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
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, cipolla, dado vegetale",
  "passi": [
   "Taglia il tacchino a bocconcini di 2-3 centimetri, eliminando eventuali pezzi di cartilagine. Tamponali con carta da cucina: se sono umidi non si rosolano ma bollono.",
   "Passa i bocconcini in un cucchiaio di farina scuotendoli bene. La farina darà un sugo leggermente legato e una crosticina saporita.",
   "Trita cipolla, carota e sedano molto fini e falli appassire in 3 cucchiai d'olio in un tegame largo, a fuoco medio-basso, per 6 minuti, finche' il soffritto e' morbido e dorato.",
   "Alza il fuoco e aggiungi il tacchino. Rosolalo 5 minuti, girandolo, finche' non e' piu' rosa all'esterno su tutti i lati.",
   "Versa la passata e circa 250 ml di acqua calda in cui hai sciolto un pezzetto di dado. Aggiungi un rametto di rosmarino, copri e cuoci a fiamma bassa per 10 minuti.",
   "Pela le patate e tagliale a tocchetti di 2 centimetri. Uniscile al tacchino, aggiusta di sale e prosegui con il coperchio per 15 minuti, mescolando una volta a meta'.",
   "Quando mancano 8-10 minuti, aggiungi i piselli ancora surgelati. Se il sugo si e' ristretto troppo, allungalo con un mestolino d'acqua calda.",
   "E' pronto quando una forchetta entra senza sforzo nel tacchino e nelle patate, e il sugo e' denso e lucido. Togli il rosmarino e lascia riposare 3 minuti prima di servire."
  ],
  "nota": "Usa le cosce e non il petto: restano morbide anche dopo la cottura in umido, perfette per una bimba di 7 anni. Il giorno dopo e' ancora piu' buono, quindi puoi raddoppiare le dosi.",
  "varianti": "Economica: usa pollo (sovracosce) al posto del tacchino; per i bimbi: schiaccia qualche patata nel sugo per renderlo piu' cremoso.",
  "fonte": {
   "nome": "Fatto in casa da Benedetta - Spezzatino con piselli",
   "url": "https://www.fattoincasadabenedetta.it/ricetta/spezzatino-con-piselli/"
  }
 },
 "pasta-fagioli": {
  "nome": "Pasta e fagioli",
  "emoji": "🫘",
  "tempo": 40,
  "costo": 1,
  "prot": [
   "legumi"
  ],
  "macro": {
   "p": "Fagioli borlotti",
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
    150,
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
  "dispensa": "olio extravergine, sale, pepe, aglio, cipolla, dado vegetale",
  "passi": [
   "Scola i fagioli e sciacquali sotto l'acqua fredda per eliminare il liquido di conservazione, che e' troppo salato e un po' viscido.",
   "Trita finemente mezza cipolla, la carota e il sedano. Falli stufare in 4 cucchiai d'olio in una pentola, a fuoco dolce, per 8 minuti, finche' il soffritto e' ben morbido.",
   "Aggiungi uno spicchio d'aglio schiacciato e un rametto di rosmarino, mescola per un minuto, poi versa la passata e lasciala restringere 3 minuti.",
   "Unisci i fagioli e 800 ml di acqua calda con mezzo dado sciolto. Porta a bollore e cuoci a fiamma media per 10 minuti.",
   "Togli l'aglio e il rosmarino. Con il minipimer frulla circa un terzo del contenuto direttamente in pentola: questo e' il trucco per ottenere una minestra cremosa senza panna.",
   "Aggiungi gli spinaci surgelati e riporta a bollore. Versa la pasta corta e cuocila direttamente nella minestra per il tempo indicato sulla confezione, mescolando spesso perche' non si attacchi sul fondo.",
   "Se la minestra si addensa troppo, allunga con acqua calda: la pasta continua ad assorbire anche dopo la cottura. Deve risultare cremosa ma ancora scorrevole, non un purè.",
   "Spegni, copri e lascia riposare 5 minuti. Servi con pepe, un filo d'olio crudo e Parmigiano grattugiato."
  ],
  "nota": "Per la bimba frulla un po' di piu' la zuppa e togli il rosmarino: cosi' non trova pezzetti verdi. Se avanza, il giorno dopo si addensa e si scalda con un goccio d'acqua.",
  "varianti": "Economica: usa i fagioli secchi ammollati la sera prima, costano meta'; con le croste di Parmigiano nella pentola il gusto migliora.",
  "fonte": {
   "nome": "Il Cucchiaio d'Argento - Pasta e fagioli",
   "url": "https://www.cucchiaio.it/ricetta/ricetta-pasta-fagioli/"
  },
  "foto": {
   "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Pasta_e_fagioli_cannellini.jpg/960px-Pasta_e_fagioli_cannellini.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "pagina": "https://commons.wikimedia.org/wiki/File:Pasta_e_fagioli_cannellini.jpg",
   "autore": "Spinoziano",
   "lic": "CC BY-SA 4.0"
  }
 },
 "pesce-cartoccio": {
  "nome": "Nasello al cartoccio con verdure e patate",
  "emoji": "🐟",
  "tempo": 45,
  "costo": 2,
  "prot": [
   "pesce"
  ],
  "macro": {
   "p": "Nasello",
   "c": "Patate",
   "v": "Zucchine, carote e pomodorini"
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
    "Zucchine",
    200,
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
    "Pomodorini",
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
   "Accendi il forno a 200 gradi statico. Se il nasello e' surgelato, scongelalo in frigo la notte prima oppure in acqua fredda nella busta chiusa per 20 minuti; poi tamponalo bene con carta da cucina.",
   "Pela le patate e le carote, affettale sottili, circa 3 millimetri. Lessa le patate e le carote in acqua salata bollente per 5 minuti: cosi' saranno morbide al momento giusto insieme al pesce.",
   "Taglia le zucchine a rondelle sottili e i pomodorini a meta'. Trita il prezzemolo con mezzo spicchio d'aglio.",
   "Ritaglia 3 fogli di carta forno grandi circa 40 centimetri e disponi al centro di ciascuno un letto di patate, carote e zucchine, in modo da fare una base uniforme. Condisci con sale e un filo d'olio.",
   "Appoggia sopra un filetto di nasello (taglia a pezzi il piu' grande per avere porzioni simili), sala leggermente, aggiungi i pomodorini, il trito di prezzemolo, il succo di mezzo limone e un cucchiaio d'olio.",
   "Chiudi il cartoccio portando insieme i lembi lunghi, piegali due volte e ripiega le estremita' a caramella: non deve uscire vapore, perche' e' proprio il vapore che cuoce il pesce.",
   "Sistema i cartocci su una teglia e inforna per 18-20 minuti, finche' la carta e' gonfia e leggermente dorata.",
   "Porta in tavola i cartocci chiusi e aprili a tavola per far sentire il profumo: il pesce e' cotto quando la polpa e' bianca e si sfalda facilmente con la forchetta. Servi con uno spicchio di limone."
  ],
  "nota": "Prima di servire alla bimba controlla bene che non ci siano lische rimaste, passando le dita sul filetto. Fai il cartoccio piu' piccolo per lei: la scena di aprire un pacchetto la diverte.",
  "varianti": "Economica: usa merluzzo surgelato in filetti singoli; per i bimbi: sostituisci i pomodorini con piselli surgelati e togli l'aglio.",
  "fonte": {
   "nome": "Il Cucchiaio d'Argento - Tranci di nasello al forno con patate",
   "url": "https://www.cucchiaio.it/ricetta/tranci-di-nasello-al-forno-con-patate/"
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
    "Pomodorini",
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
    "Basilico",
    1,
    "mazzetto",
    "v"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, cipolla, origano",
  "passi": [
   "Trita finemente mezza cipolla e falla appassire in 3 cucchiai d'olio in una padella larga con coperchio, a fuoco dolce, per 5 minuti: deve diventare trasparente, non scurire.",
   "Versa la passata, aggiungi un pizzico di sale e qualche foglia di basilico. Cuoci a fuoco medio per 12-15 minuti con il coperchio socchiuso, finche' il sugo e' denso e quando passi il cucchiaio sul fondo lascia una striscia.",
   "Intanto prepara l'insalata: lava le foglie e asciugale bene, taglia i pomodorini a meta' e grattugia la carota. Condisci solo all'ultimo con olio e sale.",
   "Quando il sugo e' pronto, abbassa il fuoco e incorpora la ricotta a cucchiaiate: fara' un sugo piu' dolce e cremoso, perfetto per i piu' piccoli.",
   "Con il dorso del cucchiaio forma 6 piccole fossette nel sugo. Rompi ogni uovo prima in una tazzina e fallo scivolare delicatamente in una fossetta, cosi' eviti i gusci e non rompi i tuorli.",
   "Sala leggermente gli albumi, copri e cuoci a fuoco molto basso per 5-6 minuti, finche' gli albumi sono bianchi e opachi. I tuorli saranno ancora morbidi; per la bimba prolunga di 2 minuti e saranno sodi.",
   "Mentre le uova cuociono, tosta il pane a fette nel tostapane o in forno a 200 gradi per 5 minuti, fino a doratura.",
   "Porta la padella direttamente in tavola con un pizzico di origano e pepe. Si mangia facendo la scarpetta con il pane tostato, accompagnata dall'insalata."
  ],
  "nota": "Cuoci le uova della bimba un po' di piu', fino a tuorlo sodo, e dille che il pane e' la barchetta per il sugo. Il sugo si puo' fare in anticipo: scaldalo e aggiungi le uova all'ultimo.",
  "varianti": "Economica: salta la ricotta e usa passata pura; per i bimbi: omettendo il peperoncino e frullando il sugo, e' piu' liscio.",
  "fonte": {
   "nome": "Fatto in casa da Benedetta - Uova al purgatorio",
   "url": "https://www.fattoincasadabenedetta.it/ricetta/uova-al-purgatorio/"
  }
 },
 "piselli-seppie": {
  "nome": "Seppie con piselli e polenta",
  "emoji": "🦑",
  "tempo": 100,
  "costo": 2,
  "prot": [
   "mare"
  ],
  "macro": {
   "p": "Seppie",
   "c": "Polenta",
   "v": "Piselli, carota e sedano"
  },
  "ingr": [
   [
    "Seppie pulite",
    700,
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
    200,
    "ml",
    "d"
   ],
   [
    "Vino bianco secco",
    100,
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
  "dispensa": "olio extravergine, sale, pepe, aglio, cipolla",
  "passi": [
   "Se le seppie sono surgelate, scongelale in frigo la notte prima. Sciacquale, tamponale e tagliale a listarelle larghe 1 centimetro e lunghe circa 4: se sono grandi la cottura sara' piu' lunga, quindi tagliale piu' piccole.",
   "Trita mezza cipolla, la carota e il sedano finemente. Falli rosolare in 4 cucchiai d'olio con uno spicchio d'aglio schiacciato in un tegame ampio, a fuoco medio-basso, per 8 minuti.",
   "Alza la fiamma, aggiungi le seppie e rosolale 5 minuti: perderanno acqua, aspetta che evapori quasi del tutto prima di proseguire.",
   "Sfuma con il vino bianco e lascia evaporare 3-4 minuti, finche' non senti piu' l'odore di alcol.",
   "Aggiungi la passata diluita con un bicchiere d'acqua, copri e cuoci a fiamma bassissima per 35-40 minuti, mescolando ogni tanto. Non salare ancora: il sale ora indurirebbe i piselli.",
   "Aggiungi i piselli surgelati e cuoci altri 15-20 minuti. Le seppie sono pronte quando la forchetta entra senza resistenza e il sugo e' denso; se serve, togli il coperchio per restringerlo. Sala ora e togli l'aglio.",
   "Prepara la polenta 15 minuti prima di servire: porta a bollore 800 ml d'acqua salata, versa la farina a pioggia mescolando con la frusta e cuoci a fuoco basso per il tempo indicato sulla confezione, mescolando di frequente.",
   "La polenta e' pronta quando si stacca dalle pareti della pentola. Versane un mestolo in ogni piatto, fai un incavo e riempilo con seppie e piselli.",
   "Completa con prezzemolo tritato e un filo d'olio a crudo."
  ],
  "nota": "Per la bimba taglia le seppie in pezzetti piccoli: la polenta morbida compensa la masticazione. Il sugo si puo' preparare il giorno prima, riscaldando con un goccio d'acqua.",
  "varianti": "Economica: usa calamari o seppioline surgelate; per i bimbi: servi sul riso o su pastina invece della polenta.",
  "fonte": {
   "nome": "Fatto in casa da Benedetta - Seppie in umido con piselli",
   "url": "https://www.fattoincasadabenedetta.it/ricetta/seppie-in-umido-con-piselli/"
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
    100,
    "g",
    "c"
   ],
   [
    "Uova",
    4,
    "pz",
    "l"
   ],
   [
    "Pecorino romano",
    50,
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
   "Lava i finocchi, elimina le barbe e il torsolo duro e affettali sottilissimi. Mettili in acqua fredda con ghiaccio per 15 minuti: diventano croccanti e meno amari. Poi scolali e asciugali.",
   "Condiscili con il succo di mezzo limone, olio, sale e pepe e lasciali da parte in frigo.",
   "Metti a bollire 3 litri d'acqua. Taglia il guanciale a listarelle spesse circa mezzo centimetro, eliminando la cotenna dura.",
   "Prepara la crema: in una ciotola rompi 2 uova intere piu' 2 tuorli (conserva gli albumi per una frittata), aggiungi il pecorino grattugiato e abbondante pepe macinato al momento. Mescola con la forchetta fino a ottenere una crema densa.",
   "Rosola il guanciale in una padella ampia senza olio, a fuoco medio-basso, per 8-10 minuti, finche' e' dorato e croccante fuori e il grasso si e' sciolto. Spegni e lascialo nel suo grasso.",
   "Sala l'acqua e lessa gli spaghetti 1 minuto meno del tempo scritto sulla confezione. Prima di scolare, tieni da parte una tazza d'acqua di cottura.",
   "Scola e versa la pasta nella padella con il guanciale, fuori dal fuoco. Mescola 30 secondi per insaporire, poi lascia intiepidire 1 minuto: se la padella e' troppo calda le uova si strapazzano.",
   "Aggiungi la crema d'uovo e mescola vivacemente, aggiungendo 2-3 cucchiai d'acqua di cottura per ottenere una salsa liscia e lucida che avvolge la pasta.",
   "Impiatta subito con una macinata di pepe e un po' di pecorino. Servi con l'insalata di finocchi a parte."
  ],
  "nota": "Per la bimba usa meno pepe e cuoci la sua porzione 30 secondi in piu' sul fuoco bassissimo, cosi' l'uovo e' ben cotto. Mescola sempre fuori dal fuoco: e' il segreto per non fare la frittata.",
  "varianti": "Economica: sostituisci il guanciale con la pancetta tesa; per i bimbi: aggiungi meta' Parmigiano e meta' pecorino per un sapore piu' dolce.",
  "fonte": {
   "nome": "Il Cucchiaio d'Argento - Spaghetti alla carbonara",
   "url": "https://www.cucchiaio.it/ricetta/ricetta-spaghetti-carbonara/"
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
  "tempo": 120,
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
    "Latte",
    250,
    "ml",
    "l"
   ],
   [
    "Burro",
    20,
    "g",
    "l"
   ],
   [
    "Vino bianco secco",
    100,
    "ml",
    "d"
   ]
  ],
  "dispensa": "olio extravergine, sale, pepe, aglio",
  "passi": [
   "Tira fuori l'arista dal frigo almeno 30 minuti prima: la carne a temperatura ambiente cuoce in modo uniforme. Accendi il forno a 180 gradi statico.",
   "Legala con lo spago da cucina a distanza di 3 centimetri, inserendo sotto un rametto di rosmarino, la salvia e due spicchi d'aglio a fettine. Sala e pepa su tutti i lati.",
   "In una pentola da forno rosola l'arista con burro e 2 cucchiai d'olio a fuoco vivace per 8 minuti, girandola in modo che sia dorata ovunque: la crosticina sigilla i succhi.",
   "Sfuma con il vino e lascia evaporare 2 minuti. Versa meta' del latte caldo e inforna a 180 gradi, senza coperchio, per 40 minuti.",
   "Nel frattempo pela le patate e le carote. Taglia le patate a tocchi di 3 centimetri e le carote a rondelle spesse un centimetro. Condiscile in una ciotola con olio, sale e rosmarino tritato.",
   "Dopo 40 minuti sistema le verdure intorno alla carne, bagna l'arista con un po' di latte caldo e rimetti in forno per altri 50 minuti, girando le verdure a meta' e aggiungendo latte se il fondo si asciuga.",
   "Controlla la cottura: infilza la parte piu' spessa con uno stecchino, il succo deve uscire chiaro, oppure verifica che la temperatura interna sia 68-70 gradi. Se serve, prolunga di 10 minuti.",
   "Togli la carne e lasciala riposare avvolta in alluminio per 10 minuti: cosi' i succhi si ridistribuiscono e le fette non si sfaldano. Se le patate non sono dorate, lascia le verdure in forno ancora qualche minuto a 220 gradi.",
   "Taglia l'arista a fette di mezzo centimetro, condiscile con il sughetto del fondo (frullato se vuoi una crema) e servi con patate e carote."
  ],
  "nota": "Il latte rende l'arista tenerissima, adatta a una bimba di 7 anni. Avanzano ottime fette fredde per i panini del giorno dopo.",
  "varianti": "Economica: usa il lombo di maiale, costa meno; per i bimbi: servi con il fondo di cottura frullato come salsina cremosa.",
  "fonte": {
   "nome": "Il Cucchiaio d'Argento - Arista al forno",
   "url": "https://www.cucchiaio.it/ricetta/ricetta-arista-forno/"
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
    20,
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
    50,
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
  "dispensa": "olio extravergine, sale, pepe, aglio, cipolla, dado vegetale",
  "passi": [
   "Metti i porcini secchi a bagno in 250 ml di acqua tiepida per 30 minuti. Poi strizzali, tritali grossolanamente e filtra l'acqua di ammollo con un colino coperto da carta da cucina, per eliminare la sabbia.",
   "Prepara 1 litro di brodo con il dado e uniscivi l'acqua dei funghi filtrata. Tienilo sul fuoco leggero: deve essere sempre caldo.",
   "Pulisci gli champignon con un panno umido, senza lavarli, perche' assorbono acqua. Affettali. Rosolali in una padella con un cucchiaio d'olio e uno spicchio d'aglio, a fuoco vivace, per 8 minuti finche' hanno perso l'acqua e sono dorati. Sala alla fine.",
   "In un'altra padella cuoci gli spinaci surgelati con un filo d'olio e uno spicchio d'aglio per 8 minuti, finche' e' evaporata l'acqua. Tienili da parte.",
   "In una casseruola larga soffriggi mezza cipolla tritata con 2 cucchiai d'olio per 4 minuti. Aggiungi la salsiccia sbriciolata senza budello e rosolala 5 minuti, pestandola con il cucchiaio.",
   "Versa il riso e tostalo per 2 minuti a fuoco medio, mescolando: i chicchi devono diventare traslucidi ai bordi e caldi al tatto.",
   "Sfuma con il vino e lascia evaporare. Aggiungi un mestolo di brodo alla volta, mescolando spesso, per circa 16-18 minuti: ogni volta che il riso e' quasi asciutto, aggiungi altro brodo. A meta' cottura unisci i porcini tritati.",
   "Cinque minuti prima della fine aggiungi gli champignon. Controlla la cottura assaggiando: il chicco deve essere tenero fuori e ancora leggermente sodo al centro.",
   "Spegni, aggiungi burro freddo a pezzetti e il Parmigiano, copri e lascia riposare 2 minuti. Mescola energicamente per mantecare: deve risultare cremoso e all'onda. Completa con prezzemolo tritato e servi con gli spinaci saltati a parte."
  ],
  "nota": "Per la bimba assicurati che i funghi siano tagliati sottili e saltali un po' di piu'. Salva un cucchiaio di porcini ammollati: aggiungono un sapore forte che potrebbe sorprenderla.",
  "varianti": "Economica: aumenta gli champignon a 400 g e riduci i porcini a 10 g; per i bimbi: lascia fuori la salsiccia e aggiungi piselli surgelati.",
  "fonte": {
   "nome": "Il Cucchiaio d'Argento - Risotto ai funghi porcini secchi",
   "url": "https://www.cucchiaio.it/ricetta/risotto-ai-funghi-porcini-secchi/"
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
  "riserva": true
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
  "riserva": true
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
  "riserva": true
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
