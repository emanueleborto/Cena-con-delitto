(window.CASI = window.CASI || []).push({
  id: "olimpo", code: "O", genre: "Mitologia", acc: "#f1d27a", fx: "sparkle", world: "mito", year: -1200, arcano: 1,
  title: "Chi ha ucciso Zeus?",
  sub: "Un banchetto sull'Olimpo, una falce che può ferire gli dèi e un potere per ogni divinità.",
  place: "Palazzo degli dèi, monte Olimpo",
  era: "Il tempo del mito", tone: "Commedia mitologica con poteri", durata: "circa 2 ore e 30", min: 10,
  premise: "Sull'Olimpo si celebra il banchetto dell'equinozio, e Zeus ha un annuncio: inciderà sul bronzo un nuovo decreto, che all'alba diventerà eterno. Tutti temono che riguardi proprio loro. A mezzanotte il re degli dèi si ritira nella Sala del Tuono a scriverlo. Venti minuti dopo è ridotto a mille scintille. Ognuno di voi è un dio, e ogni dio ha un potere.",
  hl: ["Un caso Arcano: ogni giocatore interpreta una divinità con un potere da attivare durante la cena.", "L'unica arma capace di ferire un dio è la falce di Crono, incatenata nel Tartaro: chi poteva andarla a prendere?", "Commedia epica: gelosie olimpiche, alibi impossibili e un dio incatenato alla sedia per scherzo."],
  powers: "Ognuno di voi ha un potere divino, descritto nella busta. Si attiva dalla scheda Serata passando il telefono, al massimo una volta per portata. Usateli per scoprire i segreti degli altri dèi, per difendervi o per cambiare le sorti del voto.",
  dress: "Olimpo: tuniche e pepli (lenzuola!), corone d'alloro, sandali, mantelli, un simbolo per ogni dio: fulmini di cartone, tridenti, lire, archi, spighe, elmi.",
  menu: "Antipasto: pane, olive e formaggio di capra · Primo: orzo con legumi o pasta al pomodoro e feta · Secondo: souvlaki o carne alla griglia · Dolce: «ambrosia» (yogurt con miele e noci) · «Nettare» (succo d'uva o vino) e infuso.",
  vittima: { nome: "Zeus", desc: "Re degli dèi, signore del fulmine, padre di mezzo Olimpo. Magnifico, capriccioso, convinto che ogni suo decreto sia un regalo all'universo." },
  art: `<path class="m" d="M8 140 H232"/><path d="M40 140 L90 62 L112 84 L150 30 L200 140"/><path class="m" d="M136 50 L150 30 L164 50"/>
    <path class="a" d="M70 92 V140 M84 92 V140 M98 92 V140 M64 92 H104 L84 80 Z"/>
    <path class="spark w" style="animation-duration:2.2s" d="M178 26 L166 50 L178 50 L164 76"/><circle class="glow fg" cx="196" cy="34" r="10"/>
    <path class="tw a" d="M30 36 v8 M26 40 h8"/><path class="tw a" style="animation-delay:-1s" d="M120 18 v6 M117 21 h6"/>`,
  steps: [
    { k: "aperitivo", course: "Aperitivo", title: "Il banchetto dell'equinozio",
      cine: [["castle", "Monte Olimpo, il tempo del mito."], ["toast", "Nettare e ambrosia per tutti gli dèi."]],
      read: "Benvenuti sull'Olimpo! Stanotte è l'equinozio e gli dèi banchettano tra le nuvole, serviti da Ganimede con la sua coppa d'oro. Zeus ha un annuncio: a mezzanotte inciderà sul bronzo un nuovo decreto. E le leggi che Zeus incide sul bronzo diventano eterne al sorgere del sole.\nNessuno sa cosa dirà il decreto, ma tutti hanno qualcosa da temere.\nOgnuno di voi è un dio e ha un potere: lo trovate nella busta, e si usa dalla scheda Serata, passando il telefono. Ognuno si presenti: nome, di cosa è dio o dea, e che cosa teme che Zeus decida stanotte." },
    { k: "delitto", course: "Il delitto", title: "Mille scintille",
      cine: [["clock", "Mezzanotte. Zeus si ritira nella Sala del Tuono."], ["lightning", "Un tuono. Poi il silenzio."], ["question", "Zeus è ridotto a mille scintille."]],
      read: "A mezzanotte Zeus si alza, si sistema la barba e annuncia: «Vado a scrivere il mio decreto. All'alba sarà legge». Entra nella Sala del Tuono e chiude le porte di bronzo.\nPer cinque minuti si sente il martello che incide il metallo, tra un tuono e l'altro. Poi un lampo diverso da tutti gli altri, un grido, e il silenzio.\nAlle 00:20 Ganimede apre le porte. Al posto di Zeus c'è una nuvola di mille scintille che fluttua nell'aria. Si ricomporranno, dicono le Moire, tra mille anni.\nGli dèi non possono lasciare l'Olimpo finché il colpevole non sarà mandato nel Tartaro. E il colpevole è a questa tavola." },
    { k: "atto", course: "Antipasto", title: "La falce di Crono",
      cine: [["cloche", "Pane, olive e formaggio di capra."], ["scroll", "Un decreto inciso a metà."]],
      read: "Era prende il comando dell'Olimpo e ordina che nessun dio si allontani. Regola della serata: ognuno può tacere o mentire sui propri segreti, ma solo il colpevole può mentire su dove era e cosa ha visto attorno al delitto. I poteri si possono usare da questa portata.",
      clues: [
        "Sul pavimento della Sala del Tuono c'è la falce di Crono, l'unica arma che può ferire un dio. Da millenni è incatenata nel Tartaro, sotto la guardia di Cerbero, che lascia passare solo chi porta addosso il profumo degli Inferi: Ade, Persefone ed Ermes, la guida delle anime.",
        "Sulla tavola di bronzo, il decreto inciso a metà: «Per mio volere, da quest'alba Persefone resterà per sempre negli Inferi accanto al suo sposo, e la terra non conoscerà più primavera...». L'incisione si interrompe."
      ] },
    { k: "atto", course: "Primo", title: "La porta del Tartaro",
      cine: [["eyes", "Le tre teste di Cerbero ricordano tutto."], ["magnifier", "Petali pallidi sul manico della falce."]],
      read: "Arriva il piatto di orzo e legumi. Ade è sceso un attimo a interrogare Cerbero, e qualcuno ha guardato meglio la falce...",
      clues: [
        "Cerbero, interrogato, ricorda: stanotte la porta del Tartaro si è aperta due volte. Alle 23:00 per Ermes, che accompagnava l'anima di un re mortale. Alle 23:30 per una figura avvolta in un mantello scuro, che profumava di melograno.",
        "Sul manico della falce ci sono petali schiacciati di asfodelo, il fiore pallido dei prati degli Inferi. Stasera lo portano solo due dèi: Persefone, nella corona, e Ade, all'occhiello del mantello."
      ] },
    { k: "atto", course: "Secondo", title: "Le catene d'oro",
      cine: [["key", "Catene d'oro invisibili."], ["mask", "Un mantello nel giardino delle Esperidi."]],
      read: "Arriva la carne alla griglia, profumata come un sacrificio. Efesto ha qualcosa da confessare, e le ninfe hanno trovato qualcosa tra gli alberi. Ecco gli ultimi indizi: dopo questi avete tutto quello che serve.",
      clues: [
        "Efesto confessa uno scherzo: all'inizio del banchetto ha legato Ade alla sua sedia con catene d'oro invisibili, forgiate apposta. Ade non ha potuto alzarsi fino alle 00:30, quando Efesto l'ha liberato ridendo.",
        "Nel giardino delle Esperidi le ninfe hanno trovato un mantello scuro che profuma di melograno. Nella fodera ci sono sei semi di melograno: il frutto che lega per sempre una sola dea agli Inferi."
      ] },
    { k: "accuse", course: "Dolce", title: "Il giudizio degli dèi",
      cine: [["cake", "L'ambrosia è servita."], ["vote", "Chi andrà nel Tartaro?"]],
      read: "Arriva l'ambrosia. Prima dell'alba gli dèi devono scegliere chi mandare nel Tartaro. Chi vuole si alza e fa la sua accusa: chi, come e perché. Ricordate i poteri che riguardano il voto. Poi si vota in segreto passando il telefono: ognuno tocca il proprio nome e sceglie il colpevole." },
    { k: "soluzione", course: "Caffè", title: "La soluzione" }
  ],
  sol: {
    chi: "persefone",
    movente: "Il decreto di Zeus avrebbe chiuso Persefone negli Inferi per sempre, cancellando la primavera e i suoi sei mesi di libertà sulla terra con la madre. Ma un decreto diventa eterno solo all'alba: se Zeus fosse caduto prima, non sarebbe mai diventato legge. Persefone ha scelto la primavera.",
    metodo: "Alle 23:30, avvolta in un mantello scuro, Persefone è scesa nel Tartaro: Cerbero l'ha fatta passare perché porta il profumo degli Inferi. Ha preso la falce di Crono e l'ha nascosta sotto il mantello. A mezzanotte e cinque è entrata nella Sala del Tuono mentre Zeus incideva il decreto e l'ha colpito. Dalla sua corona sono caduti petali di asfodelo sul manico. Ha gettato il mantello nel giardino delle Esperidi ed è tornata al banchetto.",
    prove: [
      "La falce di Crono si prende solo nel Tartaro, dove Cerbero lascia passare soltanto Ade, Persefone ed Ermes.",
      "Ermes è passato alle 23:00 con un'anima; la figura delle 23:30 profumava di melograno.",
      "L'asfodelo sul manico lo portano solo Persefone e Ade, ma Ade era incatenato alla sedia fino alle 00:30.",
      "Il decreto inciso a metà dava a Persefone il movente; i semi di melograno nel mantello sono il suo segno."
    ],
    falsi: "Demetra minacciava Zeus per la figlia, ma era al banchetto a far fiorire i vasi. Ade voleva il decreto, ed era incatenato per scherzo. Ermes era nel Tartaro alle 23:00 con l'anima di un re. Era aveva tradito Zeus con un mortale, Ares aveva perso una guerra di nascosto, Afrodite ha rubato la cintura, Apollo ha falsato un oracolo, Atena ha perso l'egida, Efesto ha forgiato le catene: segreti, non deicidi."
  },
  chars: [
    { id: "persefone", n: "Persefone", r: "La regina degli Inferi", core: 1, g: "f", killer: 1,
      pow: { n: "Velo dei morti", t: "shield", u: 1, d: "Ti avvolgi nel velo delle ombre: il prossimo potere usato contro di te (Telepatia, Verità, Silenzio) non ha effetto. Si attiva in segreto." },
      pub: "Figlia di Demetra, sposa di Ade. Vive sei mesi negli Inferi e sei sulla terra, e quando torna porta la primavera. Porta una corona di asfodeli, il fiore pallido degli Inferi.",
      look: "Abito scuro con ricami di fiori, corona di asfodeli, un melograno in mano.",
      sec: "Ieri hai saputo dal tuo sposo che Zeus voleva chiuderti per sempre negli Inferi. Un decreto diventa eterno solo all'alba: se Zeus fosse caduto prima, non sarebbe mai diventato legge.",
      obj: ["Non farti scoprire.", "Far ricadere i sospetti su [[ade]], [[demetra]] o [[ermes]].", "Usare il tuo Velo al momento giusto."],
      know: ["[[ermes]] scende nel Tartaro quando vuole: ricordalo a tutti.", "Tua madre [[demetra]] ha minacciato Zeus davanti a tutti all'aperitivo.", "[[ade]] voleva quel decreto più di chiunque altro."],
      acts: [
        "Fai la dea della primavera, dolce e malinconica. Racconta che a mezzanotte eri nel giardino a cogliere fiori al chiaro di luna. Ricorda che tua madre [[demetra]] ha minacciato Zeus.",
        "Quando esce Cerbero, fai notare che [[ermes]] entra nel Tartaro ogni giorno. Sull'asfodelo: «Lo porta anche il mio sposo». Attiva il Velo se senti che qualcuno ti punta con un potere.",
        "Sulle catene di Ade: «Un dio può spezzare qualunque catena, se vuole». Sui semi di melograno: «Chiunque può raccoglierli nel mio giardino»."
      ],
      killer_info: {
        truth: "Alle 23:30, con un mantello scuro, sei scesa nel Tartaro: Cerbero ti ha lasciata passare. Hai preso la falce di Crono e l'hai nascosta sotto il mantello. A mezzanotte e cinque sei entrata nella Sala del Tuono e hai colpito Zeus mentre incideva il decreto. Dalla corona ti sono caduti petali di asfodelo sul manico. Hai gettato il mantello nel giardino delle Esperidi, con sei semi di melograno nella fodera, e sei tornata al banchetto.",
        tips: "Sei l'unica che può mentire sul delitto. Sei la dea gentile della primavera, e tre dèi avevano accesso al Tartaro o un movente. Usa il Velo per non farti leggere nel pensiero. Vinci se al voto finale non sei la più accusata."
      } },
    { id: "era", n: "Era", r: "La regina degli dèi", core: 1, g: "f",
      pow: { n: "Sguardo della regina", t: "truth", u: 1, d: "Scegli un dio: deve rispondere sinceramente a una tua domanda sì o no su un suo segreto (non sul delitto)." },
      pub: "Sposa di Zeus e regina dell'Olimpo, protettrice del matrimonio. Gelosa, orgogliosa, ora che Zeus non c'è più comanda lei.",
      look: "Diadema, mantello regale, piuma di pavone.",
      sec: "Anche tu, per una volta, hai tradito Zeus: con un pastore mortale, cent'anni fa. Se si sa, perdi il trono.",
      obj: ["Mantenere il comando dell'Olimpo fino all'alba.", "Non far scoprire il tradimento.", "Mandare nel Tartaro il vero colpevole."],
      know: ["Durante la mezzanotte eri al banchetto, sul tuo trono, a fissare [[afrodite]] con disapprovazione.", "Zeus ti ha confidato il decreto ieri: «Farò contento Ade. Persefone non risalirà più»."],
      acts: [
        "Prendi il comando: ordina a tutti di sedersi. Chiedi a [[demetra]] cosa ha detto a Zeus all'aperitivo.",
        "Rivela cosa ti ha confidato Zeus ieri sul decreto. Usa lo Sguardo della regina su chi ti sembra più nervoso.",
        "Se scoprono il tradimento, rispondi con regale disprezzo. Poi pronuncia la condanna: «Nel Tartaro!»."
      ] },
    { id: "ade", n: "Ade", r: "Il signore degli Inferi", core: 1, g: "m",
      pow: { n: "Elmo dell'invisibilità", t: "free", u: 1, d: "Per una portata diventi invisibile: puoi avvicinarti a una conversazione privata e ascoltarla, e nessuno può mandarti via. Si attiva annunciandolo." },
      pub: "Signore dei morti e sposo di Persefone. Cupo, silenzioso, odia la luce. Porta un asfodelo all'occhiello del mantello. È stato lui a chiedere a Zeus il decreto.",
      look: "Mantello nero, elmo, un asfodelo all'occhiello.",
      sec: "Il decreto l'hai chiesto tu: non sopporti i sei mesi senza Persefone. Ma non le hai mai detto quanto la ami.",
      obj: ["Non far sapere quanto la tua sposa ti manca.", "Proteggere [[persefone]] da ogni accusa.", "Scoprire chi ha rubato la falce dal tuo Tartaro."],
      know: ["Per tutta la sera sei rimasto seduto: [[efesto]] ti ha legato alla sedia con catene d'oro invisibili. Ti ha liberato solo alle 00:30.", "Ieri hai detto alla tua sposa [[persefone]] che Zeus avrebbe firmato il decreto. Ha pianto, poi ha smesso di colpo."],
      acts: [
        "Fai il dio cupo che non ride mai. Chiedi a [[ermes]] quante anime ha accompagnato stanotte.",
        "Racconta di essere sceso a interrogare Cerbero. Se parlano dell'asfodelo, mostra il tuo e spiega che non ti sei mai alzato.",
        "Racconta lo scherzo di [[efesto]] con le catene. Poi, con dolore, riferisci come ha reagito [[persefone]] alla notizia del decreto."
      ] },
    { id: "demetra", n: "Demetra", r: "La dea delle messi", core: 1, g: "f",
      pow: { n: "Germoglio", t: "reveal", u: 1, d: "Fai germogliare la verità: un indizio della prossima portata viene svelato subito a tutti." },
      pub: "Dea del grano e del raccolto, madre di Persefone. Quando la figlia è negli Inferi, lei è triste e sulla terra è inverno.",
      look: "Corona di spighe, abito color oro, cesto di frutta.",
      sec: "Da secoli rubi l'ambrosia dalla dispensa di Zeus e la regali ai mortali che ti sono simpatici.",
      obj: ["Salvare la primavera.", "Non far scoprire i furti di ambrosia.", "Proteggere tua figlia [[persefone]]."],
      know: ["All'aperitivo hai detto a Zeus, davanti a tutti: «Se tocchi mia figlia, l'Olimpo morirà di fame». Lo pensavi.", "A mezzanotte eri al banchetto a far fiorire i vasi per gli ospiti: tutti ti hanno vista."],
      acts: [
        "Fai la madre protettiva e generosa. Chiedi ad [[ade]] perché ha voluto quel decreto.",
        "Ammetti la minaccia dell'aperitivo, ma ricorda che eri al banchetto. Usa il Germoglio per far sbocciare un indizio prima del tempo.",
        "Quando escono i semi di melograno, difendi tua figlia con tutte le tue forze. Se scoprono l'ambrosia, regalane un po' a tutti."
      ] },
    { id: "ermes", n: "Ermes", r: "Il messaggero degli dèi", core: 1, g: "m",
      pow: { n: "Mani leste", t: "mind", u: 2, d: "Rubi un pensiero: l'app ti mostra in privato una cosa che sa il dio che scegli." },
      pub: "Messaggero degli dèi, protettore dei viandanti e dei ladri, guida delle anime negli Inferi. Sandali alati, battuta pronta, non sta fermo un minuto.",
      look: "Sandali alati, petaso (cappello con le ali), caduceo.",
      sec: "Hai rubato le chiavi della dispensa di Zeus secoli fa e non le hai mai restituite.",
      obj: ["Usare Mani leste almeno una volta.", "Non far scoprire le chiavi rubate.", "Dimostrare che alle 23:30 non eri nel Tartaro."],
      know: ["Alle 23:00 sei sceso nel Tartaro ad accompagnare l'anima di un re mortale. Alle 23:15 eri già sulla terra, alla sua tomba, per il funerale.", "Scendendo, alle 23:00, hai visto un mantello scuro nascosto dietro una colonna dell'ingresso degli Inferi. Profumava di frutta."],
      acts: [
        "Fai il dio veloce e spiritoso. Ruba (a parole) qualcosa dal piatto di [[apollo]].",
        "Quando esce Cerbero, conferma che alle 23:00 eri tu e spiega dove eri alle 23:30. Usa Mani leste su chi ti sembra sospetto.",
        "Racconta il mantello nascosto dietro la colonna. Se scoprono le chiavi, restituiscile a [[era]] con un inchino."
      ] },
    { id: "atena", n: "Atena", r: "La dea della saggezza", core: 1, g: "f",
      pow: { n: "Civetta della saggezza", t: "vision", u: 1, d: "La tua civetta vola nel futuro: l'app ti mostra in privato un indizio della prossima portata." },
      pub: "Dea della saggezza e della strategia, nata armata dalla testa di Zeus. Logica, fredda, convinta di risolvere il caso prima di tutti.",
      look: "Elmo, scudo, una civetta (anche di carta).",
      sec: "Hai perso l'egida, lo scudo di tuo padre, a una partita a dadi con Ermes. Quella che porti è una copia.",
      obj: ["Risolvere il caso con la logica, ad alta voce.", "Non far scoprire l'egida perduta.", "Usare la Civetta nel momento migliore."],
      know: ["Solo tre dèi possono passare la porta del Tartaro: lo sai perché hai studiato le leggi degli Inferi.", "A mezzanotte eri al banchetto a giocare a scacchi con [[apollo]]."],
      acts: [
        "Fai la stratega: ricapitola i fatti come in un consiglio di guerra. Chiedi ad [[ares]] dove era a mezzanotte.",
        "Spiega chi può entrare nel Tartaro. Usa la Civetta per sbirciare il futuro, poi decidi se condividere quello che hai visto.",
        "Esponi la tua deduzione finale, passo per passo. Se scoprono l'egida, ammettilo con dignità."
      ] },
    { id: "apollo", n: "Apollo", r: "Il dio del sole e della musica", core: 1, g: "m",
      pow: { n: "Oracolo", t: "vision", u: 1, d: "Consulti l'oracolo di Delfi: l'app ti mostra in privato un indizio della prossima portata." },
      pub: "Dio del sole, della musica e della profezia. Bellissimo, vanitoso, suona la lira a ogni occasione.",
      look: "Corona d'alloro, lira, abito dorato.",
      sec: "L'oracolo di Delfi lo fai parlare tu: le profezie le scrivi la sera prima, per chi paga di più.",
      obj: ["Cantare (o recitare) un verso con la lira.", "Non far scoprire le profezie truccate.", "Usare l'Oracolo e annunciare una «profezia»."],
      know: ["A mezzanotte giocavi a scacchi con [[atena]], e perdevi.", "Alle 00:07, uscito un attimo in terrazza, hai visto una figura con una corona di fiori pallidi uscire dalla Sala del Tuono. Il tuo sole non era ancora sorto: non hai visto il volto."],
      acts: [
        "Suona la lira e canta un verso in onore di Zeus. Chiedi a [[afrodite]] se ti trova più bello del solito.",
        "Usa l'Oracolo e annuncia una profezia misteriosa sul colpevole.",
        "Racconta la figura con la corona di fiori pallidi che hai visto alle 00:07. Se scoprono le profezie truccate, componi una canzone di scuse."
      ] },
    { id: "afrodite", n: "Afrodite", r: "La dea dell'amore", core: 1, g: "f",
      pow: { n: "Incanto", t: "silence", u: 1, d: "Incanti un dio: fino alla prossima portata può parlare solo per fare complimenti. Niente accuse, niente difese." },
      pub: "Dea dell'amore e della bellezza, sposa di Efesto. Ogni dio vorrebbe sedersi accanto a lei, tranne Era.",
      look: "Abito rosa, conchiglia, specchio, cintura dorata.",
      sec: "Hai rubato a Era la sua cintura dell'eterna giovinezza: quella che porti è sua.",
      obj: ["Far fare un complimento a tre dèi.", "Non far scoprire la cintura rubata.", "Usare l'Incanto sul dio che parla troppo."],
      know: ["A mezzanotte eri al banchetto, seduta in braccio ad [[ares]], sotto gli occhi di [[era]].", "Ieri [[persefone]] ti ha chiesto: «Tu cosa faresti per non perdere l'amore della tua vita, o la tua libertà?». Non le hai risposto."],
      acts: [
        "Fai la dea dell'amore: complimenti a tutti, sguardi a qualcuno. Chiedi a [[efesto]] perché è così geloso.",
        "Usa l'Incanto su chi accusa troppo. Conferma che eri con [[ares]] a mezzanotte.",
        "Racconta la domanda che ti ha fatto [[persefone]] ieri. Se scoprono la cintura, restituiscila a [[era]] con un sorriso."
      ] },
    { id: "ares", n: "Ares", r: "Il dio della guerra", core: 1, g: "m",
      pow: { n: "Furia", t: "free", u: 1, d: "Sfidi un dio a un duello di sguardi: il primo che abbassa gli occhi o ride deve rivelare un proprio segreto alla tavola." },
      pub: "Dio della guerra, rissoso, rumoroso, sempre armato. Zeus lo chiamava «il figlio che non volevo».",
      look: "Elmo con il pennacchio, scudo, spada di legno.",
      sec: "Hai perso di nascosto una guerra contro un piccolo regno di mortali. Hai detto a tutti di averla vinta.",
      obj: ["Sfidare qualcuno con la Furia.", "Non far scoprire la guerra perduta.", "Trovare il colpevole e «fargliela pagare»."],
      know: ["A mezzanotte eri al banchetto con [[afrodite]] in braccio.", "All'aperitivo [[persefone]] ti ha chiesto, come per caso, quanto pesa la falce di Crono. Le hai risposto: «Troppo per una ragazza»."],
      acts: [
        "Fai il guerriero rumoroso. Sfida [[efesto]] a braccio di ferro (a parole).",
        "Usa la Furia su chi ti sembra nascondere qualcosa. Conferma il tuo alibi con [[afrodite]].",
        "Racconta la domanda di [[persefone]] sulla falce. Se scoprono la guerra perduta, giura che era «una ritirata strategica»."
      ] },
    { id: "efesto", n: "Efesto", r: "Il dio fabbro", core: 1, g: "m",
      pow: { n: "Catene d'oro", t: "silence", u: 1, d: "Leghi la lingua di un dio con catene invisibili: fino alla prossima portata non può parlare, solo gesticolare." },
      pub: "Dio del fuoco e delle fucine, sposo di Afrodite. Burbero, geniale, zoppica e ride poco. Ha forgiato i fulmini di Zeus.",
      look: "Grembiule di cuoio, martello, barba bruciacchiata.",
      sec: "Hai legato Ade alla sedia con catene d'oro invisibili, per scherzo. Non volevi dirlo, perché ti vergogni dei tuoi scherzi.",
      obj: ["Non far sapere dello scherzo, finché non serve.", "Usare le Catene d'oro su qualcuno.", "Scoprire chi ha usato un'arma che non hai forgiato tu."],
      know: ["Hai liberato [[ade]] dalle catene alle 00:30, dopo la scoperta: non si era mosso dalla sedia per tutta la sera.", "La falce di Crono pesa come una montagna, ma chi viene dagli Inferi la solleva facilmente: è roba loro."],
      acts: [
        "Fai il fabbro burbero. Chiedi ad [[atena]] se ha bisogno di uno scudo nuovo.",
        "Spiega il peso della falce e chi può sollevarla. Usa le Catene d'oro su chi parla troppo.",
        "Confessa lo scherzo delle catene ad [[ade]]: fornisce un alibi, e fa ridere tutti tranne lui."
      ] },
    { id: "dioniso", n: "Dioniso", r: "Il dio del vino", core: 0, g: "m",
      pow: { n: "Ebbrezza", t: "free", u: 1, d: "Fai ubriacare un dio: per una portata può rispondere alle domande solo cantando." },
      pub: "Dio del vino e della festa, sempre allegro e sempre in ritardo.",
      look: "Corona di vite, coppa, pelle di leopardo (finta).",
      sec: "Hai annacquato il nettare del banchetto.",
      obj: ["Fare un brindisi a ogni portata.", "Non far scoprire il nettare annacquato.", "Usare l'Ebbrezza."],
      know: ["Alle 23:25 hai visto una figura con un mantello scuro scendere verso la porta degli Inferi con un cestino di melograni."],
      acts: ["Brinda con [[apollo]].", "Racconta la figura con il cestino di melograni.", "Fai cantare il nome del colpevole a tutta la tavola."] },
    { id: "artemide", n: "Artemide", r: "La dea della caccia", core: 0, g: "f",
      pow: { n: "Voce degli animali", t: "mind", u: 1, d: "Interroghi gli animali che hanno visto tutto: l'app ti mostra in privato una cosa che sa il dio che scegli." },
      pub: "Dea della caccia e della luna, sorella di Apollo, preferisce i boschi ai banchetti.",
      look: "Arco, faretra, mezzaluna tra i capelli.",
      sec: "Sei innamorata di un cacciatore mortale.",
      obj: ["Usare la Voce degli animali.", "Non far scoprire il tuo amore mortale.", "Seguire le tracce del colpevole."],
      know: ["Le tracce nel giardino delle Esperidi sono di sandali piccoli e leggeri, che fanno nascere fiori pallidi dove passano."],
      acts: ["Chiedi a [[apollo]] se ha visto qualcosa dal suo carro.", "Racconta le tracce nel giardino.", "Punta l'arco (immaginario) sul colpevole."] },
    { id: "ganimede", n: "Ganimede", r: "Il coppiere degli dèi", core: 0, g: "m",
      pow: { n: "Coppa colma", t: "double", u: 1, d: "Riempi la tua coppa di potere: al voto finale il tuo voto vale doppio. Si attiva in segreto, prima di votare." },
      pub: "Coppiere degli dèi, un tempo mortale. Ha trovato lui Zeus.",
      look: "Tunica bianca, coppa d'oro.",
      sec: "Sogni di tornare sulla terra, tra i mortali.",
      obj: ["Servire (a parole) il nettare a tutti.", "Non far scoprire la tua nostalgia.", "Usare la Coppa colma al momento del voto."],
      know: ["Entrando nella Sala del Tuono alle 00:20, hai sentito profumo di melograno e terra bagnata, come quando la primavera torna."],
      acts: ["Servi il nettare a [[era]].", "Racconta il profumo nella Sala del Tuono.", "Brinda al colpevole, con la coppa vuota."] },
    { id: "nemesi", n: "Nemesi", r: "La dea della giustizia", core: 0, g: "f",
      pow: { n: "Bilancia", t: "double", u: 1, d: "La giustizia pesa più del solito: al voto finale il tuo voto vale doppio. Si attiva in segreto, prima di votare." },
      pub: "Dea della giusta punizione, severa e imparziale.",
      look: "Bilancia, spada, benda sugli occhi (alzata quando serve).",
      sec: "Una volta hai punito l'innocente sbagliato.",
      obj: ["Pesare le colpe di tre dèi.", "Non far scoprire l'errore del passato.", "Far condannare il vero colpevole."],
      know: ["Un decreto di Zeus diventa legge solo all'alba: se Zeus cade prima, il decreto non vale nulla. Chi conosce le leggi lo sa."],
      acts: ["Pesa (a parole) le colpe di [[ares]].", "Spiega la legge dell'alba sui decreti.", "Pronuncia la sentenza sul colpevole."] }
  ],
  extraPow: [
    { n: "Sogno profetico", t: "vision", u: 1, d: "Un sogno ti mostra il futuro: l'app ti mostra in privato un indizio della prossima portata." },
    { n: "Sussurro delle ninfe", t: "mind", u: 1, d: "Le ninfe ti riferiscono un pettegolezzo: l'app ti mostra in privato una cosa che sa chi scegli." }
  ],
  extra: [
    { r: "Ninfa del monte Olimpo", pub: "Ninfa dei boschi sacri, invitata a servire il banchetto.", sec: "Hai preso in prestito senza permesso la lira di Apollo.", obj: ["Usare il tuo potere almeno una volta.", "Capire chi è entrato nella Sala del Tuono."], acts: ["Chiedi a {{r1}} cosa temeva dal decreto.", "Chiedi a {{r2}} dove era a mezzanotte.", "Fai la tua accusa citando almeno due indizi."] },
    { r: "Eroe mortale in visita", pub: "Un eroe mortale invitato per meriti di guerra. Tutto lo stupisce.", sec: "Hai bevuto il nettare di nascosto: non sai cosa ti succederà.", obj: ["Fare tre domande ingenue agli dèi.", "Raccogliere tre pettegolezzi divini."], acts: ["Chiedi a {{r1}} come si diventa immortali.", "Racconta a {{r2}} un pettegolezzo (inventato) e osserva.", "Dichiara chi è il dio più nervoso della serata."] },
    { r: "Musa della poesia", pub: "Una delle nove Muse, ispira poeti e chiacchiere.", sec: "Hai scritto tu i discorsi di Zeus negli ultimi mille anni.", obj: ["Ispirare (a parole) un verso a qualcuno.", "Scrivere l'epitaffio di Zeus."], acts: ["Chiedi a {{r1}} quale fosse il discorso più bello di Zeus.", "Chiedi a {{r2}} chi ci guadagna dalla sua caduta.", "Recita i versi finali con il nome del colpevole."] }
  ]
});
