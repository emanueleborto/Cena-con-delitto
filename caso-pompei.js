(window.CASI = window.CASI || []).push({
  id: "pompei", code: "A", genre: "Storico", acc: "#ff8a3d", fx: "ash", world: "mito", year: 79,
  title: "L'ultima cena di Pompei",
  premise: "Pompei, estate del 79 dopo Cristo. Lucio Cecilio Vero, mercante di vino e candidato alle elezioni, offre un banchetto in onore di Bacco e promette di presentare il suo erede. Mentre va a prendere il testamento la terra trema, le lucerne si spengono e la grande statua di Bacco cade. Su di lui.",
  hl: ["Antica Roma: tuniche, garum e politica da strada.","Un incidente perfetto, se non fosse per la ferita sulla nuca.","Il Vesuvio sbuffa: chiudete il caso prima che sia tardi."],
  sub: "Un banchetto romano, una scossa di terremoto e una statua di Bacco caduta nel posto sbagliato.",
  place: "Domus di Lucio Cecilio Vero, Pompei",
  era: "Estate del 79 d.C.", tone: "Giallo nell'antica Roma", durata: "circa 2 ore e 30", min: 10,
  dress: "Antica Roma: tuniche e toghe (le lenzuola vanno benissimo), sandali, corone d'alloro, bracciali d'oro, mantelli. Si mangia anche sdraiati, se avete abbastanza cuscini.",
  menu: "Gustatio: olive, uova sode e focaccia · Primo: farro con legumi · Secondo: pollo al miele (e garum, se avete coraggio: salsa di acciughe) · Dolce: dolci con miele e noci · Mulsum (vino al miele) e infuso.",
  vittima: { nome: "Lucio Cecilio Vero", desc: "Mercante di vino e garum, il più ricco di Pompei, candidato alle elezioni per diventare duumviro. Generoso con gli amici, spietato con i debitori." },
  art: `<path class="m" d="M8 140 H232"/><path d="M120 140 L160 60 L176 66 L186 56 L232 140"/>
    <path class="steam m" d="M172 52 C164 42 180 36 172 24"/><path class="steam m" style="animation-delay:-1s" d="M182 50 C176 40 190 34 182 20"/><path class="steam m" style="animation-delay:-2s" d="M164 54 C158 46 170 40 164 30"/>
    <circle class="glow fa" cx="176" cy="58" r="4"/>
    <path class="a" d="M22 140 V76 M38 140 V76 M58 140 V76 M74 140 V76 M94 140 V76 M110 140 V76"/><path class="a" d="M14 76 H118 M18 70 H114 L66 46 Z"/>
    <path class="m" d="M18 140 h100"/>`,
  steps: [
    { k: "aperitivo", course: "Aperitivo", title: "Un banchetto per gli elettori",
      cine: [["column", "Pompei, estate del 79 dopo Cristo."], ["toast", "Mulsum per tutti, offre Lucio."]],
      read: "Salve, amici di Pompei! Lucio Cecilio Vero, mercante di vino e di garum, candidato alle elezioni, vi accoglie nella sua domus per un banchetto in onore di Bacco. Sui muri della città ci sono già le scritte: «Votate Lucio, uomo onesto».\nDa giorni la terra trema un po', e il monte Vesuvio sbuffa un pennacchio di fumo. «Sono gli dèi che brindano», ride Lucio. Stamattina ha sigillato un nuovo testamento davanti a sette testimoni e ha promesso: «Stasera vi presento il mio erede».\nOgnuno si presenti: nome, mestiere, e cosa pensa del padrone di casa." },
    { k: "delitto", course: "Il delitto", title: "La scossa",
      cine: [["volcano", "Il Vesuvio brontola."], ["blackout", "La terra trema, le lucerne si spengono."], ["body", "Lucio Cecilio è morto."]],
      read: "Alle 22:00 Lucio si alza: «Vado a prendere il testamento nel tablino, e poi vi presento il mio erede!».\nUn attimo dopo la terra trema. Una scossa lunga, sorda. Le coppe cadono, le lucerne si spengono, qualcuno urla il nome di Giove.\nQuando le lucerne vengono riaccese, Lucio non è tornato. Lo trovano nel tablino, a terra, schiacciato dalla grande statua di Bacco.\n«Un incidente!», dice qualcuno. «Un segno degli dèi!», dice qualcun altro. Ma la strada per Ercolano è crollata con la scossa e nessuno può lasciare la domus. Chi ha ucciso Lucio è sdraiato a questa tavola." },
    { k: "atto", course: "Antipasto", title: "Bacco e la lucerna",
      cine: [["cloche", "La gustatio è servita."], ["key", "Una cassa aperta nel tablino."]],
      read: "Il medico greco ha esaminato il corpo e la cassa del tablino. Regola della serata: ognuno può tacere o mentire sui propri segreti, ma solo l'assassino può mentire su dove era e cosa ha visto attorno al delitto.",
      clues: [
        "La statua di Bacco è caduta sul petto di Lucio, ma la ferita mortale è sulla nuca: rotonda, profonda. Accanto al corpo c'è la pesante lucerna di bronzo del tablino, ammaccata. Qualcuno ha colpito Lucio con la lucerna e poi ha rovesciato la statua per far credere alla scossa.",
        "La cassa di bronzo del tablino è aperta. Le tavolette del nuovo testamento, sigillate stamattina davanti a sette testimoni, sono sparite."
      ] },
    { k: "atto", course: "Primo", title: "L'impronta nel vino",
      cine: [["footprints", "Un'impronta nel vino rovesciato."], ["scroll", "Il testamento nell'anfora."]],
      read: "Arriva il farro. Gli schiavi hanno frugato la casa con le lucerne, dalla cantina alla dispensa...",
      clues: [
        "Nel vino rovesciato sul pavimento del tablino c'è un'impronta di calceo, la scarpa chiusa dei cittadini importanti. Sulla punta si vede il segno di una lunula, la piccola mezzaluna d'avorio che per legge possono portare solo i patrizi, le famiglie più antiche di Roma.",
        "Nella dispensa, infilate in un'anfora di garum, ci sono le tavolette del testamento, unte e puzzolenti: «Libero e adotto Spurio, il gladiatore, che è mio figlio. A lui lascio la casa, le vigne e il mio nome. A mio nipote Rufo, cento sesterzi e un consiglio: lavora.»"
      ] },
    { k: "atto", course: "Secondo", title: "Sette sigilli",
      cine: [["seal", "Sette sigilli spezzati."], ["magnifier", "L'erba del giardino è intatta."]],
      read: "Arriva il pollo al miele. Il Vesuvio continua a fumare, ma nessuno ci fa più caso. Ecco gli ultimi indizi: dopo questi avete tutto quello che serve.",
      clues: [
        "I sette sigilli del testamento sono stati spezzati con le dita, non tagliati. Sulla cera di uno di essi è rimasta impressa per sbaglio l'impronta di un anello: un anello con incisa una lira.",
        "Il giardino delle rose, dove qualcuno dice di aver passeggiato durante la scossa, è stato innaffiato alle 21:30. Il terriccio è morbido e intatto: tra le 21:30 e le 22:30 nessuno ci ha camminato."
      ] },
    { k: "accuse", course: "Dolce", title: "Il giudizio degli dèi",
      cine: [["cake", "Dolci al miele e noci."], ["vote", "Chi ha ucciso Lucio?"]],
      read: "Arrivano i dolci al miele. All'alba arriveranno i magistrati da Nuceria. Chi vuole si alza e fa la sua accusa: chi, come e perché. Poi si vota in segreto passando il telefono: ognuno tocca il proprio nome e sceglie il colpevole." },
    { k: "soluzione", course: "Caffè", title: "La soluzione" }
  ],
  sol: {
    chi: "rufo",
    movente: "Rufo, il nipote, si credeva l'unico erede di Lucio e aveva già speso il patrimonio dello zio in debiti e banchetti. Il nuovo testamento lasciava tutto a Spurio, il gladiatore, figlio segreto di Lucio, e a Rufo solo cento sesterzi. Per lui era la rovina.",
    metodo: "Alle 21:50 Rufo ha chiesto a Nerina dove Lucio tenesse il testamento. Poi è entrato nel tablino, ha aperto la cassa e, alla luce della lucerna, ha spezzato i sigilli per leggere. Alle 22:00 Lucio è entrato e l'ha sorpreso, proprio mentre cominciava la scossa: nel buio e nella confusione Rufo l'ha colpito con la lucerna di bronzo e gli ha rovesciato addosso la statua di Bacco. Ha nascosto le tavolette in un'anfora di garum per bruciarle più tardi. Nel vino rovesciato ha lasciato l'impronta del suo calceo con la lunula.",
    prove: [
      "L'impronta nel vino è di un calceo con la lunula dei patrizi: stasera la portano solo Rufo e il senatore Appio, che durante la scossa era nella latrina con il suo schiavo.",
      "Sulla cera dei sigilli c'è l'impronta di un anello con la lira: è l'anello da poeta di Rufo.",
      "Rufo dice di essere stato nel giardino delle rose, ma il terriccio appena innaffiato è intatto.",
      "Il testamento lascia tutto a Spurio e quasi niente a Rufo."
    ],
    falsi: "Spurio era in cantina a spostare anfore, da solo, ma non sapeva del testamento fino a stasera. Livia scriveva lettere d'amore al rivale politico. Ponzio, durante la scossa, era nascosto sotto il tavolo del triclinio davanti a tutti. Giulia danzava. Vettio è un indovino falso, Nerina ruba i cucchiai d'argento, Cornelia è piena di debiti, Demetrio non è mai stato ad Atene."
  },
  chars: [
    { id: "rufo", n: "Gneo Cecilio Rufo", r: "Il nipote", core: 1, g: "m", killer: 1,
      pub: "Nipote di Lucio, figlio di sua sorella Cornelia. Si crede l'erede designato. Poeta di versi terribili, porta sempre i calcei rossi con la lunula d'avorio dei patrizi, «per via della nobile famiglia di mio padre».",
      look: "Toga elegante, corona d'alloro, calcei rossi con la mezzaluna d'avorio, anello con una lira incisa.",
      sec: "Hai già speso in debiti e banchetti il patrimonio che pensavi di ereditare. Stasera hai letto il nuovo testamento: tutto a Spurio, il gladiatore, e a te cento sesterzi.",
      obj: ["Non farti scoprire.", "Far ricadere i sospetti su [[spurio]], [[livia]] o [[ponzio]].", "Recitare almeno tre versi di una tua poesia (inventata)."],
      know: ["[[spurio]] durante la scossa era da solo in cantina: è forte come un toro, sospettato perfetto.", "[[livia]] scrive lettere segrete a [[ponzio]], il rivale di tuo zio: le hai viste.", "Anche il senatore [[appio]] porta i calcei con la lunula."],
      acts: [
        "Fai il nipote affranto e recita versi in onore dello zio. Di' che durante la scossa passeggiavi nel giardino delle rose a cercare l'ispirazione.",
        "Quando esce l'impronta con la lunula, ricorda a tutti che anche il senatore [[appio]] porta i calcei dei patrizi. Quando esce il testamento, indica [[spurio]]: «Ecco chi ci guadagna!».",
        "Sui sigilli: «Di anelli con la lira ce ne sono cento a Pompei». Se serve, rivela le lettere di [[livia]] a [[ponzio]] per distrarre tutti."
      ],
      killer_info: {
        truth: "Alle 21:50 hai chiesto a [[nerina]] dove lo zio tenesse il testamento. Poi sei entrato nel tablino, hai aperto la cassa e, alla luce della lucerna, hai spezzato i sigilli: tutto a Spurio. Alle 22:00 lo zio è entrato e ti ha sorpreso, proprio mentre cominciava la scossa. Nel buio l'hai colpito con la lucerna di bronzo e gli hai rovesciato addosso Bacco. Hai infilato il testamento in un'anfora di garum, in dispensa, per bruciarlo più tardi. Nel vino rovesciato hai lasciato l'impronta del tuo calceo. Nel giardino delle rose non sei mai stato.",
        tips: "Sei l'unico che può mentire sul delitto. Hai l'aria del nipote affezionato e del poeta innocuo: usala. Ammetti le cose innocue (i debiti, i calcei) e punta su Spurio, che ha la forza e ora anche il movente. Vinci se al voto finale non sei il più accusato."
      } },
    { id: "livia", n: "Livia Prisca", r: "La moglie di Lucio", core: 1, g: "f",
      pub: "Seconda moglie di Lucio, trent'anni meno di lui. Elegante, colta, annoiata dalla politica. Organizza i banchetti più belli della città.",
      look: "Stola colorata, acconciatura alta, gioielli d'oro.",
      sec: "Sei l'amante di [[ponzio]], il rivale politico di tuo marito. Gli passi le informazioni sulla campagna elettorale di Lucio.",
      obj: ["Non far scoprire la relazione con [[ponzio]].", "Sapere cosa c'è nel nuovo testamento.", "Organizzare un brindisi in memoria di Lucio."],
      know: ["Durante la scossa eri nel triclinio: hai visto [[ponzio]] buttarsi sotto il tavolo e restarci fino alla fine.", "Stamattina Lucio ti ha detto: «Mio nipote Rufo avrà una brutta sorpresa stasera»."],
      acts: [
        "Fai la padrona di casa perfetta. Chiedi a [[rufo]] di recitare una poesia, per poi pentirtene.",
        "Racconta la frase di Lucio: «Mio nipote avrà una brutta sorpresa». Conferma che [[ponzio]] era sotto il tavolo durante la scossa.",
        "Se scoprono la relazione con [[ponzio]], ammettila con orgoglio. Poi chiedi a [[rufo]] dove era, davvero, durante la scossa."
      ] },
    { id: "spurio", n: "Spurio", r: "Il gladiatore", core: 1, g: "m",
      pub: "Gladiatore della scuola di Pompei, campione dell'arena. Lucio l'ha invitato al banchetto come attrazione, ma lo tratta con strana gentilezza.",
      look: "Tunica corta, bracciali di cuoio, elmo o scudo di cartone.",
      sec: "Ieri Lucio ti ha detto la verità: sei suo figlio, nato da una schiava. Voleva liberarti e adottarti. Non l'hai detto a nessuno.",
      obj: ["Decidere se rivelare di essere figlio di Lucio.", "Sfidare qualcuno (a parole) a un duello di forza.", "Trovare chi ti ha tolto tuo padre proprio il giorno in cui l'avevi trovato."],
      know: ["Durante la scossa eri in cantina a spostare anfore: da solo, nessuno può confermarlo.", "Alle 21:50, passando, hai sentito [[rufo]] in cucina chiedere a [[nerina]] dove fosse la cassa del testamento."],
      acts: [
        "Fai il gladiatore silenzioso. Mostra i muscoli a chi ti provoca. Chiedi a [[ponzio]] se è vero che compra i voti.",
        "Quando esce il testamento, sii sconvolto (anche se lo sapevi). Se ti chiedono dove eri, di' la verità: in cantina, da solo.",
        "Racconta cosa hai sentito alle 21:50 in cucina. Poi annuncia a tutti, con dignità, che Lucio era tuo padre."
      ] },
    { id: "ponzio", n: "Marco Ponzio Celere", r: "Il candidato rivale", core: 1, g: "m",
      pub: "Candidato alle elezioni contro Lucio. Sorriso da manifesto, stretta di mano infinita, promette terme gratis per tutti. È stato invitato per «spirito di concordia».",
      look: "Toga candida (da candidato!), sorriso, rotolo di promesse.",
      sec: "Compri i voti: paghi i pittori di scritte e regali grano agli elettori. Lucio lo sapeva e stasera voleva denunciarti.",
      obj: ["Non far scoprire la compravendita di voti.", "Fare almeno tre promesse elettorali alla tavola.", "Proteggere [[livia]]."],
      know: ["Durante la scossa ti sei buttato sotto il tavolo del triclinio e ci sei rimasto fino alla fine: tutti ti hanno visto (e riso)."],
      acts: [
        "Fai campagna elettorale: stringi mani, prometti terme e grano. Chiedi a [[vettio]] cosa dicono gli auspici sulle elezioni.",
        "Conferma con imbarazzo che durante la scossa eri sotto il tavolo. Fai notare che la morte di Lucio ti conviene troppo per essere stato tu: «sarei il primo sospettato».",
        "Se scoprono i voti comprati, giura che «lo fanno tutti». Poi chiedi a [[rufo]], che diceva di essere in giardino, perché ha i calcei così puliti."
      ] },
    { id: "vettio", n: "Vettio l'Aruspice", r: "L'indovino", core: 1, g: "m",
      pub: "Aruspice, legge il futuro nelle viscere degli animali e nel volo degli uccelli. Lucio lo consultava prima di ogni affare.",
      look: "Mantello con il cappuccio, bastone ricurvo, aria misteriosa.",
      sec: "Non sai leggere niente: inventi tutto. Ieri hai predetto a Lucio «grande fortuna» per stasera.",
      obj: ["Non farti smascherare.", "Fare almeno tre profezie (inventate).", "Interpretare ogni scossa come un segno degli dèi."],
      know: ["Ieri Lucio ti ha chiesto: «Gli dèi approvano se lascio tutto a un figlio nato schiavo, invece che a mio nipote?». Hai risposto di sì, per farlo contento."],
      acts: [
        "Fai profezie solenni su chiunque. Chiedi a [[livia]] di farti vedere la mano.",
        "Interpreta la scossa come un segno degli dèi. Racconta la domanda che ti ha fatto Lucio ieri sul figlio nato schiavo.",
        "Se ti smascherano, rispondi: «Gli dèi parlano anche attraverso i bugiardi». Poi «leggi» il nome del colpevole nel pollo al miele."
      ] },
    { id: "nerina", n: "Nerina", r: "La cuoca", core: 1, g: "f",
      pub: "Cuoca della domus, schiava da vent'anni. Il suo garum è il migliore di Pompei e Lucio lo vende in tutto l'impero.",
      look: "Tunica semplice, grembiule, mestolo di legno.",
      sec: "Da anni rubi i cucchiai d'argento della domus per comprarti la libertà. Ne hai già nascosti quaranta.",
      obj: ["Non far scoprire i cucchiai rubati.", "Far assaggiare (a parole) il tuo garum a tre persone.", "Ottenere la libertà promessa da Lucio."],
      know: ["Alle 21:50 [[rufo]] è entrato in cucina e ti ha chiesto dove Lucio tenesse il testamento. Gli hai detto: nel tablino, nella cassa di bronzo.", "Le anfore di garum della dispensa le apri solo tu: chi ci ha infilato qualcosa dentro non sapeva che domattina le avresti controllate."],
      acts: [
        "Offri il garum a tutti, anche a chi non lo vuole. Chiedi a [[cornelia]] perché suo figlio non paga mai i debiti.",
        "Racconta chi ti ha chiesto alle 21:50 dove fosse il testamento.",
        "Quando esce l'anfora di garum, di' che la dispensa la apri solo tu e che qualcuno ci è entrato di nascosto. Se scoprono i cucchiai, piangi e chiedi la libertà."
      ] },
    { id: "cornelia", n: "Cornelia", r: "La sorella di Lucio", core: 1, g: "f",
      pub: "Sorella maggiore di Lucio, vedova di un patrizio decaduto, madre di Rufo. Fiera, pungente, parla sempre della «nobile famiglia di mio marito».",
      look: "Stola scura, velo, gioielli antichi.",
      sec: "Sei piena di debiti: contavi sull'eredità di tuo figlio per pagarli. Hai già promesso ai creditori metà della casa di Lucio.",
      obj: ["Non far scoprire i tuoi debiti.", "Difendere tuo figlio [[rufo]], anche contro ogni prova.", "Ricordare a tutti almeno tre volte che sei di famiglia nobile."],
      know: ["I calcei rossi con la lunula d'avorio che porta [[rufo]] erano di tuo marito, morto da dieci anni: gliel'hai regalati tu.", "Durante la scossa eri nel triclinio con [[livia]] e gli altri ospiti."],
      acts: [
        "Parla della tua nobile famiglia. Chiedi a [[livia]] quanto ha speso per il banchetto.",
        "Quando esce l'impronta con la lunula, difendi tuo figlio: «I patrizi non uccidono». Poi ammetti, se te lo chiedono, che i calcei di [[rufo]] erano di tuo marito.",
        "Se scoprono i tuoi debiti, sii fiera: «I nobili hanno debiti, i mercanti hanno soldi». Poi chiedi a [[rufo]], a bassa voce ma non troppo, dove era durante la scossa."
      ] },
    { id: "appio", n: "Senatore Appio Claudio", r: "Il senatore di Roma", core: 1, g: "m",
      pub: "Senatore romano di antichissima famiglia patrizia, in villeggiatura sul golfo. Porta i calcei con la lunula d'avorio, come vuole la legge. Lucio l'ha invitato per farsi raccomandare.",
      look: "Toga con la striscia rossa, calcei con la mezzaluna, aria annoiata.",
      sec: "Sei pieno di debiti a Roma: volevi convincere Lucio a prestarti un milione di sesterzi.",
      obj: ["Ottenere un prestito da qualcuno alla tavola.", "Non far scoprire i tuoi debiti.", "Lamentarti di Pompei, «città di provincia», almeno tre volte."],
      know: ["Durante la scossa eri nella latrina, con il tuo schiavo che teneva la lucerna. Tutti hanno sentito il tuo «Per Giove!».", "Stasera solo tu e [[rufo]] portate la lunula dei patrizi. Sul suo calceo è più grande e un po' storta: i calcei non sono suoi, si vede."],
      acts: [
        "Fai il senatore annoiato: tutto è «provinciale». Chiedi a [[ponzio]] quanto costa un voto a Pompei.",
        "Quando esce la lunula, spiega con imbarazzo dove eri durante la scossa (e con chi). Fai notare che solo tu e [[rufo]] portate quei calcei.",
        "Se scoprono i tuoi debiti, chiedi un prestito alla tavola con dignità senatoria. Poi pronuncia la sentenza contro il colpevole, come in Senato."
      ] },
    { id: "giulia", n: "Giulia di Gades", r: "La danzatrice", core: 1, g: "f",
      pub: "Danzatrice spagnola con le nacchere, la più famosa del golfo. Lucio l'ha pagata per il banchetto.",
      look: "Veli colorati, nacchere, cavigliere con i campanellini.",
      sec: "Non sei di Gades: sei di Nola, a dieci miglia da qui. L'accento spagnolo è inventato.",
      obj: ["Danzare (anche pochi passi) davanti a tutti.", "Non far scoprire che sei di Nola.", "Farti pagare il compenso anche se Lucio è morto."],
      know: ["Durante la scossa danzavi nel triclinio: hai visto che il posto di [[rufo]] era vuoto già da prima, dalle 21:45. La sua coppa era piena.", "Ieri Lucio ti ha detto ridendo: «Domani mio nipote dovrà imparare a lavorare»."],
      acts: [
        "Danza qualche passo con le nacchere. Chiedi a [[spurio]] se nell'arena si balla.",
        "Racconta che il posto di [[rufo]] era vuoto dalle 21:45, prima della scossa.",
        "Se scoprono che sei di Nola, rispondi nel tuo vero dialetto. Poi fai una danza d'accusa davanti al colpevole."
      ] },
    { id: "demetrio", n: "Demetrio il Greco", r: "Il medico", core: 1, g: "m",
      pub: "Medico greco «formato ad Atene», cura i ricchi di Pompei con erbe, salassi e parole difficili.",
      look: "Mantello greco, barba, borsa di erbe.",
      sec: "Non sei mai stato ad Atene: hai imparato medicina da un barbiere di Neapolis.",
      obj: ["Usare almeno tre parole greche (vere o inventate).", "Non far scoprire che non sei mai stato ad Atene.", "Spiegare a tutti come è morto Lucio."],
      know: ["La ferita alla nuca è stata fatta da un oggetto rotondo e pesante, prima della caduta della statua: Lucio era già morto quando Bacco gli è caduto addosso.", "Durante la scossa eri nel triclinio a curare [[ponzio]], che sotto il tavolo aveva battuto la testa."],
      acts: [
        "Spiega, con parole greche, gli effetti del garum sulla salute. Chiedi a [[vettio]] se le viscere avevano previsto il terremoto.",
        "Spiega che Lucio era già morto quando la statua è caduta: «Non è stata la scossa, è stato un uomo».",
        "Se scoprono che non sei mai stato ad Atene, di' che «Atene è uno stato d'animo». Poi chiedi a [[rufo]] di mostrarti le mani."
      ] },
    { id: "fabio", n: "Fabio il Pittore", r: "Lo scrittore di muri", core: 0, g: "m",
      pub: "Dipinge sui muri di Pompei le scritte elettorali: «Votate Lucio!», «Votate Ponzio!». Per chi paga.",
      look: "Tunica macchiata di vernice, pennello.",
      sec: "Lavori per entrambi i candidati.",
      obj: ["Scrivere (o dettare) uno slogan elettorale per qualcuno.", "Non far scoprire il doppio lavoro.", "Farti pagare da almeno una persona."],
      know: ["Alle 21:45 hai visto [[rufo]] uscire dal triclinio verso il tablino, non verso il giardino."],
      acts: ["Proponi a [[ponzio]] uno slogan nuovo.", "Racconta dove andava [[rufo]] alle 21:45.", "Dipingi (a parole) sul muro il nome del colpevole."] },
    { id: "pomponia", n: "Pomponia", r: "La mercante di garum", core: 0, g: "f",
      pub: "Mercante rivale di Lucio, vende garum «più fino e meno puzzolente».",
      look: "Tunica elegante, anfora piccola, bilancia.",
      sec: "Il tuo garum è quello di Lucio, travasato nelle tue anfore.",
      obj: ["Parlare male del garum di Lucio.", "Non far scoprire il travaso.", "Comprare (a parole) le anfore di Lucio a poco."],
      know: ["Le anfore di garum di Lucio si aprono solo rompendo il sigillo di cera. Quella in dispensa aveva il sigillo rotto con le dita, come i sigilli del testamento."],
      acts: ["Chiedi a [[nerina]] il segreto del suo garum.", "Racconta il dettaglio del sigillo dell'anfora.", "Proponi di «mettere il colpevole in salamoia»."] },
    { id: "cicerone", n: "Cicerone", r: "Il pappagallo di Lucio", core: 0, g: "m",
      pub: "Pappagallo parlante di Lucio, regalo di un mercante egiziano. Ripete le frasi che sente.",
      look: "Piume colorate, becco (anche di carta), saltelli.",
      sec: "Hai mangiato i fichi del dessert.",
      obj: ["Parlare solo ripetendo parole altrui o con frasi di due parole al massimo.", "Farti dare da mangiare da tre persone.", "Indicare il colpevole."],
      know: ["Eri nel tablino durante la scossa. Hai sentito Lucio gridare: «Rufo! Che fai?». Puoi ripetere solo le parole: «Rufo! Che fai?»."],
      acts: ["Ripeti l'ultima parola di chi parla con [[cornelia]].", "Ripeti, al momento giusto, le parole sentite nel tablino.", "Svolazza sulla spalla del colpevole."] },
    { id: "sabina", n: "Sabina", r: "La sacerdotessa di Iside", core: 0, g: "f",
      pub: "Sacerdotessa del tempio di Iside, culto egizio molto di moda a Pompei.",
      look: "Veste bianca, sistro, collana con l'occhio egizio.",
      sec: "Il tempio di Iside è in rovina: le offerte le usi per i tuoi vestiti.",
      obj: ["Benedire la tavola nel nome di Iside.", "Non far scoprire l'uso delle offerte.", "Fare un'offerta per l'anima di Lucio."],
      know: ["Il Vesuvio sta fumando come non hai mai visto: tra pochi giorni succederà qualcosa di terribile. Puoi dirlo a tutti, ma nessuno ti crederà."],
      acts: ["Benedici la tavola e chiedi a [[livia]] di fare un'offerta.", "Avverti tutti sul Vesuvio: bisogna andarsene da Pompei!", "Indica il colpevole come «colui che ha offeso gli dèi»."] },
    { id: "quinto", n: "Quinto", r: "Lo schiavo della lettiga", core: 0, g: "m",
      pub: "Porta la lettiga del senatore Appio. Non parla mai, osserva sempre.",
      look: "Tunica corta, sandali, aria stanca.",
      sec: "Hai risparmiato abbastanza per comprarti la libertà, ma il senatore non lo sa.",
      obj: ["Parlare il meno possibile.", "Non far scoprire i tuoi risparmi.", "Aiutare a trovare il colpevole."],
      know: ["Durante la scossa tenevi la lucerna al senatore [[appio]], nella latrina. Non si è mai mosso, se non per gridare «Per Giove!»."],
      acts: ["Porta (a gesti) da bere al senatore [[appio]].", "Conferma dove era il senatore durante la scossa.", "Indica in silenzio il colpevole."] }
  ],
  extra: [
    { r: "Elettore di Pompei", pub: "Cittadino invitato per farsi convincere a votare. Mangia e ascolta tutti.", sec: "Hai già venduto il tuo voto a entrambi i candidati.", obj: ["Farti promettere qualcosa da qualcuno.", "Capire chi ci guadagna dalla morte di Lucio."], acts: ["Chiedi a {{r1}} cosa farà per la città.", "Chiedi a {{r2}} dove era durante la scossa.", "Fai la tua accusa citando almeno due indizi."] },
    { r: "Liberto di casa", pub: "Ex schiavo di Lucio, ora libero, gli amministra i conti.", sec: "Hai preso in prestito senza chiedere un'anfora di vino Falerno.", obj: ["Non far scoprire il Falerno.", "Ricostruire chi è passato dal tablino."], acts: ["Chiedi a {{r1}} se Lucio gli doveva soldi.", "Chiedi a {{r2}} se è passato dal tablino.", "Dichiara chi secondo te ha mentito di più."] },
    { r: "Viaggiatore di Ercolano", pub: "Mercante di passaggio, bloccato a Pompei dalla strada crollata.", sec: "Sei un poeta e stai scrivendo un poema sulla serata.", obj: ["Recitare un verso sulla serata.", "Scoprire il colpevole per il finale del poema."], acts: ["Chiedi a {{r1}} di raccontarti la storia della domus.", "Chiedi a {{r2}} chi odiava Lucio.", "Recita il verso finale del poema con il nome del colpevole."] }
  ]
});
