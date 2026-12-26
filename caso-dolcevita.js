(window.CASI = window.CASI || []).push({
  id: "dolcevita", code: "L", genre: "Giallo glamour", acc: "#e9c9a4", fx: "sparkle", world: "nove", year: 1959,
  title: "La dolce morte",
  sub: "Via Veneto, la prima di un film, una diva nella fontana e un filo di perle spezzato.",
  place: "Hotel Aurora, via Veneto (Roma)",
  era: "Settembre 1959", tone: "Giallo della Dolce Vita", durata: "circa 2 ore e 30", min: 10,
  premise: "Roma, l'estate più mondana del secolo. Dopo la prima di «Le notti di Messalina», la diva Lea Morandi festeggia sulla terrazza dell'Hotel Aurora con il regista, il produttore, il fidanzato principe, un divo americano e mezza via Veneto. Lea ha promesso che allo scoccare della mezzanotte e mezza farà «un annuncio che i giornali non dimenticheranno». Non arriverà a farlo.",
  hl: ["Una diva trovata nella fontana del cortile, come nella scena più famosa del suo film.", "Indizi da fotografo: uno scatto rubato con il flash, un certificato di gioielleria, quarantasette perle su quarantotto.", "Paparazzi, principi decaduti e starlette: ognuno ha un segreto che non deve finire in prima pagina."],
  dress: "Dolce Vita: smoking bianchi e neri, abiti da sera a sirena, occhiali da sole anche di notte, guanti lunghi, fili di perle, foulard. Una Vespa (immaginaria) parcheggiata fuori.",
  menu: "Antipasto: supplì e carciofi alla giudia · Primo: fettuccine al burro e parmigiano · Secondo: saltimbocca alla romana · Dolce: zuppa inglese · Caffè e sambuca con la mosca.",
  vittima: { nome: "Lea Morandi", desc: "La diva più amata d'Italia, 35 anni, voce roca e sguardo felino. Stasera festeggia la prima del suo film, «Le notti di Messalina»." },
  art: `<path class="m" d="M8 140 H232"/><path d="M70 140 V118 q50 -12 100 0 V140"/><path class="a" d="M60 118 q60 -16 120 0"/><path class="m" d="M120 106 V70"/><path class="steam a" d="M120 68 C112 56 128 50 120 36"/><path class="steam a" style="animation-delay:-1s" d="M112 70 C104 60 118 54 110 42"/><path class="steam a" style="animation-delay:-2s" d="M128 70 C136 60 122 54 130 42"/>
    <path class="wave a" d="M86 128 q34 -8 68 0"/><circle class="fa" cx="96" cy="132" r="2"/><circle class="fa" cx="104" cy="134" r="2"/><circle class="fa" cx="140" cy="133" r="2"/><circle class="fw" cx="150" cy="131" r="2"/>
    <g class="float"><rect x="176" y="34" width="34" height="22" rx="4"/><circle class="a" cx="193" cy="45" r="6"/><path d="M182 34 l4 -6 h14 l4 6"/></g><path class="spark a" d="M216 28 l8 -8 M220 40 l10 0"/><circle class="glow fg" cx="38" cy="36" r="9"/>`,
  steps: [
    { k: "aperitivo", course: "Aperitivo", title: "La prima di Messalina",
      cine: [["spotlight", "Roma, settembre 1959. Via Veneto non dorme mai."], ["toast", "Champagne sulla terrazza dell'Hotel Aurora."]],
      read: "Benvenuti sulla terrazza dell'Hotel Aurora, in via Veneto! Stasera al cinema Fiamma c'è stata la prima di «Le notti di Messalina», e adesso tutta Roma che conta è qui: attori, registi, principi, giornalisti e, giù in strada, una muta di fotografi con il flash pronto.\nLa regina della serata è Lea Morandi, la diva più amata d'Italia. Ha alzato il bicchiere e ha detto: «A mezzanotte e mezza farò un annuncio che i giornali non dimenticheranno».\nIl portiere ha chiuso il portone per tenere fuori i fotografi: fino all'alba qui non entra e non esce nessuno. Ognuno si presenti: nome, mestiere, e cosa pensa davvero di Lea Morandi." },
    { k: "delitto", course: "Il delitto", title: "Il bagno di mezzanotte",
      cine: [["clock", "Mezzanotte. Si spengono le luci per il trailer."], ["fireworks", "Sullo schermo, Messalina danza."], ["body", "Lea Morandi è morta."]],
      read: "A mezzanotte meno due Lea si toglie le scarpe e ride: «Vado a fare il bagno nella fontana del cortile, come nel film!». Scende dalla scala di servizio.\nA mezzanotte in punto il produttore fa spegnere le luci della terrazza: su un lenzuolo teso parte il trailer del film. Dodici minuti di buio, musica e applausi.\nAlle 00:20 un cameriere scende in cortile e grida. Lea è nella fontana, immobile, con il vestito da sera che galleggia. Intorno a lei, sul fondo, brillano le perle della sua collana.\nLea Morandi è morta. Il portone è chiuso dall'interno: chi l'ha uccisa è salito di nuovo sulla terrazza, ed è qui, con un bicchiere in mano." },
    { k: "atto", course: "Antipasto", title: "Quarantasette perle",
      cine: [["cloche", "Supplì e carciofi."], ["magnifier", "Perle sul fondo della fontana."]],
      read: "La polizia arriverà con calma: a Roma, a quest'ora, tutti sono a una festa. Il direttore dell'albergo chiede a ognuno di restare sulla terrazza. Regola della serata: ognuno può tacere o mentire sui propri segreti, ma solo l'assassino può mentire su dove era e cosa ha visto attorno al delitto.",
      clues: [
        "Lea è stata strangolata con il suo stesso filo di perle, che si è spezzato. Il medico dell'albergo fissa la morte tra mezzanotte e mezzanotte e dieci: proprio durante il trailer, quando la terrazza era al buio e tutti guardavano lo schermo.",
        "Sul fondo della fontana ci sono 47 perle. Nella borsetta di Lea c'è il certificato della gioielleria Ravizza: la collana ne aveva 48. Una manca."
      ] },
    { k: "atto", course: "Primo", title: "Lo scatto rubato",
      cine: [["camera", "Un flash dal balcone del cortile."], ["letter", "Un biglietto nella borsetta di Lea."]],
      read: "Arrivano le fettuccine. Il fotografo d'assalto, che era riuscito a intrufolarsi sul balcone del cortile, ha sviluppato in bagno il suo rullino...",
      clues: [
        "La foto delle 00:05, scattata dal balcone del cortile: Lea ride, in piedi nella fontana, e un uomo in smoking bianco le porge la mano. È di spalle, non si vede il volto. Stasera gli smoking bianchi sono due: quello del principe Orsolini e quello del divo americano Rex Harlan.",
        "Nella borsetta di Lea c'è un biglietto scritto di suo pugno: «A mezzanotte e mezza, al brindisi, dirò a tutti chi ha già una moglie a Lisbona. Poi gli restituirò l'anello.»"
      ] },
    { k: "atto", course: "Secondo", title: "Un telegramma da Lisbona",
      cine: [["radio", "Un telegramma alla reception."], ["key", "La cabina del proiezionista."]],
      read: "Arrivano i saltimbocca. Il portiere sale con un telegramma arrivato per Lea poco prima di mezzanotte, e il proiezionista ha finalmente smesso di riavvolgere la pellicola. Ecco gli ultimi indizi.",
      clues: [
        "Il proiezionista giura che Rex Harlan è rimasto con lui nella cabina di proiezione per tutto il trailer, dalla mezzanotte alle 00:12, a bere whisky e a cantare stonato. Non è mai uscito.",
        "Il telegramma per Lea, arrivato alle 23:40: «Confermo. Principe Filippo Orsolini sposato a Lisbona 12 maggio 1955 con Maria Pereira. Mai divorziato. Avvocato Sousa.»"
      ] },
    { k: "accuse", course: "Dolce", title: "Prima dei giornali del mattino",
      cine: [["cake", "La zuppa inglese."], ["vote", "Chi ha spento la diva?"]],
      read: "Arriva la zuppa inglese. Tra un'ora i giornali del mattino andranno in stampa, e la prima pagina aspetta un nome. Chi vuole si alza e fa la sua accusa: chi, come e perché. Poi si vota in segreto passando il telefono: ognuno tocca il proprio nome e sceglie il colpevole." },
    { k: "soluzione", course: "Caffè", title: "La soluzione" }
  ],
  sol: {
    chi: "filippo",
    movente: "Il principe Filippo Orsolini, fidanzato di Lea, è al verde e già sposato: a Lisbona, nel 1955, con un'ereditiera portoghese da cui non ha mai divorziato. Lea l'aveva scoperto e a mezzanotte e mezza voleva dirlo davanti a tutta via Veneto: scandalo, bigamia, la fine del principe e dei suoi debiti pagati da lei.",
    metodo: "Durante il trailer, al buio, il principe è sceso dalla scala di servizio in cortile. Ha porto la mano a Lea nella fontana, come in un gesto romantico, e l'ha strangolata con il suo filo di perle. La collana si è spezzata: una perla gli è finita nel risvolto dei pantaloni bianchi. Alle 00:10 era di nuovo sulla terrazza, al buio, prima che si riaccendessero le luci.",
    prove: [
      "La foto delle 00:05 mostra un uomo in smoking bianco che porge la mano a Lea nella fontana: i due smoking bianchi sono del principe e di Rex Harlan.",
      "Rex Harlan era chiuso nella cabina del proiezionista per tutto il trailer.",
      "Il biglietto di Lea parla di un uomo con una moglie a Lisbona, e il telegramma dice che è il principe.",
      "La quarantottesima perla era nel risvolto dei pantaloni bianchi del principe."
    ],
    falsi: "Gina, la sorella segreta di Lea, era in bagno a piangere. Sandro e il commendator Fumagalli erano davanti allo schermo, nella luce del proiettore. Nino telefonava ai giornali dal bar, la contessa Bice e la marchesa Ada spettegolavano insieme. Ciccio fotografava dal balcone. Rex ha debiti con il fisco americano, Dante ha soldi di dubbia provenienza: segreti, non omicidi."
  },
  chars: [
    { id: "filippo", n: "Principe Filippo Orsolini", r: "Il fidanzato principe", core: 1, g: "m", killer: 1,
      pub: "Ultimo erede di una famiglia papalina, palazzo a piazza Navona, conti in rosso. Fidanzato di Lea da sei mesi: le nozze erano previste per Natale. Elegantissimo, ironico, conosce tutti e non lavora da mai.",
      look: "Smoking bianco, garofano rosso all'occhiello, anello con lo stemma, capelli impomatati.",
      sec: "Sei già sposato: a Lisbona, nel 1955, con Maria Pereira, un'ereditiera portoghese. Non hai mai divorziato. Lea l'ha scoperto ieri e stasera voleva dirlo a tutti.",
      obj: ["Non farti scoprire.", "Far ricadere i sospetti su [[rex]], [[gina]] o [[nino]].", "Ottenere che qualcuno brindi alla «vostra» memoria di Lea."],
      know: ["Anche [[rex]] porta lo smoking bianco: se esce la foto, ricordalo.", "[[gina]] odiava Lea e stasera è sparita durante il trailer.", "[[nino]] vendeva le foto private di Lea ai giornali: lo sai da settimane."],
      acts: [
        "Fai il fidanzato distrutto ma con il portamento di un principe. Racconta che durante il trailer eri sulla terrazza, «al buio, come tutti». Fai notare che [[gina]] è sparita proprio in quei minuti.",
        "Quando esce la foto, ricorda che gli smoking bianchi sono due e che [[rex]] «era ubriaco e geloso». Sul biglietto: «Lisbona? Lea leggeva troppi romanzi».",
        "Sul telegramma: «Un falso, ci sono cento Orsolini». Se serve, rivela che [[nino]] vendeva le foto private di Lea. Non toccare mai i risvolti dei pantaloni."
      ],
      killer_info: {
        truth: "A mezzanotte e un minuto, al buio, sei sceso dalla scala di servizio. In cortile hai porto la mano a Lea nella fontana, come un innamorato, e l'hai strangolata con il suo filo di perle. La collana si è spezzata e una perla ti è finita nel risvolto dei pantaloni. Alle 00:10 eri di nuovo sulla terrazza. La guardarobiera, al buio, ha visto scendere qualcuno.",
        tips: "Sei l'unico che può mentire sul delitto. Sei il fidanzato in lutto: nessuno uccide la donna che sta per sposare, giusto? Ammetti le cose innocue (i debiti, lo smoking) e punta su Rex. Vinci se al voto finale non sei il più accusato."
      } },
    { id: "rex", n: "Rex Harlan", r: "Il divo americano", core: 1, g: "m",
      pub: "Divo di Hollywood, il gladiatore di «Le notti di Messalina». Sorriso da un milione di dollari, italiano di tre parole, whisky sempre in mano. Ha avuto una breve storia con Lea durante le riprese.",
      look: "Smoking bianco, ciuffo, abbronzatura californiana, bicchiere di whisky.",
      sec: "Sei rovinato: il fisco americano ti cerca per 300.000 dollari. Sei in Italia perché a Hollywood non puoi più tornare.",
      obj: ["Non far scoprire i tuoi guai con il fisco.", "Parlare italiano il meno possibile (e male).", "Dimostrare che non sei tu l'uomo della foto."],
      know: ["Dalla mezzanotte alle 00:12 eri chiuso nella cabina del proiezionista: avevi portato il whisky, lui la pellicola.", "A cena Lea ti ha sussurrato: «Filippo non è chi dice di essere. Stanotte lo saprà tutta Roma»."],
      acts: [
        "Fai il divo: saluta tutti con «Ciao, bella!». Chiedi a [[sandro]] quando cominciano le riprese del seguito.",
        "Quando esce la foto, mettiti sulla difensiva: «Io ero in cabina!». Racconta cosa ti ha sussurrato Lea a cena.",
        "Se scoprono i guai con il fisco, sorridi: «In America sono famoso anche per questo». Poi chiedi al principe [[filippo]] di mostrare i polsini e i risvolti."
      ] },
    { id: "sandro", n: "Sandro Corsi", r: "Il regista", core: 1, g: "m",
      pub: "Il regista più discusso del momento, occhiali scuri, sciarpa anche a settembre. Ha diretto «Le notti di Messalina» e l'ha riscritto tre volte litigando con Lea.",
      look: "Occhiali scuri, sciarpa bianca, sigaretta, megafono (o un rotolo di carta).",
      sec: "Lea voleva rifiutare il seguito di Messalina: senza di lei il tuo prossimo film salta e tu sei finito.",
      obj: ["Non far sapere che il seguito era in pericolo.", "Dirigere la serata: dai almeno tre «indicazioni di regia» ai presenti.", "Trovare il colpevole come in un tuo film."],
      know: ["Dalla mezzanotte alle 00:12 eri davanti allo schermo, nella luce del proiettore, a commentare il trailer al microfono: tutti ti vedevano.", "Il cortile si raggiunge dalla terrazza solo con la scala di servizio, che parte accanto al guardaroba."],
      acts: [
        "Dirigi la tavola: «Più dramma, signori!». Chiedi al commendator [[dante]] quanto ha incassato la prima.",
        "Spiega come si arriva al cortile: la scala di servizio accanto al guardaroba. Conferma che eri davanti allo schermo con [[dante]].",
        "Ricostruisci il delitto come una scena: chi è sceso, quando, vestito come. Poi gira (a parole) il primo piano del colpevole."
      ] },
    { id: "gina", n: "Gina Vallone", r: "La stellina emergente", core: 1, g: "f",
      pub: "Ventidue anni, «la nuova Lea», secondo i giornali. Nel film faceva l'ancella di Messalina. Lea non le ha mai rivolto la parola sul set.",
      look: "Abito a sirena, filo di perle, occhiali a cuore.",
      sec: "Sei la sorella minore di Lea, nata dal secondo matrimonio della madre. Lea non ha mai voluto che si sapesse. Durante il trailer eri chiusa in bagno a piangere, dopo l'ennesima umiliazione.",
      obj: ["Decidere se rivelare di essere la sorella di Lea.", "Farti fotografare almeno una volta.", "Scoprire chi ha ucciso tua sorella."],
      know: ["Il tuo filo di perle è falso e completo: puoi contarle davanti a tutti, sono tutte lì.", "Durante il trailer eri in bagno, da sola: nessuno può confermarlo."],
      acts: [
        "Fai la stellina timida e ambiziosa. Chiedi a [[ciccio]] se ti fa una foto «per la copertina».",
        "Quando escono le perle, mostra la tua collana e conta le perle. Se ti chiedono dove eri durante il trailer, puoi rifiutarti di rispondere, ma non mentire.",
        "Se ti mettono alle strette, rivela di essere la sorella di Lea. Poi chiedi al principe [[filippo]] dove sarebbe andato in viaggio di nozze. Lisbona, magari?"
      ] },
    { id: "nino", n: "Nino Lepre", r: "L'ufficio stampa", core: 1, g: "m",
      pub: "Ufficio stampa di Lea da cinque anni: ha inventato lui il suo mito. Parla velocissimo, ha due telefoni in testa e un taccuino di segreti in tasca.",
      look: "Completo stretto, cravatta sottile, taccuino, gettoni del telefono.",
      sec: "Vendi ai settimanali le foto private di Lea che i paparazzi ti passano sottobanco. Lea l'aveva scoperto e voleva licenziarti domani.",
      obj: ["Non far scoprire il commercio di foto.", "Far uscire domani almeno un titolo con il tuo nome.", "Capire cosa voleva annunciare Lea."],
      know: ["Dalla mezzanotte alle 00:12 eri al telefono del bar a dettare il pezzo sulla prima al Messaggero: il barman ti ha visto.", "Lea ieri ti ha chiesto di trovare «un buon avvocato per un divorzio, ma non il mio»."],
      acts: [
        "Fai l'uomo stampa frenetico: prometti interviste a tutti. Chiedi alla contessa [[bice]] cosa scriverà domani.",
        "Conferma che eri al telefono del bar durante il trailer. Racconta la strana richiesta di Lea: un avvocato per il divorzio di qualcun altro.",
        "Se scoprono il commercio di foto, ammettilo e proponi un patto: «Il nome del colpevole in esclusiva». Poi chiedi a [[ciccio]] di mostrare tutto il rullino."
      ] },
    { id: "ciccio", n: "Ciccio Sfregola", r: "Il fotografo d'assalto", core: 1, g: "m",
      pub: "Il re dei fotografi di via Veneto: si arrampica, si traveste, corrompe i portieri. Stasera è riuscito a entrare nell'albergo, nessuno sa come.",
      look: "Giubbotto, macchina fotografica con flash, sigaretta all'angolo della bocca.",
      sec: "Vendi le foto compromettenti a chi paga di più, anche ai diretti interessati perché non escano.",
      obj: ["«Scattare» almeno tre foto durante la cena.", "Non far scoprire il tuo piccolo ricatto.", "Vendere lo scatto del secolo."],
      know: ["Alle 00:05, dal balcone del cortile, hai scattato la foto di Lea nella fontana con un uomo in smoking bianco di spalle. Lui aveva un garofano rosso all'occhiello: si vede appena, ma si vede.", "Durante il trailer eri da solo sul balcone del cortile. Subito dopo lo scatto sei rientrato di corsa a nascondere il rullino: non hai visto che cosa è successo dopo."],
      acts: [
        "Fotografa tutti, soprattutto chi non vuole. Chiedi al principe [[filippo]] di posare «da fidanzato».",
        "Quando esce la foto delle 00:05, rivendicala. Se ti chiedono dettagli, puoi farti pagare, ma non mentire.",
        "Rivela il dettaglio del garofano rosso all'occhiello. Poi annuncia il titolo della foto che venderai domani."
      ] },
    { id: "bice", n: "Contessa Bice Salviati", r: "La cronista mondana", core: 1, g: "f",
      pub: "Firma della rubrica «Le notti di Roma»: chi lei nomina esiste, chi lei ignora sparisce. Lingua tagliente, cappellino con la veletta.",
      look: "Cappellino con veletta, guanti, bocchino, taccuino rosso.",
      sec: "Sei al verde: vivi in questo albergo da due anni senza pagare il conto, grazie al direttore che teme la tua rubrica.",
      obj: ["Non far scoprire i conti non pagati.", "Raccogliere tre pettegolezzi e annunciarli.", "Scrivere (a parole) il pezzo della notte."],
      know: ["Nel 1955 eri a Lisbona per un matrimonio dell'alta società: lo sposo era un principe romano molto elegante. Non ricordi il nome, ma il viso sì, e somigliava a qualcuno qui.", "Durante il trailer eri accanto alla marchesa [[ada]], a spettegolare."],
      acts: [
        "Commenta abiti e accompagnatori di tutti. Chiedi a [[gina]] come ha avuto la parte nel film.",
        "Conferma che eri con [[ada]] durante il trailer. Racconta il matrimonio del 1955 a Lisbona.",
        "Quando esce il telegramma, esclama che adesso ricordi tutto. Se scoprono i conti non pagati, rispondi: «Pago in fama, caro»."
      ] },
    { id: "dante", n: "Commendator Dante Fumagalli", r: "Il produttore", core: 1, g: "m",
      pub: "Produttore milanese, «re del peplum»: gladiatori, regine e cartapesta. Sigaro, risata grassa, ha messo tutti i soldi su Lea.",
      look: "Completo gessato, sigaro, anelli, fazzoletto nel taschino.",
      sec: "Il film è stato finanziato con i soldi di un americano poco raccomandabile, che vuole indietro il doppio entro Natale.",
      obj: ["Non far scoprire da dove vengono i soldi.", "Salvare il film e il seguito.", "Offrire (a parole) un contratto a qualcuno."],
      know: ["Dalla mezzanotte alle 00:12 eri davanti allo schermo, accanto a [[sandro]], nella luce del proiettore.", "Ieri Lea ti ha detto: «Dopo l'annuncio il principe sparirà, e io sarò libera di girare il seguito in America»."],
      acts: [
        "Fai il produttore generoso: offri da bere e parti a tutti. Chiedi a [[rex]] se è pronto per «Messalina 2».",
        "Conferma che eri accanto a [[sandro]] davanti allo schermo. Racconta cosa ti ha detto Lea sul principe.",
        "Se scoprono i soldi dell'americano, sudare è lecito. Poi offri a [[gina]], davanti a tutti, il ruolo di Messalina."
      ] },
    { id: "ada", n: "Marchesa Ada di Montebello", r: "L'ex diva del muto", core: 1, g: "f",
      pub: "Stella del cinema muto negli anni Venti, oggi marchesa per matrimonio. Recita anche quando chiede il sale. Conosceva Lea da quando era una ragazzina.",
      look: "Turbante, stola di volpe (finta), bocchino lunghissimo, gesti teatrali.",
      sec: "Quindici anni fa Lea, ancora sconosciuta, ti ha portato via il marito e un ruolo. Non l'hai mai perdonata, ma stasera volevi fare pace.",
      obj: ["Recitare almeno una battuta «da film muto» (solo gesti).", "Non far sapere della vecchia rivalità.", "Essere la prima a capire chi è stato."],
      know: ["Durante il trailer eri accanto alla contessa [[bice]].", "Alle 00:12, quando si sono riaccese le luci, il principe [[filippo]] era accanto alla scala di servizio, con i capelli bagnati e il fiato corto."],
      acts: [
        "Saluta tutti con gesti da diva del muto. Chiedi a [[sandro]] se ai tuoi tempi i registi erano più educati.",
        "Conferma che eri con [[bice]]. Se qualcuno nomina la tua rivalità con Lea, puoi rifiutarti di rispondere.",
        "Racconta come hai visto il principe [[filippo]] alle 00:12, con i capelli bagnati. Poi indica il colpevole con un gesto da tragedia."
      ] },
    { id: "rosetta", n: "Rosetta", r: "La guardarobiera", core: 1, g: "f",
      pub: "Guardarobiera dell'Hotel Aurora da vent'anni. Ha visto passare tutte le pellicce e tutti i segreti di via Veneto.",
      look: "Divisa nera, grembiulino bianco, cartellini del guardaroba.",
      sec: "Ti tieni le mance più generose e i biglietti d'amore dimenticati nelle tasche: li rivendi ai giornalisti.",
      obj: ["Non far scoprire il tuo piccolo commercio.", "Consegnare (a parole) un oggetto dimenticato a qualcuno.", "Aiutare a trovare l'assassino."],
      know: ["Il guardaroba è accanto alla scala di servizio. Alle 00:01 è sceso un uomo in smoking bianco con un garofano rosso all'occhiello. Al buio non gli hai visto il viso.", "Alle 00:20, mentre tutti correvano in cortile, il principe [[filippo]] ti ha chiesto un fazzoletto: chinandoti, hai visto brillare una perla nel risvolto dei suoi pantaloni bianchi."],
      acts: [
        "Fai la guardarobiera discreta: restituisci (a parole) un guanto dimenticato a [[bice]].",
        "Racconta chi è sceso dalla scala di servizio alle 00:01, con il garofano all'occhiello.",
        "Ricorda a tutti la perla mancante e racconta cosa hai visto nel risvolto dei pantaloni del principe [[filippo]] alle 00:20."
      ] },
    { id: "gege", n: "Gegè", r: "Il proiezionista", core: 0, g: "m",
      pub: "Proiezionista del cinema Fiamma, prestato all'albergo per il trailer. Ama la pellicola più delle persone.",
      look: "Gilet, bretelle, bobina di pellicola.",
      sec: "Hai tagliato e tenuto per te i fotogrammi più belli di Lea.",
      obj: ["Parlare di cinema con tre persone.", "Non far scoprire i fotogrammi.", "Proteggere la tua pellicola."],
      know: ["Rex Harlan è stato con te in cabina dalla mezzanotte alle 00:12. Ha cantato tutto il tempo, purtroppo."],
      acts: ["Chiedi a [[sandro]] perché il trailer dura dodici minuti.", "Conferma l'alibi di [[rex]].", "Proietta (a parole) il «film» del delitto con il nome del colpevole."] },
    { id: "carletto", n: "Carletto", r: "Il barman", core: 0, g: "m",
      pub: "Barman dell'Hotel Aurora, inventore del cocktail «Messalina».",
      look: "Giacca bianca, shaker, papillon.",
      sec: "Allunghi il whisky dei divi americani con il tè freddo.",
      obj: ["Inventare un cocktail.", "Non far scoprire il whisky allungato.", "Raccogliere tre confidenze."],
      know: ["Durante il trailer [[nino]] era al telefono del bar: non si è mosso un minuto."],
      acts: ["Offri un cocktail a [[ada]].", "Conferma l'alibi di [[nino]].", "Prepara il cocktail «Confessione» per il colpevole."] },
    { id: "lola", n: "Lola Brennan", r: "La giornalista americana", core: 0, g: "f",
      pub: "Corrispondente di un settimanale di Hollywood. Segue Rex ovunque.",
      look: "Tailleur, occhiali, taccuino.",
      sec: "Sei qui per scrivere un pezzo sui debiti di Rex.",
      obj: ["Intervistare tre persone.", "Non far scoprire il vero pezzo.", "Avere l'esclusiva."],
      know: ["A Lisbona si racconta di un principe romano che nel 1955 sposò un'ereditiera e sparì dopo tre mesi con la dote."],
      acts: ["Intervista [[rex]] in inglese (anche inventato).", "Racconta la storia del principe di Lisbona.", "Detta il titolo americano con il nome del colpevole."] },
    { id: "felice", n: "Padre Felice", r: "Il cappellano degli artisti", core: 0, g: "m",
      pub: "Sacerdote amico del cinema, benedice ogni prima e ogni cocktail.",
      look: "Abito talare, occhiali scuri, bicchiere di vino.",
      sec: "Fai la comparsa nei film, di nascosto dal vescovo.",
      obj: ["Benedire qualcosa a ogni portata.", "Non far scoprire le comparsate.", "Convincere il colpevole a confessare."],
      know: ["Due settimane fa Lea ti ha chiesto: «Padre, un matrimonio fatto all'estero vale anche in Italia?»."],
      acts: ["Benedici i supplì e chiedi a [[gina]] se è serena.", "Racconta la domanda di Lea sui matrimoni all'estero.", "Invita il colpevole a confessare prima dell'alba."] }
  ],
  extra: [
    { r: "Imbucato alla festa", pub: "Nessuno sa chi l'abbia invitato, ma conosce tutti per nome.", sec: "Sei entrato con il biglietto di un altro.", obj: ["Non farti scoprire.", "Farti presentare a un divo."], acts: ["Chiedi a {{r1}} da quanto conosceva Lea.", "Chiedi a {{r2}} dove era durante il trailer.", "Fai la tua accusa citando almeno due indizi."] },
    { r: "Cameriere della terrazza", pub: "Serve champagne da inizio serata e vede tutto.", sec: "Hai bevuto due flûte di nascosto.", obj: ["Servire (a parole) tutti.", "Ricostruire chi è sceso dalla scala di servizio."], acts: ["Chiedi a {{r1}} se gradisce altro champagne e osserva i suoi vestiti.", "Chiedi a {{r2}} se è sceso in cortile.", "Dichiara chi aveva le scarpe più bagnate della serata."] },
    { r: "Attrice di fotoromanzi", pub: "Sogna il cinema, intanto posa per i fotoromanzi.", sec: "Hai un provino domani con il regista.", obj: ["Farti notare da un regista.", "Raccogliere tre pettegolezzi."], acts: ["Chiedi a {{r1}} un consiglio di recitazione.", "Racconta a {{r2}} un pettegolezzo (inventato) e osserva.", "Accusa il colpevole come in una scena madre."] }
  ]
});
