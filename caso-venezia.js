(window.CASI = window.CASI || []).push({
  id: "venezia", code: "C", genre: "Storico", acc: "#d49bff", fx: "confetti", world: "rinasc", year: 1756,
  title: "Il ballo delle maschere",
  premise: "Giovedì grasso del 1756, a Ca' Morosini sul Canal Grande. Il procuratore Alvise Morosini ha promesso che allo smascheramento di mezzanotte verrà a galla una verità vecchia di dieci anni. Quando le campane di San Marco suonano e tutti si tolgono la maschera, il conte non c'è: è in biblioteca, tra frammenti di vetro colorato.",
  hl: ["Carnevale veneziano: maschere, tricorni, ventagli e nebbia.","Uno stiletto di vetro che non lascia l'arma, e una piuma viola sul tappeto.","Intrigo d'epoca: ognuno indossa una maschera, e non solo sul volto."],
  sub: "Carnevale a Venezia, una festa in maschera e uno stiletto di vetro che non lascia l'arma.",
  place: "Ca' Morosini, sul Canal Grande (Venezia)",
  era: "Giovedì grasso, 1756", tone: "Intrigo veneziano", durata: "circa 2 ore e 30", min: 10,
  dress: "Carnevale veneziano: maschere (obbligatorie, almeno fino alla mezzanotte!), tricorni, mantelli neri, parrucche incipriate, ventagli, nei finti, merletti, guanti.",
  menu: "Antipasto: sarde in saor e baccalà mantecato · Primo: bigoli in salsa · Secondo: polenta e seppie (o fegato alla veneziana) · Dolce: frittelle e galani · Caffè e cioccolata calda, come si usava nei salotti.",
  vittima: { nome: "Conte Alvise Morosini", desc: "Procuratore di San Marco, uno degli uomini più potenti della Serenissima. Colto, raffinato, con molti segreti e qualche nemico di troppo." },
  art: `<path class="wave m" d="M8 130 q12 -6 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0"/>
    <g class="float"><path d="M40 118 q80 14 160 0 l-8 8 q-72 10 -144 0 Z"/><path class="a" d="M196 118 l10 -16 l4 2 l-8 14"/><path class="m" d="M60 116 v-12 h22 v12"/></g>
    <path class="a" d="M74 42 c10 -14 36 -14 46 0 c10 -14 36 -14 46 0 c-4 22 -20 30 -34 26 c-6 -2 -10 -8 -12 -10 c-2 2 -6 8 -12 10 c-14 4 -30 -4 -34 -26 Z"/>
    <path d="M88 44 q8 -6 16 0 M136 44 q8 -6 16 0"/><path class="m" d="M166 42 l18 -20 M168 36 l20 -10"/>
    <circle class="glow fg" cx="206" cy="26" r="8"/><path class="tw a" d="M36 28 v8 M32 32 h8"/>`,
  steps: [
    { k: "aperitivo", course: "Aperitivo", title: "Giovedì grasso",
      cine: [["mask", "Venezia, giovedì grasso, 1756."], ["candles", "Ca' Morosini apre le porte."]],
      read: "Benvenuti a Ca' Morosini, sul Canal Grande! È giovedì grasso e tutta Venezia è in maschera. Il conte Alvise Morosini, procuratore di San Marco, ha invitato nobili, artisti, avventurieri e qualche spia. Le regole del ballo sono antiche: maschere sul volto fino a mezzanotte, quando tutti si scoprono insieme.\nIl conte ha fatto sapere che allo smascheramento «una verità vecchia di dieci anni verrà finalmente a galla».\nLa nebbia è scesa sulla laguna: stanotte nessuna gondola si muove. Ognuno si presenti, maschera sul volto: nome (vero o falso), e il proprio legame con il conte." },
    { k: "delitto", course: "Il delitto", title: "Giù le maschere",
      cine: [["clock", "Mezzanotte: giù le maschere!"], ["door", "La porta della biblioteca è socchiusa."], ["body", "Il conte Alvise è morto."]],
      read: "Alle 23:30 l'orchestra attacca la furlana e il salone si riempie di maschere che girano. Il conte si allontana un momento: «Torno per lo smascheramento».\nMezzanotte. Le campane di San Marco suonano dodici colpi. Tutti si tolgono la maschera tra applausi e risate. Il conte non c'è.\nLo trova la cameriera, nella biblioteca, riverso sul tappeto persiano. Accanto a lui, frammenti di vetro colorato che brillano alla luce delle candele.\nIl conte Alvise Morosini è morto. La nebbia ha fermato le gondole: nessuno lascia il palazzo. Chi l'ha ucciso ha ballato la furlana con voi." },
    { k: "atto", course: "Antipasto", title: "Schegge di vetro",
      cine: [["cloche", "Sarde in saor e baccalà."], ["letter", "Un biglietto viola nella mano del conte."]],
      read: "Il conte è morto, ma il ballo non si interrompe: a Venezia si indaga cenando. Regola della serata: ognuno può tacere o mentire sui propri segreti, ma solo l'assassino può mentire su dove era e cosa ha visto attorno al delitto.",
      clues: [
        "Il conte è stato colpito con uno stiletto di vetro, un'arma che a Venezia si racconta solo nelle storie: la lama si spezza dopo il colpo e non lascia l'arma. Sul tappeto restano solo schegge rosse e oro. Un oggetto così lo sa fare soltanto un maestro vetraio di Murano.",
        "Nella mano del conte c'è un biglietto scritto con inchiostro viola, su carta profumata alla violetta: «Alle 23:40 in biblioteca. So cosa avete fatto dieci anni fa. Venite solo.»"
      ] },
    { k: "atto", course: "Primo", title: "La denuncia di dieci anni fa",
      cine: [["scroll", "Una denuncia di dieci anni fa."], ["magnifier", "Una piuma viola sul tappeto."]],
      read: "Arrivano i bigoli in salsa. Qualcuno ha frugato tra le carte della biblioteca, e qualcun altro ha trovato qualcosa sul tappeto...",
      clues: [
        "Nello scrittoio del conte c'è la copia di una denuncia segreta che lui stesso infilò nella Bocca di Leone dieci anni fa: «Il maestro vetraio Andrea Barovier vuole fuggire da Venezia per vendere i segreti del vetro al re di Francia». Barovier morì in prigione, ai Piombi. Lasciò una figlia di quindici anni, di cui non si seppe più niente.",
        "Sul tappeto della biblioteca c'è una piuma viola, staccata da un tricorno da dama. Stasera i tricorni con piume viola sono due: quello della marchesa di Belfiore e quello della cortigiana Bianca Zen."
      ] },
    { k: "atto", course: "Secondo", title: "Il marchio della bottega",
      cine: [["ship", "Qualcosa sul fondo del rio."], ["letter", "Una lettera arrivata da Napoli."]],
      read: "Arriva la polenta con le seppie, nera come la notte. I gondolieri hanno pescato qualcosa nel rio sotto il palazzo, e un messaggero ha bussato alla porta d'acqua. Ecco gli ultimi indizi.",
      clues: [
        "Dal fondo del rio, sotto il ponte, i gondolieri ripescano l'impugnatura di uno stiletto di vetro rosso e oro. Sotto c'è un piccolo marchio inciso: una B con una corona. È il marchio della bottega Barovier di Murano, chiusa da dieci anni.",
        "Un messaggero porta una lettera per il conte, in ritardo di un giorno per la nebbia: «Eccellenza, come richiesto ho chiesto informazioni a Napoli: non esiste nessuna marchesa di Belfiore. Nessuno l'ha mai sentita nominare.»"
      ] },
    { k: "accuse", course: "Dolce", title: "Prima dell'alba",
      cine: [["cake", "Frittelle e galani."], ["vote", "Chi si nasconde dietro la maschera?"]],
      read: "Arrivano le frittelle. All'alba arriveranno i Signori di Notte, la polizia della Serenissima. Chi vuole si alza e fa la sua accusa: chi, come e perché. Poi si vota in segreto passando il telefono: ognuno tocca il proprio nome e sceglie il colpevole." },
    { k: "soluzione", course: "Caffè", title: "La soluzione" }
  ],
  sol: {
    chi: "isabella",
    movente: "La «marchesa Isabella di Belfiore» è Lucia Barovier, figlia del maestro vetraio Andrea Barovier. Dieci anni fa il conte Morosini denunciò suo padre con una lettera falsa nella Bocca di Leone, per prendersi la sua bottega: Andrea morì ai Piombi. Lucia è tornata a Venezia sotto falso nome per vendicarlo.",
    metodo: "Lucia ha soffiato con le sue mani uno stiletto di vetro, come le aveva insegnato il padre. Ha scritto il biglietto viola e l'ha fatto trovare al conte. Alle 23:40, durante la furlana, è entrata in biblioteca in bautta nera, ha colpito il conte con lo stiletto, che si è spezzato come previsto, e se n'è andata perdendo una piuma del tricorno. Dalla porta d'acqua si è fatta portare in gondola fino al ponte lì accanto e ha gettato nel rio l'impugnatura, che portava ancora il marchio di famiglia.",
    prove: [
      "Lo stiletto di vetro sa farlo solo un vetraio di Murano, e l'impugnatura porta il marchio dei Barovier.",
      "La piuma viola viene da un tricorno da dama: le piume viola sono della marchesa e di Bianca Zen, che però durante la furlana giocava a carte con l'abate.",
      "La marchesa di Belfiore non esiste: la lettera da Napoli lo conferma.",
      "Barovier aveva una figlia di quindici anni dieci anni fa: oggi avrebbe l'età della finta marchesa, che ha le dita segnate dalle bruciature del forno."
    ],
    falsi: "Elena e Zanetto erano insieme nell'alcova. Marco, il figlio esiliato, suonava il violino nell'orchestra, mascherato. Mastro Bortolo sa fare lo stiletto, ma era in cucina a mangiare con Marietta. L'inquisitore Grimani spiava dalla balconata e sapeva che la denuncia era falsa. Bianca giocava a carte con l'abate Gasparo, che barava."
  },
  chars: [
    { id: "isabella", n: "Marchesa Isabella di Belfiore", r: "La nobildonna napoletana", core: 1, g: "f", killer: 1,
      pub: "Arrivata da Napoli un mese fa, ricchissima, misteriosa, corteggiata da mezza Venezia. Non si toglie mai i guanti. Parla un veneziano sorprendentemente buono, «per via di una balia di Chioggia».",
      look: "Bautta nera, tabarro con la fodera viola, tricorno con una piuma viola, guanti lunghi.",
      sec: "Non sei una marchesa: sei Lucia Barovier, figlia del maestro vetraio Andrea Barovier, morto ai Piombi per una denuncia falsa del conte. Sotto i guanti hai le dita segnate dalle bruciature del forno.",
      obj: ["Non farti scoprire.", "Far ricadere i sospetti su [[bortolo]], [[bianca]] o [[marco]].", "Non toglierti mai i guanti."],
      know: ["Mastro [[bortolo]] è un vetraio di Murano: sa fare uno stiletto di vetro.", "Anche la cortigiana [[bianca]] porta una piuma viola sul tricorno.", "Il figlio del conte, [[marco]], è tornato di nascosto dall'esilio: è nell'orchestra, mascherato."],
      acts: [
        "Fai la nobildonna napoletana affascinante e un po' annoiata. Di' che durante la furlana eri nella sala delle dame a sistemarti la parrucca. Quando si parla di vetro, ricorda che mastro [[bortolo]] è di Murano.",
        "Quando esce la piuma viola, fai notare che anche [[bianca]] ne porta una. Sulla denuncia di Barovier mostrati indifferente: «Storie di vetrai».",
        "Quando esce la lettera da Napoli, ridi: «I napoletani non sanno nemmeno chi abita nel palazzo accanto». Se serve, rivela che il figlio esiliato del conte, [[marco]], è qui in maschera."
      ],
      killer_info: {
        truth: "Hai soffiato tu lo stiletto di vetro, con il marchio di bottega di tuo padre sotto l'impugnatura, per farlo sentire vicino. Hai scritto il biglietto viola. Alle 23:40, durante la furlana, sei entrata in biblioteca e hai colpito il conte: la lama si è spezzata come doveva. Uscendo hai perso una piuma del tricorno. Alle 23:50 ti sei fatta portare in gondola fino al ponte e hai gettato l'impugnatura nel rio.",
        tips: "Sei l'unica che può mentire sul delitto. Sei ricca, nobile e arrivata da lontano: chi sospetterebbe di te? Hai tre sospettati pronti: il vetraio, la cortigiana con la tua stessa piuma, il figlio esiliato. Vinci se al voto finale non sei la più accusata."
      } },
    { id: "elena", n: "Contessa Elena Morosini", r: "La moglie del conte", core: 1, g: "f",
      pub: "Moglie del conte da quindici anni, regina dei salotti veneziani. Bellissima, spiritosa, annoiata dal marito e non lo nasconde.",
      look: "Abito di broccato, maschera con le piume, collana di perle.",
      sec: "Sei l'amante del cavalier [[zanetto]]. Durante la furlana eravate nell'alcova del secondo piano.",
      obj: ["Non far scoprire la relazione con [[zanetto]].", "Ereditare il palazzo senza scandali.", "Far ballare (a parole) almeno due persone."],
      know: ["Dalle 23:30 alle 23:55 eri nell'alcova del secondo piano con [[zanetto]].", "Ieri tuo marito ti ha detto: «C'è una dama a questo ballo che non è chi dice di essere. Ho scritto a Napoli»."],
      acts: [
        "Fai la padrona di casa scintillante. Chiedi alla marchesa [[isabella]] di quale famiglia napoletana sia, esattamente.",
        "Racconta la frase di tuo marito: una dama non è chi dice di essere, e ha scritto a Napoli. Se ti chiedono dove eri durante la furlana, puoi rifiutarti di rispondere ma non mentire.",
        "Se scoprono te e [[zanetto]], rivendicalo: «A Venezia anche le mogli hanno il Carnevale». Poi chiedi alla marchesa di togliersi i guanti."
      ] },
    { id: "zanetto", n: "Cavalier Zanetto Brogi", r: "L'avventuriero", core: 1, g: "m",
      pub: "Avventuriero, giocatore, seduttore. È stato in prigione, a Parigi, a Costantinopoli, e racconta ogni volta una versione diversa. Le dame lo adorano, i mariti meno.",
      look: "Tricorno, mantello nero, merletti, neo finto, spadino.",
      sec: "Sei l'amante della contessa [[elena]] e sei pieno di debiti di gioco con mezza Venezia.",
      obj: ["Proteggere [[elena]].", "Fare almeno tre complimenti galanti.", "Trovare un modo per pagare i tuoi debiti."],
      know: ["Dalle 23:30 alle 23:55 eri nell'alcova del secondo piano con la contessa [[elena]].", "Ieri hai provato a corteggiare la marchesa [[isabella]]: ti ha preso la mano e hai sentito, sotto il guanto, dita dure e piene di calli, come quelle di un artigiano."],
      acts: [
        "Fai il seduttore con tutte e tutti. Chiedi all'abate [[gasparo]] se stasera si gioca a faraone.",
        "Racconta, con malizia, che la marchesa [[isabella]] ha mani da artigiano sotto i guanti. Se ti chiedono dove eri durante la furlana, puoi rifiutarti di rispondere ma non mentire.",
        "Se scoprono te ed [[elena]], fai un inchino teatrale. Poi chiedi all'inquisitore [[grimani]] cosa sa della denuncia di dieci anni fa."
      ] },
    { id: "marco", n: "Marco Morosini", r: "Il figlio esiliato", core: 1, g: "m",
      pub: "Un violinista dell'orchestra, mascherato, che suona benissimo. Nessuno sa chi sia.",
      look: "Maschera bianca da Pierrot, violino, abito da musicista.",
      sec: "Sei il figlio del conte. Tuo padre ti ha fatto esiliare due anni fa per debiti e duelli. Se ti scoprono a Venezia, finisci in prigione. Sei tornato per chiedergli perdono.",
      obj: ["Non farti riconoscere (almeno fino al secondo).", "Chiedere perdono a qualcuno della famiglia.", "Trovare chi ha ucciso tuo padre prima che lo facesse lui con te."],
      know: ["Dalle 23:30 alle 23:55 hai suonato la furlana con l'orchestra, senza mai fermarti.", "Dal palco dell'orchestra, alle 23:38, hai visto una dama in bautta nera, con una piuma viola sul tricorno, salire le scale verso la biblioteca."],
      acts: [
        "Fai il musicista misterioso, parla poco. Se ti chiedono di togliere la maschera, rispondi che i musicisti non si scoprono. Chiedi alla contessa [[elena]] se il conte parlava mai del figlio.",
        "Racconta la dama con la piuma viola che saliva verso la biblioteca alle 23:38. Se ti chiedono chi sei, puoi rifiutarti di rispondere.",
        "Togliti la maschera e rivela chi sei. Chiedi perdono alla tua matrigna, la contessa [[elena]], per tutti gli scandali. Poi accusa il colpevole."
      ] },
    { id: "bortolo", n: "Mastro Bortolo", r: "Il maestro vetraio di Murano", core: 1, g: "m",
      pub: "Il più famoso vetraio di Murano, invitato per mostrare i suoi lampadari. Burbero, orgoglioso, odia i nobili ma vende loro tutto.",
      look: "Grembiule di cuoio sopra l'abito buono, mani grandi, occhiali da forno.",
      sec: "I tuoi forni e i tuoi disegni erano di Andrea Barovier, il tuo vecchio maestro. Quando la sua bottega fu chiusa, dieci anni fa, il conte li diede a te: sapevi che la denuncia era falsa e hai taciuto.",
      obj: ["Non far scoprire come hai avuto i forni di Barovier.", "Vendere (a parole) un lampadario a qualcuno.", "Dimostrare che lo stiletto non è tuo."],
      know: ["Uno stiletto di vetro lo sanno fare solo pochissimi vetrai: tu, e lo sapeva fare il tuo vecchio maestro Andrea Barovier, che lo insegnò a sua figlia Lucia. Lucia aveva le mani piene di bruciature già a quindici anni.", "Dalle 23:30 a mezzanotte eri in cucina a mangiare con [[marietta]]."],
      acts: [
        "Fai l'artigiano burbero che disprezza i nobili. Chiedi a [[gasparo]] se l'abito da prete è di vetro di Murano o di stoffa.",
        "Quando esce lo stiletto di vetro, ammetti che sapresti farlo. Racconta che lo sapeva fare anche Barovier, e lo insegnò alla figlia. Conferma che eri in cucina con [[marietta]].",
        "Se scoprono la storia dei forni, confessa la tua vergogna. Poi esamina l'impugnatura (a parole) e chiedi alla marchesa [[isabella]] di mostrarti le mani."
      ] },
    { id: "grimani", n: "Inquisitore Grimani", r: "L'inquisitore di Stato", core: 1, g: "m",
      pub: "Uno dei tre Inquisitori di Stato della Serenissima, gli uomini più temuti di Venezia. Sorride poco, ascolta tutto, prende appunti su un taccuino nero.",
      look: "Toga rossa o mantello scuro, maschera nera, taccuino.",
      sec: "Dieci anni fa sei stato tu a ricevere la denuncia contro Barovier dalla Bocca di Leone. Sapevi che era falsa, ma il conte ti pagò per farla passare.",
      obj: ["Non far scoprire la denuncia falsa.", "Prendere appunti su almeno tre persone.", "Trovare il colpevole per la Serenissima."],
      know: ["Durante la furlana eri sulla balconata del salone a osservare: da solo. Hai visto la marchesa [[isabella]] sparire dal salone alle 23:35.", "Barovier aveva una figlia, Lucia, che giurò davanti ai Piombi: «Tornerò per chi ha scritto quella lettera»."],
      acts: [
        "Interroga tutti con tono gelido. Chiedi a [[zanetto]] da quanti anni non paga un debito.",
        "Quando esce la denuncia di Barovier, ricorda il giuramento di sua figlia Lucia. Se ti chiedono della denuncia, puoi rifiutarti di rispondere.",
        "Racconta che la marchesa [[isabella]] è sparita dal salone alle 23:35. Se scoprono la denuncia falsa, ammettila sottovoce."
      ] },
    { id: "bianca", n: "Bianca Zen", r: "La cortigiana poetessa", core: 1, g: "f",
      pub: "La cortigiana più colta di Venezia, scrive sonetti e conosce i segreti di tutti i potenti. Usa inchiostro viola e carta profumata alla violetta: è il suo marchio.",
      look: "Abito scollato, maschera dorata, tricorno con una piuma viola, ventaglio.",
      sec: "Il conte era tuo protettore e ti pagava la casa. Stasera voleva lasciarti per una dama più giovane: la marchesa [[isabella]], diceva lui.",
      obj: ["Non far sapere che il conte ti manteneva.", "Recitare un sonetto (inventato) a tavola.", "Dimostrare che il biglietto viola non è tuo."],
      know: ["Dalle 23:30 a mezzanotte hai giocato a carte con l'abate [[gasparo]]: ti ha barato tutto il tempo.", "Ieri la marchesa [[isabella]] ti ha chiesto, con grande interesse, dove compri l'inchiostro viola e la carta alla violetta."],
      acts: [
        "Recita un breve sonetto improvvisato. Chiedi all'inquisitore [[grimani]] se gli piace la poesia o solo le denunce.",
        "Quando esce il biglietto viola, ammetti che sono i tuoi colori, ma racconta che ieri la marchesa [[isabella]] ti ha chiesto dove compri inchiostro e carta. Conferma che giocavi a carte con [[gasparo]].",
        "Mostra la piuma viola del tuo tricorno: è intera. Se scoprono che il conte ti manteneva, rispondi con un sonetto sprezzante."
      ] },
    { id: "gasparo", n: "Abate Gasparo", r: "L'abate mondano", core: 1, g: "m",
      pub: "Abate più presente nei salotti che in chiesa. Conosce tutte le dame, tutti i giochi di carte e tutte le ricette di frittelle.",
      look: "Abito nero da abate, collarino, tabacchiera, carte in tasca.",
      sec: "Bari a carte da trent'anni e gestisci un piccolo banco di gioco clandestino in sacrestia.",
      obj: ["Non far scoprire il banco di gioco.", "Vincere (a parole) almeno una partita.", "Benedire le frittelle."],
      know: ["Dalle 23:30 a mezzanotte hai giocato a carte con [[bianca]]: l'hai barata, ma non si è mai alzata dal tavolo.", "Il conte si confessava da te. L'ultima volta ha detto: «Ho mandato un uomo innocente ai Piombi. Sua figlia mi cerca»."],
      acts: [
        "Fai l'abate gaudente: benedici il cibo, scherza con le dame. Chiedi a [[zanetto]] se vuole giocare a faraone.",
        "Conferma che [[bianca]] era al tavolo da gioco con te. Fai capire, senza violare troppo il segreto della confessione, che il conte aveva un grande rimorso.",
        "Se scoprono il banco di gioco, offri a tutti una partita. Poi racconta la frase della confessione: la figlia di un innocente lo cercava."
      ] },
    { id: "nane", n: "Nane", r: "Il gondoliere di casa", core: 1, g: "m",
      pub: "Gondoliere dei Morosini da vent'anni. Canta, rema, sa tutto quello che succede sui canali e lo racconta solo a chi gli offre un'ombra di vino.",
      look: "Maglia a righe, cappello di paglia con il nastro, remo.",
      sec: "Di notte porti in gondola gli amanti di mezza Venezia e ti fai pagare il silenzio.",
      obj: ["Cantare una barcarola (anche inventata).", "Non far scoprire il tuo commercio notturno.", "Farti offrire un'ombra di vino da tre persone."],
      know: ["Nella nebbia non si va lontano, ma alle 23:50 hai portato in gondola, dalla porta d'acqua fino al ponte qui accanto e ritorno, una dama in bautta nera, con il tabarro foderato di viola. Sotto il ponte ha gettato nel rio qualcosa che luccicava come vetro.", "La dama ti ha pagato con un ducato d'oro e ti ha detto in perfetto veneziano: «Ti ga visto gnente»."],
      acts: [
        "Canta qualche verso di barcarola. Chiedi alla contessa [[elena]] se stanotte serve la gondola.",
        "Racconta della dama in bautta che hai portato al ponte alle 23:50, e del vetro gettato nel rio.",
        "Ripeti la frase in veneziano che ti ha detto la dama, e chiedi a tutti: una napoletana parla così? Poi indica chi secondo te era sulla tua gondola."
      ] },
    { id: "marietta", n: "Marietta", r: "La cameriera della contessa", core: 1, g: "f",
      pub: "Cameriera personale della contessa Elena, veste, pettina e ascolta. Ha trovato lei il corpo del conte.",
      look: "Grembiule bianco, cuffietta, piumino per la cipria.",
      sec: "Rubi piccoli oggetti dai salotti (tabacchiere, ventagli) e li rivendi a Rialto.",
      obj: ["Non farti scoprire a rubare.", "Proteggere la contessa [[elena]].", "Scoprire chi ha ucciso il conte."],
      know: ["Hai aiutato la marchesa [[isabella]] a vestirsi per il ballo: aveva le dita piene di cicatrici di bruciature, come chi lavora al fuoco. Si è infilata subito i guanti.", "Dalle 23:30 a mezzanotte eri in cucina a mangiare con mastro [[bortolo]]."],
      acts: [
        "Fai la cameriera discreta che però sente tutto. Chiedi a [[nane]] se stanotte ha portato qualcuno in gondola.",
        "Racconta come hai trovato il conte. Conferma che eri in cucina con [[bortolo]].",
        "Racconta le cicatrici sulle dita della marchesa [[isabella]]. Se scoprono i tuoi furtarelli, restituisci un ventaglio con un inchino."
      ] },
    { id: "goldoni", n: "Signor Carlo", r: "Il commediografo", core: 0, g: "m",
      pub: "Scrive commedie per i teatri di Venezia e cerca ispirazione ovunque.",
      look: "Parrucca, penna d'oca, quaderno di appunti.",
      sec: "Le tue ultime tre commedie le ha scritte tua moglie.",
      obj: ["Trasformare la serata in una commedia (a parole).", "Non far scoprire chi scrive le tue commedie.", "Trovare il finale perfetto."],
      know: ["Ieri hai visto la marchesa [[isabella]] a Murano, davanti alla vecchia bottega chiusa dei Barovier: piangeva."],
      acts: ["Chiedi a [[zanetto]] di raccontarti un'avventura per la tua commedia.", "Racconta dove hai visto piangere la marchesa ieri.", "Annuncia il titolo della commedia, con il nome del colpevole."] },
    { id: "smeralda", n: "Madama Smeralda", r: "L'indovina della Riva", core: 0, g: "f",
      pub: "Legge i tarocchi sulla Riva degli Schiavoni. Stasera è stata invitata per divertire le dame.",
      look: "Scialle, tarocchi, anelli.",
      sec: "Sei una spia dell'Inquisizione: riferisci a Grimani quello che senti.",
      obj: ["Leggere i tarocchi a tre persone.", "Non far scoprire per chi lavori.", "Indovinare il colpevole."],
      know: ["Una settimana fa la marchesa [[isabella]] ti ha chiesto le carte: «Riuscirò a vendicare mio padre?». È uscita la Giustizia."],
      acts: ["Leggi i tarocchi alla contessa [[elena]].", "Racconta la domanda della marchesa e la carta uscita.", "Estrai «la carta del colpevole» e svela il nome."] },
    { id: "fiorenzo", n: "Fiorenzo", r: "Il cioccolataio", core: 0, g: "m",
      pub: "Prepara la cioccolata calda per i salotti veneziani, la bevanda più di moda del secolo.",
      look: "Grembiule marrone, cuccuma, tazzine.",
      sec: "Allunghi la cioccolata con la farina.",
      obj: ["Offrire una tazza (a parole) a tutti.", "Non far scoprire la farina.", "Raccogliere tre confidenze."],
      know: ["Alle 23:45 una dama in bautta nera è passata di corsa davanti al tuo banco, verso la porta d'acqua: le mancava una piuma sul tricorno."],
      acts: ["Offri la cioccolata a [[bianca]].", "Racconta la dama di corsa alle 23:45.", "Offri l'ultima tazza al colpevole, «perché in prigione non ne avrà»."] },
    { id: "tonina", n: "Tonina", r: "La merlettaia di Burano", core: 0, g: "f",
      pub: "Merlettaia di Burano, ha cucito i merletti di metà degli abiti della festa.",
      look: "Scialle, cuscino da merletto, ago.",
      sec: "Hai copiato un merletto della regina di Francia.",
      obj: ["Complimentarti per i merletti altrui.", "Non far scoprire la copia.", "Vendere un merletto a qualcuno."],
      know: ["Hai cucito la fodera viola del tabarro della marchesa [[isabella]]: ti ha chiesto di fare una tasca interna lunga e stretta, «per un ventaglio»."],
      acts: ["Chiedi alla contessa [[elena]] chi le ha cucito l'abito.", "Racconta la tasca lunga e stretta del tabarro.", "Accusa il colpevole «con il filo e con l'ago»."] },
    { id: "momolo", n: "Momolo", r: "Il saltimbanco", core: 0, g: "m",
      pub: "Giocoliere e mangiafuoco di piazza San Marco, ingaggiato per la festa.",
      look: "Costume da Arlecchino, palline, torcia (spenta!).",
      sec: "Sei scappato da una compagnia di comici con la cassa.",
      obj: ["Fare un numero (anche solo un gioco di mano) davanti a tutti.", "Non farti riconoscere.", "Far ridere almeno tre persone."],
      know: ["Durante la furlana eri sul tetto del portico, per il numero di mezzanotte: alle 23:50 hai visto una gondola fermarsi sotto il ponte e qualcosa cadere in acqua."],
      acts: ["Fai un gioco di prestigio a [[gasparo]].", "Racconta cosa hai visto dal tetto alle 23:50.", "Fai l'accusa finale con una capriola."] }
  ],
  extra: [
    { r: "Maschera senza nome", pub: "Arrivata con la bautta e senza invito. Nessuno sa chi sia.", sec: "Sei un nobile decaduto che vive di inviti rubati.", obj: ["Mantenere il mistero fino al dolce.", "Scoprire chi è entrato in biblioteca."], acts: ["Chiedi a {{r1}} chi crede che tu sia.", "Chiedi a {{r2}} dove era durante la furlana.", "Togliti la maschera e accusa il colpevole."] },
    { r: "Musicista dell'orchestra", pub: "Suona il clavicembalo nell'orchestra del ballo. Dal palco vede tutto il salone.", sec: "Non sai leggere la musica: suoni a orecchio.", obj: ["Canticchiare una melodia a ogni portata.", "Ricostruire chi ha lasciato il salone durante la furlana."], acts: ["Chiedi a {{r1}} se gli è piaciuta la musica.", "Chiedi a {{r2}} se ha lasciato il salone durante la furlana.", "Fai la tua accusa citando almeno due indizi."] },
    { r: "Ambasciatore straniero", pub: "Rappresentante di una corte lontana, ospite d'onore del conte.", sec: "Sei qui per comprare segreti sul vetro di Murano.", obj: ["Parlare con un accento straniero tutta la sera.", "Capire chi conosce i segreti del vetro."], acts: ["Chiedi a {{r1}} quanto costa un lampadario di Murano.", "Chiedi a {{r2}} chi guadagna dalla morte del conte.", "Annuncia il verdetto della tua corte sul colpevole."] }
  ]
});
