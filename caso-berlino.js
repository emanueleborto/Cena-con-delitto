(window.CASI = window.CASI || []).push({
  id: "berlino", code: "S", genre: "Spionaggio", acc: "#ef6461", fx: "rain", world: "nove", year: 1961,
  title: "La notte del muro",
  premise: "Berlino Ovest, notte tra il 12 e il 13 agosto 1961. In una villa sul confine, il colonnello Finch dei servizi segreti britannici ha annunciato che alle due Londra gli trasmetterà il nome di una talpa che brinda con lui. All'una i soldati dell'Est cominciano a chiudere la città con il filo spinato. Venti minuti dopo Finch è morto in sala radio.",
  hl: ["Spionaggio da Guerra fredda: tutti mentono sul proprio nome, quasi nessuno sul delitto.","Undici ombrelli neri quasi identici, e uno punge.","La notte in cui nacque il Muro, vista da una finestra."],
  sub: "Berlino, agosto 1961: spie, diplomatici e un ombrello che punge. Stanotte il confine si chiude.",
  place: "Villa Seeblick, Berlino Ovest, sul confine",
  era: "Notte tra il 12 e il 13 agosto 1961", tone: "Spionaggio da Guerra fredda", durata: "circa 2 ore e 30", min: 10,
  dress: "Guerra fredda: impermeabili, cappelli, occhiali scuri, tailleur anni Sessanta, uniformi, colbacchi, giornali con il buco per spiare. Un ombrello nero per tutti, se possibile.",
  menu: "Antipasto: aringhe e pane nero · Primo: zuppa di patate e würstel · Secondo: arrosto con cavolo rosso (o currywurst) · Dolce: krapfen o torta di mele berlinese · Caffè, vodka e whisky (uno per blocco).",
  vittima: { nome: "Colonnello Harold Finch", desc: "Capo dell'ufficio dei servizi segreti britannici a Berlino. Gentiluomo inglese, giocatore di scacchi, non si fida di nessuno. Stanotte stava per sapere il nome di una talpa." },
  art: `<path class="m" d="M8 140 H232"/><path d="M8 104 H232 M8 104 v36 M232 104 v36"/><path class="m" d="M40 104 v36 M80 104 v36 M120 104 v36 M160 104 v36 M200 104 v36"/>
    <path class="a" d="M8 98 l8 -6 l8 6 l8 -6 l8 6 l8 -6 l8 6 l8 -6 l8 6 l8 -6 l8 6 l8 -6 l8 6 l8 -6 l8 6 l8 -6 l8 6 l8 -6 l8 6 l8 -6 l8 6 l8 -6 l8 6 l8 -6 l8 6 l8 -6 l8 6 l8 -6 l8 6"/>
    <path d="M190 104 V40 h10 V104"/><path class="glow fa" d="M195 46 L120 92 L150 98 Z" style="opacity:.35"/><circle class="fg" cx="195" cy="44" r="4"/>
    <g class="float"><path d="M50 50 q20 -22 40 0 Z"/><path d="M70 50 v28 q0 6 -6 6"/><path class="w" d="M70 28 v-4"/></g>`,
  steps: [
    { k: "aperitivo", course: "Aperitivo", title: "Un ricevimento sul confine",
      cine: [["wall", "Berlino, 12 agosto 1961."], ["toast", "Whisky per l'Ovest, vodka per l'Est."]],
      read: "Benvenuti a Villa Seeblick, l'ultima casa di Berlino Ovest prima del confine: dalle finestre si vede il settore sovietico. Stasera la contessa Hildegard von Seeblick ospita il ricevimento estivo del colonnello Harold Finch, capo dei servizi segreti britannici a Berlino. Diplomatici, giornalisti, artisti e, ovviamente, spie di tutti i colori.\nDalle 21:00 piove a dirotto. A cena Finch ha alzato il bicchiere: «Alle due di notte Londra mi trasmetterà il nome di una talpa. Una talpa che stasera brinda con noi».\nLa villa è sorvegliata e il cancello è chiuso a chiave: nessuno esce fino all'alba. Ognuno si presenti: nome, nazionalità (vera o falsa) e mestiere (vero o falso)." },
    { k: "delitto", course: "Il delitto", title: "Il filo spinato",
      cine: [["searchlight", "L'una di notte. I riflettori si accendono."], ["wall", "Stanno chiudendo il confine."], ["body", "Il colonnello Finch è morto."]],
      read: "All'una di notte il maggiordomo entra di corsa: «Stanno chiudendo il confine!». Tutti corrono alla grande finestra del salone. Sotto la pioggia, alla luce dei riflettori, i soldati della Germania Est srotolano chilometri di filo spinato in mezzo alla strada. Nessuno parla. Qualcuno piange.\nAll'una e dieci il colonnello Finch si stacca dalla finestra: «Vado in sala radio. Londra deve saperlo subito».\nAll'una e venticinque lo trovano in sala radio, accasciato sul tavolo, con le cuffie ancora in testa. Morto.\nFuori il confine si è chiuso, e con lui tutte le strade. Chi ha ucciso Finch è a questa tavola, e domani potrebbe essere dall'altra parte del muro." },
    { k: "atto", course: "Antipasto", title: "Un ombrello asciutto",
      cine: [["cloche", "Aringhe e pane nero."], ["umbrella", "Undici ombrelli neri. Uno punge."]],
      read: "Il commissario della polizia di Berlino Ovest prende in mano la situazione. Regola della serata: ognuno può tacere o mentire sui propri segreti, ma solo l'assassino può mentire su dove era e cosa ha visto attorno al delitto.",
      clues: [
        "Finch non è morto d'infarto: sul polpaccio destro ha un minuscolo foro, come la puntura di uno spillo. Il veleno ha agito in un quarto d'ora. All'una, quando tutti erano stretti alla finestra a guardare i soldati, qualcuno l'ha punto.",
        "Nel portaombrelli all'ingresso ci sono undici ombrelli neri, quasi identici. Uno ha la punta svitata: dentro c'è un meccanismo a molla con un ago. La tela e il manico sono perfettamente asciutti: stasera quell'ombrello non è uscito sotto la pioggia, che è cominciata alle 21:00."
      ] },
    { k: "atto", course: "Primo", title: "Il messaggio di Londra",
      cine: [["radio", "Un messaggio decifrato a metà."], ["letter", "Il registro degli arrivi."]],
      read: "Arriva la zuppa di patate. Qualcuno è entrato in sala radio e ha trovato un foglio sotto il telegrafo, e il maggiordomo ha portato il registro della villa...",
      clues: [
        "Sotto il telegrafo c'è un messaggio arrivato da Londra alle 21:30, decifrato a mano da Finch: «Il Gheppio è al vostro ricevimento. Parla russo come una madrelingua, ma finge di non capirne una parola. Il nome completo alle 2.»",
        "Registro degli arrivi della villa: prima delle 21:00, quando ha cominciato a piovere, sono arrivati solo il colonnello Finch con la moglie Ingrid, in auto, fino dentro il garage e senza ombrelli; la segretaria Margaret Lane, alle 20:15; il giornalista Jack Doyle, alle 20:40. Tutti gli altri sono arrivati dopo, sotto il diluvio. Gli ombrelli di casa sono in guardaroba: nel portaombrelli ci sono solo quelli degli ospiti."
      ] },
    { k: "atto", course: "Secondo", title: "Cenere in sala radio",
      cine: [["fire", "Cenere nel camino della sala radio."], ["key", "Una cassaforte aperta con la combinazione."]],
      read: "Arriva l'arrosto. Fuori i soldati continuano a lavorare sotto la pioggia. Ecco gli ultimi indizi: dopo questi avete tutto quello che serve.",
      clues: [
        "La cassaforte della sala radio è aperta, senza segni di scasso: è stata aperta con la combinazione. La conoscevano solo il colonnello Finch e la sua segretaria. Dentro mancava il fascicolo «Gheppio».",
        "Nel camino della sala radio ci sono i resti del fascicolo bruciato. Su un pezzo salvato dalle fiamme si legge: «...Gheppio: donna, nata a Leningrado nel 1928, addestrata a Mosca, in Inghilterra con documenti falsi dal 1950...»."
      ] },
    { k: "accuse", course: "Dolce", title: "Prima dell'alba",
      cine: [["cake", "Krapfen e caffè forte."], ["vote", "Chi è il Gheppio?"]],
      read: "Arrivano i krapfen. All'alba la villa sarà piena di ufficiali di quattro nazioni diverse, e tutti vorranno un nome. Chi vuole si alza e fa la sua accusa: chi, come e perché. Poi si vota in segreto passando il telefono: ognuno tocca il proprio nome e sceglie il colpevole." },
    { k: "soluzione", course: "Caffè", title: "La soluzione" }
  ],
  sol: {
    chi: "margaret",
    movente: "Margaret Lane, la fedele segretaria di Finch, è il Gheppio: si chiama Marina Lebedeva, è nata a Leningrado nel 1928 e lavora per il KGB da più di dieci anni. Alle 2 Londra avrebbe trasmesso il suo nome: Finch doveva morire prima, e il fascicolo sparire.",
    metodo: "Margaret è arrivata alle 20:15, prima della pioggia, con il suo ombrello truccato. All'una, quando tutti si sono stretti alla finestra, si è messa alla destra di Finch e gli ha punto il polpaccio con l'ago avvelenato. Ha rimesso l'ombrello nel portaombrelli. All'una e un quarto, quando Finch era già morto in sala radio, lei è entrata, ha aperto la cassaforte con la combinazione, ha preso il fascicolo «Gheppio» e l'ha bruciato nel camino, che però non ha bruciato tutto.",
    prove: [
      "L'ombrello truccato è asciutto: è arrivato prima delle 21:00, con Finch, Ingrid, Margaret o Jack. Finch e Ingrid sono arrivati in auto fino al garage, senza ombrelli, e quello di Jack è nella sua stanza.",
      "Il Gheppio finge di non capire il russo: Jack lo parla apertamente, Margaret dice di non saperne una parola ma ha riso alla barzelletta russa di Orlov.",
      "La cassaforte è stata aperta con la combinazione: la conoscevano solo Finch e la sua segretaria.",
      "Il fascicolo bruciato parla di una donna nata a Leningrado nel 1928: Margaret dice di essere di Manchester, ma ha quell'età."
    ],
    falsi: "Jack Doyle lavora per la CIA e parla russo, ma non lo nasconde. Orlov voleva passare all'Ovest stanotte stessa. La contessa fa scappare la gente da Est attraverso un tunnel in cantina. Lotte informa la Stasi, ma solo sulla contessa. Il commissario Becker fa affari al mercato nero, Pierre vende passaporti, Ingrid ha una relazione con Jack, il professor Brandt non è lo scienziato che dice di essere."
  },
  chars: [
    { id: "margaret", n: "Margaret Lane", r: "La segretaria di Finch", core: 1, g: "f", killer: 1,
      pub: "Segretaria del colonnello Finch da sei anni, inglese di Manchester, trentatré anni. Precisissima, gentile, devota. Dice di non sapere una parola di russo: «Per fortuna, così non mi fanno tradurre». Non si separa mai dal suo ombrello nero, nemmeno quando c'è il sole.",
      look: "Tailleur grigio, occhiali a gatto, foulard, ombrello nero sempre in mano.",
      sec: "Ti chiami Marina Lebedeva, sei nata a Leningrado nel 1928 e lavori per il KGB: sei il Gheppio. Alle 2 Londra avrebbe trasmesso il tuo nome.",
      obj: ["Non farti scoprire.", "Far ricadere i sospetti su [[jack]], [[orlov]] o [[lotte]].", "Far sparire ogni prova del fascicolo «Gheppio»."],
      know: ["[[jack]] parla russo perfettamente ed è arrivato prima della pioggia, come te.", "[[orlov]] è del KGB: tutti lo sospetteranno per primo.", "[[lotte]] passa informazioni alla Stasi: lo sai dal tuo contatto."],
      acts: [
        "Fai la segretaria distrutta ma efficiente: offriti di aiutare le indagini, prendi appunti. Ricorda che [[orlov]] è del KGB e che ha brindato con Finch tutta la sera.",
        "Quando esce il registro degli arrivi, ricorda che anche [[jack]] è arrivato prima della pioggia, e che parla russo benissimo. Quando esce il messaggio di Londra: «Non capisco una parola di russo, per fortuna».",
        "Sulla cassaforte: «Il colonnello la apriva davanti a tutti, chiunque poteva vedere la combinazione». Sul fascicolo: «Di donne nate nel 1928 è pieno il mondo». Se serve, rivela che [[lotte]] informa la Stasi."
      ],
      killer_info: {
        truth: "Sei arrivata alle 20:15, prima della pioggia, con il tuo ombrello truccato. All'una, alla finestra, ti sei messa alla destra di Finch e gli hai punto il polpaccio con l'ago avvelenato. Hai rimesso l'ombrello nel portaombrelli. All'una e un quarto sei entrata in sala radio: Finch era già morto. Hai aperto la cassaforte con la combinazione, preso il fascicolo «Gheppio» e l'hai bruciato nel camino. A cena hai riso a una barzelletta in russo: è stato un errore.",
        tips: "Sei l'unica che può mentire sul delitto. Sei la segretaria fedele, l'ultima persona che un inglese sospetterebbe. E hai a tavola un vero agente del KGB e un giornalista che parla russo. Vinci se al voto finale non sei la più accusata."
      } },
    { id: "jack", n: "Jack Doyle", r: "Il corrispondente americano", core: 1, g: "m",
      pub: "Corrispondente del New York Herald a Berlino, ex inviato a Mosca. Parla russo perfettamente e non lo nasconde. Simpatico, curioso, sempre con la macchina fotografica.",
      look: "Impermeabile, cappello, macchina fotografica, sigaretta.",
      sec: "Lavori per la CIA: il giornalismo è una copertura. E hai una relazione con [[ingrid]], la moglie di Finch.",
      obj: ["Non far scoprire che lavori per la CIA.", "Proteggere [[ingrid]].", "Fotografare (o fingere) i momenti più importanti."],
      know: ["All'una eri alla finestra grande a fotografare i soldati: davanti a te c'erano la contessa [[hildegard]] e [[orlov]]. Finch era lontano, dall'altra parte.", "Sei arrivato alle 20:40 con il tuo ombrello: è ancora nella tua stanza, non nel portaombrelli."],
      acts: [
        "Fai il giornalista: domande a raffica a tutti. Chiedi a [[orlov]], in russo (anche inventato), cosa pensa del filo spinato.",
        "Quando esce il registro, ammetti di essere arrivato prima della pioggia, ma il tuo ombrello è in camera. Quando esce il messaggio di Londra, fai notare che tu il russo lo parli apertamente da sempre.",
        "Se scoprono la CIA, ammettilo: «Siamo dalla stessa parte di Finch». Se scoprono [[ingrid]], difendila. Poi chiedi chi, a cena, ha riso alla barzelletta russa."
      ] },
    { id: "hildegard", n: "Contessa Hildegard von Seeblick", r: "La padrona della villa", core: 1, g: "f",
      pub: "Aristocratica prussiana, sessant'anni, ha visto due guerre e non si spaventa di niente. La sua villa è l'ultima casa dell'Ovest prima del confine.",
      look: "Abito lungo, perle, bastone d'argento, monocolo.",
      sec: "Da anni, dalla tua cantina, parte un tunnel che passa sotto il confine: hai fatto scappare a Ovest più di cento persone. Stanotte doveva passare il professor [[brandt]].",
      obj: ["Non far scoprire il tunnel.", "Far passare a Ovest il professor [[brandt]] prima dell'alba.", "Mantenere il decoro della casa, nonostante tutto."],
      know: ["All'una eri alla finestra grande accanto a [[orlov]]: lui piangeva guardando i soldati.", "Il portaombrelli è tuo: ogni ospite arrivato sotto la pioggia ha lasciato lì il suo ombrello bagnato. Quelli asciutti sono pochi."],
      acts: [
        "Fai la padrona di casa prussiana, rigida e ironica. Chiedi a [[lotte]] se canta anche per i russi.",
        "Spiega il portaombrelli: gli ombrelli arrivati sotto la pioggia erano tutti bagnati. Racconta che [[orlov]] piangeva alla finestra.",
        "Se scoprono il tunnel, rivendicalo: «Ho salvato più persone io di tutti i vostri servizi segreti». Poi chiedi a [[margaret]] perché porta l'ombrello anche in casa."
      ] },
    { id: "orlov", n: "Dmitri Orlov", r: "L'addetto culturale sovietico", core: 1, g: "m",
      pub: "Addetto culturale dell'ambasciata sovietica. Tutti sanno che è del KGB, lui compreso. Brinda con la vodka, racconta barzellette russe e ride più forte di tutti.",
      look: "Completo scuro, colbacco o cappello, bicchiere di vodka.",
      sec: "Vuoi passare all'Ovest: stanotte Finch doveva aiutarti a scappare. Ora che è morto, sei bloccato tra due mondi.",
      obj: ["Non far scoprire che vuoi disertare.", "Raccontare almeno una barzelletta (anche inventata).", "Trovare un nuovo protettore all'Ovest."],
      know: ["A cena hai raccontato una barzelletta in russo: hanno riso [[jack]], che il russo lo parla, e [[margaret]], che dice di non capirne una parola. Ha riso proprio sul finale.", "All'una eri alla finestra accanto alla contessa [[hildegard]]."],
      acts: [
        "Fai il russo gioviale: brinda, racconta una barzelletta. Chiedi a [[pierre]] quanto costa un passaporto francese.",
        "Quando esce il messaggio di Londra, ricorda chi ha riso alla tua barzelletta russa a cena. Guarda [[margaret]].",
        "Se scoprono che vuoi disertare, chiedi asilo alla tavola con dignità. Poi accusa il colpevole «in nome della vodka e della verità»."
      ] },
    { id: "lotte", n: "Lotte Krause", r: "La cantante di cabaret", core: 1, g: "f",
      pub: "Stella del cabaret Kit Kat di Kreuzberg, voce roca, sigaretta col bocchino, battute taglienti. Canta stasera per gli ospiti.",
      look: "Abito di paillettes nero, guanti lunghi, bocchino, piuma.",
      sec: "Sei un'informatrice della Stasi: riferisci su chi frequenta la villa della contessa. Lo fai per tuo fratello, prigioniero a Est.",
      obj: ["Non far scoprire che informi la Stasi.", "Cantare (anche un verso inventato) per la tavola.", "Liberare tuo fratello, in qualche modo."],
      know: ["Il tuo contatto della Stasi ti ha detto ieri: «Domani sera non avvicinarti alla sala radio. Il Gheppio chiude una faccenda».", "All'una eri alla finestra piccola, con [[pierre]]."],
      acts: [
        "Canta qualche verso di cabaret. Chiedi al commissario [[hans]] se ha mai arrestato una cantante.",
        "Racconta (senza dire chi te l'ha detto) che qualcuno ti aveva avvertita di stare lontana dalla sala radio. Conferma che eri con [[pierre]].",
        "Se scoprono che informi la Stasi, racconta di tuo fratello e chiedi aiuto. Poi canta il nome del colpevole."
      ] },
    { id: "hans", n: "Kommissar Hans Becker", r: "Il commissario di polizia", core: 1, g: "m",
      pub: "Commissario della polizia di Berlino Ovest, burbero, stanco, con l'impermeabile sempre bagnato. Dirige le indagini.",
      look: "Impermeabile, cappello, taccuino, sigaro spento.",
      sec: "Fai affari al mercato nero: caffè, sigarette e calze di nylon sequestrati tornano in vendita grazie a te.",
      obj: ["Condurre le indagini: interroga almeno quattro persone.", "Non far scoprire i tuoi affari.", "Arrestare (simbolicamente) il colpevole."],
      know: ["Hai esaminato l'ombrello truccato: il meccanismo a molla è di fabbricazione sovietica, lo stesso dei gadget del KGB che hai sequestrato l'anno scorso.", "Sei arrivato alle 22:00, fradicio: il tuo ombrello è bagnato nel portaombrelli."],
      acts: [
        "Prendi il comando: nessuno si muove. Chiedi a [[kurt]] il registro degli arrivi.",
        "Spiega che il meccanismo dell'ombrello è sovietico. Chiedi a tutti dove erano alla finestra, e chi stava accanto a Finch.",
        "Se scoprono il mercato nero, offri a tutti una sigaretta di contrabbando. Poi leggi l'accusa ufficiale."
      ] },
    { id: "pierre", n: "Pierre Dufour", r: "Il diplomatico francese", core: 1, g: "m",
      pub: "Secondo segretario dell'ambasciata francese, elegante, ironico, colleziona vini e pettegolezzi diplomatici.",
      look: "Completo elegante, foulard, bicchiere di vino rosso.",
      sec: "Vendi passaporti francesi veri, con nomi falsi, a chi paga bene.",
      obj: ["Non far scoprire il commercio di passaporti.", "Lamentarti del cibo tedesco almeno tre volte.", "Capire chi ti ha chiesto un passaporto per ultimo."],
      know: ["Una settimana fa [[margaret]] ti ha chiesto un passaporto francese con un altro nome, «per un'amica». Hai detto di no: non ti fidavi.", "All'una eri alla finestra piccola, con [[lotte]]."],
      acts: [
        "Fai il francese snob: critica le aringhe. Chiedi a [[ingrid]] se a Londra si beve bene.",
        "Conferma che eri alla finestra con [[lotte]]. Se ti chiedono dei passaporti, puoi rifiutarti di rispondere.",
        "Racconta la richiesta di [[margaret]]: un passaporto con un altro nome. Se scoprono il tuo commercio, sorridi: «La diplomazia è l'arte del commercio»."
      ] },
    { id: "ingrid", n: "Ingrid Finch", r: "La moglie del colonnello", core: 1, g: "f",
      pub: "Moglie del colonnello, inglese del Surrey, cinquant'anni, elegante e annoiata dalla vita da spia. Gioca a bridge e beve gin.",
      look: "Abito da cocktail, perle, guanti, bicchiere di gin.",
      sec: "Hai una relazione con [[jack]] da un anno. Harold lo sospettava.",
      obj: ["Non far scoprire la relazione con [[jack]].", "Proteggere la memoria di tuo marito.", "Scoprire chi l'ha ucciso."],
      know: ["All'una eri alla finestra alla sinistra di Harold. Alla sua destra c'era [[margaret]], con l'ombrello chiuso in mano. In casa. Hai pensato: «che strana».", "Siete arrivati alle 20:00 in auto, direttamente nel garage della villa: Harold non ha portato l'ombrello."],
      acts: [
        "Fai la moglie inglese composta, con un gin in mano. Chiedi a [[brandt]] di cosa si occupa esattamente.",
        "Quando esce l'ombrello, racconta che Harold non l'aveva portato. Racconta chi stava alla destra di Harold alla finestra.",
        "Se scoprono te e [[jack]], ammettilo con freddezza. Poi chiedi a [[margaret]] la combinazione della cassaforte, «che conoscevate solo voi due»."
      ] },
    { id: "kurt", n: "Kurt", r: "Il maggiordomo", core: 1, g: "m",
      pub: "Maggiordomo della contessa da trent'anni. Impeccabile, silenzioso, annota tutto nel registro della villa: chi arriva, a che ora, con che tempo.",
      look: "Frac, guanti bianchi, registro sotto il braccio.",
      sec: "Ogni settimana passi la lista degli ospiti della villa ai servizi americani, per cinquanta dollari.",
      obj: ["Non far scoprire la lista passata agli americani.", "Servire tutti con perfezione prussiana.", "Proteggere la contessa."],
      know: ["Registro: prima delle 21:00 sono arrivati solo i Finch in auto, nel garage, la signorina [[margaret]] alle 20:15 e il signor [[jack]] alle 20:40. La signorina aveva un ombrello nero, chiuso, anche se non pioveva.", "All'una sei stato tu a dare l'allarme sul confine."],
      acts: [
        "Servi tutti con perfezione. Chiedi alla contessa [[hildegard]] se desidera chiudere le persiane.",
        "Leggi dal registro chi è arrivato prima della pioggia. Ricorda che la signorina [[margaret]] aveva l'ombrello anche col sereno.",
        "Se scoprono la lista per gli americani, chiedi perdono alla contessa. Poi indica il colpevole con il vassoio d'argento."
      ] },
    { id: "brandt", n: "Prof. Emil Brandt", r: "Lo scienziato in fuga", core: 1, g: "m",
      pub: "Scienziato di Berlino Est, esperto di missili. Ufficialmente è qui per un convegno. In realtà tutti sanno che stanotte vuole scappare a Ovest.",
      look: "Occhiali spessi, giacca con le toppe, valigetta stretta al petto.",
      sec: "Non sei uno scienziato dei missili: sei un professore di chimica che ha esagerato il suo curriculum per farsi accogliere a Ovest.",
      obj: ["Arrivare a Ovest, comunque.", "Non far scoprire che i tuoi segreti valgono poco.", "Trovare chi ha ucciso il tuo unico protettore."],
      know: ["Alle 23:00 Finch ti ha detto: «Se stanotte mi succede qualcosa, non fidarti di nessuno del mio ufficio».", "All'una eri alla finestra, terrorizzato: guardavi solo i soldati."],
      acts: [
        "Fai lo scienziato nervoso, stringendo la valigetta. Chiedi a [[orlov]] se a Est sanno che sei qui.",
        "Racconta la frase di Finch: non fidarti di nessuno del suo ufficio. Chiedi chi lavorava con lui ogni giorno.",
        "Se scoprono che non sei un esperto di missili, ammettilo piangendo. Poi chiedi alla contessa [[hildegard]] di salvarti comunque."
      ] },
    { id: "smith", n: "Agente Smith", r: "La guardia del corpo americana", core: 0, g: "m",
      pub: "Guardia del corpo prestata dagli americani. Occhiali scuri anche di notte, auricolare, poche parole.",
      look: "Completo nero, occhiali scuri, auricolare.",
      sec: "Ti sei addormentato in macchina durante il turno.",
      obj: ["Parlare il meno possibile.", "Non far sapere che dormivi.", "Proteggere qualcuno (a scelta)."],
      know: ["Alle 1:15 hai visto [[margaret]] entrare in sala radio e uscirne cinque minuti dopo, con le mani vuote e l'odore di carta bruciata."],
      acts: ["Controlla (a gesti) che nessuno esca. Chiedi a [[jack]] se ha bisogno di qualcosa.", "Racconta cosa hai visto all'una e un quarto.", "Ammanetta (con un tovagliolo) il colpevole."] },
    { id: "helga", n: "Helga", r: "La venditrice di sigarette", core: 0, g: "f",
      pub: "Gira tra gli ospiti con il vassoio delle sigarette americane. Sente tutto.",
      look: "Divisa da hostess, vassoio di sigarette.",
      sec: "Le sigarette sono di contrabbando.",
      obj: ["Vendere (a parole) sigarette a tre persone.", "Non far scoprire il contrabbando.", "Raccogliere tre segreti."],
      know: ["Hai sentito [[margaret]] canticchiare una ninna nanna russa mentre si sistemava il trucco in bagno."],
      acts: ["Offri una sigaretta a [[hans]].", "Racconta la ninna nanna russa sentita in bagno.", "Offri l'ultima sigaretta al colpevole."] },
    { id: "rudi", n: "Rudi", r: "Il contrabbandiere di jeans", core: 0, g: "m",
      pub: "Ragazzo di Kreuzberg, porta jeans americani a Est e caviale a Ovest. Fino a stanotte.",
      look: "Giubbotto di pelle, jeans, ciuffo.",
      sec: "Hai una fidanzata a Est e da stanotte non potrai più vederla.",
      obj: ["Vendere un paio di jeans (immaginari).", "Trovare un modo per passare il confine.", "Capire chi lavora per chi."],
      know: ["A Est si dice da anni che il KGB ha «una gheppia inglese» dentro i servizi britannici: una donna, in alto."],
      acts: ["Chiedi a [[orlov]] se a Est vendono jeans.", "Racconta la voce sulla «gheppia inglese».", "Accusa il colpevole «in nome di tutti i separati da stanotte»."] },
    { id: "agnes", n: "Suor Agnes", r: "La suora dei rifugiati", core: 0, g: "f",
      pub: "Suora che aiuta i rifugiati da Est. Conosce tutti e tutti la rispettano.",
      look: "Velo, croce, borsa di tela.",
      sec: "Aiuti la contessa con il tunnel.",
      obj: ["Benedire la tavola.", "Non far scoprire il tunnel.", "Consolare chi piange."],
      know: ["Margaret Lane è venuta da te un mese fa: voleva sapere se il tuo convento accoglie «persone che devono cambiare nome»."],
      acts: ["Benedici la zuppa e chiedi a [[brandt]] se ha paura.", "Racconta la domanda di [[margaret]] di un mese fa.", "Prega per il colpevole, guardandolo negli occhi."] },
    { id: "kessler", n: "Max Kessler", r: "Il fotografo della Bild", core: 0, g: "m",
      pub: "Fotografo di cronaca, salito sul tetto di fronte alla villa per fotografare il filo spinato.",
      look: "Macchina fotografica con flash, giubbotto bagnato.",
      sec: "Vendi le foto anche ai giornali dell'Est.",
      obj: ["«Scattare» tre foto durante la cena.", "Non far scoprire a chi vendi.", "Avere la foto della notte."],
      know: ["All'una hai fotografato la finestra del salone dal tetto di fronte: nella foto, accanto a Finch, si vede una donna con un ombrello chiuso. Il volto è coperto dal riflesso."],
      acts: ["Fotografa [[lotte]] e chiedile un sorriso.", "Racconta cosa si vede nella tua foto dell'una.", "Presenta la «foto segnaletica» del colpevole."] }
  ],
  extra: [
    { r: "Diplomatico di un paese neutrale", pub: "Rappresenta un piccolo paese neutrale. Parla con tutti, non si schiera con nessuno.", sec: "Lavori per tutte e due le parti.", obj: ["Non schierarti mai apertamente.", "Capire chi stava accanto a Finch alla finestra."], acts: ["Chiedi a {{r1}} da che parte sta.", "Chiedi a {{r2}} dove era all'una.", "Fai la tua accusa citando almeno due indizi."] },
    { r: "Cameriere del ricevimento", pub: "Ha servito vodka e whisky tutta la sera. Vede tutto dal fondo della sala.", sec: "Hai bevuto un bicchiere da ogni bottiglia.", obj: ["Servire (a parole) da bere a tutti.", "Ricostruire chi ha toccato il portaombrelli."], acts: ["Chiedi a {{r1}} vodka o whisky, e osserva la risposta.", "Chiedi a {{r2}} se ha preso un ombrello stasera.", "Dichiara chi aveva le scarpe asciutte all'arrivo."] },
    { r: "Rifugiato da Est", pub: "Passato a Ovest ieri, con una valigia e niente altro. Non conosce nessuno.", sec: "Sei un agente di Berlino Est in incognito.", obj: ["Mantenere la copertura fino al dolce.", "Scoprire chi è il Gheppio prima degli inglesi."], acts: ["Chiedi a {{r1}} se conosce qualcuno a Est.", "Chiedi a {{r2}} chi parla russo a questa tavola.", "Rivela chi sei e accusa il colpevole."] }
  ]
});
