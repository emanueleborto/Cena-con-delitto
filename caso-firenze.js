(window.CASI = window.CASI || []).push({
  id: "firenze", code: "Q", genre: "Rinascimento", acc: "#e0a84f", fx: "dust", world: "rinasc", year: 1497,
  title: "Il pennello avvelenato",
  sub: "Firenze, Carnevale del 1497: una bottega d'arte, una pala d'altare da svelare e un maestro che bagna il pennello con le labbra.",
  place: "Bottega del maestro Benedetto Arcangeli, Firenze",
  era: "Carnevale del 1497", tone: "Giallo rinascimentale", durata: "circa 2 ore e 30", min: 10,
  premise: "Firenze, ultimo giorno di Carnevale. Mentre per le strade i frati raccolgono le «vanità» da bruciare in piazza, nella bottega del maestro Benedetto Arcangeli si cena per svelare la grande pala d'altare commissionata dal banchiere Strozzini. Il maestro è geniale, avido e pieno di nemici. Stasera darà l'ultimo tocco di colore davanti a tutti. Sarà l'ultimo davvero.",
  hl: ["Un veleno nascosto in un vasetto di colore: il delitto è stato preparato ore prima di accadere.", "Gli indizi sono quelli di una bottega d'arte: pigmenti, il libro dei ricordi, il registro dello speziale, un dipinto nascosto dietro una tenda.", "Si indaga anche sul pomeriggio: chi è entrato in bottega, e quando, conta quanto chi c'era al momento della morte."],
  dress: "Rinascimento fiorentino: tuniche, mantelli, berretti, cinture, veli colorati, maniche staccabili, collane di perle e corallo. Gli artisti con il grembiule macchiato di colore.",
  menu: "Antipasto: crostini di fegatini e fettunta · Primo: pappardelle al sugo di lepre (o ribollita) · Secondo: arista al forno con fagioli · Dolce: cantucci e berlingozzo · Vin santo e infuso di erbe.",
  vittima: { nome: "Maestro Benedetto Arcangeli", desc: "Il pittore più richiesto di Firenze, 58 anni, mani d'oro e lingua di vipera. Ha dipinto banchieri, santi e amanti, e di tutti conosce qualche segreto." },
  art: `<path class="m" d="M8 140 H232"/><rect x="128" y="28" width="70" height="92" rx="2"/><path class="m" d="M140 108 q24 -40 48 0"/><circle class="m" cx="163" cy="62" r="12"/><path d="M128 120 L118 140 M198 120 L208 140 M163 120 V140"/>
    <path class="a" d="M40 118 L96 62"/><path class="fa" d="M96 62 l8 -8 l4 4 l-8 8 Z"/><ellipse cx="64" cy="126" rx="26" ry="8"/><circle class="fa" cx="54" cy="124" r="3"/><circle class="fw" cx="66" cy="127" r="3"/><circle class="fg" cx="76" cy="124" r="3"/>
    <path class="steam a" d="M34 100 C28 90 40 84 34 74"/><path class="tw a" d="M214 34 v8 M210 38 h8"/>`,
  steps: [
    { k: "aperitivo", course: "Aperitivo", title: "L'ultimo giorno di Carnevale",
      cine: [["candles", "Firenze, Carnevale del 1497."], ["toast", "Vino rosso nella bottega del maestro."]],
      read: "Benvenuti nella bottega del maestro Benedetto Arcangeli, in Borgo degli Albizi! Fuori è l'ultimo giorno di Carnevale: i fanciulli dei frati bussano di porta in porta a raccogliere specchi, dadi, liuti e dipinti «vani» da bruciare domani in piazza della Signoria.\nDentro, tra cavalletti e vasetti di colore, si cena per svelare la grande pala d'altare commissionata dal banchiere Lapo Strozzini. Il maestro ha annunciato: «Stasera, davanti a voi, darò l'ultimo tocco di giallo. Poi Firenze vedrà il mio capolavoro».\nLe porte della città sono chiuse per la notte e le guardie fermano chiunque giri per le strade. Ognuno si presenti: nome, mestiere, e che rapporto ha con il maestro." },
    { k: "delitto", course: "Il delitto", title: "L'ultimo tocco di giallo",
      cine: [["candles", "Le nove di sera. Il maestro prende il pennello."], ["vial", "Un tocco di giallo, sulle labbra."], ["body", "Il maestro Arcangeli è morto."]],
      read: "Alle nove di sera il maestro sale sullo sgabello davanti alla pala, coperta da un telo. Prende il pennello più fine, lo intinge nel vasetto del giallo e, come fa da quarant'anni, lo appuntisce con le labbra. Un tocco sull'aureola del santo, poi un altro.\nPochi minuti dopo il maestro si porta le mani alla gola. Cade dallo sgabello. Le labbra sono gialle, il respiro non c'è più.\nIl medico che abita di fronte arriva di corsa, esamina il vasetto e dice una sola parola: «Arsenico».\nLe porte della città sono chiuse: chi ha avvelenato il colore è qui, tra i cavalletti." },
    { k: "atto", course: "Antipasto", title: "Il vasetto del giallo",
      cine: [["cloche", "Crostini e fettunta."], ["vial", "Un solo vasetto avvelenato."]],
      read: "Il capitano delle guardie ha fatto sbarrare la bottega fino all'alba. Regola della serata: ognuno può tacere o mentire sui propri segreti, ma solo l'assassino può mentire su dove era e cosa ha visto, stasera e oggi pomeriggio, attorno al delitto.",
      clues: [
        "Il medico ha esaminato tutti i vasetti: l'arsenico bianco è soltanto in quello del giallo, mescolato alla polvere di colore. Gli altri colori sono puliti. Il maestro, come sapeva chiunque sia passato da questa bottega, appuntiva sempre il pennello con le labbra.",
        "Il giallo l'ha macinato stamattina l'apprendista Tommaso, alle otto, e il maestro l'ha usato a mezzogiorno senza conseguenze. Il veleno è stato aggiunto dopo mezzogiorno. Dalle tre alle sei del pomeriggio la bottega era aperta a chi veniva per posare o per affari."
      ] },
    { k: "atto", course: "Primo", title: "Il libro dei ricordi",
      cine: [["book", "Il libro dei ricordi della bottega."], ["scroll", "Il registro dello speziale."]],
      read: "Arrivano le pappardelle. Il maestro, come ogni buon fiorentino, annotava tutto nel suo libro dei ricordi. E lo speziale ha portato il suo registro...",
      clues: [
        "Il libro dei ricordi di oggi, con la grafia del maestro: «Ore 3: Madonna Lisabetta in posa per il ritratto. Ore 3 e mezza: esco a prendere il lapislazzuli, la lascio sola dieci minuti. Ore 4 e mezza: Giuliano viene a chiedere pennelli in prestito. Ore 5: fra' Domenico, per le solite vanità. Ore 5 e mezza: Fioretta in posa per la Maddalena, la ritraggo senza pause fino alle 6 e mezza».",
        "Il registro dello speziale di Santa Maria Novella: «Ieri, un'oncia di arsenico bianco, per i topi, a una dama con il velo verde. Ha pagato con un fiorino d'oro nuovo e non ha voluto lasciare il nome»."
      ] },
    { k: "atto", course: "Secondo", title: "La Venere dietro la tenda",
      cine: [["mask", "Dietro una tenda, un dipinto nascosto."], ["magnifier", "Un filo di seta verde."]],
      read: "Arriva l'arista. Tommaso, l'apprendista, ha scostato la tenda in fondo alla bottega, dove il maestro non lasciava entrare nessuno. Ecco gli ultimi indizi: dopo questi avete tutto quello che serve.",
      clues: [
        "Dietro la tenda c'è un dipinto nascosto: una Venere nuda, bellissima, con il volto inconfondibile di Madonna Lisabetta Strozzini. Sul retro, con la grafia del maestro: «Mille fiorini entro la Quaresima, o la Venere va al falò dei frati con il nome della dama».",
        "Impigliato nello scaffale dei colori, proprio sopra il vasetto del giallo, c'è un filo di seta verde. Stasera portano un velo verde due donne: Madonna Lisabetta e la modella Fioretta. Ma Fioretta è entrata in bottega alle cinque e mezza, e il maestro, dal libro dei ricordi, non l'ha mai lasciata sola."
      ] },
    { k: "accuse", course: "Dolce", title: "Prima del falò",
      cine: [["cake", "Cantucci e vin santo."], ["vote", "Chi ha avvelenato il colore?"]],
      read: "Arrivano i cantucci. Domani, in piazza della Signoria, brucerà il falò delle vanità: stanotte qualcuno deve rispondere di questo delitto. Chi vuole si alza e fa la sua accusa: chi, come e perché. Poi si vota in segreto passando il telefono: ognuno tocca il proprio nome e sceglie il colpevole." },
    { k: "soluzione", course: "Caffè", title: "La soluzione" }
  ],
  sol: {
    chi: "lisabetta",
    movente: "Anni fa Madonna Lisabetta posò in segreto per il maestro, che ne fece una Venere nuda con il suo volto. Ora il maestro la ricattava: mille fiorini o il quadro sarebbe finito al falò dei frati con il suo nome, rovinando lei e il marito. Lisabetta ha scelto di liberarsi del ricattatore.",
    metodo: "Ieri Lisabetta ha comprato dallo speziale un'oncia di arsenico, con il velo verde e senza lasciare il nome. Oggi alle tre e mezza, quando il maestro l'ha lasciata sola dieci minuti per andare a prendere il lapislazzuli, ha versato l'arsenico nel vasetto del giallo, sapendo che lui appuntiva il pennello con le labbra. Nel farlo, il velo si è impigliato nello scaffale. Stasera il maestro ha dato l'ultimo tocco.",
    prove: [
      "Il veleno è stato messo nel giallo dopo mezzogiorno, e il maestro sapeva sempre chi entrava in bottega.",
      "Dal libro dei ricordi, l'unica persona rimasta sola in bottega nel pomeriggio è Lisabetta, dalle tre e mezza per dieci minuti.",
      "L'arsenico l'ha comprato una dama con il velo verde, e il filo verde è sopra il vasetto: Fioretta non è mai rimasta sola.",
      "La Venere nascosta e la minaccia sul retro danno a Lisabetta il movente."
    ],
    falsi: "Lapo Strozzini è rovinato e non ha mai pagato la pala, ma non sapeva della Venere. Giuliano copiava i disegni del maestro, ma è stato in bottega pochi minuti sotto i suoi occhi. Fra' Domenico voleva bruciare un «dipinto scandaloso» di cui aveva sentito parlare. Monna Tessa conosceva il ricatto e incassava i fiorini, Tommaso vendeva i disegni del maestro, Fioretta ruba i pigmenti: segreti, non omicidi."
  },
  chars: [
    { id: "lisabetta", n: "Madonna Lisabetta Strozzini", r: "La moglie del banchiere", core: 1, g: "f", killer: 1,
      pub: "Moglie del banchiere Lapo Strozzini, una delle dame più belle di Firenze. Sta posando per un ritratto del maestro, da appendere accanto alla pala. Devota, elegante, porta sempre un velo di seta verde.",
      look: "Abito di broccato, velo di seta verde, perle, guanti.",
      sec: "Anni fa, giovanissima, hai posato in segreto per il maestro: ne ha fatto una Venere nuda con il tuo volto. Da un mese ti ricattava: mille fiorini o il quadro al falò dei frati, con il tuo nome.",
      obj: ["Non farti scoprire.", "Far ricadere i sospetti su [[fioretta]], [[giuliano]] o [[domenico]].", "Far sparire (a parole) la Venere prima che la vedano tutti."],
      know: ["Anche la modella [[fioretta]] porta un velo verde: ricordalo se si parla di veli.", "[[giuliano]] odiava il maestro, che gli aveva rubato una commissione.", "Fra' [[domenico]] voleva bruciare «un dipinto scandaloso» della bottega."],
      acts: [
        "Fai la dama devota e scossa. Racconta che oggi hai posato per il ritratto «come sempre, sotto lo sguardo del maestro». Chiedi a fra' [[domenico]] perché odiava tanto i pittori.",
        "Quando esce il libro dei ricordi, minimizza i dieci minuti: «Ho guardato fuori dalla finestra». Quando esce lo speziale, fai notare che anche [[fioretta]] porta il velo verde.",
        "Sulla Venere: «Una calunnia dipinta, il maestro inventava volti». Se serve, rivela che [[giuliano]] copiava di nascosto i disegni del maestro."
      ],
      killer_info: {
        truth: "Ieri hai comprato dallo speziale un'oncia di arsenico, con il velo verde e senza dare il nome. Oggi alle tre e mezza, quando il maestro è uscito a prendere il lapislazzuli, sei rimasta sola dieci minuti: hai versato l'arsenico nel vasetto del giallo, sapendo che lui appuntiva il pennello con le labbra. Nel farlo, il velo si è impigliato nello scaffale.",
        tips: "Sei l'unica che può mentire sul delitto. Sei la moglie devota del committente: nessuno pensa che una dama sappia cosa sia l'arsenico. Vinci se al voto finale non sei la più accusata."
      } },
    { id: "lapo", n: "Messer Lapo Strozzini", r: "Il banchiere committente", core: 1, g: "m",
      pub: "Banchiere, mercante di lana e committente della pala d'altare. Vuole che tutta Firenze veda quanto è generoso con la chiesa. Parla di fiorini anche a tavola.",
      look: "Lucco rosso, berretto, catena d'oro, borsa di cuoio.",
      sec: "Il tuo banco è sull'orlo del fallimento: la pala non l'hai mai pagata e non potresti farlo. La morte del maestro ti risparmia duemila fiorini.",
      obj: ["Non far scoprire il fallimento.", "Ottenere la pala senza pagarla.", "Difendere l'onore della tua casata."],
      know: ["Oggi pomeriggio eri al banco, in Mercato Nuovo, con i tuoi soci fino alle sette: lo sanno in tanti.", "Ieri tua moglie è uscita da sola verso Santa Maria Novella, «per una novena». Non è da lei uscire senza servitù."],
      acts: [
        "Fai il banchiere generoso: parla della pala come di un tuo merito. Chiedi a monna [[tessa]] quanto doveva incassare il maestro quest'anno.",
        "Racconta che oggi eri al banco. Quando esce il registro dello speziale, ricorda (con qualche esitazione) che ieri tua moglie è andata verso Santa Maria Novella.",
        "Se scoprono il fallimento, difendi il nome della casata. Davanti alla Venere, chiedi spiegazioni a [[lisabetta]], da marito ferito."
      ] },
    { id: "giuliano", n: "Giuliano del Sarto", r: "Il pittore rivale", core: 1, g: "m",
      pub: "Pittore giovane e brillante, ex allievo del maestro, ora suo rivale. Il maestro gli ha soffiato la commissione della pala con una calunnia.",
      look: "Berretto rosso, mantello corto, mani macchiate di colore.",
      sec: "Da anni entri nella bottega e copi di nascosto i disegni del maestro: metà delle tue opere sono idee sue.",
      obj: ["Non far scoprire che copiavi i disegni.", "Mettere le mani (a parole) sui disegni del maestro.", "Dimostrare che il veleno non è roba da pittori."],
      know: ["Alle quattro e mezza sei venuto a prendere pennelli in prestito: il maestro ti è stato attaccato tutto il tempo, temeva che gli rubassi le idee.", "Il maestro appuntiva il pennello con le labbra: lo sapevano tutti quelli passati dalla bottega, anche le dame che posavano."],
      acts: [
        "Fai l'artista orgoglioso e ferito. Chiedi all'apprendista [[tommaso]] se il maestro lo pagava.",
        "Conferma la tua visita delle quattro e mezza e che il maestro non ti ha mai perso di vista.",
        "Se scoprono i disegni copiati, rispondi: «L'arte è di chi la sa fare». Poi ricorda a tutti chi posava in bottega e sapeva del pennello."
      ] },
    { id: "fioretta", n: "Fioretta", r: "La modella", core: 1, g: "f",
      pub: "La modella più amata dai pittori di Firenze: è stata Madonna, Maddalena e santa Caterina. Ride forte e porta un velo verde come le dame, per vezzo.",
      look: "Veste semplice, velo di seta verde (regalo di un pittore), capelli sciolti.",
      sec: "Rubi i pigmenti più preziosi dalle botteghe, lapislazzuli e oro, e li rivendi ai pittori poveri.",
      obj: ["Non far scoprire i furti di pigmenti.", "Farti promettere un nuovo ritratto da qualcuno.", "Scoprire chi ha ucciso il maestro, che ti pagava bene."],
      know: ["Alle cinque e mezza sei venuta a posare per la Maddalena: il maestro non si è mai allontanato, ti ha ritratta fino alle sei e mezza.", "Oggi, entrando, hai visto sullo scaffale dei colori un filo di seta verde impigliato, «più fine del mio»."],
      acts: [
        "Fai la modella allegra. Chiedi a [[giuliano]] perché non ti dipinge più.",
        "Quando esce il velo verde, mostra il tuo e ricorda che il maestro non ti ha mai lasciata sola. Racconta il filo verde «più fine del tuo».",
        "Se scoprono i furti di pigmenti, restituisci (a parole) un sacchetto di lapislazzuli. Poi chiedi a [[lisabetta]] di mostrare il suo velo da vicino."
      ] },
    { id: "domenico", n: "Fra' Domenico", r: "Il frate dei fanciulli", core: 1, g: "m",
      pub: "Frate predicatore, guida i fanciulli che raccolgono le vanità per il falò. Tuona contro i pittori di nudi e i banchieri. Oggi alle cinque è passato in bottega.",
      look: "Saio nero, cappuccio, crocifisso, voce tonante.",
      sec: "Da giovane eri pittore: hai bruciato le tue tele dopo una conversione. Ancora oggi, di nascosto, disegni.",
      obj: ["Far promettere a qualcuno di consegnare una «vanità» al falò.", "Non far scoprire che disegni ancora.", "Trovare il colpevole e salvarne l'anima."],
      know: ["Alle cinque sei passato a chiedere le vanità della bottega: il maestro ti ha cacciato ridendo, senza farti entrare oltre la soglia.", "Una settimana fa il maestro ti ha detto, beffardo: «Ho un dipinto che vi farebbe molto comodo per il falò: una dama di questa città, senza veli»."],
      acts: [
        "Predica contro le vanità, con voce tonante. Chiedi a [[lapo]] se la sua pala è per Dio o per la sua fama.",
        "Racconta la tua visita delle cinque, sulla soglia. Poi riferisci la frase beffarda del maestro sulla dama senza veli.",
        "Davanti alla Venere, chiedi che venga bruciata. Se scoprono che disegni, ammettilo con grande imbarazzo."
      ] },
    { id: "tessa", n: "Monna Tessa", r: "La moglie del maestro", core: 1, g: "f",
      pub: "Moglie del maestro da trent'anni, tiene i conti della bottega e la cucina. Severa, pratica, nessuno la frega sul prezzo di un'oncia di blu.",
      look: "Veste scura, grembiule, mazzo di chiavi, cuffia.",
      sec: "Sapevi del ricatto e incassavi tu i fiorini delle vittime di tuo marito: non era la prima dama che pagava.",
      obj: ["Non far scoprire il ricatto né i soldi incassati.", "Salvare la bottega e il suo valore.", "Far sapere a tutti quanto lavoravi tu."],
      know: ["Il libro dei ricordi lo scriveva tuo marito ora per ora, senza mai saltarne una: è affidabile.", "Dalle tre alle sei eri al mercato e poi in cucina: hai lasciato la bottega a lui e a [[tommaso]]."],
      acts: [
        "Fai la padrona di casa pratica. Chiedi a [[lapo]] quando pagherà la pala.",
        "Conferma che il libro dei ricordi è affidabile. Se ti chiedono dei conti, puoi rifiutarti di rispondere.",
        "Se scoprono il ricatto, ammetti che sapevi, ma giura che non avresti mai ucciso «la gallina dalle uova d'oro». Poi guarda [[lisabetta]]."
      ] },
    { id: "tommaso", n: "Tommaso", r: "L'apprendista", core: 1, g: "m",
      pub: "Apprendista del maestro da sei anni, macina i colori, prepara le tavole, pulisce i pennelli. Sogna di avere una bottega tutta sua.",
      look: "Grembiule macchiato, maniche arrotolate, pestello.",
      sec: "Vendi di nascosto i disegni del maestro che lui butta via: li compra anche [[giuliano]].",
      obj: ["Non far scoprire la vendita dei disegni.", "Farti promettere un posto in un'altra bottega.", "Dimostrare che il giallo l'hai macinato pulito."],
      know: ["Stamattina alle otto hai macinato il giallo: a mezzogiorno il maestro l'ha usato e stava benissimo.", "Alle tre e mezza il maestro è uscito per il lapislazzuli e Madonna [[lisabetta]] è rimasta sola in bottega. Tu eri in cortile a lavare i pennelli e l'hai vista, dalla finestra, vicino allo scaffale dei colori."],
      acts: [
        "Fai l'apprendista timido. Chiedi a [[giuliano]] se nella sua bottega c'è posto per te.",
        "Spiega che il giallo l'hai macinato stamattina e che a mezzogiorno era pulito.",
        "Racconta cosa hai visto alle tre e mezza dalla finestra del cortile. Se scoprono la vendita dei disegni, chiedi perdono."
      ] },
    { id: "ludovico", n: "Messer Ludovico", r: "Il poeta", core: 1, g: "m",
      pub: "Poeta di corte, amico del maestro, compone sonetti per le dame e canzoni per il Carnevale. Ha una rima per tutto, anche per un delitto.",
      look: "Mantello elegante, liuto, corona d'alloro.",
      sec: "I sonetti d'amore per Madonna [[lisabetta]] che reciti in pubblico li scrivi per te stesso: la ami da anni.",
      obj: ["Recitare almeno una quartina (inventata).", "Non far scoprire il tuo amore.", "Proteggere [[lisabetta]], finché puoi."],
      know: ["Il maestro, ubriaco, ti ha confidato: «Ho in bottega una Venere che vale più di tutta la pala. Basta che la dama paghi»."],
      acts: [
        "Recita una quartina sul Carnevale. Chiedi a [[fioretta]] di posare per la tua musa.",
        "Riferisci la confidenza del maestro ubriaco sulla Venere.",
        "Quando esce la Venere, combatti tra amore e verità: puoi rifiutarti di rispondere, ma non mentire. Poi dedica un sonetto alla colpevole."
      ] },
    { id: "bindo", n: "Ser Bindo", r: "Il notaio", core: 1, g: "m",
      pub: "Notaio della bottega, ha steso il contratto della pala d'altare. Pignolo, lento, cita le leggi a memoria.",
      look: "Lucco nero, occhiali, rotolo di pergamena, calamaio.",
      sec: "Hai falsificato una clausola del contratto della pala per prenderti una parte del compenso.",
      obj: ["Non far scoprire la clausola falsa.", "Leggere ad alta voce un articolo del contratto.", "Stabilire, da notaio, chi è il colpevole."],
      know: ["Il contratto della pala prevede che, se il maestro muore prima della consegna, la pala resti al committente senza pagare nulla.", "Due giorni fa Madonna [[lisabetta]] è venuta da te a chiedere «quanto costa a una dama rompere un contratto di ritratto»."],
      acts: [
        "Fai il notaio puntiglioso. Leggi ad alta voce un articolo del contratto inventato.",
        "Spiega la clausola: con il maestro morto, [[lapo]] ha la pala gratis. Guarda come reagisce.",
        "Racconta la domanda di [[lisabetta]] di due giorni fa. Se scoprono la clausola falsa, cita una legge in latino."
      ] },
    { id: "zanobi", n: "Mastro Zanobi", r: "Lo speziale", core: 1, g: "m",
      pub: "Speziale di Santa Maria Novella: vende colori, medicine, profumi e veleni per i topi.",
      look: "Grembiule, mortaio, boccette.",
      sec: "Vendi i veleni a chiunque paghi bene.",
      obj: ["Vendere (a parole) un rimedio a qualcuno.", "Non far scoprire chi compra i tuoi veleni.", "Proteggere la tua bottega."],
      know: ["La dama con il velo verde aveva al dito un anello con lo stemma degli Strozzini: l'hai notato contando il resto."],
      acts: ["Offri un rimedio per la digestione a [[bindo]].", "Racconta il dettaglio dell'anello.", "Proponi un antidoto per la coscienza del colpevole."] },
    { id: "nencia", n: "Nencia", r: "La lavandaia", core: 0, g: "f",
      pub: "Lava i panni di mezza strada, sa tutto di tutti.",
      look: "Grembiule, cesta, maniche rimboccate.",
      sec: "Leggi le lettere dimenticate nelle tasche.",
      obj: ["Raccontare tre pettegolezzi.", "Non far scoprire le lettere lette.", "Scoprire il colpevole."],
      know: ["Ieri hai lavato un velo di seta verde di Madonna Lisabetta: c'era una polvere bianca nell'orlo, che bruciava le mani."],
      acts: ["Chiedi a monna [[tessa]] se ha panni da lavare.", "Racconta della polvere bianca nell'orlo del velo.", "Accusa la colpevole con le mani sui fianchi."] },
    { id: "gonnella", n: "Gonnella", r: "Il buffone", core: 0, g: "m",
      pub: "Buffone di Carnevale, dice la verità ridendo.",
      look: "Berretto a sonagli, abito a scacchi.",
      sec: "Sei un nobile caduto in disgrazia.",
      obj: ["Far ridere la tavola.", "Dire una verità scomoda in rima.", "Non farti cacciare."],
      know: ["Oggi alle tre e quaranta hai visto il maestro rientrare in bottega con il lapislazzuli, e Madonna Lisabetta che si sistemava il velo, rossa in volto."],
      acts: ["Fai una rima su [[lapo]] e i suoi fiorini.", "Racconta in rima cosa hai visto alle tre e quaranta.", "Fai l'accusa finale con una capriola."] },
    { id: "bernardo", n: "Bernardo", r: "Il garzone di bottega", core: 0, g: "m",
      pub: "Garzone di bottega, piccolo e velocissimo: porta e riporta tutto.",
      look: "Berretto, tunica corta, scarpe consumate.",
      sec: "Mangi di nascosto i dolci del Carnevale.",
      obj: ["Farti dare un cantuccio.", "Non farti scoprire con i dolci.", "Aiutare le indagini."],
      know: ["Alle tre e mezza il maestro ti ha portato con sé a prendere il lapislazzuli: in bottega è rimasta solo la dama del ritratto."],
      acts: ["Chiedi a [[fioretta]] se ha bisogno di qualcosa.", "Racconta chi è rimasto in bottega alle tre e mezza.", "Indica il colpevole e scappa."] }
  ],
  extra: [
    { r: "Cliente della bottega", pub: "Voleva commissionare un ritratto al maestro, e si ritrova a cena con un delitto.", sec: "Volevi un ritratto più bello di quello del vicino.", obj: ["Farti promettere un ritratto da qualcuno.", "Capire chi è entrato in bottega nel pomeriggio."], acts: ["Chiedi a {{r1}} quanto costava un ritratto del maestro.", "Chiedi a {{r2}} dove era oggi pomeriggio.", "Fai la tua accusa citando almeno due indizi."] },
    { r: "Fanciullo dei frati", pub: "Raccoglie le vanità per il falò di domani.", sec: "Ti sei tenuto un mazzo di carte invece di consegnarlo.", obj: ["Convincere qualcuno a consegnare una vanità.", "Raccogliere tre pettegolezzi."], acts: ["Chiedi a {{r1}} se ha qualche vanità da consegnare.", "Racconta a {{r2}} un pettegolezzo (inventato) e osserva.", "Dichiara chi è la persona più vanitosa della serata."] },
    { r: "Guardia della notte", pub: "Pattuglia il quartiere e ha fermato chi girava dopo il tramonto.", sec: "Ti sei addormentato sotto un portico.", obj: ["Non far sapere che dormivi.", "Verificare dove erano due persone nel pomeriggio."], acts: ["Chiedi a {{r1}} dove era oggi alle tre.", "Confronta la versione di {{r2}} con quella di {{r3}}.", "Annuncia chi secondo te ha mentito."] }
  ]
});
