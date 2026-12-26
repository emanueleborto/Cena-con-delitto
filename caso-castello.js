(window.CASI = window.CASI || []).push({
  id: "castello", code: "G", genre: "Horror", acc: "#c9d3ff", fx: "ash", world: "otto", year: 1893,
  title: "Il conte non beve vino",
  premise: "Notte di Ognissanti del 1893, in un castello dei Carpazi chiuso dalla neve. Il conte Radu Draganov, che mezzo villaggio considera un vampiro, festeggia la vigilia delle nozze con una dama inglese. A mezzanotte scende a dormire nella sua bara, come ogni notte. Mezz'ora dopo lo trovano con un paletto di frassino nel petto.",
  hl: ["Gotico con ironia: candelabri, cripte e un conte che non beve vino.","Vampiro o no? Il caso funziona in tutti e due i modi.","Un paletto troppo ben levigato e una forcina a forma di pipistrello."],
  sub: "Un castello nei Carpazi, un conte che dorme in una bara e un paletto che arriva troppo presto.",
  place: "Castello Draganov, Carpazi",
  era: "Notte di Ognissanti, 1893", tone: "Gotico con ironia", durata: "circa 2 ore e 30", min: 10,
  dress: "Gotico vittoriano: mantelli neri, colletti alti, corsetti, veli, pizzi, candelabri, canini finti, trecce d'aglio e crocifissi per i più prudenti.",
  menu: "Antipasto: bruschette all'aglio (molto aglio) · Primo: risotto al vino rosso «sangue di drago» · Secondo: gulasch con paprika · Dolce: torta al cioccolato fondente e lamponi · Caffè e liquore di prugne.",
  vittima: { nome: "Conte Radu Draganov", desc: "Ultimo dei Draganov, pallido, colto, odia il sole e dorme in una bara. Mezzo villaggio giura che è un vampiro. Domani doveva sposarsi." },
  art: `<circle class="glow fg" cx="186" cy="36" r="16"/><circle class="fb" cx="194" cy="30" r="14"/>
    <path d="M30 140 V74 h12 v-10 h10 v10 h12 v-10 h10 v10 h12 V140"/><path d="M96 140 V50 l18 -24 l18 24 V140"/><path class="m" d="M132 140 V88 h40 V140"/>
    <rect class="glow fa" x="108" y="64" width="12" height="18" rx="6"/><rect class="glow fa" style="animation-delay:-1.3s" x="48" y="96" width="10" height="14" rx="5"/>
    <g class="float"><path class="a" d="M54 34 q8 -8 14 0 q6 -8 14 0 q-6 2 -14 8 q-8 -6 -14 -8 Z"/></g>
    <g class="float" style="animation-delay:-1.5s"><path class="m" d="M150 56 q6 -6 10 0 q4 -6 10 0 q-4 2 -10 6 q-6 -4 -10 -6 Z"/></g>
    <path class="m" d="M8 140 H232"/>`,
  steps: [
    { k: "aperitivo", course: "Aperitivo", title: "La vigilia delle nozze",
      cine: [["castle", "Carpazi, notte di Ognissanti, 1893."], ["candles", "Il conte Draganov apre le porte."]],
      read: "Benvenuti al Castello Draganov! È la notte di Ognissanti e il conte Radu Draganov festeggia la vigilia delle sue nozze con Lady Evelyn Ashcombe, una dama inglese conosciuta a Vienna in primavera. Il conte è come sempre pallidissimo, elegantissimo e non tocca cibo: «Mangio solo dopo il tramonto, e solo il necessario».\nAl villaggio dicono che sia un vampiro. Lui ride: «Sono solo un uomo che odia il sole».\nUna tempesta di neve ha chiuso il passo: fino all'alba nessuno lascia il castello. Ognuno si presenti: nome, titolo, e se crede ai vampiri." },
    { k: "delitto", course: "Il delitto", title: "La bara del conte",
      cine: [["clock", "Mezzanotte. Il conte scende in cripta."], ["candles", "Le candele si consumano."], ["body", "Il conte Draganov è morto."]],
      read: "A mezzanotte il conte si alza da tavola, bacia la mano della fidanzata e annuncia: «Vado a dormire, come ogni notte, nella mia bara. Domani, al tramonto, ci sposiamo». Scende in cripta con una candela.\nAlle 00:30 un urlo attraversa il castello. Frau Greta, la governante, è scesa in cripta con il mattone caldo per i piedi del conte, e l'ha trovato nella sua bara, con un paletto di legno nel petto e dei petali di rosa sparsi intorno.\nIl conte Radu Draganov è morto. Vampiro o no, qualcuno qui dentro ha voluto essere sicuro che non si rialzasse. La neve ha chiuso il passo: l'assassino è a questa tavola." },
    { k: "atto", course: "Antipasto", title: "Il calice e il paletto",
      cine: [["cloche", "Bruschette all'aglio."], ["vial", "Un residuo amaro nel calice."]],
      read: "Il dottore ha esaminato il corpo, il maggiordomo ha portato su il calice dalla cripta. Regola della serata: ognuno può tacere o mentire sui propri segreti, ma solo l'assassino può mentire su dove era e cosa ha visto attorno al delitto.",
      clues: [
        "Ai piedi della bara c'è il calice d'argento del conte, il «bicchiere della buonanotte» che beve ogni sera in cripta. Sul fondo c'è un residuo bruno e amaro: laudano, un sonnifero potente. Quando è stato colpito, il conte dormiva già profondamente.",
        "Il paletto è di legno di frassino, levigato a mano, con un nastro di seta nera da lutto legato in cima. I paletti del professor Van Hellen, che lui mostra a tutti, sono di quercia e hanno una croce incisa: questo no."
      ] },
    { k: "atto", course: "Primo", title: "Una lettera da Londra",
      cine: [["letter", "Una lettera di Scotland Yard."], ["vial", "Una boccetta che non viene dal castello."]],
      read: "Arriva il risotto al vino rosso. Nessuno ha il coraggio di commentare il colore. Il notaio ha aperto lo scrittoio del conte...",
      clues: [
        "Nello scrittoio del conte c'è una lettera di Scotland Yard arrivata stasera con l'ultima carrozza, ancora sigillata: il conte non ha fatto in tempo a leggerla. «Quanto alla signora di cui ci chiede informazioni: ha già sepolto due mariti, a Edimburgo e a Bath, entrambi morti nel sonno pochi giorni dopo le nozze, con il laudano. Ha cambiato nome due volte. Usa un titolo nobiliare che non le appartiene.»",
        "In castello c'è una sola bottiglia di laudano, nella farmacia del dottore: è piena e sigillata. Chi l'ha usato se l'è portato da fuori, in una boccetta da borsetta, di quelle che vendono le farmacie di Londra."
      ] },
    { k: "atto", course: "Secondo", title: "La forcina d'argento",
      cine: [["key", "Un baule inglese, mai aperto."], ["magnifier", "Qualcosa brilla tra i petali."]],
      read: "Arriva il gulasch. Fuori ulula il vento (o forse qualcos'altro). Ecco gli ultimi indizi: dopo questi avete tutto quello che serve.",
      clues: [
        "Il nastro nero del paletto è stato tagliato da una veste da lutto. In castello ci sono due bauli con vesti da lutto: quello della baronessa Ilona, vedova da un anno, con un solo abito integro, e quello inglese di Lady Evelyn, che dice di aver perso un solo marito. Dentro ci sono due vesti da lutto già usate, una di una sartoria di Edimburgo e una di Bath: la seconda ha l'orlo tagliato.",
        "Tra i petali di rosa sulla bara c'è una forcina d'argento a forma di pipistrello. È il regalo di fidanzamento del conte, fatto fare apposta da un orafo di Budapest: ne esiste una sola."
      ] },
    { k: "accuse", course: "Dolce", title: "Prima dell'alba",
      cine: [["cake", "La torta al cioccolato fondente."], ["vote", "Chi ha piantato il paletto?"]],
      read: "Arriva la torta al cioccolato. All'alba, quando il passo sarà libero, arriveranno i gendarmi. Chi vuole si alza e fa la sua accusa: chi, come e perché. Poi si vota in segreto passando il telefono: ognuno tocca il proprio nome e sceglie il colpevole." },
    { k: "soluzione", course: "Caffè", title: "La soluzione" }
  ],
  sol: {
    chi: "evelyn",
    movente: "«Lady Evelyn Ashcombe» è Agnes Pike, una vedova nera: ha già sposato e ucciso due mariti per l'eredità. Il conte aveva cominciato a sospettare e aveva scritto a Scotland Yard: la risposta è arrivata stasera, e non ha fatto in tempo a leggerla. Ma stamattina, convinto da lei, aveva firmato un testamento che lasciava tutto «alla futura moglie», anche se fosse morto prima delle nozze. Evelyn non poteva aspettare: l'avrebbe scoperta.",
    metodo: "Alle 23:55 Evelyn ha preparato il bicchiere della buonanotte con il laudano della sua boccetta londinese e l'ha fatto portare in cripta da Grigore alle 00:10. Alle 00:20, quando il conte dormiva, è scesa dalla scala della cappella con un paletto di frassino, legato con un nastro tagliato da una delle sue vecchie vesti da lutto, per far credere a un cacciatore di vampiri. Ha sparso i petali di rosa sulla bara e, chinandosi, ha perso la forcina d'argento. Alle 00:28 era di nuovo nella sua stanza.",
    prove: [
      "Il laudano non viene dal castello ma da una boccetta da borsetta londinese: Evelyn viene dall'Inghilterra, e ieri aveva chiesto al dottore quanto ne serve per far dormire un uomo.",
      "La lettera di Scotland Yard parla di una dama con un titolo falso e due mariti morti nel sonno con il laudano.",
      "Il nastro del paletto viene da una veste da lutto con l'orlo tagliato, nel baule inglese di Evelyn.",
      "Tra i petali c'è la forcina a forma di pipistrello: ne esiste una sola, ed era nei capelli di Evelyn a cena."
    ],
    falsi: "Il professor Van Hellen è un ciarlatano, ma i suoi paletti sono di quercia con la croce. La baronessa Ilona suonava il piano, Mihai e Madame Lucrezia erano in seduta spiritica nella torre. Grigore e Greta erano in cucina. Il dottor Kramer studiava il sangue del conte per la scienza, il notaio Bramwell gioca d'azzardo, Bogdan sapeva il vero nome della signora."
  },
  chars: [
    { id: "evelyn", n: "Lady Evelyn Ashcombe", r: "La fidanzata inglese", core: 1, g: "f", killer: 1,
      pub: "Nobildonna inglese, giovane vedova di un baronetto (dice lei), conosciuta dal conte a Vienna in primavera. Dolce, delicata, timorosa di tutto. A cena portava tra i capelli la forcina d'argento a forma di pipistrello, regalo di fidanzamento del conte.",
      look: "Abito viola scuro, veletta, guanti di pizzo, aria fragile.",
      sec: "Non sei Lady Evelyn: ti chiami Agnes Pike e hai già sepolto due mariti, a Edimburgo e a Bath, entrambi addormentati per sempre con il laudano. Stamattina il conte ha firmato il testamento che ti lascia tutto.",
      obj: ["Non farti scoprire.", "Far ricadere i sospetti su [[vanhellen]], [[ilona]] o [[kramer]].", "Svenire (teatralmente) almeno una volta."],
      know: ["Il professor [[vanhellen]] gira con una borsa di paletti: sospettato perfetto.", "La baronessa [[ilona]] è vedova anche lei, e porta il lutto.", "Il dottor [[kramer]] tiene il laudano nella sua farmacia."],
      acts: [
        "Fai la fidanzata distrutta: piangi, svieni, chiedi i sali. Di' che a mezzanotte e venti eri in camera a pregare. Indica il professor [[vanhellen]]: «Lui voleva uccidere il mio Radu!».",
        "Quando esce il laudano, ricorda che il dottor [[kramer]] tiene il laudano in farmacia. Quando esce la lettera di Scotland Yard, fai notare che anche la baronessa [[ilona]] è una vedova, con un titolo.",
        "Sul baule: «Una veste è per il mio povero marito, l'altra per un caro zio». Sulla forcina: «L'avrò persa quando sono scesa a dargli la buonanotte, prima di mezzanotte»."
      ],
      killer_info: {
        truth: "Alle 23:55 hai versato il laudano della tua boccetta londinese nel bicchiere della buonanotte e l'hai fatto portare in cripta da [[grigore]] alle 00:10. Alle 00:20, quando il conte dormiva, sei scesa dalla scala della cappella con un paletto di frassino legato con un nastro tagliato da una tua vecchia veste da lutto, per far credere a un cacciatore di vampiri. Hai sparso petali di rosa sulla bara e, chinandoti, hai perso la forcina d'argento. Alle 00:28 eri di nuovo in camera.",
        tips: "Sei l'unica che può mentire sul delitto. Sei la fidanzata innamorata e fragile: chi sospetterebbe di te, con un cacciatore di vampiri in casa? Vinci se al voto finale non sei la più accusata."
      } },
    { id: "vanhellen", n: "Prof. Abelard Van Hellen", r: "Il cacciatore di vampiri", core: 1, g: "m",
      pub: "Professore olandese, «il più grande cacciatore di vampiri d'Europa». Gira con una borsa di paletti di quercia con la croce incisa, aglio e acqua santa. È venuto al castello «per verificare una certa voce».",
      look: "Cappotto lungo, cappello, borsa di cuoio, collana d'aglio, lente d'ingrandimento.",
      sec: "Non hai mai visto un vampiro in vita tua. Vendi «kit anti-vampiro» ai villaggi spaventati: è un ottimo affare.",
      obj: ["Non farti smascherare come ciarlatano.", "Vendere (a parole) un kit anti-vampiro a qualcuno.", "Dimostrare che il paletto non è tuo."],
      know: ["I tuoi paletti sono tutti di quercia, con una croce incisa: è il tuo marchio. Il paletto nella bara è di frassino, senza croce.", "Durante la mezzanotte e mezza eri in giardino a mettere aglio sulle finestre. Da solo."],
      acts: [
        "Fai il cacciatore di vampiri: esamina i colli di tutti. Chiedi alla fidanzata [[evelyn]] se il conte le ha mai morso la mano.",
        "Quando esce il paletto, mostra i tuoi: quercia e croce. Se ti chiedono dove eri, puoi rifiutarti di rispondere ma non mentire.",
        "Se ti smascherano, ammettilo: «Ma il mestiere è onesto, i vampiri no». Poi proclama che l'assassino «non è un vampiro, è peggio»."
      ] },
    { id: "ilona", n: "Baronessa Ilona Szabo", r: "La cugina vedova", core: 1, g: "f",
      pub: "Cugina ungherese del conte, vedova da un anno, porta ancora il lutto. Suona il pianoforte divinamente e disprezza l'inglese.",
      look: "Abito nero da lutto, velo, collana di giaietto.",
      sec: "Sei la sorellastra del conte, figlia illegittima del vecchio Draganov. Speravi di ereditare il castello: con il matrimonio, addio.",
      obj: ["Non far scoprire che sei figlia del vecchio conte.", "Suonare (o canticchiare) un brano al pianoforte.", "Smascherare la fidanzata inglese, che non ti convince."],
      know: ["Dalle 00:00 fino all'urlo delle 00:30 hai suonato il pianoforte nel salone: tutti hanno sentito il tuo «Chiaro di luna».", "A cena Lady [[evelyn]] portava la forcina d'argento a forma di pipistrello. Dopo mezzanotte, quando è passata dal salone, non ce l'aveva più."],
      acts: [
        "Fai la vedova altera. Chiedi a [[evelyn]], con un sorriso gelido, chi era il suo primo marito.",
        "Ricorda a tutti che suonavi il piano. Quando esce la lettera di Scotland Yard, ammetti di essere vedova, ma il tuo titolo è vero, «chiedete a Budapest».",
        "Quando esce la forcina, racconta che dopo mezzanotte [[evelyn]] non l'aveva più. Se scoprono chi sei, rivendicalo con orgoglio."
      ] },
    { id: "grigore", n: "Grigore", r: "Il maggiordomo", core: 1, g: "m",
      pub: "Maggiordomo dei Draganov da quarant'anni, gobbo, lento, devotissimo. Parla per proverbi e ha una candela per ogni occasione.",
      look: "Frac consunto, candelabro, schiena curva.",
      sec: "Da anni vendi di nascosto i quadri degli antenati del conte e li sostituisci con copie.",
      obj: ["Non far scoprire i quadri venduti.", "Dire almeno tre proverbi (anche inventati).", "Vendicare il tuo padrone."],
      know: ["Alle 23:55 Lady [[evelyn]] ha voluto preparare lei il bicchiere della buonanotte del conte: «Stasera è un giorno speciale». Poi te l'ha dato da portare in cripta.", "Alle 00:10 hai portato il calice al conte, poi dalle 00:12 alle 00:30 eri in cucina con [[greta]]."],
      acts: [
        "Fai il maggiordomo antico, con un proverbio a ogni frase. Chiedi a [[bramwell]] se ha portato i documenti per le nozze.",
        "Quando esce il laudano nel calice, racconta chi ha preparato il bicchiere della buonanotte alle 23:55.",
        "Se scoprono i quadri venduti, confessa: «Gli antenati non se ne accorgono». Poi offri al colpevole l'ultima candela."
      ] },
    { id: "greta", n: "Frau Greta", r: "La governante", core: 1, g: "f",
      pub: "Governante austriaca, severa, inamidata, con un mazzo di chiavi per ogni porta. Ha trovato lei il corpo.",
      look: "Abito nero accollato, grembiule bianco, mazzo di chiavi.",
      sec: "Da trent'anni sei l'amante segreta del conte. Le nozze ti spezzavano il cuore.",
      obj: ["Non far scoprire il tuo amore per il conte.", "Mantenere l'ordine in castello.", "Scoprire chi ha ucciso il tuo Radu."],
      know: ["Dalle 00:12 alle 00:30 eri in cucina con [[grigore]], poi sei scesa con il mattone caldo e hai trovato il conte.", "Hai fatto tu le valigie di Lady [[evelyn]]: nel suo baule inglese ci sono due vesti da lutto già usate. Strano, per una che dice di aver perso un solo marito."],
      acts: [
        "Fai la governante rigida: rimprovera qualcuno per i gomiti sul tavolo. Chiedi al dottor [[kramer]] cosa faceva con il sangue del conte.",
        "Racconta come hai trovato il conte alle 00:30. Conferma che eri in cucina con [[grigore]].",
        "Racconta delle due vesti da lutto nel baule di [[evelyn]]. Se scoprono il tuo amore, piangi in silenzio e poi accusa la colpevole."
      ] },
    { id: "mihai", n: "Mihai Draganov", r: "Il nipote poeta", core: 1, g: "m",
      pub: "Nipote del conte, vive a Parigi e scrive poesie maledette. Pallido come lo zio, ma per l'assenzio. Arrivato ieri sera.",
      look: "Redingote nera, foulard rosso, capelli lunghi, quaderno di poesie.",
      sec: "Sei al verde: a Parigi hai debiti con mezzo Montmartre. Speravi che lo zio ti mantenesse ancora per un po'.",
      obj: ["Non far scoprire i tuoi debiti.", "Recitare una poesia maledetta (inventata).", "Capire chi erediterà il castello."],
      know: ["Dalle 00:00 alle 00:30 eri in seduta spiritica nella torre con Madame [[lucrezia]].", "Lo zio ti ha scritto un mese fa: «Ho trovato la donna giusta. Ma Vienna è piena di avventuriere, ho chiesto informazioni a Londra»."],
      acts: [
        "Recita versi lugubri. Chiedi a [[lucrezia]] di evocare lo spirito dello zio.",
        "Conferma che eri in seduta spiritica con [[lucrezia]]. Racconta la lettera dello zio: aveva chiesto informazioni a Londra.",
        "Se scoprono i debiti, fai il poeta disperato. Poi chiedi a [[bramwell]] cosa dice il testamento."
      ] },
    { id: "lucrezia", n: "Madame Lucrezia", r: "La medium", core: 1, g: "f",
      pub: "Medium italiana, parla con i morti per professione. Invitata dal conte per la notte di Ognissanti, «la notte in cui il velo è più sottile».",
      look: "Scialle con le frange, turbante, sfera di cristallo, anelli.",
      sec: "Sei un'imbrogliona: i tuoi spiriti sono pettegolezzi raccolti dalla servitù.",
      obj: ["Organizzare (a parole) una seduta spiritica a tavola.", "Non farti smascherare.", "Far parlare «lo spirito del conte»."],
      know: ["Dalle 00:00 alle 00:30 eri in seduta spiritica nella torre con [[mihai]].", "Oggi pomeriggio [[grigore]] ti ha raccontato che la fidanzata inglese ha chiesto al dottore «quanto laudano serve per far dormire un uomo grande»."],
      acts: [
        "Annuncia una «presenza» nella sala. Leggi la mano a [[evelyn]] e fai una faccia preoccupata.",
        "Conferma che eri nella torre con [[mihai]]. Riferisci, come se te lo dicesse uno spirito, la domanda sul laudano.",
        "Fai parlare lo spirito del conte: «La rosa... la rosa ha le spine». Poi lascia che sia lo «spirito» a indicare la colpevole."
      ] },
    { id: "kramer", n: "Dott. Josef Kramer", r: "Il medico di famiglia", core: 1, g: "m",
      pub: "Medico viennese, cura il conte da dieci anni per la sua «allergia al sole». Scienziato, scettico, porta sempre la sua valigetta.",
      look: "Redingote, occhialini, valigetta da medico, stetoscopio.",
      sec: "Da anni prelevi di nascosto il sangue del conte per studiarlo: sei convinto di scoprire qualcosa di rivoluzionario.",
      obj: ["Non far scoprire i prelievi di sangue.", "Spiegare a tutti, scientificamente, che i vampiri non esistono.", "Dimostrare che il laudano non è tuo."],
      know: ["La tua bottiglia di laudano è piena e sigillata: l'hai controllata appena saputo del delitto.", "Ieri Lady [[evelyn]] ti ha chiesto, con aria innocente, «quanto laudano serve per far dormire un uomo grande». Le hai detto di non pensarci nemmeno."],
      acts: [
        "Fai lo scienziato scettico: «I vampiri sono superstizione». Chiedi a [[vanhellen]] quanti vampiri ha catturato davvero.",
        "Quando esce il laudano, mostra che la tua bottiglia è piena. Racconta la domanda che ti ha fatto [[evelyn]] ieri.",
        "Se scoprono i prelievi di sangue, difenditi: «È scienza!». Poi chiedi a [[evelyn]] da quale farmacia di Londra viene la sua boccetta di sali."
      ] },
    { id: "bramwell", n: "Mr. Bramwell", r: "Il notaio di Londra", core: 1, g: "m",
      pub: "Notaio inglese, arrivato per preparare il contratto di nozze e il testamento. Preciso, nervoso, odia il freddo e i castelli.",
      look: "Bombetta, occhialini, cartella di documenti, sciarpa.",
      sec: "Sei un giocatore d'azzardo: hai perso al casinò di Vienna i soldi dello studio.",
      obj: ["Non far scoprire i debiti di gioco.", "Leggere ad alta voce un documento ufficiale (inventato).", "Tornare a Londra il prima possibile."],
      know: ["Stamattina il conte ha firmato il testamento: lascia castello e miniere «alla futura moglie», anche se dovesse morire prima delle nozze. L'ha voluto Lady [[evelyn]], «per sentirsi sicura».", "Dalle 00:00 alle 00:30 eri in biblioteca. Da solo, a contare i pochi soldi che ti restano."],
      acts: [
        "Fai il notaio pignolo. Chiedi a [[ilona]] se sa che il testamento è già firmato.",
        "Racconta cosa dice il testamento firmato stamattina, e chi l'ha voluto così.",
        "Se scoprono i debiti, ammettili con imbarazzo britannico. Poi leggi il «verbale» con il nome della colpevole."
      ] },
    { id: "bogdan", n: "Bogdan", r: "Il cocchiere", core: 1, g: "m",
      pub: "Cocchiere del castello, ha portato su per il passo tutti gli ospiti. Grande, barbuto, parla poco e beve molto.",
      look: "Pastrano, colbacco, frusta, barba.",
      sec: "Di notte fai il contrabbando di liquore di prugne con il villaggio.",
      obj: ["Non far scoprire il contrabbando.", "Offrire (a parole) il tuo liquore a tre persone.", "Proteggere i cavalli del conte."],
      know: ["Hai portato su Lady [[evelyn]] dalla stazione: sulla sua cappelliera c'era l'etichetta di una modisteria di Edimburgo, intestata a «Mrs. Agnes Pike».", "Durante la mezzanotte e mezza eri nella stalla con i cavalli."],
      acts: [
        "Fai il cocchiere burbero. Chiedi a [[mihai]] se a Parigi hanno cavalli come i tuoi.",
        "Se ti chiedono dove eri, di' la verità: nella stalla. Racconta che la neve ha chiuso il passo alle undici.",
        "Racconta dell'etichetta sulla cappelliera di [[evelyn]]: «Mrs. Agnes Pike, Edimburgo». Poi chiedi chi è questa Agnes Pike."
      ] },
    { id: "ion", n: "Ion", r: "Il becchino del villaggio", core: 0, g: "m",
      pub: "Becchino del villaggio, salito al castello per le nozze (e per sicurezza).",
      look: "Pala, cappello sfondato, lanterna.",
      sec: "Hai già preparato la fossa del conte da un mese, «non si sa mai».",
      obj: ["Prendere (a parole) le misure a qualcuno.", "Non far scoprire la fossa pronta.", "Scoprire chi ti ha dato lavoro stanotte."],
      know: ["Il frassino cresce solo nel giardino delle rose del castello: ieri qualcuno ne ha tagliato un ramo. Hai visto delle impronte di scarpine da signora."],
      acts: ["Chiedi a [[vanhellen]] dove compra i suoi paletti.", "Racconta del ramo di frassino tagliato e delle scarpine.", "Prendi le misure per la cella della colpevole."] },
    { id: "vasile", n: "Vasile", r: "Il (forse) lupo mannaro", core: 0, g: "m",
      pub: "Guardiacaccia del conte, peloso, ringhia quando c'è la luna. Giura di non essere un lupo mannaro.",
      look: "Pelliccia, barba incolta, orecchie finte da lupo (facoltative).",
      sec: "Sei davvero convinto di essere un lupo mannaro.",
      obj: ["Ululare almeno una volta.", "Non far scoprire la tua «condizione».", "Fiutare la colpevole."],
      know: ["Hai un olfatto eccezionale: chi è sceso in cripta stanotte ha addosso l'odore delle rose della bara e del laudano, amaro come la corteccia."],
      acts: ["Annusa [[kramer]] e ringhia.", "Spiega cosa si sente addosso a chi è sceso in cripta.", "Ulula davanti alla colpevole."] },
    { id: "edgar", n: "Edgar Bloom", r: "Il giornalista del Times", core: 0, g: "m",
      pub: "Corrispondente del Times a Vienna, scrive di nobili, scandali e misteri dell'Est.",
      look: "Taccuino, matita, giacca a quadri.",
      sec: "Scrivi anche romanzi dell'orrore a puntate, sotto pseudonimo.",
      obj: ["Intervistare tre persone.", "Non far scoprire i tuoi romanzi.", "Avere lo scoop della notte."],
      know: ["L'anno scorso a Bath hai scritto un articolo sulla morte misteriosa di un vecchio colonnello, sposato da tre giorni con una giovane vedova dal titolo dubbio. Lei sparì prima del funerale."],
      acts: ["Intervista [[evelyn]] sul suo passato.", "Racconta la storia del colonnello di Bath.", "Detta il titolo del Times con il nome della colpevole."] },
    { id: "lilith", n: "Lilith Moore", r: "La poetessa gotica", core: 0, g: "f",
      pub: "Poetessa inglese che scrive solo di tombe, corvi e amori impossibili.",
      look: "Abito nero, rosa nera, piuma di corvo.",
      sec: "In realtà scrivi poesie allegre, ma non vendono.",
      obj: ["Recitare un verso lugubre.", "Non far scoprire le tue poesie allegre.", "Trovare la poesia in questa tragedia."],
      know: ["A Londra si parlava di una vedova bellissima che portava sempre fiori sulle tombe dei mariti: rose rosse, sparse a petali, come stanotte sulla bara."],
      acts: ["Recita un verso a [[mihai]].", "Racconta delle rose della vedova di Londra.", "Dedica un epitaffio alla colpevole."] },
    { id: "valentin", n: "Valentin", r: "Il pittore di ritratti", core: 0, g: "m",
      pub: "Pittore di Budapest, sta dipingendo il ritratto di nozze del conte e della fidanzata.",
      look: "Basco, pennello, macchie di colore.",
      sec: "Non riesci a dipingere il conte: nello specchio, dici, non si vede bene.",
      obj: ["Fare (a parole) il ritratto di qualcuno.", "Non far scoprire il problema dello specchio.", "Ritrarre la colpevole."],
      know: ["Hai dipinto la fidanzata con la forcina a pipistrello: il conte l'aveva fatta fare dall'orafo di tuo cugino, a Budapest. Ne esiste una sola."],
      acts: ["Chiedi a [[ilona]] di posare per te.", "Racconta della forcina unica fatta a Budapest.", "Presenta il «ritratto» della colpevole."] }
  ],
  extra: [
    { r: "Ospite del villaggio", pub: "Contadino invitato alle nozze del conte, spaventatissimo dal castello.", sec: "Hai rubato un candelabro d'argento.", obj: ["Non farti scoprire con il candelabro.", "Capire chi è sceso in cripta."], acts: ["Chiedi a {{r1}} se crede ai vampiri.", "Chiedi a {{r2}} dove era a mezzanotte e mezza.", "Fai la tua accusa citando almeno due indizi."] },
    { r: "Cameriera del castello", pub: "Serve a tavola e porta la legna. Sa quali porte cigolano.", sec: "Hai paura del buio e dormi con la candela accesa.", obj: ["Servire (a parole) qualcosa a tutti.", "Ricostruire chi è passato dalla cappella."], acts: ["Chiedi a {{r1}} se ha bisogno di qualcosa e osserva le sue mani.", "Chiedi a {{r2}} se è passato dalla cappella.", "Dichiara chi aveva il passo più leggero stanotte."] },
    { r: "Viaggiatore bloccato dalla neve", pub: "La sua carrozza si è rotta sul passo: il conte gli ha offerto ospitalità.", sec: "Sei un ispettore di Scotland Yard, in incognito.", obj: ["Mantenere l'incognito fino al dolce.", "Trovare la dama dai molti nomi."], acts: ["Chiedi a {{r1}} da dove viene.", "Chiedi a {{r2}} chi guadagna dalla morte del conte.", "Rivela chi sei e arresta il colpevole."] }
  ]
});
