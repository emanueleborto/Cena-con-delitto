(window.CASI = window.CASI || []).push({
  id: "nozze", code: "M", genre: "Moderno", acc: "#ff9fc2", fx: "petals", world: "oggi", year: 2026,
  title: "Sì, lo voglio (forse)",
  premise: "Un matrimonio in masseria, nella Valle d'Itria, tra ulivi e lucine. Il padre della sposa, il re dell'olio Ruggero Basile, ha pagato tutto e ha promesso un brindisi «che non vi scorderete». Durante i fuochi d'artificio sparisce, e lo ritrovano nel vecchio frantoio.",
  hl: ["Un giallo moderno con droni, storie di Instagram e smartwatch.","Dieci minuti di fuochi d'artificio e un alibi per ogni foto.","Commedia nuziale: parenti, ex, wedding planner e un olio che non è quello che sembra."],
  sub: "Un matrimonio in masseria, i fuochi d'artificio e il suocero che non arriva al brindisi.",
  place: "Masseria Le Ulive, Valle d'Itria (Puglia)",
  era: "Oggi, un sabato di giugno", tone: "Commedia nuziale", durata: "circa 2 ore e 30", min: 10,
  dress: "Matrimonio in Puglia: abiti da cerimonia, cappellini, occhiali da sole, ventagli, scarpe scomode. Sposi in bianco, testimoni con il fiore all'occhiello. Smartphone sempre in mano: è un caso moderno.",
  menu: "Antipasto: burrata, taralli e frittini · Primo: orecchiette alle cime di rapa · Secondo: bombette di Martina Franca · Dolce: torta nuziale o pasticciotti · Caffè leccese e limoncello.",
  vittima: { nome: "Ruggero Basile", desc: "Padre della sposa, 63 anni, «re dell'olio extravergine» della Valle d'Itria. Paga tutto, comanda tutto, perdona poco." },
  art: `<path class="tw a" d="M40 30 v10 M35 35 h10"/><path class="tw a" style="animation-delay:-1.2s" d="M206 40 v8 M202 44 h8"/><path class="tw a" style="animation-delay:-.6s" d="M120 14 v6 M117 17 h6"/>
    <circle class="a" cx="100" cy="82" r="28"/><circle cx="138" cy="82" r="28"/><path class="fa" d="M96 50 l4 -10 l4 10 Z"/><circle class="glow fa" cx="100" cy="44" r="3"/>
    <path class="m" d="M20 140 H220"/><path class="m" d="M178 140 v-24 h34 v24 M180 116 L195 92 L210 116"/><circle class="m" cx="195" cy="88" r="3"/>
    <path class="m" d="M30 140 c4 -18 14 -24 22 -24 c-2 8 -8 16 -22 24 Z"/><path class="m" d="M44 140 c-2 -14 4 -26 12 -30"/>
    <g class="float"><path class="w" d="M64 112 c-6 -6 -14 0 -8 8 l8 8 l8 -8 c6 -8 -2 -14 -8 -8 Z"/></g>`,
  steps: [
    { k: "aperitivo", course: "Aperitivo", title: "Oggi sposi",
      cine: [["rings", "Masseria Le Ulive. Oggi sposi."], ["toast", "Prosecco, confetti e parenti."]],
      read: "Benvenuti al matrimonio di Giorgia Basile e Marco Lattanzi! La cerimonia è andata bene (quasi), i parenti sono arrivati tutti (purtroppo) e il buffet in masseria è il più lungo della Valle d'Itria.\nA pagare tutto è Ruggero Basile, il padre della sposa, il «re dell'olio». Stamattina ha detto a mezza masseria: «Dopo i fuochi faccio un brindisi che non vi scorderete». Il cancello della masseria è chiuso per la festa e il parcheggiatore ha le chiavi di tutte le auto.\nOgnuno si presenti: chi è, da che parte sta (sposa o sposo) e cosa pensa di questo matrimonio." },
    { k: "delitto", course: "Il delitto", title: "Fuochi d'artificio",
      cine: [["fireworks", "22:30. I fuochi d'artificio."], ["door", "Nel frantoio, una porta si chiude."], ["body", "Ruggero Basile è morto."]],
      read: "Sono le 22:30. Il DJ abbassa la musica, la wedding planner fa spegnere le luci del prato: cominciano i fuochi d'artificio. Dieci minuti di cuori rossi, stelle d'oro e «oooh» dei parenti.\nAlle 22:40 si riaccendono le luci. Il DJ chiama il padre della sposa per il brindisi. Ruggero non risponde.\nLo trovano nel vecchio frantoio della masseria, a terra tra le macine, colpito alla testa. Al polso, lo smartwatch lampeggia ancora: «Nessun battito rilevato».\nIl cancello è chiuso, le chiavi delle auto sono tutte nella cassetta del parcheggiatore. I carabinieri arriveranno tra un'ora. Chi ha ucciso Ruggero è ancora qui, con il bicchiere in mano." },
    { k: "atto", course: "Antipasto", title: "Il pestello del frantoio",
      cine: [["cloche", "Burrata, taralli e frittini."], ["footprints", "Sansa sul pavimento del frantoio."]],
      read: "La sposa piange, lo sposo cerca il telefono, la nonna chiede se si mangia lo stesso. Si mangia. Regola della serata: ognuno può tacere o mentire sui propri segreti, ma solo l'assassino può mentire su dove era e cosa ha visto attorno al delitto.",
      clues: [
        "Ruggero è stato colpito alla nuca con il vecchio pestello di pietra che decorava il frantoio. Lo smartwatch ha registrato l'ultimo battito alle 22:34, in pieno spettacolo pirotecnico.",
        "Il pavimento del frantoio è coperto di sansa, la poltiglia unta che resta dalle olive spremute. Chi ci cammina esce con le suole scivolose e un odore d'olio che non va via per ore."
      ] },
    { k: "atto", course: "Primo", title: "Il referto e il drone",
      cine: [["letter", "Un referto da un laboratorio tedesco."], ["camera", "Il drone ha ripreso tutto dall'alto."]],
      read: "Arrivano le orecchiette. Il videomaker si ricorda che il suo drone ha ripreso i fuochi dall'alto, e qualcuno ha controllato le tasche della giacca di Ruggero...",
      clues: [
        "Nella giacca di Ruggero c'è il referto di un laboratorio tedesco: il lotto «Olio Basile Riserva» venduto in Germania non è olio pugliese, ma olio tunisino miscelato. In fondo, a penna: «Lotti gestiti dalla direzione commerciale. Lunedì denuncia.»",
        "Il drone ha ripreso la masseria dall'alto durante i fuochi. Alle 22:32 la porta del frantoio si apre ed entra un uomo; alle 22:35 esce e si strofina le scarpe sull'erba. Il volto non si vede, ma all'occhiello ha un fiore verde: stasera lo portano solo lo sposo e il suo testimone."
      ] },
    { k: "atto", course: "Secondo", title: "La storia delle 22:33",
      cine: [["phone", "Una storia pubblicata alle 22:33."], ["camera", "Gli scatti del fotografo."]],
      read: "Le bombette arrivano fumanti. Tutti hanno il telefono in mano e qualcuno ha cominciato a guardare i social. Ecco gli ultimi indizi.",
      clues: [
        "Sul profilo Instagram di Nick c'è una storia delle 22:33: i fuochi visti attraverso una finestra con una grata di ferro battuto a forma di ramo d'ulivo. In tutta la masseria c'è una sola finestra così: quella del frantoio.",
        "Le foto del fotografo hanno l'orario impresso. Dalle 22:31 alle 22:39 gli sposi sono sul prato, sotto i fuochi, in tutti gli scatti: il bacio, l'abbraccio, il selfie con la nonna."
      ] },
    { k: "accuse", course: "Dolce", title: "Il taglio della torta",
      cine: [["cake", "La torta nuziale."], ["vote", "Chi ha rovinato le nozze?"]],
      read: "Arriva la torta nuziale: nessuno ha il coraggio di tagliarla. Prima che arrivino i carabinieri, chi vuole si alza e fa la sua accusa: chi, come e perché. Poi si vota in segreto passando il telefono: ognuno tocca il proprio nome e sceglie il colpevole." },
    { k: "soluzione", course: "Caffè", title: "La soluzione" }
  ],
  sol: {
    chi: "nick",
    movente: "Da tre anni Nick, direttore commerciale dell'oleificio, vendeva in Germania olio tunisino miscelato con l'etichetta «Olio Basile Riserva» e intascava la differenza: quasi 400.000 euro. Alle 22:15 Ruggero gliel'ha detto in faccia: «Lunedì ti denuncio». Per Nick era la fine.",
    metodo: "Alle 22:32, durante i fuochi, Nick ha raggiunto Ruggero nel frantoio, dove era andato a telefonare all'avvocato. Per costruirsi un alibi, alle 22:33 ha pubblicato una storia dei fuochi, come se fosse sul prato, ma l'ha girata dalla finestra del frantoio. Un minuto dopo ha colpito Ruggero con il pestello di pietra. Alle 22:35 è uscito strofinando le scarpe unte di sansa sull'erba.",
    prove: [
      "Lo smartwatch fissa la morte alle 22:34, durante i fuochi.",
      "Il drone riprende un uomo con il fiore verde: lo portano solo lo sposo e Nick, e lo sposo è in tutte le foto sul prato dalle 22:31 alle 22:39.",
      "La storia di Nick delle 22:33 è girata attraverso la grata a forma di ulivo: l'unica finestra così è quella del frantoio.",
      "Il referto parla della direzione commerciale: è il lavoro di Nick."
    ],
    falsi: "Ludovica durante i fuochi era nel trullo dei regali a prendere contanti dalle buste. Ivan era alla console. Carmela e Donatella litigavano al tavolo dei vini. Nonna Assunta era sotto il pergolato. Pasquale impiattava il dolce in cucina. Giorgia aveva baciato Ivan la sera prima, Marco ha debiti di gioco, Teo non è un fotografo vero: segreti, non omicidi."
  },
  chars: [
    { id: "giorgia", n: "Giorgia Basile", r: "La sposa", core: 1, g: "f",
      pub: "Figlia unica di Ruggero, 31 anni, avvocata a Milano. Organizzatissima, emotiva, oggi indossa l'abito che sua madre ha scelto per lei.",
      look: "Abito da sposa (o qualcosa di bianco), velo, bouquet.",
      sec: "Ieri notte, dopo l'addio al nubilato, hai baciato [[ivan]], il DJ, che è il tuo ex. Stamattina hai quasi detto «no» all'altare.",
      obj: ["Non far scoprire il bacio con [[ivan]].", "Far fare un brindisi in tuo onore, nonostante tutto.", "Scoprire chi ha ucciso tuo padre."],
      know: ["Alle 22:25 papà ti ha detto: «Vado nel frantoio a chiamare l'avvocato, torno per il brindisi». Era nervoso, guardava [[nick]].", "Durante i fuochi eri sul prato con [[marco]] e il fotografo [[teo]]."],
      acts: [
        "Fai la sposa felice, poi sconvolta. Chiedi a [[ludo]] perché i fuochi sono partiti con cinque minuti di anticipo.",
        "Racconta l'ultima frase di tuo padre alle 22:25: andava a chiamare l'avvocato. Chiedi a [[nick]], che lavorava con papà, che problemi ci fossero in azienda.",
        "Se [[ivan]] o qualcun altro tira fuori il bacio, confessalo piangendo e chiedi scusa a [[marco]]. Poi pretendi che il colpevole venga arrestato prima del taglio della torta."
      ] },
    { id: "marco", n: "Marco Lattanzi", r: "Lo sposo", core: 1, g: "m",
      pub: "Milanese, 34 anni, «consulente finanziario». Sorriso perfetto, abbronzatura perfetta, sempre al telefono. Ha voluto lui il fiore verde all'occhiello per sé e per il suo testimone.",
      look: "Abito da sposo, fiore verde all'occhiello.",
      sec: "Hai perso 80.000 euro con le scommesse online. Contavi sulle buste dei regali per coprire il debito: per questo hai insistito per il «regalo in contanti».",
      obj: ["Non far scoprire i debiti di gioco.", "Difendere il tuo testimone [[nick]] (finché è possibile).", "Recuperare la scatola delle buste dei regali."],
      know: ["Il fiore verde all'occhiello lo portate solo tu e [[nick]]: l'hai voluto tu, come portafortuna.", "Alle 22:20 [[nick]] ti ha detto: «Durante i fuochi faccio una storia e ti taggo». Poi è sparito."],
      acts: [
        "Fai lo sposo emozionato. Chiedi a [[ludo]] dove sono state messe le buste dei regali.",
        "Quando esce il fiore verde, mostra il tuo e ricorda che durante i fuochi eri nelle foto con [[giorgia]] e [[teo]]. Dici che anche [[nick]] ne porta uno, ma che «Nick è come un fratello».",
        "Se scoprono i debiti di gioco, ammettili: «Ho perso soldi, non la testa». Poi chiedi a [[nick]], davanti a tutti, dove ha girato la sua storia delle 22:33."
      ] },
    { id: "nick", n: "Nicola «Nick» Sardone", r: "Il testimone dello sposo", core: 1, g: "m", killer: 1,
      pub: "Migliore amico di Marco dai tempi dell'università, barese, direttore commerciale dell'oleificio Basile da tre anni. Ruggero lo chiamava «il figlio che non ho avuto». Simpatico, sempre sui social.",
      look: "Abito blu, fiore verde all'occhiello, telefono sempre in mano.",
      sec: "Da tre anni vendi in Germania olio tunisino miscelato con l'etichetta «Olio Basile Riserva» e intaschi la differenza. Alle 22:15, dietro la cucina, Ruggero ti ha detto: «Lunedì ti denuncio».",
      obj: ["Non farti scoprire.", "Far ricadere i sospetti su [[ludo]], [[ivan]] o [[marco]].", "Far sparire ogni legame tra te e il referto del laboratorio."],
      know: ["[[ludo]] durante i fuochi è sparita verso il trullo dei regali: l'hai vista.", "[[ivan]] è l'ex della sposa: ottimo movente di gelosia.", "[[marco]] ha il fiore verde come te, e ha debiti di gioco: lo sai da mesi."],
      acts: [
        "Fai il testimone distrutto ma brillante. Racconta che durante i fuochi eri sul prato a fare una storia per Marco. Chiedi a [[ivan]] come si sente a suonare al matrimonio della sua ex.",
        "Quando esce il referto, di' che i lotti per la Germania li firmava Ruggero in persona. Quando esce il fiore verde, ricorda a tutti che ce l'ha anche [[marco]], «che però ha bisogno di soldi».",
        "Quando esce la storia delle 22:33, di' che l'hai girata «un po' prima», dalla finestra, mentre cercavi Ruggero per il brindisi. Fai notare che [[ludo]] era sparita verso il trullo dei regali."
      ],
      killer_info: {
        truth: "Alle 22:32, durante i fuochi, hai raggiunto Ruggero nel frantoio, dove telefonava all'avvocato. Per farti un alibi, alle 22:33 hai pubblicato una storia dei fuochi, come se fossi sul prato: ma l'hai girata dalla finestra del frantoio, quella con la grata a forma di ulivo. Un minuto dopo hai preso il pestello di pietra e l'hai colpito. Alle 22:35 sei uscito e ti sei strofinato le scarpe unte di sansa sull'erba. Alle 22:45 le hai lavate nel lavandino del bagno.",
        tips: "Sei l'unico che può mentire sul delitto. Sei amato da tutti e «come un figlio» per la vittima: usalo. Ammetti le cose innocue (lavori per l'oleificio, hai il fiore verde) e sposta l'attenzione su chi ha segreti. Vinci se al voto finale non sei il più accusato."
      } },
    { id: "carmela", n: "Carmela Basile", r: "La madre della sposa", core: 1, g: "f",
      pub: "Moglie di Ruggero da 35 anni, regina della masseria e del pettegolezzo. Ha scelto lei abito, menù, fiori e metà degli invitati.",
      look: "Abito elegantissimo, cappello enorme, ventaglio.",
      sec: "Da due anni firmi a nome di Ruggero i bonifici per le tue «spese di casa»: in realtà li giri a tuo fratello, sommerso dai debiti. Ruggero non lo sapeva.",
      obj: ["Non far scoprire i bonifici falsi.", "Salvare l'onore della famiglia davanti ai Lattanzi.", "Scoprire chi ha ucciso tuo marito."],
      know: ["Stamattina Ruggero ti ha detto: «In Germania c'è un problema con l'olio, e c'entra qualcuno di cui mi fidavo come di un figlio».", "Durante i fuochi eri al tavolo dei vini a litigare con [[donatella]] sul menù."],
      acts: [
        "Fai la padrona di casa. Lancia una frecciatina a [[donatella]] sul suo vestito «molto milanese».",
        "Racconta cosa ti ha detto Ruggero stamattina: un problema in Germania e qualcuno «come un figlio». Guarda chi diventa nervoso.",
        "Se qualcuno parla di soldi spariti, cambia argomento. Poi chiedi a [[nick]], come una madre, se ha qualcosa da dirti."
      ] },
    { id: "ludo", n: "Ludovica «Ludo» Fanti", r: "La wedding planner", core: 1, g: "f",
      pub: "Wedding planner «delle star», auricolare all'orecchio, cartellina, tabella di marcia al minuto. Stasera tutto doveva essere perfetto.",
      look: "Tailleur, auricolare, cartellina, sneakers bianche.",
      sec: "Durante i fuochi sei andata nel trullo dei regali e hai preso 3.000 euro dalle buste: la tua agenzia è sull'orlo del fallimento.",
      obj: ["Non far scoprire i soldi presi dalle buste.", "Salvare la serata: il programma deve andare avanti.", "Fare almeno tre annunci «di servizio» alla tavola."],
      know: ["Alle 22:35, dalla finestra del trullo dei regali, hai visto un uomo uscire dal frantoio e strofinarsi le scarpe sull'erba. Al buio hai visto solo il fiore verde all'occhiello.", "I fiori verdi li hai ordinati tu: due, uno per lo sposo e uno per il testimone."],
      acts: [
        "Gestisci tutto: annuncia ogni portata come se fosse in scaletta. Chiedi al DJ [[ivan]] di non mettere canzoni tristi.",
        "Spiega che i fiori verdi li hai ordinati tu: due soli. Se ti chiedono dove eri durante i fuochi, puoi rifiutarti di rispondere, ma non mentire.",
        "Se scoprono i soldi delle buste, confessa e restituiscili alla sposa. Poi racconta cosa hai visto alle 22:35 dalla finestra del trullo."
      ] },
    { id: "donatella", n: "Donatella Lattanzi", r: "La madre dello sposo", core: 1, g: "f",
      pub: "Milanese di Brera, elegante e gelida. Trova la Puglia «deliziosa, per una vacanza». Non ha mai approvato i Basile.",
      look: "Tailleur firmato, occhiali da sole, filo di perle.",
      sec: "Sai che tuo figlio è pieno di debiti: hai spinto tu questo matrimonio per i soldi dei Basile.",
      obj: ["Non far scoprire perché volevi questo matrimonio.", "Criticare con eleganza almeno tre cose della festa.", "Proteggere [[marco]]."],
      know: ["All'aperitivo Ruggero ti ha detto: «Dopo il brindisi licenzio qualcuno, e non sarà una bella scena».", "Durante i fuochi eri al tavolo dei vini con [[carmela]]: avete litigato tutto il tempo."],
      acts: [
        "Fai complimenti avvelenati sulla burrata e sulle bomboniere. Chiedi a [[carmela]] quanto è costata la festa.",
        "Racconta la frase di Ruggero all'aperitivo: «Dopo il brindisi licenzio qualcuno». Chiedi chi lavorava per lui.",
        "Se scoprono i debiti di [[marco]], difendilo: «Mio figlio ha sposato per amore, i debiti sono un dettaglio». Poi accusa qualcuno «di provincia»."
      ] },
    { id: "ivan", n: "Ivan Colella", r: "Il DJ (ed ex della sposa)", core: 1, g: "m",
      pub: "DJ dei matrimoni più richiesti della Puglia. Musica revival, frasi motivazionali al microfono, ciuffo perfetto. Stato con Giorgia ai tempi del liceo.",
      look: "Camicia a fiori, cuffie al collo, occhiali da sole anche di notte.",
      sec: "Ieri notte [[giorgia]] ti ha baciato. Sei ancora innamorato di lei e speravi che stamattina dicesse «no».",
      obj: ["Non far scoprire il bacio (a meno che non serva).", "Far ballare almeno tre persone.", "Dedicare una canzone (inventata) alla sposa."],
      know: ["Durante i fuochi eri alla console: dovevi cambiare base ogni due minuti. Da lì vedevi tutto il prato: [[nick]] sul prato non c'era.", "Alle 22:40 hai chiamato Ruggero al microfono per il brindisi. Nessuna risposta."],
      acts: [
        "Fai il DJ: annuncia gli sposi con voce da radio. Chiedi a [[giorgia]], al microfono, se è felice.",
        "Racconta che dalla console vedevi tutto il prato e che durante i fuochi [[nick]] non c'era. Se ti chiedono perché guardavi il prato, puoi rifiutarti di rispondere.",
        "Se scoprono il bacio con [[giorgia]], ammettilo e dedica una canzone a lei. Poi fai «suonare» il nome del colpevole come un tormentone."
      ] },
    { id: "assunta", n: "Nonna Assunta", r: "La nonna della sposa", core: 1, g: "f",
      pub: "Novant'anni, vede tutto e sente quando le conviene. Ha fatto le orecchiette per duecento persone e lo ricorda a tutti.",
      look: "Vestito nero della festa, borsetta, scialle, bastone.",
      sec: "Hai scommesso con le amiche del circolo che questo matrimonio non dura un anno. Hai puntato 500 euro.",
      obj: ["Non far scoprire la scommessa.", "Far dire ad almeno tre persone che le orecchiette sono le migliori della vita.", "Scoprire chi ha ucciso tuo genero (anche se non ti stava simpatico)."],
      know: ["Durante i fuochi eri seduta sotto il pergolato vicino al frantoio: alle 22:34 hai sentito un tonfo, poi un uomo che diceva in barese «mannaggia 'sta sansa!».", "Lo sposo [[marco]] è milanese: non sa dire nemmeno «mannaggia»."],
      acts: [
        "Fai la nonna: chiedi a tutti se hanno mangiato abbastanza. Chiedi a [[marco]] quando arrivano i bisnipoti.",
        "Racconta, con calma e divagando, cosa hai sentito alle 22:34 vicino al frantoio, compreso l'accento barese.",
        "Se scoprono la scommessa, rivendicala: «A novant'anni posso scommettere su quello che mi pare». Poi punta il bastone verso il colpevole."
      ] },
    { id: "pasquale", n: "Chef Pasquale", r: "Lo chef del catering", core: 1, g: "m",
      pub: "Chef stellato (dice lui) del catering più famoso di Ostuni. Parla dei suoi piatti come di figli. Non sopporta i vegani né i milanesi.",
      look: "Giacca da chef, cappello alto, mestolo.",
      sec: "La burrata «di produzione propria» viene dal supermercato. Le hai tolto l'etichetta stamattina.",
      obj: ["Non far scoprire la burrata del supermercato.", "Ricevere almeno tre complimenti.", "Impedire che la torta venga tagliata prima del tuo annuncio."],
      know: ["Alle 22:15, dietro la cucina, hai sentito Ruggero urlare a [[nick]]: «Lunedì ti denuncio, ladro! Come un figlio ti trattavo!».", "Durante i fuochi eri in cucina con i camerieri a impiattare i dolci."],
      acts: [
        "Presenta i piatti con passione. Chiedi a [[donatella]] se a Milano sanno cos'è una bombetta.",
        "Racconta la lite delle 22:15 dietro la cucina tra Ruggero e [[nick]].",
        "Se qualcuno dubita della burrata, offenditi a morte. Poi annuncia che la torta non si taglia finché il colpevole non confessa."
      ] },
    { id: "teo", n: "Teo Mancuso", r: "Il fotografo", core: 1, g: "m",
      pub: "Fotografo del matrimonio, due macchine al collo, sempre in ginocchio per l'inquadratura giusta. Fa mettere in posa anche il prete.",
      look: "Camicia nera, macchina fotografica (o telefono) al collo.",
      sec: "Non sei un fotografo: il fotografo vero è tuo cugino, che si è ammalato. Prima di oggi hai fotografato solo il tuo gatto.",
      obj: ["Non farti scoprire.", "Fare (o fingere) almeno cinque foto di gruppo.", "Usare le tue foto per scoprire il colpevole."],
      know: ["Le tue foto hanno l'orario impresso: dalle 22:31 alle 22:39 hai fotografato gli sposi sotto i fuochi, senza interruzioni.", "In nessuna foto dei fuochi compare [[nick]], eppure il testimone dovrebbe stare accanto allo sposo."],
      acts: [
        "Metti in posa la tavola per una foto di gruppo. Chiedi a [[nick]] di mettersi accanto allo sposo «come durante i fuochi».",
        "Conferma che durante i fuochi gli sposi erano con te. Fai notare che [[nick]] non compare in nessuna foto.",
        "Se scoprono che non sei un fotografo, ammettilo: «Ma le foto sono venute, no?». Poi «scatta» la foto segnaletica del colpevole."
      ] },
    { id: "donvito", n: "Don Vito", r: "Il parroco", core: 0, g: "m",
      pub: "Parroco del paese, ha sposato metà della valle. Ama le bombette e le prediche lunghe.",
      look: "Abito nero e colletto bianco.",
      sec: "Giochi al gratta e vinci con le offerte della domenica.",
      obj: ["Benedire qualcosa a ogni portata.", "Non far scoprire il gratta e vinci.", "Convincere il colpevole a confessare."],
      know: ["Prima della cerimonia hai visto [[nick]] in sagrestia, sudato, al telefono: «Se il vecchio parla, sono finito»."],
      acts: ["Benedici la burrata. Chiedi a [[giorgia]] se è serena.", "Racconta la telefonata di [[nick]] in sagrestia.", "Invita il colpevole a confessare «prima del caffè»."] },
    { id: "martina", n: "Martina", r: "La damigella", core: 0, g: "f",
      pub: "Migliore amica della sposa, damigella d'onore, piange dall'inizio della cerimonia.",
      look: "Abito rosa cipria, acconciatura con i fiori.",
      sec: "Sei segretamente innamorata dello sposo da anni.",
      obj: ["Non far scoprire la tua cotta.", "Prendere il bouquet (se viene lanciato).", "Consolare la sposa."],
      know: ["Alle 22:45, nel bagno, hai visto [[nick]] lavare le sue scarpe di vernice nel lavandino. Puzzavano d'olio."],
      acts: ["Chiedi a [[marco]] se ha mai avuto dubbi su questo matrimonio.", "Racconta delle scarpe lavate nel bagno.", "Accusa il colpevole tra le lacrime."] },
    { id: "kiko", n: "Kiko", r: "Il videomaker col drone", core: 0, g: "m",
      pub: "Videomaker, gira il film del matrimonio con un drone che ronza sopra le teste degli invitati.",
      look: "Cappellino, telecomando del drone, giubbotto tecnico.",
      sec: "Hai fatto cadere il drone sulla torta durante le prove: l'hai riparata con lo stucco della pasticceria.",
      obj: ["Riprendere (o fingere) un momento importante.", "Non far scoprire l'incidente della torta.", "Vendere a qualcuno il video del delitto."],
      know: ["Nel tuo video, l'uomo che entra nel frantoio alle 22:32 ha il telefono acceso in mano, come se stesse girando un video."],
      acts: ["Chiedi a [[ludo]] se può farti riprendere il taglio della torta.", "Racconta il dettaglio del telefono acceso nel tuo video.", "Proponi il titolo del film del matrimonio, con il nome del colpevole."] },
    { id: "frank", n: "Zio Frank", r: "Lo zio d'America", core: 0, g: "m",
      pub: "Fratello di Ruggero, emigrato a Brooklyn negli anni Ottanta. Parla un italiano misto americano e regala dollari.",
      look: "Camicia hawaiana sotto la giacca, sigaro spento, cappello.",
      sec: "Non sei ricco: il regalo in dollari è carta del Monopoli.",
      obj: ["Raccontare almeno un aneddoto «di quando ero in America».", "Non far scoprire che sei al verde.", "Vendicare tuo fratello."],
      know: ["Ieri Ruggero ti ha chiesto: «Come si licenzia uno che è come un figlio, senza rompere il cuore a tua figlia?»"],
      acts: ["Chiedi a [[nick]] come vanno le vendite in Germania.", "Racconta la domanda che ti ha fatto Ruggero ieri.", "Proponi un brindisi «alla giustizia, all'americana»."] },
    { id: "salvo", n: "Salvo", r: "Il barman", core: 0, g: "m",
      pub: "Barman del catering, spritz e limoncello a volontà. Sente tutte le confidenze dei clienti.",
      look: "Gilet, papillon, shaker.",
      sec: "Allunghi il prosecco con l'acqua frizzante.",
      obj: ["Servire (o offrire) da bere a tutti.", "Non far scoprire il prosecco allungato.", "Raccogliere tre confidenze."],
      know: ["Alle 22:40 [[nick]] ti ha chiesto tre amari di fila: aveva le mani che tremavano e la manica della giacca unta d'olio."],
      acts: ["Offri un cocktail «della casa» a [[donatella]].", "Racconta dei tre amari di [[nick]] e della manica unta.", "Prepara un «cocktail della verità» per il colpevole."] },
    { id: "lina", n: "Zia Lina", r: "La zia pettegola", core: 0, g: "f",
      pub: "Zia della sposa, sa tutto di tutti e lo dice a voce alta.",
      look: "Abito a fiori, borsa enorme, tupperware nascosti.",
      sec: "Hai riempito la borsa di vaschette per portarti a casa gli avanzi.",
      obj: ["Raccontare tre pettegolezzi.", "Non farti scoprire con i tupperware.", "Indovinare il colpevole prima di tutti."],
      know: ["Sai che lo sposo [[marco]] ha debiti di gioco: te l'ha detto la sua stessa madre al telefono, senza sapere che eri tu."],
      acts: ["Chiedi a [[carmela]] quanto è costato il vestito della sposa.", "Rivela i debiti di gioco di [[marco]].", "Accusa qualcuno «perché si vedeva dalla faccia»."] }
  ],
  extra: [
    { r: "Invitato del tavolo 12", pub: "Collega di lavoro di qualcuno, nessuno ricorda bene chi. Conosce pochissimi invitati.", sec: "Sei venuto solo per il buffet: non conosci né la sposa né lo sposo.", obj: ["Non farti scoprire.", "Assaggiare tutto e commentarlo."], acts: ["Chiedi a {{r1}} da quanto conosce gli sposi.", "Chiedi a {{r2}} dove era durante i fuochi.", "Fai la tua accusa citando almeno due indizi."] },
    { r: "Cameriere del catering", pub: "Ha servito al prato e in cucina per tutta la sera.", sec: "Hai mangiato tre bombette in cucina.", obj: ["Servire (o fingere) qualcosa a tutti.", "Ricostruire chi è passato vicino al frantoio."], acts: ["Chiedi a {{r1}} se gradisce qualcosa e osserva le sue scarpe.", "Chiedi a {{r2}} se è passato dal frantoio.", "Dichiara chi aveva le scarpe più sporche della serata."] },
    { r: "Collega della sposa", pub: "Avvocato dello studio di Giorgia, a Milano. Fa domande come in tribunale.", sec: "Sei qui anche per trovare nuovi clienti.", obj: ["Lasciare il biglietto da visita ad almeno due persone.", "Condurre un «controinterrogatorio»."], acts: ["Interroga {{r1}} sul suo rapporto con Ruggero.", "Chiedi a {{r2}} chi guadagna dalla morte di Ruggero.", "Fai l'arringa finale contro il colpevole."] }
  ]
});
