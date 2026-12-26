(window.CASI = window.CASI || []).push({
  id: "lune", code: "F", genre: "Fantasy", acc: "#9fa8ff", fx: "sparkle", world: "altrove", year: 0,
  title: "Il banchetto delle Tre Lune",
  premise: "Nel castello di Valdombra, per la prima volta da cento anni, le tre lune del Regno di Aurelia si allineano. A mezzanotte l'Arcimago Aldebrand il Grigio legge la Profezia delle Tre Lune, che «farà tremare questa tavola». Alla prima riga un lampo verde, e Aldebrand diventa di pietra, dalla barba agli stivali.",
  hl: ["Fantasy classico: maghi, nani, elfi e una regina che ha invitato anche qualche furfante.","Una runa sbavata e una pergamena che non brucia.","Un caso senza poteri da attivare, ma pieno di magia."],
  sub: "Maghi, nani, elfi e una profezia che trasforma in pietra chi la legge.",
  place: "Castello di Valdombra, Regno di Aurelia",
  era: "La notte delle Tre Lune", tone: "Fantasy medievale", durata: "circa 2 ore e 30", min: 10,
  dress: "Fantasy medievale: mantelli, corone di cartone, orecchie a punta, bastoni da mago, cotte di maglia di lana grigia, abiti da taverna. Chi non ha un costume può sempre essere un mago in incognito.",
  menu: "Antipasto: pane del viandante e formaggi delle grotte · Primo: zuppa di funghi luminosi (funghi e castagne) · Secondo: cosciotto di drago (arrosto con patate) · Dolce: torta di mele dorate · Caffè e idromele.",
  vittima: { nome: "Arcimago Aldebrand il Grigio", desc: "Mago di corte da trecento anni, profeta infallibile e permaloso. Stanotte doveva leggere la Profezia delle Tre Lune." },
  art: `<circle class="glow fa" cx="54" cy="34" r="11"/><circle class="a" cx="86" cy="26" r="7"/><circle class="m" cx="110" cy="36" r="5"/>
    <path class="tw a" d="M196 22 v8 M192 26 h8"/><path class="tw a" style="animation-delay:-1.1s" d="M222 52 v6 M219 55 h6"/><path class="tw a" style="animation-delay:-.5s" d="M150 16 v6 M147 19 h6"/>
    <path d="M8 140 H232"/><path d="M128 140 V66 h10 v-8 h8 v8 h8 v-8 h8 v8 h10 V140"/><path d="M162 66 V40 l12 -16 l12 16 V140"/><path class="m" d="M150 140 v-22 a8 8 0 0 1 16 0 v22"/>
    <rect class="glow fg" x="171" y="52" width="6" height="10" rx="3"/><g class="float"><path class="a" d="M174 24 V8 l14 5 l-14 5"/></g>
    <path class="a" d="M40 140 L52 96 L64 140"/><path class="a" d="M52 96 l-4 -10 l8 0 Z"/><circle class="spark fa" cx="52" cy="84" r="3"/>`,
  steps: [
    { k: "aperitivo", course: "Aperitivo", title: "La notte delle Tre Lune",
      cine: [["castle", "Valdombra. Le tre lune stanno per allinearsi."], ["toast", "La regina alza il calice: il banchetto ha inizio."]],
      read: "Benvenuti al Castello di Valdombra! Stanotte, per la prima volta da cento anni, le tre lune del Regno di Aurelia si allineeranno. A mezzanotte l'Arcimago Aldebrand il Grigio, mago di corte da trecento anni, leggerà la Profezia delle Tre Lune: una profezia che, dice lui, «farà tremare questa tavola».\nLa regina Isolde ha invitato nobili, ambasciatori, maghi e qualche furfante. Il ponte levatoio verrà alzato a mezzanotte, come vuole la tradizione.\nOgnuno si presenti: nome, rango, e cosa pensa delle profezie di Aldebrand." },
    { k: "delitto", course: "Il delitto", title: "Un lampo verde",
      cine: [["moon", "Mezzanotte. Tre lune nelle vetrate."], ["scroll", "«Per la luce delle tre lune, io svelo il nome…»"], ["crystal", "Un lampo verde."], ["question", "Aldebrand è diventato di pietra."]],
      read: "Mezzanotte. Le tre lune entrano una dopo l'altra nelle vetrate del salone. Aldebrand sale sul palco dei musici, rompe il sigillo d'argento della pergamena e legge con voce solenne: «Per la luce delle tre lune, io svelo il nome di colui che...».\nUn lampo verde. Un suono come di ghiaccio che si spezza. La voce si ferma.\nAldebrand è immobile, la bocca aperta e il dito alzato. È diventato di pietra, dalla barba agli stivali.\nIl ponte levatoio è alzato: nessuno entra e nessuno esce fino all'alba. Chi ha pietrificato l'Arcimago siede a questa tavola." },
    { k: "atto", course: "Antipasto", title: "Una statua sul palco",
      cine: [["cloche", "Pane del viandante e formaggi delle grotte."], ["scroll", "Una pergamena con una sola runa."]],
      read: "La regina ordina che nessuno lasci il salone. I maghi presenti confermano: l'incantesimo non si può sciogliere. Regola della notte: ognuno può tacere o mentire sui propri segreti, ma solo il colpevole può mentire su dove era e cosa ha visto attorno al delitto.",
      clues: [
        "La pergamena che Aldebrand teneva in mano non contiene nessuna profezia: c'è una sola runa, la Runa della Gorgone, tracciata con inchiostro di salamandra, rosso fuoco, che si accende solo sotto la luce lunare. È scritta in Antico Runico: a corte lo sanno leggere e scrivere pochissimi.",
        "Aldebrand aveva sigillato la vera profezia nella sua torre alle 21:00 e l'aveva posata sul leggio del palco dei musici alle 22:00. Dalle 22:50 alle 23:05, durante la Danza delle Lanterne, le torce del salone erano spente e il leggio è rimasto incustodito."
      ] },
    { k: "atto", course: "Primo", title: "La pergamena che non brucia",
      cine: [["fire", "Qualcosa resiste alle fiamme del camino."], ["scroll", "La vera profezia."]],
      read: "Arriva la zuppa di funghi luminosi, che brilla nel buio dei piatti. Qualcuno ha frugato tra la cenere del grande camino del salone...",
      clues: [
        "Guardando la runa da vicino: l'Antico Runico si scrive da sinistra a destra, e ogni tratto è sbavato, come se la mano ci fosse passata sopra con l'inchiostro ancora fresco. A chi scrive con la destra non succede: chi l'ha tracciata scriveva con la mano sinistra.",
        "Sotto la brace del camino c'è una pergamena intatta: è pergamena di fenice, non brucia. È la vera profezia, con il sigillo d'argento di Aldebrand spezzato: «Alla tavola della regina siede chi ha aperto il Passo di Corvonero al Re dei Non-Morti. Porta sul polso sinistro il marchio della Luna Nera»."
      ] },
    { k: "atto", course: "Secondo", title: "Il corvo sulle mura",
      cine: [["bird", "Un corvo sulle mura del castello."], ["letter", "Un messaggio in codice."]],
      read: "Il cosciotto di drago fuma sulla tavola. Le guardie sulle mura hanno catturato qualcosa. Ecco gli ultimi indizi: dopo questi avete tutto quello che serve.",
      clues: [
        "Nella torre di Aldebrand il calamaio dell'inchiostro di salamandra è vuoto e ancora tiepido. Per prepararlo serve un uovo di salamandra fresco: in tutto il castello ce n'era uno solo, nella dispensa delle cucine.",
        "Sulle mura le guardie hanno preso un corvo messaggero diretto a nord, verso le terre del Re dei Non-Morti. Il biglietto, decifrato, dice: «Il vecchio è di pietra. Il Passo resta aperto. Quando arriverete, voglio la torre». Al posto della firma c'è una piccola luna disegnata in nero."
      ] },
    { k: "accuse", course: "Dolce", title: "Prima dell'alba",
      cine: [["cake", "La torta di mele dorate."], ["vote", "Chi ha tradito Valdombra?"]],
      read: "Arriva la torta di mele dorate. Le lune scendono verso l'orizzonte: prima dell'alba il colpevole deve avere un nome. Chi vuole si alza e fa la sua accusa: chi, come e perché. Poi si vota in segreto passando il telefono: ognuno tocca il proprio nome e sceglie il colpevole." },
    { k: "soluzione", course: "Caffè", title: "La soluzione" }
  ],
  sol: {
    chi: "morwen",
    movente: "Un anno fa Morwen ha mostrato al Re dei Non-Morti il passaggio segreto di Corvonero, in cambio della promessa della torre dell'Arcimago e di un potere che il suo maestro non le avrebbe mai dato. La profezia delle Tre Lune stava per nominarla davanti a tutti come traditrice.",
    metodo: "Alle 22:45 Morwen si è fatta dare da Grunda l'unico uovo di salamandra del castello. Nella torre ha preparato l'inchiostro e, con la mano sinistra, ha tracciato la Runa della Gorgone su una pergamena chiusa con il sigillo d'argento del maestro, che da apprendista sapeva copiare. Durante la Danza delle Lanterne, al buio, ha scambiato le pergamene sul leggio e ha spinto la vera profezia nel camino, convinta che bruciasse. A mezzanotte Aldebrand ha letto la runa sotto le tre lune ed è diventato di pietra.",
    prove: [
      "La runa è in Antico Runico: a corte lo conoscono solo Morwen, Thorgrim e Quillon.",
      "La runa è stata scritta con la mano sinistra: Thorgrim e Quillon scrivono con la destra, Morwen è mancina.",
      "L'inchiostro di salamandra richiede l'unico uovo del castello: Grunda l'ha dato a Morwen alle 22:45.",
      "La profezia parla della Luna Nera sul polso sinistro: Morwen non toglie mai il bracciale d'argento da quel polso, e il corvo chiede la torre dell'Arcimago."
    ],
    falsi: "Sir Galvano è mancino ma non sa scrivere le rune: nascondeva la sua fuga da Corvonero e durante la danza ballava con la regina. Thorgrim era in cucina a fare braccio di ferro con Grunda. Edric e Lysandra si baciavano al buio. Selene ha una luna tatuata, ma è d'argento e sul polso destro. Pip rubava sotto le tavole, Quillon falsificava decreti in biblioteca."
  },
  chars: [
    { id: "isolde", n: "Regina Isolde", r: "La regina di Aurelia", core: 1, g: "f",
      pub: "Regina da vent'anni, vedova, severa e amatissima dal popolo. Ha voluto lei questo banchetto per la notte delle Tre Lune. Aldebrand era il suo consigliere più fidato.",
      look: "Corona, mantello lungo, scettro (anche un mestolo dorato va bene).",
      sec: "Il tesoro reale è vuoto. Un mese fa hai impegnato in segreto i gioielli della corona presso i nani di [[thorgrim]]: quelli che porti stasera sono di vetro.",
      obj: ["Non far scoprire che i gioielli della corona sono falsi.", "Scoprire chi è il traditore di cui parlava Aldebrand.", "Far giurare fedeltà alla corona ad almeno tre persone."],
      know: ["Ieri Aldebrand ti ha detto: «La profezia nominerà un traditore. Qualcuno che vive tra le mura del castello».", "Dalle 22:50 alle 23:05 hai aperto la Danza delle Lanterne con Sir [[galvano]], come vuole la tradizione. Non vi siete mai separati."],
      acts: [
        "Accogli tutti da regina. Ricorda la frase di Aldebrand: il traditore vive tra le mura del castello. Chiedi a [[thorgrim]], con un sorriso tirato, se i nani «custodiscono bene le cose degli amici».",
        "Fai giurare fedeltà alla corona a chi ti capita a tiro. Conferma che durante la danza eri con Sir [[galvano]]. Chiedi a [[morwen]] cosa sapeva della profezia del suo maestro.",
        "Se [[thorgrim]] parla dei gioielli impegnati, ammettilo con regale dignità: «Ho salvato il regno, non i gioielli». Poi pretendi che il colpevole si inginocchi davanti alla corona."
      ] },
    { id: "edric", n: "Principe Edric", r: "L'erede al trono", core: 1, g: "m",
      pub: "Figlio della regina, ventidue anni, erede al trono. Bello, malinconico, scrive ballate che nessuno vuole ascoltare. Detesta la politica e le cerimonie.",
      look: "Corona piccola, camicia bianca, mantello rosso, liuto o chitarra.",
      sec: "Sei innamorato di [[lysandra]], l'ambasciatrice degli elfi. Durante la Danza delle Lanterne, al buio, l'hai baciata. Se lo si viene a sapere, la guerra con gli elfi diventa uno scandalo di famiglia.",
      obj: ["Proteggere [[lysandra]] e il vostro segreto.", "Cantare (o recitare) una strofa di una ballata inventata da te.", "Scoprire chi ha tradito il regno: un giorno sarà il tuo."],
      know: ["Durante la danza, al buio, vicino al palco dei musici hai sentito un fruscio di pergamena e un tintinnio di fibbie di metallo.", "Dalle 22:50 alle 23:05 eri con [[lysandra]]: non vi siete mai lasciati la mano."],
      acts: [
        "Fai il principe annoiato. Chiedi a [[pip]] di accompagnarti in una ballata. Chiedi a Sir [[galvano]] di raccontare la battaglia di Corvonero.",
        "Racconta il fruscio di pergamena e il tintinnio di fibbie vicino al palco. Se ti chiedono con chi eri durante la danza, puoi rifiutarti di rispondere, ma non puoi mentire.",
        "Se scoprono il bacio con [[lysandra]], dichiara il tuo amore davanti alla regina. Poi canta una strofa sul traditore e guarda negli occhi chi sospetti."
      ] },
    { id: "morwen", n: "Morwen delle Stelle", r: "L'apprendista dell'Arcimago", core: 1, g: "f", killer: 1,
      pub: "Apprendista di Aldebrand da dieci anni, l'unica che abbia mai resistito al suo caratteraccio. Tutti dicono che stanotte lui l'avrebbe nominata sua erede. Scrive e incanta con la sinistra.",
      look: "Mantello blu notte con stelle, stivaletti con le fibbie a forma di stella, un bracciale d'argento sul polso sinistro che non toglie mai.",
      sec: "Un anno fa hai mostrato al Re dei Non-Morti il passaggio segreto di Corvonero, in cambio della torre dell'Arcimago e di un potere vero. Sul polso sinistro, sotto il bracciale, hai il marchio della Luna Nera. Aldebrand l'aveva visto nella profezia.",
      obj: ["Non farti scoprire.", "Far ricadere i sospetti su [[galvano]], [[quillon]] o [[selene]].", "Ottenere dalla regina la nomina ad Arcimaga prima della fine della cena."],
      know: ["L'Antico Runico lo sanno scrivere anche [[thorgrim]] e [[quillon]]: due sospettati perfetti.", "Sir [[galvano]] è mancino come te: se si parla di mano sinistra, ricordalo a tutti.", "[[selene]] ha una luna tatuata sul polso: se si parla di lune, falla notare."],
      acts: [
        "Fai l'allieva devota e commossa: «Stanotte il maestro voleva nominarmi sua erede, perché avrei dovuto fargli del male?». Racconta che durante la danza eri nella torre a preparare il cannocchiale per le lune.",
        "Quando si parla di rune, ricorda che le scrivono anche [[thorgrim]] e [[quillon]]. Quando esce la mano sinistra, fai notare che Sir [[galvano]] tira di spada con la sinistra. Quando esce la Luna Nera, indica il tatuaggio di [[selene]].",
        "Se parlano dell'uovo di salamandra, di' che l'hai chiesto per un incantesimo di luce per la festa. Chiedi alla regina [[isolde]] di nominarti Arcimaga «per proteggere il regno». Non togliere mai il bracciale."
      ],
      killer_info: {
        truth: "Alle 22:45 ti sei fatta dare da [[grunda]] l'unico uovo di salamandra del castello. Nella torre hai preparato l'inchiostro rosso e, con la sinistra, hai tracciato la Runa della Gorgone su una pergamena chiusa con il sigillo d'argento del maestro. Durante la Danza delle Lanterne hai scambiato le pergamene sul leggio e hai spinto la vera profezia nel camino, senza sapere che era pergamena di fenice. Alle 23:08 sei tornata dalla torre con le dita ancora rosse. A mezzanotte il maestro ha letto la runa.",
        tips: "Sei l'unica che può mentire sul delitto. Il tuo scudo: tutti pensano che il maestro ti avrebbe nominata erede, quindi non avevi motivo di ucciderlo. Usalo. Vinci se al voto finale non sei la più accusata."
      } },
    { id: "thorgrim", n: "Thorgrim Barbaferro", r: "L'ambasciatore dei nani", core: 1, g: "m",
      pub: "Ambasciatore delle Montagne di Ferro, maestro delle rune, bevitore leggendario. Dice di essere venuto «per l'amicizia tra i popoli». Ama l'oro più dei suoi figli.",
      look: "Barba lunghissima (anche finta), elmo, ascia di cartone, boccale.",
      sec: "Custodisci nella tua cassaforte i gioielli della corona, impegnati in segreto dalla regina [[isolde]]. Se lei non paga entro l'inverno, diventano dei nani.",
      obj: ["Non far sapere dei gioielli impegnati, a meno che non ti convenga.", "Vincere almeno una sfida (braccio di ferro, indovinello, brindisi).", "Dimostrare che le rune dei nani non c'entrano."],
      know: ["A corte l'Antico Runico lo sanno scrivere solo Aldebrand, la sua apprendista [[morwen]], lo scriba [[quillon]] e tu. Scrivi le rune con la mano destra, come tutti i nani.", "Dalle 22:50 alle 23:10 eri in cucina a fare braccio di ferro con [[grunda]]. Hai perso, ma non dirlo."],
      acts: [
        "Fai un brindisi all'amicizia tra i popoli e sfida qualcuno a un indovinello. Chiedi alla regina [[isolde]] come vanno «gli affari della corona».",
        "Quando esce la runa, spiega chi a corte conosce l'Antico Runico (te compreso) e mostra che scrivi con la destra. Racconta che durante la danza eri in cucina con [[grunda]].",
        "Se ti accusano, rivela il segreto dei gioielli della regina per dimostrare che non avevi bisogno di uccidere nessuno. Poi chiedi a [[morwen]] con quale mano scrive le rune."
      ] },
    { id: "lysandra", n: "Lysandra Foglialuna", r: "L'ambasciatrice degli elfi", core: 1, g: "f",
      pub: "Ambasciatrice dei Boschi d'Argento, ha quattrocento anni e ne dimostra venti. Elegante, ironica, gli umani le sembrano bambini rumorosi. Gli elfi vedono al buio.",
      look: "Orecchie a punta, abito verde o argento, coroncina di foglie.",
      sec: "Ami il principe [[edric]]. Il tuo popolo ti ha mandato qui per rompere l'alleanza con gli umani, e tu stai facendo l'esatto contrario.",
      obj: ["Proteggere [[edric]] e il vostro segreto.", "Far dire ad almeno due persone che gli elfi sono il popolo più saggio.", "Trovare il colpevole prima degli umani."],
      know: ["Gli elfi vedono al buio: durante la danza, vicino al palco dei musici, hai visto una figura minuta con un mantello stellato chinarsi sul leggio. Non hai visto il volto.", "Dalle 22:50 alle 23:05 eri con il principe [[edric]]."],
      acts: [
        "Tratta tutti con gentile superiorità. Chiedi a [[thorgrim]] perché i nani contano sempre le monete due volte.",
        "Racconta la figura con il mantello stellato che hai visto chinarsi sul leggio. Se ti chiedono cosa facevi tu al buio, puoi rifiutarti di rispondere, ma non mentire.",
        "Se scoprono te e [[edric]], ammettilo con fierezza elfica. Poi chiedi ad alta voce chi, stasera, porta un mantello stellato."
      ] },
    { id: "galvano", n: "Sir Galvano del Grifone", r: "Il capitano della guardia", core: 1, g: "m",
      pub: "Capitano della guardia reale, eroe della battaglia di Corvonero, dove i Non-Morti sfondarono un anno fa. Tira di spada con la sinistra: dice che confonde i nemici.",
      look: "Armatura (anche di cartone o stagnola), mantello, spada di legno.",
      sec: "A Corvonero non sei stato un eroe: quando i Non-Morti sono sbucati da un passaggio che nessuno conosceva, sei scappato. Il racconto della tua resistenza eroica è inventato.",
      obj: ["Non far scoprire la tua fuga da Corvonero.", "Trovare chi ha aperto il passaggio ai Non-Morti: è colpa sua se sei scappato.", "Arrestare (simbolicamente) il colpevole."],
      know: ["A Corvonero i Non-Morti conoscevano un passaggio segreto tra le rocce che sapevano solo Aldebrand e pochi altri del castello: qualcuno li aveva guidati.", "Alle 23:08 hai visto [[morwen]] scendere dalle scale della torre: aveva le punte delle dita rosse, come di inchiostro."],
      acts: [
        "Racconta la tua versione eroica di Corvonero. Conferma che durante la danza eri con la regina [[isolde]].",
        "Quando esce la mano sinistra, ammetti di essere mancino ma giura che non sai scrivere una sola runa. Racconta che a Corvonero i Non-Morti conoscevano un passaggio segreto.",
        "Se scoprono la tua fuga, confessala a testa bassa e chiedi perdono alla regina. Poi racconta delle dita rosse di [[morwen]] alle 23:08."
      ] },
    { id: "quillon", n: "Maestro Quillon", r: "Lo scriba reale", core: 1, g: "m",
      pub: "Scriba della corte da quarant'anni, custode della biblioteca. Calligrafia perfetta, occhiali spessi, nasino sempre all'insù. Legge e scrive l'Antico Runico, con la destra.",
      look: "Tunica scura, occhiali, penna d'oca dietro l'orecchio, macchie d'inchiostro nero.",
      sec: "Falsifichi decreti reali per i mercanti: per cinquanta monete d'oro scrivi «esente da tasse» con la firma perfetta della regina. Durante la danza eri in biblioteca a falsificarne uno.",
      obj: ["Non far scoprire i decreti falsi.", "Correggere la grammatica di almeno tre persone.", "Dimostrare che la runa non l'hai scritta tu."],
      know: ["Sul registro della biblioteca, ieri, il Libro Proibito delle Rune è stato preso in prestito da [[morwen]], «per studio».", "Scrivi con la destra da quarant'anni: hai il callo sul dito medio destro, puoi mostrarlo."],
      acts: [
        "Fai lo scriba pignolo: correggi il modo di parlare di qualcuno. Chiedi a [[pip]] se sa leggere.",
        "Quando esce la runa, ammetti di conoscere l'Antico Runico e mostra il callo della mano destra. Se ti chiedono dove eri durante la danza, puoi rifiutarti di rispondere ma non mentire.",
        "Rivela che ieri [[morwen]] ha preso in prestito il Libro Proibito delle Rune. Se scoprono i decreti falsi, giura che li hai scritti «per il bene del commercio»."
      ] },
    { id: "selene", n: "Selene della Palude", r: "La veggente", core: 1, g: "f",
      pub: "Strega delle paludi, legge carte, fondi di tè e stelle. La regina la consulta di nascosto. Aldebrand la chiamava «la ciarlatana».",
      look: "Scialle, tanti braccialetti, carte dei tarocchi, una luna d'argento tatuata sul polso destro.",
      sec: "Non hai mai visto il futuro: le tue profezie sono pettegolezzi raccolti in cucina. Aldebrand lo sapeva e diceva che stanotte ti avrebbe smascherata davanti a tutti.",
      obj: ["Non farti smascherare come ciarlatana.", "Fare una «profezia» ad almeno tre persone.", "Indovinare il colpevole, per una volta, davvero."],
      know: ["Stasera, nelle carte, è uscita tre volte la Torre rovesciata: per i libri di magia vuol dire «l'allievo che tradisce il maestro». Non ci credi, ma ti ha fatto paura.", "Durante la danza eri in giardino a raccogliere la rugiada lunare. Da sola."],
      acts: [
        "Leggi le carte a chi capita. Chiedi a [[morwen]] se il suo maestro l'avrebbe davvero nominata erede.",
        "Se qualcuno parla di lune sul polso, mostra il tuo tatuaggio: è d'argento ed è sul polso destro. Racconta della Torre rovesciata uscita tre volte.",
        "Fai una grande profezia finale sul colpevole. Se scoprono che sei una ciarlatana, rispondi: «Stanotte però ci ho preso»."
      ] },
    { id: "grunda", n: "Mamma Grunda", r: "La cuoca mezz'orca", core: 1, g: "f",
      pub: "Cuoca del castello da trent'anni, mezz'orca, braccia come tronchi e cuore d'oro. Il suo cosciotto di drago è famoso in tutto il regno.",
      look: "Grembiule enorme, mestolo, zanne finte o trucco verde.",
      sec: "Il «cosciotto di drago» è capra. Da trent'anni servi capra spacciandola per drago e ti tieni la differenza.",
      obj: ["Non far scoprire che il drago è capra.", "Far fare i complimenti al cosciotto ad almeno tre persone.", "Vincere a braccio di ferro contro chiunque."],
      know: ["Alle 22:45 [[morwen]] è venuta in cucina e ti ha chiesto l'unico uovo di salamandra della dispensa, «per un incantesimo di luce». Gliel'hai dato.", "Dalle 22:50 alle 23:10 hai fatto braccio di ferro con [[thorgrim]]. Hai vinto tre volte su tre."],
      acts: [
        "Presenta i piatti con orgoglio. Sfida [[thorgrim]] a braccio di ferro davanti a tutti (anche solo a parole).",
        "Conferma che durante la danza eri in cucina con [[thorgrim]]. Se qualcuno parla di inchiostro di salamandra, racconta chi ti ha chiesto l'uovo alle 22:45.",
        "Se qualcuno dubita del drago, offenditi moltissimo. Poi offri il bis a tutti tranne a chi secondo te è il colpevole."
      ] },
    { id: "pip", n: "Pip Mezzopiede", r: "Il bardo halfling", core: 1, g: "m",
      pub: "Bardo, giocoliere e raccontastorie, alto come un tavolo. Va dove c'è da mangiare e da cantare. Nessuno l'ha invitato, ma nessuno lo manda via.",
      look: "Cappello con la piuma, piedi pelosi (calzettoni!), flauto o tamburello.",
      sec: "Sei un ladro. Durante la Danza delle Lanterne eri sotto le tavole a sfilare anelli e borsellini. Nella tasca hai l'anello del sigillo di [[thorgrim]].",
      obj: ["Non farti scoprire a rubare.", "Raccontare una storia (inventata) a tutta la tavola.", "Restituire di nascosto almeno un oggetto rubato, se ti scoprono."],
      know: ["Durante la danza eri sotto le tavole vicino al palco dei musici: hai visto passare due stivaletti con le fibbie a forma di stella, che salivano verso il leggio."],
      acts: [
        "Fai il menestrello: improvvisa una filastrocca sulla regina. Chiedi a [[quillon]] se la biblioteca ha libri di barzellette.",
        "Racconta che durante la danza «ti era caduta una moneta» e cercavi sotto le tavole: hai visto passare due stivaletti con le fibbie a stella verso il leggio.",
        "Se ti scoprono a rubare, restituisci l'anello a [[thorgrim]] con un inchino. Poi canta una strofa che termina con il nome del colpevole."
      ] },
    { id: "bertoldo", n: "Bertoldo il Giullare", r: "Il buffone di corte", core: 0, g: "m",
      pub: "Giullare della regina, l'unico che può dire la verità ridendo. Fa capriole e rime pessime.",
      look: "Cappello a sonagli, abito a rombi, campanellini.",
      sec: "Non fai ridere nessuno da anni: la regina ti tiene per pietà.",
      obj: ["Far ridere la tavola almeno una volta.", "Dire una verità scomoda in rima.", "Non farti cacciare."],
      know: ["Alle 21:00, alla fontana del cortile, [[morwen]] si è sfilata il bracciale per lavarsi le mani: sul polso sinistro aveva un tatuaggio nero a forma di luna."],
      acts: ["Fai una rima su [[thorgrim]] e la sua barba.", "Racconta in rima cosa hai visto alla fontana alle 21:00.", "Fai l'accusa finale con una capriola."] },
    { id: "elva", n: "Elva", r: "La fata delle lanterne", core: 0, g: "f",
      pub: "Fata minuscola e luminosa, accende e spegne le torce del castello con uno schiocco di dita.",
      look: "Ali di carta, brillantini, una lucina in mano.",
      sec: "Hai paura del buio.",
      obj: ["Far brillare (con una torcia del telefono) almeno un momento importante.", "Non far sapere che hai paura del buio.", "Scoprire chi ha approfittato della tua danza."],
      know: ["Quest'anno [[morwen]] ti ha chiesto di allungare la Danza delle Lanterne «per rendere omaggio al maestro»: le torce sono rimaste spente quindici minuti invece di cinque."],
      acts: ["Chiedi alla regina [[isolde]] se la danza le è piaciuta.", "Racconta chi ti ha chiesto di allungare la danza.", "Illumina con la torcia il colpevole mentre lo accusi."] },
    { id: "ottone", n: "Ser Ottone", r: "Il cavaliere errante", core: 0, g: "m",
      pub: "Cavaliere di passaggio, ha paura di tutto: draghi, topi, fantasmi, la regina.",
      look: "Elmo storto, scudo di cartone, aria spaventata.",
      sec: "Non hai mai vinto un duello: il tuo cavallo è più coraggioso di te.",
      obj: ["Svenire (teatralmente) almeno una volta.", "Non farti sfidare a duello.", "Scoprire il traditore di Corvonero."],
      know: ["A Corvonero, un anno fa, c'eri anche tu. La notte prima della battaglia hai visto una ragazza con un mantello stellato parlare con un cavaliere dei Non-Morti, tra le rocce."],
      acts: ["Chiedi a Sir [[galvano]] di raccontare Corvonero, e tremare.", "Racconta cosa hai visto la notte prima della battaglia.", "Accusa il colpevole nascosto dietro lo scudo."] },
    { id: "gaspare", n: "Gaspare Ampolla", r: "Il mercante di pozioni", core: 0, g: "m",
      pub: "Mercante ambulante: pozioni d'amore, unguenti per calvi, polveri di ogni colore.",
      look: "Gilet con mille tasche, boccette, sorriso da imbroglione.",
      sec: "Le tue pozioni sono acqua colorata e zucchero.",
      obj: ["Vendere una pozione (inventata) ad almeno due persone.", "Non farti smascherare.", "Capire chi ha comprato qualcosa di serio da te."],
      know: ["Una settimana fa [[morwen]] ti ha comprato una polvere per «togliere le macchie d'inchiostro rosso dalle dita». Ha pagato il doppio per il tuo silenzio."],
      acts: ["Offri una pozione d'amore al principe [[edric]].", "Rivela chi ti ha comprato la polvere contro l'inchiostro rosso.", "Proponi una pozione della verità per il colpevole."] },
    { id: "fumo", n: "Fumo", r: "Il draghetto di corte", core: 0, g: "m",
      pub: "Draghetto domestico della regina, grande come un gatto. Non parla: sbuffa, ringhia e annusa tutti.",
      look: "Cappuccio con le corna, coda, ali di stoffa.",
      sec: "Hai mangiato le ciliegie della torta della regina.",
      obj: ["Comunicare solo con versi, gesti e al massimo cinque parole in tutta la serata.", "Farti accarezzare da tre persone.", "Indicare il colpevole col naso."],
      know: ["Hai un naso finissimo: stasera [[morwen]] puzza di salamandra bruciata, come la torre di Aldebrand quando fa gli incantesimi rossi."],
      acts: ["Annusa tutti, uno per uno, e starnutisci vicino a [[thorgrim]].", "Fai capire (a gesti) che qualcuno puzza di salamandra.", "Sbuffa fumo immaginario sul colpevole."] }
  ],
  extra: [
    { r: "Guardia del castello", pub: "Di guardia al salone da dieci anni: ha visto passare tutti, stanotte.", sec: "Ti sei addormentato in servizio durante la danza.", obj: ["Non far sapere che dormivi.", "Verificare dove erano almeno due persone durante la danza."], acts: ["Chiedi a {{r1}} dove era durante la Danza delle Lanterne.", "Confronta il racconto di {{r2}} con quello di {{r3}}.", "Annuncia chi secondo te ha mentito, con voce da guardia."] },
    { r: "Paggio di corte", pub: "Porta messaggi, vassoi e pettegolezzi da una sala all'altra.", sec: "Leggi tutti i messaggi che porti.", obj: ["Riferire un messaggio (inventato) a tre persone.", "Scoprire chi riceveva lettere dal nord."], acts: ["Porta a {{r1}} un messaggio misterioso: «Qualcuno sa».", "Chiedi a {{r2}} chi scrive lettere di notte.", "Fai la tua accusa citando almeno due indizi."] },
    { r: "Pellegrino incappucciato", pub: "Ha chiesto ospitalità per la notte. Non mostra mai il volto.", sec: "Sei un principe di un regno vicino, in incognito, venuto a chiedere la mano di qualcuno.", obj: ["Mantenere il mistero fino al dolce.", "Capire chi comanda davvero a Valdombra."], acts: ["Chiedi a {{r1}} cosa pensa della regina.", "Chiedi a {{r2}} chi guadagna dalla morte dell'Arcimago.", "Togliti il cappuccio, rivela chi sei e accusa il colpevole."] }
  ]
});
