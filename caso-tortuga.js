(window.CASI = window.CASI || []).push({
  id: "tortuga", code: "B", genre: "Avventura", acc: "#4fd6a8", fx: "rain", world: "rinasc", year: 1718,
  title: "Il tesoro della Sirena Nera",
  premise: "Tortuga, 1718, notte di tempesta. Il capitano Crowe, appena uscito da vent'anni di prigione, riunisce la vecchia ciurma per unire i quattro pezzi della mappa del tesoro e per smascherare chi lo vendette alla Marina. Scende in cantina a prendere il rum buono, il vento spegne le lanterne e Crowe non risale più.",
  hl: ["Pirati, rum, mappe e un nodo che solo pochi sanno fare.","Dieci minuti di buio pesto e sabbia nera sui gradini.","Avventura piratesca: ognuno ha un pezzo di mappa o vuole quello degli altri."],
  sub: "Pirati, rum, una mappa in quattro pezzi e un capitano con la testa nel barile.",
  place: "Taverna Il Teschio Allegro, Tortuga",
  era: "1718, notte di tempesta", tone: "Avventura piratesca", durata: "circa 2 ore e 30", min: 10,
  dress: "Pirati: bandane, bende sull'occhio, camicie larghe, stivali, tricorni, uncini di cartone, pappagalli di peluche, gioielli finti a volontà. Chi non è pirata può essere un ufficiale della Marina (sospettissimo).",
  menu: "Antipasto: gamberi e pane di mais · Primo: zuppa di pesce del nostromo · Secondo: pollo speziato alla caraibica con patate dolci · Dolce: torta di cocco e banane · Caffè e rum (succo d'ananas per i mozzi).",
  vittima: { nome: "Capitano Ezekiel «Occhio di Vetro» Crowe", desc: "Leggenda dei Caraibi, ex capitano della Sirena Nera. Appena tornato dopo vent'anni di prigione, ha riunito la vecchia ciurma per dividere il tesoro." },
  art: `<path class="wave a" d="M8 124 q14 -8 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0"/><path class="wave m" style="animation-delay:-.8s" d="M8 136 q14 -8 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0"/>
    <g class="float"><path d="M64 110 H176 L160 126 H80 Z"/><path d="M118 110 V30"/><path class="a" d="M120 34 Q160 54 120 92 Z"/><path class="m" d="M116 40 Q84 62 116 96 Z"/>
    <path class="w" d="M118 30 l20 6 l-20 6"/><circle cx="140" cy="64" r="5"/><path d="M137 70 h6"/></g>
    <circle class="glow fg" cx="196" cy="34" r="10"/><path class="tw a" d="M36 34 v8 M32 38 h8"/>`,
  steps: [
    { k: "aperitivo", course: "Aperitivo", title: "La ciurma riunita",
      cine: [["ship", "Tortuga, 1718. Una notte di tempesta."], ["toast", "Rum per tutti, offre il capitano!"]],
      read: "Benvenuti al Teschio Allegro, la taverna più malfamata di Tortuga! Stanotte il leggendario capitano Ezekiel «Occhio di Vetro» Crowe, appena uscito da vent'anni di prigione, ha riunito la sua vecchia ciurma. Vent'anni fa la mappa del tesoro della Sirena Nera fu divisa in quattro pezzi: uno a Crowe, uno a Bones il nostromo, uno a Molly la canoniera, uno al dottor Fenwick.\nCrowe ha alzato il boccale: «A mezzanotte uniamo i pezzi. Ma prima vi dirò chi di voi mi ha venduto alla Marina vent'anni fa. E il suo pezzo andrà ai pesci».\nFuori infuria la tempesta: nessuna nave lascia il porto stanotte. Ognuno si presenti: nome, nave, e cosa farà con la sua parte di tesoro." },
    { k: "delitto", course: "Il delitto", title: "Il barile del capitano",
      cine: [["lightning", "23:00. La tempesta spalanca la porta."], ["blackout", "Il vento spegne le lanterne."], ["body", "Il capitano Crowe è morto."]],
      read: "Alle 23:00 Crowe scende in cantina, dalla botola dietro il bancone: «Vado a prendere il rum buono, quello di vent'anni». Un lampo, un tuono che fa tremare i bicchieri. La porta della taverna si spalanca e il vento spegne tutte le lanterne.\nPer dieci minuti è buio pesto: si sentono solo la pioggia, le bestemmie e un tonfo lontano.\nQuando le lanterne vengono riaccese, Crowe non è tornato. Lo trovano in cantina, con la testa infilata in un barile di rum. Morto. Lo stivale sinistro, dove teneva il suo pezzo di mappa, è squarciato.\nIl porto è chiuso dalla tempesta. Chi ha ucciso il capitano beve rum a questa tavola." },
    { k: "atto", course: "Antipasto", title: "Lo stivale squarciato",
      cine: [["cloche", "Gamberi e pane di mais."], ["map", "Il pezzo con la X è sparito."]],
      read: "Molly ha sprangato la porta: nessuno esce finché non si trova il colpevole. Codice dei pirati, articolo uno: ognuno può tacere o mentire sui propri segreti, ma solo l'assassino può mentire su dove era e cosa ha visto attorno al delitto.",
      clues: [
        "Crowe non è caduto ubriaco nel barile: ha un bernoccolo dietro la testa e il polso legato al barile con una cima. Lo stivale sinistro è stato squarciato con un coltello: il suo pezzo di mappa, quello con la X, è sparito.",
        "Dalle 23:00 alle 23:10 la taverna è rimasta al buio. La botola della cantina si apre dietro il bancone, ma a quell'ora dietro il bancone non c'era nessuno: chiunque poteva scendere e risalire senza essere visto."
      ] },
    { k: "atto", course: "Primo", title: "Il nodo e la sabbia",
      cine: [["magnifier", "Un nodo che viene da lontano."], ["footprints", "Sabbia nera sui gradini."]],
      read: "Arriva la zuppa di pesce del nostromo. Qualcuno è sceso in cantina con una lanterna e ha guardato meglio...",
      clues: [
        "La cima che lega il polso di Crowe è chiusa con un nodo raro, il «nodo di Bristol»: lo insegnano solo nel porto di Bristol, ai mozzi delle navi mercantili e ai cadetti della Marina Reale.",
        "Sui gradini della cantina c'è sabbia nera e bagnata: viene dalla Spiaggia delle Tartarughe, a nord dell'isola. Stanotte ci sono sbarcati solo quelli arrivati con la scialuppa della Gabbiana."
      ] },
    { k: "atto", course: "Secondo", title: "Cinquecento ghinee",
      cine: [["letter", "Una lettera dell'Ammiragliato."], ["bottle", "Rum di vent'anni, al cocco."]],
      read: "Arriva il pollo speziato. La tempesta si calma un poco, e qualcuno fruga nella giacca del capitano. Ecco gli ultimi indizi: dopo questi avete tutto quello che serve.",
      clues: [
        "Nella giacca di Crowe c'è una vecchia lettera ingiallita, che si era fatto dare in prigione: «Ammiragliato di Bristol, 1698. Al marinaio S. B., cinquecento ghinee per averci consegnato il capitano Crowe e la sua nave».",
        "Il barile in cui è stato trovato Crowe conteneva il rum più raro della Giamaica, invecchiato vent'anni con il cocco. Chi ci ha messo le mani dentro ne ha l'odore addosso per tutta la notte, anche dopo essersi lavato."
      ] },
    { k: "accuse", course: "Dolce", title: "Il processo dei pirati",
      cine: [["cake", "Torta di cocco e banane."], ["vote", "Chi ha tradito il capitano?"]],
      read: "Arriva la torta di cocco. Secondo il codice dei pirati, il traditore deve essere scelto dalla ciurma. Chi vuole si alza e fa la sua accusa: chi, come e perché. Poi si vota in segreto passando il telefono: ognuno tocca il proprio nome e sceglie il colpevole." },
    { k: "soluzione", course: "Caffè", title: "La soluzione" }
  ],
  sol: {
    chi: "bones",
    movente: "Vent'anni fa Silas «Bones» Malloy vendette il capitano Crowe alla Marina Reale per cinquecento ghinee. Stanotte Crowe aveva scoperto il traditore e voleva smascherarlo davanti a tutti, togliergli la sua parte di tesoro e consegnarlo ai pesci.",
    metodo: "Alle 23:03, al buio, Bones è sceso in cantina dalla botola dietro il bancone. Ha colpito Crowe alla testa con il calcio della pistola, gli ha legato il polso al barile con il nodo di Bristol che usa da quando era mozzo e gli ha infilato la testa nel rum. Ha squarciato lo stivale e preso il pezzo di mappa con la X. È risalito prima che le lanterne fossero riaccese, lasciando sui gradini la sabbia nera della Spiaggia delle Tartarughe.",
    prove: [
      "Il nodo di Bristol lo sanno fare solo Bones, mozzo a Bristol, e il tenente Harrington, cadetto della Marina.",
      "La sabbia nera viene dalla Gabbiana: ci sono sbarcati solo Bones, Pete e Annie.",
      "L'unico che compare in entrambi gli elenchi è Bones.",
      "La lettera dell'Ammiragliato è per «S. B.»: Silas Bones. E stanotte Bones puzza di rum al cocco."
    ],
    falsi: "Harrington conosce il nodo di Bristol ma è arrivato dalla strada del paese, non con la Gabbiana: era sul molo a fare segnali alla Marina. Pete e Fenwick erano in cucina, con il dente di Pete. Annie, figlia segreta di Crowe, era sul tetto a guardare il mare. Molly e Ned inseguivano le imposte nella tempesta. Isabela e Rajan barano a dadi. Céleste sa che il tesoro non esiste più."
  },
  chars: [
    { id: "bones", n: "Silas «Bones» Malloy", r: "Il nostromo", core: 1, g: "m", killer: 1,
      pub: "Nostromo della Sirena Nera, il braccio destro di Crowe. Nato a Bristol, mozzo a nove anni. Custode di uno dei quattro pezzi della mappa. Stanotte è sbarcato con la scialuppa della Gabbiana. Dice che i nodi li sa fare a occhi chiusi.",
      look: "Bandana, barba incolta, tatuaggio di un'ancora, una cima arrotolata alla cintura.",
      sec: "Vent'anni fa hai venduto Crowe alla Marina Reale per cinquecento ghinee. Crowe l'ha scoperto in prigione e stanotte voleva smascherarti.",
      obj: ["Non farti scoprire.", "Far ricadere i sospetti su [[harrington]], [[molly]] o [[annie]].", "Riunire (a parole) i quattro pezzi della mappa."],
      know: ["Il tenente [[harrington]] è stato cadetto della Marina a Bristol: anche lui sa il nodo di Bristol.", "La botola della cantina è dietro il bancone di [[molly]].", "Anche [[annie]] è sbarcata con la Gabbiana."],
      acts: [
        "Fai il vecchio lupo di mare commosso: «Era come un fratello». Di' che durante il buio eri fuori, a controllare la scialuppa nella tempesta. Fai notare che la botola è dietro il bancone di [[molly]].",
        "Quando esce il nodo di Bristol, ammetti di saperlo fare, ma ricorda che lo sa fare anche [[harrington]], che è un ufficiale della Marina. Quando esce la sabbia nera, indica [[annie]].",
        "Sulla lettera: «S. B.? Ci sono cento marinai con quelle iniziali». Sul rum al cocco: «Questa taverna puzza di rum dappertutto»."
      ],
      killer_info: {
        truth: "Alle 23:03, al buio, sei sceso dalla botola dietro il bancone. Hai colpito Crowe alla testa con il calcio della pistola, gli hai legato il polso al barile con il tuo nodo di Bristol e gli hai infilato la testa nel rum al cocco. Hai squarciato lo stivale e preso il pezzo con la X, che ora è nella tua cintura. Sei risalito prima che le lanterne si riaccendessero, lasciando sui gradini la sabbia nera della spiaggia dove sei sbarcato.",
        tips: "Sei l'unico che può mentire sul delitto. Hai due capri espiatori: Harrington, che sa il nodo, e Annie, che è sbarcata con te. E la botola è dietro il bancone di Molly. Vinci se al voto finale non sei il più accusato."
      } },
    { id: "molly", n: "Molly «Dente d'Oro» Flint", r: "La padrona della taverna", core: 1, g: "f",
      pub: "Ex canoniera della Sirena Nera, oggi padrona del Teschio Allegro. Un dente d'oro, una risata che fa tremare i bicchieri, un pezzo della mappa cucito nel corsetto.",
      look: "Corsetto, gonna lunga, dente d'oro (anche di carta), pistola alla cintura.",
      sec: "Sei stata la moglie di Crowe, prima della prigione. Non hai mai divorziato: legalmente sei la sua vedova.",
      obj: ["Decidere se rivelare di essere la vedova di Crowe.", "Tenere l'ordine nella taverna: niente risse.", "Tenerti il tuo pezzo di mappa."],
      know: ["Dalle 23:00 alle 23:10 eri fuori nel cortile con [[ned]] a chiudere le imposte che sbattevano. Dietro il bancone non c'era nessuno.", "Stasera Crowe ti ha detto: «Il traditore è uno di quelli venuti con la Gabbiana»."],
      acts: [
        "Fai la padrona di casa: servi rum, minaccia chi alza la voce. Chiedi a [[fenwick]] se è ancora un medico o solo un ubriacone.",
        "Spiega dove eri durante il buio, con [[ned]]. Racconta la frase di Crowe: il traditore è venuto con la Gabbiana.",
        "Se qualcuno ti accusa per la botola, rivela di essere la vedova di Crowe: «Perché uccidere il mio uomo, se il tesoro era già mio?». Poi chiedi chi è sbarcato con la Gabbiana."
      ] },
    { id: "fenwick", n: "Dottor Fenwick", r: "Il chirurgo di bordo", core: 1, g: "m",
      pub: "Chirurgo della Sirena Nera, custode di uno dei pezzi della mappa. Segaossa, cavadenti, bevitore. Parla latino quando è ubriaco, cioè sempre.",
      look: "Giacca lunga e lisa, occhialini, borsa con attrezzi da far paura.",
      sec: "Non sei un medico: eri il barbiere di bordo. Il titolo di dottore te lo sei dato da solo.",
      obj: ["Non far scoprire che non sei un medico.", "«Curare» (a parole) almeno due persone.", "Tenerti il tuo pezzo di mappa."],
      know: ["Dalle 23:00 alle 23:10 eri in cucina a togliere un dente a [[pete]]: l'hanno sentito urlare tutti.", "Il bernoccolo di Crowe è stato fatto con qualcosa di duro e tondo, come il calcio di una pistola."],
      acts: [
        "Fai il dottore saccente con frasi in latino maccheronico. Chiedi a [[isabela]] se si sente bene, «per essere una rapita».",
        "Spiega il bernoccolo: un colpo con il calcio di una pistola. Conferma che eri in cucina con [[pete]].",
        "Se scoprono che sei un barbiere, offri un taglio di barba gratis. Poi chiedi a [[bones]] perché la sua pistola ha il calcio ammaccato."
      ] },
    { id: "pete", n: "«Gamba di Legno» Pete", r: "Il cuoco di bordo", core: 1, g: "m",
      pub: "Cuoco della Sirena Nera, una gamba di legno e un mestolo d'acciaio. Stanotte è sbarcato con la Gabbiana insieme a Bones e Annie.",
      look: "Grembiule unto, gamba di legno (o una scopa!), mestolo, fazzoletto in testa.",
      sec: "Vent'anni fa hai rubato le posate d'argento del capitano e le hai vendute in Giamaica. Crowe non l'ha mai saputo.",
      obj: ["Non far scoprire il furto delle posate.", "Far assaggiare a tutti la tua zuppa.", "Scoprire chi ha ucciso il capitano: ti pagava bene."],
      know: ["Dalle 23:00 alle 23:10 eri in cucina: [[fenwick]] ti cavava un dente. Hai urlato come un gabbiano.", "Sulla Gabbiana, Bones ripeteva: «Stanotte il vecchio parla troppo»."],
      acts: [
        "Fai il cuoco brontolone e vanta la tua zuppa. Chiedi a [[rajan]] se sulla sua nave si mangia meglio.",
        "Conferma che sei sbarcato con la Gabbiana insieme a [[bones]] e [[annie]]. Racconta del dente e di [[fenwick]].",
        "Racconta la frase di Bones sulla Gabbiana: «Stanotte il vecchio parla troppo». Se scoprono le posate, offri la tua gamba di legno come risarcimento."
      ] },
    { id: "annie", n: "Annie «la Mozza»", r: "La mozza travestita", core: 1, g: "f",
      pub: "Mozzo della Gabbiana, sedici anni (dice lei), sveglissima. Per tutti era un ragazzo, «Jack», fino a stasera, quando le è caduto il cappello.",
      look: "Camicia larga, pantaloni rimboccati, cappello calato sugli occhi.",
      sec: "Sei la figlia di Crowe, e di anni ne hai diciannove, non sedici: sei nata pochi mesi dopo il suo arresto. Tua madre te l'ha detto prima di morire. Ti sei imbarcata travestita per conoscerlo.",
      obj: ["Decidere se rivelare di essere la figlia di Crowe.", "Dimostrare di essere un vero pirata.", "Vendicare tuo padre."],
      know: ["Sei sbarcata con la Gabbiana: hai la sabbia nera negli stivali anche tu, come [[bones]] e [[pete]].", "Durante il buio eri sul tetto della taverna a guardare il mare in tempesta. Da sola."],
      acts: [
        "Fai il mozzo spavaldo. Sfida [[harrington]] a una gara di nodi (a parole).",
        "Quando esce la sabbia nera, ammetti di essere sbarcata con la Gabbiana. Se ti chiedono dove eri durante il buio, puoi rifiutarti di rispondere, ma non mentire.",
        "Rivela di essere la figlia di Crowe. Poi chiedi a [[bones]], davanti a tutti, cosa intendeva quando diceva che il vecchio «parla troppo»."
      ] },
    { id: "harrington", n: "Tenente Edward Harrington", r: "L'ufficiale in incognito", core: 1, g: "m",
      pub: "Dice di essere un mercante di tabacco della Virginia. Troppo pulito, troppo educato, troppo dritto con la schiena per essere un mercante. È arrivato in taverna a piedi, dalla strada del paese.",
      look: "Giacca blu (troppo militare), parrucca, cappello, modi impeccabili.",
      sec: "Sei un tenente della Marina Reale, cadetto a Bristol. Sei qui per far arrestare tutti i pirati di Tortuga: la tua nave aspetta al largo il tuo segnale.",
      obj: ["Non farti scoprire come ufficiale della Marina.", "Raccogliere i nomi di tutti i pirati presenti.", "Trovare l'assassino: un'impiccagione in più non ti dispiace."],
      know: ["Il nodo di Bristol lo sai fare anche tu: lo insegnano ai cadetti. Ma tu sei arrivato dalla strada del paese, non dal mare.", "Durante il buio eri sul molo a fare segnali con la lanterna alla tua nave. Da solo."],
      acts: [
        "Fai il mercante di tabacco, male. Chiedi a [[molly]] quanti pirati frequentano la taverna.",
        "Quando esce il nodo di Bristol, ammetti di saperlo fare, ma fai notare che sei arrivato a piedi dalla strada. Se ti chiedono dove eri durante il buio, puoi rifiutarti di rispondere ma non mentire.",
        "Se ti smascherano, rivela chi sei: «In nome di Sua Maestà!». Poi offri il perdono reale a chi confessa il delitto."
      ] },
    { id: "isabela", n: "Doña Isabela de la Vega", r: "La nobildonna «rapita»", core: 1, g: "f",
      pub: "Figlia del governatore di Cartagena, rapita (dicono) dal capitano Rajan. Elegantissima, si lamenta del rum e della compagnia.",
      look: "Abito di seta, ventaglio, mantiglia, gioielli.",
      sec: "Non sei stata rapita: sei scappata con Rajan e il riscatto lo dividete a metà.",
      obj: ["Non far scoprire il finto rapimento.", "Farti servire come una regina.", "Ottenere un pezzo della mappa."],
      know: ["Dalle 23:00 alle 23:10 giocavi a dadi con [[rajan]] nell'angolo: avete barato tutti e due.", "Alle 23:12 [[bones]] è passato accanto al vostro tavolo: puzzava di rum dolce, al cocco, non del rum della taverna."],
      acts: [
        "Fai la nobile prigioniera indignata. Chiedi a [[molly]] se ha del vino invece di questo rum.",
        "Conferma che giocavi a dadi con [[rajan]]. Racconta chi puzzava di rum dolce, al cocco, alle 23:12.",
        "Se scoprono il finto rapimento, ridi: «Una dama sceglie i suoi pirati». Poi offri a chi trova il colpevole un posto sulla vostra nave."
      ] },
    { id: "rajan", n: "Capitan Rajan Kade", r: "Il capitano rivale", core: 1, g: "m",
      pub: "Capitano del Cormorano, rivale storico di Crowe. Elegante, ironico, sempre con un anello per dito. Dice di essere qui «per salutare un vecchio amico».",
      look: "Giacca da capitano ricamata, anelli, tricorno con la piuma.",
      sec: "Hai una copia falsa del pezzo di mappa di Crowe, fatta disegnare anni fa: volevi scambiarla con quella vera.",
      obj: ["Mettere le mani sul pezzo con la X.", "Non far scoprire la mappa falsa.", "Vincere a dadi (o a qualcos'altro) contro qualcuno."],
      know: ["Dalle 23:00 alle 23:10 giocavi a dadi con [[isabela]].", "Vent'anni fa, a Bristol, il nostromo [[bones]] beveva con gli ufficiali della Marina. Lo hai sempre trovato strano."],
      acts: [
        "Fai il rivale elegante: brinda «al vecchio Crowe, che era quasi bravo quanto me». Chiedi a [[annie]] perché un mozzo ha le mani così piccole.",
        "Conferma che giocavi a dadi con [[isabela]]. Racconta cosa ricordi di [[bones]] a Bristol, vent'anni fa.",
        "Se scoprono la mappa falsa, mostra che è falsa e quindi non avevi motivo di uccidere per quella vera. Poi sfida il colpevole a duello (a parole)."
      ] },
    { id: "celeste", n: "Madame Céleste", r: "La cartografa francese", core: 1, g: "f",
      pub: "Cartografa di Marsiglia, ha disegnato lei, vent'anni fa, la mappa del tesoro della Sirena Nera. Elegante, distratta, ha sempre inchiostro sulle dita.",
      look: "Abito da viaggio, cappellino, compasso, rotolo di carte.",
      sec: "Il tesoro non c'è più: dieci anni fa sei andata a prenderlo tu, da sola. La mappa porta a una buca vuota.",
      obj: ["Non far scoprire che il tesoro non esiste più.", "Disegnare (o descrivere) una mappa per qualcuno.", "Scoprire chi ha ucciso Crowe per un tesoro che non c'è."],
      know: ["La mappa si legge solo con tutti e quattro i pezzi: chi ha preso il pezzo con la X ha bisogno degli altri tre.", "Durante il buio eri nella tua stanza al piano di sopra a disegnare."],
      acts: [
        "Spiega con aria esperta come si legge una mappa del tesoro. Chiedi a [[fenwick]] se ha ancora il suo pezzo.",
        "Spiega che il pezzo con la X da solo non serve: il ladro cercherà gli altri tre. Guarda chi diventa interessato.",
        "Se la situazione precipita, confessa che il tesoro non c'è più. Poi chiedi a [[bones]] perché si tiene la mano sulla cintura."
      ] },
    { id: "ned", n: "Ned il Mozzo", r: "Il ragazzo della taverna", core: 1, g: "m",
      pub: "Lavapiatti e garzone del Teschio Allegro, dodici anni di esperienza a sentire storie di pirati. Vuole imbarcarsi a tutti i costi.",
      look: "Grembiule, straccio sulla spalla, cappellino.",
      sec: "Rubi gli avanzi di rum dai boccali e li rivendi ai marinai ubriachi.",
      obj: ["Farti promettere un posto su una nave.", "Non far scoprire il commercio di rum.", "Risolvere il caso per diventare un pirata vero."],
      know: ["Dalle 23:00 alle 23:10 eri nel cortile con [[molly]] a chiudere le imposte.", "Alle 23:11, appena riaccese le lanterne, hai visto [[bones]] che si asciugava le mani nella giacca, dietro il bancone, vicino alla botola."],
      acts: [
        "Chiedi a tutti di prenderti nella loro ciurma. Chiedi a [[rajan]] quanti mozzi ha sulla sua nave.",
        "Conferma che eri con [[molly]] nel cortile durante il buio.",
        "Racconta cosa hai visto alle 23:11 dietro il bancone. Poi chiedi la parte di tesoro del colpevole come ricompensa."
      ] },
    { id: "cracker", n: "Capitan Cracker", r: "Il pappagallo di Crowe", core: 0, g: "m",
      pub: "Pappagallo del capitano, centoventi anni, più pirata di tutti i presenti.",
      look: "Piume colorate, becco, starnazzi.",
      sec: "Hai nascosto un dente d'oro di Molly nel tuo nido.",
      obj: ["Parlare solo con parole singole ripetute.", "Farti dare un biscotto da tre persone.", "Indicare il traditore."],
      know: ["Eri in cantina con Crowe. Prima del tonfo hai sentito: «Proprio tu, Silas!». Puoi ripetere solo: «Silas! Silas! Traditore!»."],
      acts: ["Ripeti a caso «Rum! Rum!» quando parla [[molly]].", "Al momento giusto, ripeti quello che hai sentito in cantina.", "Svolazza sulla spalla del colpevole e strilla."] },
    { id: "jenny", n: "Jenny la Rossa", r: "La contrabbandiera", core: 0, g: "f",
      pub: "Contrabbandiera di rum e tabacco, conosce ogni insenatura dei Caraibi.",
      look: "Capelli rossi, bandana, coltello alla cintura.",
      sec: "Vendi informazioni alla Marina quando ti conviene.",
      obj: ["Vendere qualcosa a qualcuno.", "Non far sapere che parli con la Marina.", "Scoprire chi ha il pezzo con la X."],
      know: ["L'Ammiragliato di Bristol, vent'anni fa, pagava i traditori in ghinee e li chiamava con le sole iniziali."],
      acts: ["Offri tabacco di contrabbando a [[harrington]].", "Racconta come pagava i traditori l'Ammiragliato.", "Vendi il nome del colpevole al miglior offerente."] },
    { id: "tobia", n: "Fra' Tobia", r: "Il frate naufrago", core: 0, g: "m",
      pub: "Frate spagnolo naufragato a Tortuga, predica ai pirati senza grande successo.",
      look: "Saio, cordone, crocifisso, sandali.",
      sec: "Non sei un frate: sei un baro di Siviglia che si nasconde.",
      obj: ["Benedire la tavola.", "Non farti smascherare.", "Convertire (a parole) almeno un pirata."],
      know: ["Alle 23:13 [[bones]] è venuto a lavarsi le mani nel secchio dell'acquasanta che tieni all'ingresso. Ha detto: «Non chiedere, frate»."],
      acts: ["Benedici la zuppa e chiedi a [[isabela]] se va a messa.", "Racconta chi si è lavato le mani nell'acquasanta.", "Fai una predica sul tradimento guardando il colpevole."] },
    { id: "barnaby", n: "Barnaby", r: "La vedetta del porto", core: 0, g: "m",
      pub: "Vedetta del porto, cannocchiale sempre all'occhio, anche al chiuso.",
      look: "Cannocchiale, giacca impermeabile, cappello.",
      sec: "Sei miope come una talpa.",
      obj: ["Guardare tutti col cannocchiale.", "Non far scoprire che sei miope.", "Riferire chi è arrivato dal mare."],
      know: ["Stanotte sulla Spiaggia delle Tartarughe è sbarcata una sola scialuppa, la Gabbiana: tre persone. Un uomo grosso, uno con la gamba di legno e un ragazzino."],
      acts: ["Osserva [[rajan]] col cannocchiale.", "Racconta chi è sbarcato dalla Gabbiana.", "Punta il cannocchiale sul colpevole."] },
    { id: "lucas", n: "Lucas", r: "Il pescatore di perle", core: 0, g: "m",
      pub: "Pescatore di perle, nuota come un pesce e trattiene il fiato per minuti.",
      look: "Camicia aperta, collana di conchiglie, sacchetto di perle.",
      sec: "Le tue perle sono false: le compri a Cuba.",
      obj: ["Regalare una perla a qualcuno.", "Non far scoprire le perle false.", "Capire chi odiava di più il capitano."],
      know: ["Ieri il capitano Crowe ti ha chiesto: «Tu che vieni da Bristol, conosci un marinaio chiamato Silas?». Gli hai detto di sì."],
      acts: ["Regala una perla a [[annie]].", "Racconta cosa ti ha chiesto ieri il capitano.", "Accusa il colpevole «sul fondo del mare»."] }
  ],
  extra: [
    { r: "Pirata della ciurma", pub: "Marinaio della Sirena Nera ai vecchi tempi. Non ha un pezzo di mappa, ma vuole la sua parte.", sec: "Hai disertato due volte e nessuno lo sa.", obj: ["Pretendere la tua parte di tesoro.", "Capire chi è sceso in cantina."], acts: ["Chiedi a {{r1}} cosa farà con la sua parte.", "Chiedi a {{r2}} dove era durante il buio.", "Fai la tua accusa citando almeno due indizi."] },
    { r: "Cameriera della taverna", pub: "Serve rum da dieci anni al Teschio Allegro. Conosce ogni cliente.", sec: "Sei innamorata di un pirata che non ti nota.", obj: ["Servire (a parole) da bere a tutti.", "Raccogliere tre pettegolezzi."], acts: ["Chiedi a {{r1}} se vuole altro rum e annusa il suo boccale.", "Racconta a {{r2}} un pettegolezzo (inventato) e osserva.", "Dichiara chi puzzava di rum diverso stanotte."] },
    { r: "Naufrago misterioso", pub: "Ripescato in mare ieri, non ricorda (dice) nemmeno il suo nome.", sec: "Ricordi benissimo: sei un cacciatore di taglie.", obj: ["Mantenere il mistero fino al dolce.", "Scoprire chi vale una taglia."], acts: ["Chiedi a {{r1}} se ti conosce.", "Chiedi a {{r2}} chi aveva un conto in sospeso con Crowe.", "Rivela chi sei e consegna il colpevole."] }
  ]
});
