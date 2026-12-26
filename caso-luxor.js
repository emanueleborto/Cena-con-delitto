(window.CASI = window.CASI || []).push({
  id: "luxor", code: "X", genre: "Avventura archeologica", acc: "#e3b46b", fx: "dust", world: "nove", year: 1922,
  title: "Il segno del falco",
  sub: "Una tomba appena scoperta, un battello sul Nilo e un ultimo messaggio disegnato con l'inchiostro.",
  place: "Dahabiya «Iside», ormeggiata sul Nilo a Luxor",
  era: "Novembre 1922", tone: "Giallo d'esplorazione", durata: "circa 2 ore e 30", min: 10,
  premise: "Valle dei Re, 1922. La spedizione di Lord Ambrose Fairfax ha appena aperto la tomba di un faraone dimenticato, e la sera si festeggia a bordo del battello a vela della spedizione. Al villaggio si parla già di maledizione. Fairfax, invece, a cena promette di smascherare «un impostore che siede a questa tavola». Prima di morire riuscirà soltanto a disegnare un geroglifico.",
  hl: ["Un messaggio d'addio da decifrare: un falco disegnato con l'inchiostro, che può voler dire un dio, una persona o una maledizione.", "Un battello ormeggiato sul Nilo, una sola scala e un mozzo che ha visto chi è sceso.", "Archeologi, collezionisti, spie e una giallista che prende appunti su tutti."],
  dress: "Esplorazione anni Venti: caschi coloniali, completi di lino, camicie con le tasche, gonne lunghe e cappelli a tesa, foulard, binocoli, taccuini, ventagli.",
  menu: "Antipasto: hummus, falafel e pane caldo · Primo: koshari (riso, lenticchie e pasta) · Secondo: pollo con datteri e spezie · Dolce: basbousa al cocco · Caffè alla cardamomo e tè alla menta.",
  vittima: { nome: "Lord Ambrose Fairfax", desc: "Finanziatore della spedizione, ricchissimo, collezionista appassionato e ostinato. Ha messo un patrimonio nello scavo e pretende la verità su tutto." },
  art: `<circle class="glow fg" cx="190" cy="34" r="14"/><path class="m" d="M8 120 H232"/><path class="wave a" d="M8 132 q15 -6 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0"/>
    <path d="M40 120 L80 56 L120 120"/><path class="m" d="M100 120 L130 78 L160 120"/>
    <g class="float"><path d="M150 112 H226 L216 124 H158 Z"/><path d="M188 112 V62"/><path class="a" d="M190 66 L222 108 H190 Z"/></g>
    <path class="a" d="M22 44 q10 -10 22 -2 l-6 4 l10 6 l-16 -2 l-4 8 l-4 -8 l-10 -2 Z"/>`,
  steps: [
    { k: "aperitivo", course: "Aperitivo", title: "La tomba del faraone dimenticato",
      cine: [["column", "Luxor, novembre 1922."], ["ship", "Un battello a vela ormeggiato sul Nilo."]],
      read: "Benvenuti a bordo della «Iside», il battello a vela della spedizione Fairfax, ormeggiato sul Nilo davanti a Luxor. Tre giorni fa la squadra del professor Falconer ha aperto la tomba di Neferkhau, un faraone di cui nessuno ricordava il nome. Stasera si festeggia: tovaglie di lino, lanterne, musica dalla riva.\nLord Ambrose Fairfax, che ha pagato tutto, a cena ha detto: «Prima di partire per Londra smaschererò un impostore che siede a questa tavola».\nIl vento del deserto si è alzato e il battello non lascerà l'ormeggio fino all'alba. Ognuno si presenti: nome, mestiere, e cosa ci fa sul Nilo." },
    { k: "delitto", course: "Il delitto", title: "Il geroglifico",
      cine: [["candles", "22:00. Lanterne sul fiume."], ["door", "Sotto coperta, una cabina socchiusa."], ["body", "Lord Fairfax è morto."]],
      read: "Alle 22:00 dalla riva parte la processione delle barche con le lanterne. Tutti salgono sul ponte superiore a guardare. Fairfax no: «Devo finire una lettera per il Times», dice, e scende nella sua cabina.\nAlle 22:30 il maggiordomo di bordo bussa per portargli il tè. Nessuna risposta. Fairfax è a terra, colpito al petto con il pugnale di bronzo trovato nella tomba. Accanto alla mano, disegnato con il dito sporco d'inchiostro, c'è un segno: un falco.\nSul ponte qualcuno sussurra la parola «maledizione». Ma i morti non disegnano falchi: l'assassino è a bordo, e siede a questa tavola." },
    { k: "atto", course: "Antipasto", title: "Il pugnale nella teca",
      cine: [["cloche", "Hummus e pane caldo."], ["key", "Una teca aperta nel salone."]],
      read: "Il comandante del battello ha chiuso la passerella. Regola della serata: ognuno può tacere o mentire sui propri segreti, ma solo l'assassino può mentire su dove era e cosa ha visto attorno al delitto.",
      clues: [
        "Il pugnale di bronzo stava in una teca di vetro nel salone sotto coperta, dove tutti l'avevano ammirato all'aperitivo. Il coperchio è aperto, non forzato. Il medico fissa la morte tra le 22:05 e le 22:25.",
        "Il falco disegnato accanto alla mano di Fairfax è fatto con cura, con l'occhio e il becco ricurvo. Nella scrittura dei geroglifici il falco è il segno del dio Horus, ma può anche indicare un nome. Fairfax non era un esperto: sapeva disegnare soltanto pochi segni."
      ] },
    { k: "atto", course: "Primo", title: "La scala del ponte",
      cine: [["footprints", "Una sola scala tra il ponte e le cabine."], ["eyes", "Il mozzo ha visto chi è sceso."]],
      read: "Arriva il koshari. Il mozzo, che durante la processione sedeva in cima alla scala, ha finalmente trovato il coraggio di parlare...",
      clues: [
        "Tra il ponte superiore e le cabine c'è una sola scala. Il mozzo, seduto in cima, giura che, dopo Fairfax e fino alle 22:30, sono scese solo quattro persone: la fotografa con il treppiede alle 22:04, un uomo con il casco coloniale alle 22:10, un altro uomo con il casco coloniale alle 22:14 e una donna con un velo bianco alle 22:18.",
        "Nella cabina c'è un forte odore di tabacco da pipa al cardamomo, quello che si compra al suk di Luxor. Stasera a bordo fumano la pipa due uomini: il professor Falconer e il colonnello Bramley."
      ] },
    { k: "atto", course: "Secondo", title: "La lettera al Times",
      cine: [["letter", "Una lettera mai spedita."], ["radio", "Il registro del marconista."]],
      read: "Arriva il pollo con i datteri. Qualcuno ha trovato, sotto la scrivania di Fairfax, la lettera che stava scrivendo. Ecco gli ultimi indizi: dopo questi avete tutto quello che serve.",
      clues: [
        "La lettera di Fairfax al Times, mai finita: «Signori, ho le prove che il celebre Papiro di Tebe, il documento che dieci anni fa rese famoso il mio archeologo, è un falso fabbricato in una bottega del Cairo. Stasera stessa lo dirò in faccia al...». La frase si interrompe.",
        "Il registro del marconista di bordo: alle 22:15 il colonnello Bramley era nella cabina radio a dettare un telegramma per Il Cairo. È rimasto lì fino alle 22:35."
      ] },
    { k: "accuse", course: "Dolce", title: "Il giudizio del Nilo",
      cine: [["cake", "Basbousa al cocco."], ["vote", "Chi si nasconde dietro il falco?"]],
      read: "Arriva la basbousa. All'alba la polizia di Luxor salirà a bordo, e vorrà un nome. Chi vuole si alza e fa la sua accusa: chi, come e perché. Poi si vota in segreto passando il telefono: ognuno tocca il proprio nome e sceglie il colpevole." },
    { k: "soluzione", course: "Caffè", title: "La soluzione" }
  ],
  sol: {
    chi: "falconer",
    movente: "Il professor Horace Falconer deve tutta la sua fama al Papiro di Tebe, che dieci anni fa ha fatto fabbricare al Cairo e ha spacciato per una scoperta. Fairfax aveva le prove del falso e stava per scriverlo al Times e dirglielo davanti a tutti: per Falconer era la fine della carriera e della spedizione.",
    metodo: "Durante la processione delle lanterne, alle 22:10, Falconer è sceso dicendo di dover prendere il taccuino. Ha preso il pugnale dalla teca del salone, che sapeva aprire, ed è entrato nella cabina di Fairfax, fumando la pipa. Lo ha colpito ed è risalito alle 22:14. Fairfax, morendo, ha disegnato l'unico segno che sapeva legare al suo assassino: un falco, Falconer, «il Falco del Cairo».",
    prove: [
      "Dalla scala sono scesi la fotografa, due uomini con il casco coloniale e una donna velata: i caschi sono di Falconer, sceso alle 22:10, e di Bramley, sceso alle 22:14.",
      "L'odore di pipa al cardamomo porta a Falconer o a Bramley, ma Bramley è sceso alle 22:14 ed era nella cabina radio già alle 22:15: un minuto non basta per andare e tornare dalla cabina di Fairfax.",
      "La lettera parla del Papiro di Tebe, che ha reso famoso Falconer.",
      "Il falco: al Cairo chiamano Falconer «il Falco», e il falco era uno dei pochi segni che Fairfax sapeva disegnare."
    ],
    falsi: "Lady Constance, nata Hawkins (falco in inglese è hawk), è scesa alle 22:18 con il velo bianco per riprendersi le sue lettere: ha trovato il marito morente ed è fuggita. Daphne sviluppava le lastre nella camera oscura. Il colonnello Bramley contrabbanda armi, Elias voleva comprare la tomba in segreto, Teddy ha debiti di gioco, Nigel ruba, Sophie si ispira ai delitti veri: segreti, non omicidi."
  },
  chars: [
    { id: "falconer", n: "Prof. Horace Falconer", r: "L'archeologo", core: 1, g: "m", killer: 1,
      pub: "Il più celebre egittologo d'Inghilterra, scopritore del Papiro di Tebe e ora della tomba di Neferkhau. Al Cairo lo chiamano «il Falco». Fuma la pipa e porta sempre il casco coloniale.",
      look: "Casco coloniale, completo di lino, pipa, lente d'ingrandimento.",
      sec: "Il Papiro di Tebe, che dieci anni fa ti rese famoso, è un falso: l'hai fatto fabbricare in una bottega del Cairo. Fairfax l'ha scoperto.",
      obj: ["Non farti scoprire.", "Far ricadere i sospetti su [[constance]], [[bramley]] o [[elias]].", "Far dire ad almeno due persone che la tomba di Neferkhau è la scoperta del secolo."],
      know: ["[[constance]] è nata Hawkins: in inglese hawk vuol dire falco. Ottima interpretazione del disegno.", "Anche il colonnello [[bramley]] fuma la pipa e porta il casco coloniale.", "[[elias]] voleva comprare la tomba in segreto, Fairfax gli aveva detto di no."],
      acts: [
        "Fai il grande studioso commosso. Spiega che il falco è il segno di Horus, «dio della vendetta». Racconta che durante la processione sei sceso un attimo a prendere il taccuino, «due minuti».",
        "Quando esce la scala, ricorda che anche [[bramley]] porta il casco. Sull'odore di pipa: «Mezza Luxor fuma quel tabacco». Suggerisci che il falco possa voler dire Hawkins, il nome da nubile di [[constance]].",
        "Sulla lettera: «Fairfax era malato di sospetti, il Papiro è autentico». Se serve, rivela che [[elias]] voleva comprare la tomba di nascosto."
      ],
      killer_info: {
        truth: "Alle 22:10, durante la processione, sei sceso dicendo che prendevi il taccuino. Hai aperto la teca del salone, che conosci bene, hai preso il pugnale e sei entrato nella cabina di Fairfax con la pipa accesa. L'hai colpito e sei risalito alle 22:14, incrociando sulla scala il colonnello che scendeva. Non sapevi che, morendo, avrebbe disegnato il tuo soprannome.",
        tips: "Sei l'unico che può mentire sul delitto. Hai la reputazione più solida a bordo e due ottime alternative: la moglie nata Hawkins e il colonnello con il casco. Vinci se al voto finale non sei il più accusato."
      } },
    { id: "constance", n: "Lady Constance Fairfax", r: "La moglie della vittima", core: 1, g: "f",
      pub: "Moglie di Lord Fairfax da dodici anni, nata Hawkins, figlia di un armatore di Liverpool. Annoiata dagli scavi, adora le feste e il Nilo al tramonto. Porta un velo bianco contro la sabbia.",
      look: "Abito di lino bianco, velo bianco, perle, ventaglio.",
      sec: "Hai un amante al Cairo. Alle 22:18 sei scesa a riprenderti le sue lettere dallo scrittoio di tuo marito: Ambrose era a terra, morente. Sei scappata senza dire niente.",
      obj: ["Non far scoprire l'amante né la tua discesa in cabina.", "Ereditare senza scandali.", "Scoprire chi ha ucciso tuo marito."],
      know: ["Alle 22:20, nella cabina, Ambrose ha sussurrato una sola parola prima di morire: «papiro».", "Ambrose ti aveva insegnato i pochi geroglifici che sapeva: il falco lo usava per un solo uomo, «il nostro caro Falco del Cairo»."],
      acts: [
        "Fai la vedova composta, con troppo trucco. Chiedi a [[daphne]] se ha fotografato la processione.",
        "Quando esce la donna con il velo bianco, puoi rifiutarti di rispondere ma non mentire. Se ti incalzano, ammetti di essere scesa alle 22:18.",
        "Racconta la parola sussurrata da tuo marito: «papiro». Poi spiega per chi usava il segno del falco."
      ] },
    { id: "bramley", n: "Col. Reginald Bramley", r: "Il colonnello", core: 1, g: "m",
      pub: "Colonnello in congedo dell'esercito britannico, «consulente per la sicurezza» della spedizione. Baffi a manubrio, pipa, casco coloniale, storie di guerra a ogni portata.",
      look: "Casco coloniale, giacca militare, baffi, pipa.",
      sec: "Contrabbandi fucili per i ribelli del deserto, nascosti nelle casse della spedizione. Fairfax sospettava qualcosa.",
      obj: ["Non far scoprire il contrabbando.", "Raccontare almeno una battaglia (inventata).", "Dimostrare di non essere l'uomo con il casco sulla scala."],
      know: ["Dalle 22:15 alle 22:35 eri nella cabina radio a dettare un telegramma per Il Cairo: il marconista lo ha registrato.", "Alle 22:14 sei sceso dalla scala per andare alla radio e hai incrociato il professor [[falconer]] che risaliva, con la pipa accesa e il fiato corto."],
      acts: [
        "Fai il militare tutto d'un pezzo. Chiedi a [[elias]] quanto vale una tomba in dollari.",
        "Quando escono la scala e la pipa, ammetti di essere sceso, ma spiega che eri alla radio dalle 22:15. Racconta chi hai incrociato sulla scala.",
        "Se scoprono il contrabbando, rispondi che «l'Impero ha bisogno di uomini pratici». Poi chiedi a [[falconer]] perché aveva il fiato corto."
      ] },
    { id: "daphne", n: "Daphne Cole", r: "La fotografa", core: 1, g: "f",
      pub: "Fotografa della spedizione, americana di Chicago, pantaloni e lastre di vetro. Fotografa ogni geroglifico prima che lo tocchi la luce.",
      look: "Pantaloni, camicia con le maniche arrotolate, macchina fotografica a soffietto, treppiede.",
      sec: "Vendi in segreto le foto della tomba a un giornale americano, prima che le veda Fairfax.",
      obj: ["Non far scoprire le foto vendute.", "Fotografare (o fingere) ogni momento importante.", "Avere lo scatto decisivo."],
      know: ["Tra le 22:05 e le 22:28 eri nella camera oscura sotto coperta a sviluppare le lastre: hai sentito un passo pesante andare verso la cabina di Fairfax alle 22:10 e tornare indietro alle 22:13. Poi un altro passo, alle 22:14, andare dritto verso la cabina radio.", "Nella foto di gruppo dell'aperitivo, il professor [[falconer]] è l'unico che guarda la teca del pugnale invece dell'obiettivo."],
      acts: [
        "Fotografa tutti: «Fermi, non respirate!». Chiedi a [[sophie]] se metterà questa serata in un romanzo.",
        "Ammetti di essere scesa con il treppiede: eri in camera oscura. Racconta i passi in corridoio: alle 22:10 verso la cabina di Fairfax, alle 22:13 indietro, alle 22:14 verso la radio.",
        "Se scoprono le foto vendute, alza le spalle: «La storia è di chi la stampa». Poi racconta chi guardava la teca nella foto dell'aperitivo."
      ] },
    { id: "amira", n: "Dott.ssa Amira Saleh", r: "L'epigrafista del Museo del Cairo", core: 1, g: "f",
      pub: "Studiosa del Servizio delle Antichità del Cairo, legge i geroglifici come un giornale. Controlla che i reperti restino in Egitto. Pochi a bordo la prendono sul serio, e sbagliano.",
      look: "Abito elegante e sobrio, occhiali, quaderno di trascrizioni.",
      sec: "Stai preparando una denuncia contro la spedizione per l'esportazione illegale dei reperti. Hai già copiato il registro delle casse.",
      obj: ["Non far scoprire la denuncia prima del tempo.", "Correggere almeno due persone che parlano di Egitto a sproposito.", "Interpretare correttamente il falco."],
      know: ["Il falco disegnato da Fairfax non è fatto come lo scriverebbe uno scriba: è il falco stilizzato del timbro personale del professor [[falconer]], quello che mette sui suoi libri.", "Il Papiro di Tebe ha un errore di grammatica che nessuno scriba antico avrebbe fatto: lo sostieni da anni, nessuno ti ascolta."],
      acts: [
        "Correggi con eleganza chi dice sciocchezze sull'Egitto. Chiedi a [[falconer]] perché il suo papiro non è mai stato esaminato al Cairo.",
        "Quando esce il falco, spiega da esperta i suoi significati. Poi aggiungi che quel falco è disegnato come il timbro di [[falconer]].",
        "Racconta l'errore di grammatica del Papiro di Tebe. Se scoprono la denuncia, rivendicala: «Questi tesori appartengono all'Egitto»."
      ] },
    { id: "hassan", n: "Rais Hassan", r: "Il comandante del battello", core: 1, g: "m",
      pub: "Comandante della «Iside» da trent'anni, conosce ogni ansa del Nilo. Parla poco, osserva molto, e non crede alle maledizioni.",
      look: "Galabeya blu, turbante bianco, bastone di legno.",
      sec: "Di notte affitti il battello ai contrabbandieri di antichità. Hai riconosciuto uno dei tuoi clienti a bordo.",
      obj: ["Non far scoprire gli affitti notturni.", "Mantenere l'ordine sul tuo battello.", "Trovare chi ha portato la morte a bordo."],
      know: ["La teca del salone si apre con un trucco della serratura che conoscono solo tre persone: Fairfax, il professor [[falconer]] e tu.", "Durante la processione eri al timone, a poppa. Il mozzo l'avevi messo a sedere in cima alla scala."],
      acts: [
        "Accogli tutti a bordo con dignità. Chiedi al colonnello [[bramley]] cosa c'è davvero nelle casse lunghe della spedizione.",
        "Spiega chi sa aprire la teca del salone. Conferma che eri al timone.",
        "Se scoprono gli affitti notturni, ammettilo: «Il Nilo non fa domande». Poi indica il colpevole con il bastone."
      ] },
    { id: "elias", n: "Elias Crane", r: "Il collezionista americano", core: 1, g: "m",
      pub: "Miliardario di Boston, colleziona mummie, sarcofagi e cose che non si possono comprare. Ospite di Fairfax, sorride sempre.",
      look: "Completo chiaro, panama, sigaro, libretto degli assegni.",
      sec: "Avevi offerto a Fairfax un milione di dollari per portare in America l'intero corredo della tomba. Lui ha rifiutato ieri sera.",
      obj: ["Comprare qualcosa (a parole) da qualcuno a bordo.", "Non far scoprire l'offerta rifiutata.", "Capire chi erediterà i reperti."],
      know: ["Durante la processione eri sul ponte superiore con [[teddy]], il nipote di Fairfax, che voleva venderti di nascosto alcuni reperti dello zio.", "Un mercante del Cairo ti ha detto ridendo: «Il Papiro di Tebe? L'ha fatto mio cugino, nel 1912»."],
      acts: [
        "Fai l'americano generoso: offri di comprare tutto. Chiedi a [[amira]] quanto costa un permesso di esportazione.",
        "Conferma che eri sul ponte con [[teddy]]. Se ti chiedono di Fairfax, ammetti solo che «avevate idee diverse sull'arte».",
        "Racconta la battuta del mercante del Cairo sul Papiro di Tebe. Se scoprono l'offerta, ridi: «In America lo chiamano affare»."
      ] },
    { id: "sophie", n: "Madame Sophie Arnaud", r: "La giallista francese", core: 1, g: "f",
      pub: "Scrittrice di gialli di successo, in viaggio sul Nilo «per documentarsi». Prende appunti su tutti, anche durante il funerale delle persone.",
      look: "Cappello a tesa larga, foulard, taccuino, matita.",
      sec: "Il tuo ultimo romanzo l'hai copiato dal diario di un'altra donna. Fairfax lo sapeva: era il diario di sua sorella.",
      obj: ["Raccogliere materiale per il prossimo romanzo.", "Non far scoprire il plagio.", "Risolvere il caso prima di tutti, come i tuoi detective."],
      know: ["Durante la processione eri sul ponte e tenevi il conto, per abitudine: alle 22:14 l'uomo con il casco sceso alle 22:10 è risalito dalla scala, e subito dopo è sceso il colonnello [[bramley]].", "Il falco, nei romanzi, è sempre un nome. Mai un dio."],
      acts: [
        "Fai la scrittrice curiosa: chiedi a tutti il loro movente «per il romanzo». Chiedi a [[falconer]] di raccontarti la scoperta del papiro.",
        "Racconta i tuoi conteggi sulla scala: chi è risalito alle 22:14 e chi è sceso dopo.",
        "Esponi la tua teoria come nell'ultimo capitolo di un giallo. Se scoprono il plagio, ammettilo con classe francese."
      ] },
    { id: "nigel", n: "Nigel Pratt", r: "Il segretario di Fairfax", core: 1, g: "m",
      pub: "Segretario personale di Lord Fairfax da sei anni, precisissimo, sempre un passo indietro. Conosce la corrispondenza del suo padrone meglio di lui.",
      look: "Completo scuro, occhiali tondi, cartella di documenti.",
      sec: "Rubi piccoli reperti dalle casse e li rivendi al suk: un amuleto qui, uno scarabeo là.",
      obj: ["Non far scoprire i furti.", "Recuperare i documenti di Fairfax prima della polizia.", "Proteggere Lady [[constance]]."],
      know: ["Due giorni fa Fairfax ti ha dettato una lettera a un perito del British Museum: «Mi serve una perizia sul Papiro di Tebe, in assoluto segreto».", "Durante la processione eri sul ponte accanto a Lady [[constance]], fino alle 22:18, quando è scesa «a prendere uno scialle»."],
      acts: [
        "Fai il segretario impeccabile. Chiedi a [[sophie]] se è vero che i giallisti sanno sempre chi è stato.",
        "Racconta la lettera al British Museum sul Papiro di Tebe. Conferma quando è scesa Lady [[constance]].",
        "Se scoprono i furti, restituisci uno scarabeo con imbarazzo. Poi accusa il colpevole «per conto di Lord Fairfax»."
      ] },
    { id: "teddy", n: "Teddy Fairfax", r: "Il nipote scapestrato", core: 1, g: "m",
      pub: "Nipote ed erede di Lord Fairfax, ventisei anni, Oxford, jazz e cocktail. È venuto in Egitto per farsi perdonare l'ennesimo debito.",
      look: "Pantaloni alla zuava, maglione a rombi, capelli impomatati, bicchiere in mano.",
      sec: "Hai debiti di gioco per diecimila sterline. Volevi vendere di nascosto a [[elias]] alcuni reperti dello zio.",
      obj: ["Non far scoprire i debiti.", "Far ballare il charleston (anche seduti) a qualcuno.", "Scoprire chi ha ucciso lo zio prima che sospettino di te."],
      know: ["Durante la processione eri sul ponte superiore con [[elias]], a trattare la vendita.", "A cena lo zio ti ha sussurrato: «Domani il Falco cadrà dal suo trespolo». Pensavi fosse una battuta."],
      acts: [
        "Fai il giovanotto annoiato e spiritoso. Chiedi alla fotografa [[daphne]] se a Chicago si balla meglio.",
        "Conferma che eri sul ponte con [[elias]]. Se ti chiedono di cosa parlavate, puoi rifiutarti di rispondere.",
        "Racconta la frase dello zio a cena: «Domani il Falco cadrà dal suo trespolo». Poi brinda alla sua memoria."
      ] },
    { id: "karim", n: "Karim", r: "Il mozzo", core: 0, g: "m",
      pub: "Mozzo della «Iside», sveglio come un gatto, parla quattro lingue a metà.",
      look: "Tunica, turbantino, piedi scalzi (o pantofole).",
      sec: "Rubi i dolci della cambusa.",
      obj: ["Farti offrire un dolce.", "Non far scoprire i furti in cambusa.", "Aiutare il comandante."],
      know: ["L'uomo con il casco coloniale che è sceso alle 22:10 aveva la pipa accesa e un taccuino in mano. È risalito alle 22:14, nascondendo la mano destra."],
      acts: ["Chiedi a [[hassan]] se il battello è maledetto.", "Racconta i dettagli dell'uomo con il casco.", "Indica il colpevole e scappa a poppa."] },
    { id: "harriet", n: "Mrs. Harriet Bloom", r: "La turista inglese", core: 0, g: "f",
      pub: "Vedova di Bath in crociera sul Nilo, crede a tutte le maledizioni.",
      look: "Cappellino, ombrellino, guida turistica.",
      sec: "Hai comprato al suk tre «autentici» scarabei falsi.",
      obj: ["Parlare della maledizione a ogni portata.", "Non far scoprire gli scarabei falsi.", "Svenire una volta."],
      know: ["Al Cairo, al circolo inglese, tutti sanno che il professor Falconer firma le sue lettere con un piccolo falco disegnato."],
      acts: ["Chiedi a [[amira]] se la maledizione è vera.", "Racconta come firma le lettere il professore.", "Proclama che il colpevole «non è la mummia, purtroppo»."] },
    { id: "sala", n: "Ing. Ottavio Sala", r: "L'ingegnere italiano", core: 0, g: "m",
      pub: "Ingegnere torinese della diga di Assuan, di passaggio. Misura tutto.",
      look: "Gilet, metro a stecca, matita.",
      sec: "Sei in Egitto per scappare da un matrimonio combinato.",
      obj: ["Misurare (a parole) qualcosa a bordo.", "Non far scoprire la fuga.", "Ricostruire i tempi del delitto."],
      know: ["Hai cronometrato la scala per abitudine: dal ponte alla cabina di Fairfax e ritorno servono almeno quattro minuti."],
      acts: ["Chiedi a [[bramley]] di raccontarti la sua carriera.", "Spiega i tempi della scala.", "Fai la tua accusa con un calcolo."] },
    { id: "fred", n: "Fred", r: "Il marconista", core: 0, g: "m",
      pub: "Radiotelegrafista scozzese, cuffie sempre al collo.",
      look: "Cuffie, bretelle, matita dietro l'orecchio.",
      sec: "Leggi tutti i telegrammi.",
      obj: ["Parlare in codice Morse (bip) almeno una volta.", "Non far scoprire che leggi tutto.", "Consegnare un telegramma."],
      know: ["Dalle 22:15 alle 22:35 il colonnello Bramley era con te in cabina radio. Il telegramma diceva solo: «Casse pronte»."],
      acts: ["Chiedi a [[elias]] se vuole mandare un telegramma in America.", "Conferma l'alibi del colonnello [[bramley]].", "Trasmetti (a parole) il nome del colpevole."] }
  ],
  extra: [
    { r: "Viaggiatore sul Nilo", pub: "Turista salito a bordo per la festa, affascinato dalla tomba.", sec: "Hai preso un frammento di vaso dalla tomba come ricordo.", obj: ["Non farti scoprire con il frammento.", "Capire chi è sceso dalla scala."], acts: ["Chiedi a {{r1}} cosa c'era nella tomba.", "Chiedi a {{r2}} dove era durante la processione.", "Fai la tua accusa citando almeno due indizi."] },
    { r: "Assistente di scavo", pub: "Lavora alla tomba da tre settimane, con la pala e il pennello.", sec: "Hai trovato tu la porta della tomba, ma il merito se l'è preso un altro.", obj: ["Far sapere chi ha scoperto davvero la porta.", "Ricostruire chi sapeva aprire la teca."], acts: ["Chiedi a {{r1}} chi ha trovato la tomba.", "Chiedi a {{r2}} se sa aprire la teca del salone.", "Dichiara chi ha mentito di più stasera."] },
    { r: "Giornalista del Times", pub: "Inviato a Luxor per la scoperta, aspettava proprio la lettera di Fairfax.", sec: "Sei qui anche per smascherare un falso, ma non sai quale.", obj: ["Intervistare tre persone.", "Trovare il titolo del secolo."], acts: ["Intervista {{r1}} sulla scoperta.", "Chiedi a {{r2}} cosa voleva rivelare Fairfax.", "Detta il titolo con il nome del colpevole."] }
  ]
});
