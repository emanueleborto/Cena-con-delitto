(window.CASI = window.CASI || []).push({
  id: "nando", genre: "Commedia", acc: "#f3bb4f", fx: "embers", world: "oggi", year: 2026, code: "N",
  title: "L'ultima carbonara",
  premise: "Trastevere, una sera qualunque. Nando Sbrega, oste da trent'anni, riunisce a cena parenti, dipendenti e clienti affezionati per un annuncio importante. Alle 22:40 batte la forchetta sul bicchiere, e in quell'istante salta la luce. Tre minuti di buio, e Nando non c'è più.",
  hl: ["Il caso ideale per cominciare: corto, comico, con indizi chiari.","Un blackout, un mattarello e una carbonara diventata frittata.","Commedia romana: parenti serpenti, camerieri stanchi e un contratto segreto."],
  sub: "Caso di prova: corto, comico, ottimo per imparare il sistema.",
  place: "Trattoria Da Nando, Trastevere (Roma)",
  era: "Oggi", tone: "Commedia romana", durata: "circa 1 ora e 30", min: 8,
  dress: "Romano verace: grembiuli, tute, occhiali da sole anche al chiuso, catenine d'oro. La influencer arriva col ring light.",
  menu: "Antipasto: supplì e fiori di zucca · Primo: carbonara (ovviamente) · Secondo: saltimbocca · Dolce: maritozzi · Caffè e amaro.",
  vittima: { nome: "Nando Sbrega", desc: "Oste di Trastevere da trent'anni, simpatico con i clienti e tremendo con tutti gli altri." },
  steps: [
    { k: "aperitivo", cine: [["door", "Trattoria Da Nando, Trastevere."], ["toast", "Trent'anni di carbonare!"]], course: "Aperitivo", title: "Trent'anni di Da Nando",
      read: "Benvenuti alla Trattoria Da Nando! Stasera si festeggiano trent'anni di carbonare, cacio e pepe e litigate. Nando Sbrega ha chiuso il locale al pubblico e ha invitato parenti, amici, dipendenti e qualche nemico. Ha detto a tutti la stessa frase: «Stasera faccio un annuncio che cambierà tutto».\nLa porta d'ingresso è chiusa a chiave per la festa, il vino della casa scorre. Ognuno si presenti: chi è, cosa ci fa qui, e cosa pensa di Nando." },
    { k: "delitto", cine: [["clock", "22:40. L'annuncio di Nando."], ["blackout", "Tre minuti di buio."], ["body", "Nando Sbrega è morto."]], course: "Il delitto", title: "Tre minuti di buio",
      read: "Sono le 22:40. Nando batte la forchetta sul bicchiere: «Amici, è arrivato il momento dell'annuncio...». In quel preciso istante la luce salta.\nTre minuti di buio totale. «Calma, vado a prendere le candele in dispensa!», grida Nando. Qualcuno urla, una sedia cade, si sente un tonfo sordo dal fondo del locale.\nQuando la luce torna, Nando non c'è più. Lo trovano nella dispensa, steso tra i sacchi di farina, colpito alla testa. Accanto a lui c'è un mattarello di legno.\nNando Sbrega è morto. La porta d'ingresso è ancora chiusa a chiave: nessuno è uscito. Chi l'ha ucciso è seduto a questa tavola." },
    { k: "atto", cine: [["cloche", "Supplì e fiori di zucca."], ["key", "Qualcuno ha abbassato l'interruttore."]], course: "Antipasto", title: "Chi era vicino alla dispensa?",
      read: "La polizia è stata chiamata, ma stasera c'è il derby e arriverà con calma. Nel frattempo tocca a voi. Ricordate: chiunque può tacere o mentire sui propri segreti, ma solo l'assassino può mentire su dove era e cosa ha visto durante il delitto.",
      clues: [
        "Il blackout non è stato un guasto: qualcuno ha abbassato a mano l'interruttore generale. Il quadro elettrico si trova in cucina, dietro la porta della cella frigorifera.",
        "Il mattarello è della trattoria: in cucina ce ne sono sei, appesi al muro accanto ai fornelli. Ora ne manca uno."
      ] },
    { k: "atto", cine: [["letter", "Un contratto nel grembiule."], ["footprints", "Impronte nella farina."]], course: "Primo", title: "L'annuncio di Nando",
      read: "Arriva la carbonara. Qualcuno nota che non è la solita: l'uovo è stracotto, quasi una frittata. Intanto nel grembiule di Nando salta fuori un foglio piegato in quattro...",
      clues: [
        "Nel grembiule di Nando c'è un contratto firmato ieri: Nando vende la trattoria alla catena PokeLove. Articolo 7: «Il nuovo locale servirà esclusivamente poke. Il personale di cucina non sarà mantenuto». Sul margine, a penna: «Stasera lo dico a tutti. Ottavio se ne farà una ragione».",
        "Nella dispensa, nella farina rovesciata, ci sono impronte di zoccoli da cucina, numero 45, che dal corpo tornano verso la cucina."
      ] },
    { k: "atto", cine: [["magnifier", "Mancano trecento euro dalla cassa."], ["cloche", "Una carbonara rappresa."]], course: "Secondo", title: "La carbonara rappresa",
      read: "Arrivano i saltimbocca. Gli animi si scaldano. Qualcuno ha cominciato a confessare, qualcun altro ha cominciato a mentire. È il momento degli ultimi indizi.",
      clues: [
        "Nel cassetto della cassa mancano 300 euro. Il cassetto si trova in sala, vicino all'ingresso, lontano dalla dispensa.",
        "La carbonara era sul fuoco alle 22:38. Per diventare una frittata così, l'uovo deve essere rimasto sul fuoco senza nessuno che la girasse per almeno tre minuti. In trent'anni la carbonara di questa trattoria non è mai stata servita rappresa."
      ] },
    { k: "accuse", course: "Dolce", title: "Le accuse",
      read: "Con i maritozzi arriva il momento della verità. A turno, chi vuole fa la sua accusa: chi è stato, come e perché. Poi si vota in segreto passando il telefono: ognuno tocca il proprio nome e sceglie il colpevole." },
    { k: "soluzione", course: "Caffè", title: "La soluzione" }
  ],
  sol: {
    chi: "ottavio",
    movente: "Nando stava vendendo la trattoria a PokeLove: Ottavio sarebbe finito in mezzo a una strada. E soprattutto, trent'anni fa Nando gli aveva rubato la ricetta della carbonara, registrandola a suo nome. L'annuncio di stasera era l'ultima umiliazione.",
    metodo: "Alle 22:40 Ottavio ha lasciato la carbonara sul fuoco, ha abbassato l'interruttore generale in cucina, ha preso un mattarello dal muro, ha raggiunto Nando, che cercava le candele in dispensa al buio, e l'ha colpito. È tornato in cucina passando nella farina con i suoi zoccoli numero 45 e ha rialzato la luce.",
    prove: [
      "Il quadro elettrico e il mattarello sono in cucina: l'assassino conosceva la cucina.",
      "Le impronte sono di zoccoli da cucina numero 45: Rosa porta il 37, Ottavio il 45.",
      "La carbonara è rappresa: il cuoco ha lasciato i fornelli proprio durante il blackout.",
      "Il contratto con PokeLove e la ricetta rubata gli davano il movente più forte di tutti."
    ],
    falsi: "Rosa e Marcello durante il buio erano chiusi insieme in bagno. Lallo ha rubato i 300 euro dalla cassa per pagare il suo debito. Sabrina stava filmando. Kevin, Jessica e Pina avevano segreti, ma nessuno di loro è passato dalla dispensa."
  },
  chars: [
    { id: "rosa", n: "Rosa Sbrega", r: "La moglie di Nando", core: 1, g: "f",
      pub: "Sposata con Nando da 28 anni, manda avanti la sala, la cassa e la pazienza di tutti. Dice sempre che senza di lei la trattoria sarebbe chiusa da un pezzo.",
      look: "Grembiule a fiori, rossetto rosso, zoccoli da cucina.",
      sec: "Da un anno hai una storia con [[marcello]], il commercialista. Volevi chiedere il divorzio dopo la festa. Durante il blackout eri chiusa in bagno con lui: se lo dici, lo scandalo è servito.",
      obj: ["Non far scoprire la tua relazione con [[marcello]].", "Scopri quale fosse davvero l'annuncio di Nando.", "Assicurati che la trattoria resti alla famiglia."],
      know: ["Porti zoccoli da cucina numero 37: se qualcuno parla di impronte, puoi dirlo tranquillamente.", "Alle 22:30 hai litigato con Nando in cucina: gli hai detto «Prima o poi qualcuno ti ammazza». Qualcuno potrebbe averti sentita."],
      acts: [
        "Fai la padrona di casa addolorata. Chiedi a [[kevin]] chi sia davvero e perché Nando l'abbia invitato. Se qualcuno nomina la lite delle 22:30, minimizza: «Litigavamo tutti i giorni».",
        "Quando esce il contratto, indignati: Nando non ti aveva detto niente della vendita! Accusa apertamente [[kevin]] di aver raggirato tuo marito. Chiedi a [[lallo]] dove fosse durante il buio.",
        "Se ti chiedono dove eri durante il buio, puoi rifiutarti di rispondere, ma non puoi mentire. Se [[marcello]] ti sta per tradire, confessa tu per prima la relazione con un grande gesto drammatico."
      ] },
    { id: "lallo", n: "Gianluca «Lallo» Sbrega", r: "Il figlio, aspirante rapper", core: 1, g: "m",
      pub: "Figlio di Nando e Rosa, 24 anni. Di giorno lavapiatti svogliato, di notte rapper col nome d'arte «Lil' Amatriciana». È convinto che il successo sia dietro l'angolo.",
      look: "Tuta, cappellino al contrario, catena d'oro finta, occhiali da sole.",
      sec: "Devi 300 euro a Tony «il Biondo», l'allibratore del quartiere, e ti ha dato tempo fino a stasera. Durante il blackout hai preso 300 euro dal cassetto della cassa. Non hai visto chi ha ucciso tuo padre, ma eri alla cassa, all'ingresso, lontano dalla dispensa.",
      obj: ["Non far scoprire che hai rubato i soldi.", "Fai sentire a tutti almeno quattro barre del tuo rap.", "Scopri chi ha ucciso tuo padre: in fondo gli volevi bene."],
      know: ["Durante il buio, dalla cassa, hai sentito la porta a molla della cucina cigolare due volte e dei passi di gomma, tipo ciabatte o zoccoli.", "Papà ti aveva detto: «Se mi succede qualcosa, la ricetta vera sta nel cassetto di Ottavio»."],
      acts: [
        "Presentati con un freestyle improvvisato (anche brutto). Chiedi a [[sabrina]] di farti una storia per lanciarti. Racconta a tutti che papà non ti dava mai una lira.",
        "Racconta quello che hai sentito durante il buio: la porta della cucina che cigola due volte e i passi di gomma. Non dire perché eri vicino alla cassa.",
        "Quando escono i 300 euro mancanti, cerca di dare la colpa a [[jessica]]. Se ti mettono alle strette, confessa il furto in rima. Poi scrivi un rap dedicato al vero assassino."
      ] },
    { id: "ottavio", n: "Ottavio Pizzuti", r: "Il cuoco storico", core: 1, g: "m", killer: 1,
      pub: "Cuoco di Da Nando dal primo giorno. Burbero, enorme, mani da muratore e carbonara da Nobel. Non parla mai con i clienti: parla con le pentole.",
      look: "Giacca da cuoco bianca macchiata, cappello da chef, zoccoli bianchi.",
      sec: "Trent'anni fa la carbonara «di Nando» l'hai inventata tu. Nando l'ha registrata a suo nome e ci ha costruito la fama. Ieri hai scoperto che vendeva tutto a PokeLove e ti buttava fuori.",
      obj: ["Non farti scoprire.", "Fai accusare qualcun altro: [[rosa]] e [[lallo]] sono bersagli perfetti.", "Fai dire a qualcuno, ad alta voce, che la carbonara è la migliore di Roma."],
      know: ["Porti zoccoli numero 45. Se te lo chiedono puoi mentire, ma attento: [[jessica]] lo sa.", "Alle 22:30 hai sentito [[rosa]] dire a Nando «Prima o poi qualcuno ti ammazza». Usalo."],
      acts: [
        "Parla poco e fai il burbero commosso. Racconta che eri ai fornelli tutta la sera. Ricorda a tutti che [[rosa]] e Nando litigavano sempre e che stasera lei l'ha minacciato.",
        "Quando esce il contratto, fai l'offeso ma non il furioso: «Lo sapevo da mesi, mi ero già trovato un altro posto». (Non è vero.) Insinua che [[marcello]] truccasse i conti.",
        "Se qualcuno parla della carbonara rappresa, inventa una scusa: «È andato via il gas». Se la situazione si mette male, punta tutto su [[lallo]]: era al buio vicino alla cassa e ha rubato dei soldi."
      ],
      killer_info: {
        truth: "Alle 22:40 hai lasciato la carbonara sul fuoco, hai abbassato l'interruttore generale in cucina, hai preso il mattarello dal muro e hai colpito Nando, che era andato a prendere le candele in dispensa. Tornando, hai camminato nella farina. Poi hai rialzato la luce e sei tornato ai fornelli, ma la carbonara era ormai rappresa.",
        tips: "Sei l'unico che può mentire sul delitto. Non negare tutto: ammetti le cose innocue e sposta l'attenzione su chi ha segreti (Rosa, Lallo, Marcello). Vinci se al voto finale non sei il più accusato."
      } },
    { id: "sabrina", n: "Sabrina Lupo", r: "La food influencer", core: 1, g: "f",
      pub: "In arte @sabrinamagnatutto, 480 mila follower. Recensisce trattorie con voti da 1 a 10 carbonare. Stasera è ospite d'onore: ha promesso a Nando una «recensione speciale».",
      look: "Ring light, telefono sempre in mano, outfit coordinato.",
      sec: "Da due anni mangi gratis da Nando in cambio di recensioni positive. Il mese scorso hai minacciato di pubblicare una recensione distruttiva se non ti avesse pagato 2.000 euro. Nando ti aveva detto di no.",
      obj: ["Non far scoprire il ricatto.", "Fai almeno tre storie con persone diverse durante la cena.", "Risolvi il caso e trasformalo in un contenuto virale."],
      know: ["Durante il buio filmavi con la torcia del telefono. Nel video, per un attimo, si vedono due zoccoli bianchi grandi passare verso la dispensa. Non si vede la faccia."],
      acts: [
        "Fai il tuo show: intervista [[ottavio]] sulla carbonara e [[pina]] sui segreti della famiglia. Chiedi a tutti di sorridere per la storia.",
        "Racconta che durante il buio stavi filmando, ma che devi ancora «rivedere il video». Chiedi a [[kevin]] se PokeLove paga gli influencer.",
        "Rivela cosa si vede nel tuo video: due zoccoli bianchi grandi che vanno verso la dispensa. Se ti chiedono del ricatto puoi negare, ma se [[marcello]] tira fuori il messaggio dei 2.000 euro, confessa e piangi in diretta."
      ] },
    { id: "marcello", n: "Dott. Marcello Ferri", r: "Il commercialista", core: 1, g: "m",
      pub: "Commercialista della trattoria da quindici anni. Elegante, profumato, sempre al telefono. Dice che i conti di Da Nando sono «un'opera d'arte».",
      look: "Completo, cravatta, valigetta, profumo forte.",
      sec: "Hai una relazione con [[rosa]]. E in più hai sottratto circa 40.000 euro dai conti della trattoria in cinque anni. Se la trattoria viene venduta, i nuovi proprietari controlleranno i conti e ti scopriranno.",
      obj: ["Nascondere l'ammanco.", "Proteggere [[rosa]] (o almeno te stesso).", "Fai in modo che la vendita a PokeLove salti."],
      know: ["Sai che [[sabrina]] riceveva cene gratis e ha chiesto 2.000 euro a Nando: hai visto il messaggio sul suo telefono.", "Durante il buio eri in bagno con [[rosa]]. Nessuno dei due si è mosso da lì."],
      acts: [
        "Fai l'uomo distinto. Chiedi a [[kevin]] dettagli tecnici sul contratto con PokeLove: quando controlleranno i conti?",
        "Quando esce il contratto, fai notare che senza Nando la vendita potrebbe saltare: a chi conveniva? Racconta del ricatto di [[sabrina]].",
        "Se ti chiedono dove eri durante il buio, puoi rifiutarti di rispondere, ma non puoi mentire. Se [[rosa]] confessa la relazione, conferma con dignità. L'ammanco, invece, negalo fino alla fine."
      ] },
    { id: "jessica", n: "Jessica Proietti", r: "La cameriera", core: 1, g: "f",
      pub: "Cameriera da sei mesi. Velocissima, sorridente, porta sei piatti per braccio. Viene da Ostia e dice di essere a Roma «per cercare qualcuno».",
      look: "Camicia bianca, gilet nero, blocchetto per le ordinazioni, sneakers.",
      sec: "Sei la figlia segreta di Nando: nata da un'estate a Ostia nel 2001. Sei venuta a lavorare qui per conoscerlo. Una settimana fa gliel'hai detto. Lui ti ha abbracciata e ti ha detto: «Ne parliamo alla festa».",
      obj: ["Scoprire se l'annuncio di Nando riguardava te.", "Decidere se rivelare chi sei a [[rosa]] e [[lallo]].", "Trovare chi ti ha tolto tuo padre proprio adesso."],
      know: ["Alle 22:30 hai sentito [[rosa]] e Nando litigare in cucina.", "La settimana scorsa [[ottavio]] ti ha chiesto di comprargli degli zoccoli nuovi: numero 45.", "Durante il buio eri in sala con un vassoio in mano: hai sentito qualcuno passarti accanto con dei passi di gomma, verso la cucina."],
      acts: [
        "Servi tutti con il sorriso. Chiedi a [[lallo]], come se niente fosse, com'era Nando come padre. Racconta della lite tra [[rosa]] e Nando alle 22:30.",
        "Quando escono le impronte, ricorda (se nessuno l'ha già detto) che [[ottavio]] porta il 45: gli hai comprato tu gli zoccoli.",
        "Se [[lallo]] ti accusa del furto, rivela chi sei davvero: la figlia segreta di Nando. Poi chiedi a [[ottavio]], davanti a tutti, dove fosse durante il buio."
      ] },
    { id: "kevin", n: "Kevin Malvezzi", r: "Il manager di PokeLove", core: 1, g: "m",
      pub: "Area manager di PokeLove, catena di poke bowl con 40 locali. Parla per acronimi, beve kombucha, chiama tutti «team». Stasera è l'ospite più odiato.",
      look: "Felpa col cappuccio griffata, smartwatch, bottiglietta di kombucha.",
      sec: "PokeLove è quasi fallita: se la vendita salta, ti licenziano. E in segreto adori la carbonara: la tua vera missione era ottenere la ricetta.",
      obj: ["Salvare il contratto: ora devi convincere [[rosa]] e [[lallo]] a firmare.", "Ottenere la ricetta della carbonara.", "Non far scoprire che PokeLove è in crisi."],
      know: ["Il contratto prevedeva di mandare via tutto il personale di cucina. [[ottavio]] lo sapeva? Nando ti aveva detto di sì, «ma l'ha presa male»."],
      acts: [
        "Fai il tuo pitch: «Il poke è il futuro, la carbonara è il passato». Prova a convincere [[pina]] che vendere conviene a tutti.",
        "Quando esce il contratto, difendilo: «Era tutto regolare». Fai notare che a te Nando serviva vivo: senza di lui l'affare salta.",
        "Offri a [[rosa]] e [[lallo]] il doppio per firmare stasera. Chiedi a [[ottavio]], in disparte, quanto vuole per la ricetta."
      ] },
    { id: "pina", n: "Zia Pina Sbrega", r: "La sorella di Nando", core: 1, g: "f",
      pub: "Sorella maggiore di Nando, proprietaria di metà dei muri della trattoria. Ha un'opinione su tutto e una ricetta per ogni opinione. Non approva nessuno, soprattutto la cognata.",
      look: "Scialle, collana di perle, borsetta stretta al petto.",
      sec: "Hai un debito con le slot machine: i tuoi muri sono ipotecati. La vendita ti avrebbe salvata, ma Nando ti aveva offerto solo le briciole.",
      obj: ["Far ricadere la colpa sulla cognata [[rosa]].", "Non far scoprire il tuo vizio del gioco.", "Rivelare la verità sulla carbonara solo quando serve."],
      know: ["Nel 1996 eri qui: la ricetta della carbonara l'ha inventata [[ottavio]], non Nando. Tuo fratello l'ha registrata a suo nome e Ottavio non l'ha mai perdonato.", "Hai visto [[rosa]] e [[marcello]] entrare in bagno insieme subito prima del buio."],
      acts: [
        "Lancia frecciatine a [[rosa]] e fai la vittima. Chiedi a [[sabrina]] quanti soldi faccia con le recensioni.",
        "Racconta, con l'aria di chi la sa lunga, che hai visto [[rosa]] e [[marcello]] andare in bagno insieme prima del buio.",
        "Rivela la verità sulla carbonara: l'ha inventata [[ottavio]] e Nando gliel'ha rubata. Poi chiedi a tutti: «E chi ha avuto più motivi di lui?»."
      ] },
    { id: "ernesto", n: "Padre Ernesto", r: "Il parroco del quartiere", core: 0, g: "m",
      pub: "Parroco di Santa Maria in Trastevere, cliente fisso del giovedì. Benedice ogni piatto e chiede sempre il bis.",
      look: "Tonaca o camicia nera con colletto bianco.",
      sec: "Giochi ai cavalli di nascosto, con lo stesso allibratore del quartiere. Ieri Nando si è confessato da te: «Ho rubato una cosa a un amico trent'anni fa e voglio rimediare».",
      obj: ["Far capire a tutti cosa ti ha confessato Nando senza dirlo apertamente.", "Non far scoprire le scommesse.", "Ottenere almeno un bis."],
      know: ["Il segreto della confessione è sacro: non puoi dire le parole di Nando, ma puoi farle capire a gesti, mimi e allusioni."],
      acts: [
        "Benedici la tavola. Chiedi a [[rosa]] se la famiglia era in pace.",
        "Mima o fai intuire la confessione di Nando: «rubato», «amico», «trent'anni». Chiedi a [[ottavio]] cosa ne pensa.",
        "Fai una predica sul perdono e invita il colpevole a costituirsi. Poi chiedi a [[pina]] di dirti tutta la verità sulla carbonara."
      ] },
    { id: "tiziana", n: "Tiziana Boccia", r: "La vicina del piano di sopra", core: 0, g: "f",
      pub: "Abita sopra la trattoria da vent'anni e si lamenta di tutto: rumore, odori, motorini. Stasera è stata invitata per fare pace.",
      look: "Vestaglia elegante, bigodini, ventaglio.",
      sec: "Sei tu «Romana_Delusa», l'utente che da anni lascia recensioni a una stella a Da Nando.",
      obj: ["Non far scoprire chi è Romana_Delusa.", "Lamentarti di qualcosa a ogni portata.", "Scoprire il colpevole per poter dire «io l'avevo detto»."],
      know: ["Dalla tua finestra, ieri, hai sentito Nando urlare a [[ottavio]] nel cortile: «La ricetta è mia e basta!»."],
      acts: [
        "Lamentati del rumore e dell'aria condizionata. Chiedi a [[sabrina]] cosa pensa delle recensioni anonime.",
        "Racconta la lite che hai sentito ieri nel cortile tra Nando e [[ottavio]].",
        "Se [[sabrina]] scopre che sei Romana_Delusa, rivendicalo con orgoglio. Proponi un voto per alzata di mano su chi è il più sospetto."
      ] },
    { id: "brando", n: "Brando Cerulli", r: "Il rider del delivery", core: 0, g: "m",
      pub: "Fattorino in bici elettrica, passava a ritirare un ordine. È rimasto chiuso dentro con la festa e ne è felicissimo.",
      look: "Zaino cubico del delivery, casco, giacca impermeabile.",
      sec: "Ti mangi sempre qualche patatina dagli ordini che consegni. Stasera hai mangiato metà della torta dell'anniversario destinata alla festa.",
      obj: ["Non far scoprire chi ha mangiato la torta.", "Farti dare una mancia da almeno due persone.", "Capire se ti pagheranno la consegna."],
      know: ["Durante il buio eri in sala, con la bocca piena. Hai sentito un cigolio, quello della porta a molla della cucina."],
      acts: [
        "Chiedi a tutti chi ha ordinato la torta. Chiedi a [[kevin]] se PokeLove assume rider.",
        "Racconta che durante il buio hai sentito la porta della cucina cigolare. Chiedi a [[jessica]] se anche lei l'ha sentita.",
        "Se qualcuno nota che manca la torta, accusa [[lallo]]. Poi chiedi una mancia all'assassino, chiunque sia."
      ] },
    { id: "ludovica", n: "Signora Ludovica Altieri", r: "La cliente storica", core: 0, g: "f",
      pub: "Viene a cena da Nando ogni sera dal 1996, sempre allo stesso tavolo. Nobile decaduta, pretende la tovaglia di lino.",
      look: "Cappellino, guanti, filo di perle, occhialini.",
      sec: "Da vent'anni non paghi il conto: Nando ti doveva un favore, per un vecchio prestito. Se il locale cambia proprietario, finisce la pacchia.",
      obj: ["Far saltare la vendita a PokeLove.", "Non far scoprire che mangi gratis.", "Ottenere la ricetta per la tua cuoca."],
      know: ["Nel 1996 [[ottavio]] ti servì la prima carbonara della storia della trattoria e ti disse: «L'ho inventata io, Nando non sa nemmeno rompere un uovo»."],
      acts: [
        "Lamentati che il poke è «roba da barbari». Chiedi a [[kevin]] se nei suoi locali ci sono tovaglie di lino.",
        "Racconta il ricordo della prima carbonara del 1996 servita da [[ottavio]].",
        "Proponi a [[rosa]] di continuare a gestire la trattoria con te come socia. Poi accusa chi ritieni colpevole con grande eleganza."
      ] },
    { id: "gualtiero", n: "Gualtiero Mosca", r: "L'ispettore dell'ASL", core: 0, g: "m",
      pub: "Ispettore sanitario. È passato «per un controllo di routine» proprio la sera della festa. Annota tutto su un taccuino.",
      look: "Camice o gilet, taccuino, penna dietro l'orecchio.",
      sec: "Da anni chiudi un occhio sulle irregolarità della trattoria in cambio di cene gratis. La cella frigorifera è piena di guanciale scaduto.",
      obj: ["Non far scoprire l'accordo con Nando.", "Fare almeno tre contravvenzioni scherzose a tre persone diverse.", "Ispezionare la «scena del crimine» con aria professionale."],
      know: ["Hai controllato il quadro elettrico in cucina all'inizio della serata: era a posto, con l'interruttore generale ben alzato. Per abbassarlo bisogna entrare in cucina."],
      acts: [
        "Fai una contravvenzione a qualcuno per «cappello in sala». Chiedi a [[ottavio]] da quanto non pulisce la cappa.",
        "Spiega che il quadro elettrico era perfettamente funzionante: il blackout l'ha fatto qualcuno in cucina.",
        "Fai una contravvenzione all'assassino (secondo te) per «omicidio senza autorizzazione». Se [[pina]] parla di soldi, chiedile da dove li prende."
      ] },
    { id: "mirella", n: "Mirella Fiorucci", r: "Il primo amore di Nando", core: 0, g: "f",
      pub: "Fidanzata di Nando negli anni Ottanta, prima che arrivasse Rosa. È venuta «solo per gli auguri».",
      look: "Look anni Ottanta: spalline, cotonatura, orecchini enormi.",
      sec: "Speravi di riconquistare Nando stasera. Hai ancora le sue lettere d'amore nella borsa.",
      obj: ["Far ingelosire [[rosa]] almeno una volta.", "Non far scoprire che volevi riprenderti Nando.", "Trovare chi te l'ha portato via per sempre."],
      know: ["Nel 1996 Nando ti disse: «La carbonara la fa Ottavio, ma sul menù ci va il mio nome»."],
      acts: [
        "Racconta un aneddoto romantico su Nando giovane davanti a [[rosa]].",
        "Rivela cosa ti disse Nando nel 1996 sulla carbonara e su [[ottavio]].",
        "Leggi ad alta voce un pezzo di una lettera d'amore di Nando (inventala). Poi chiedi a [[jessica]] perché assomiglia così tanto a Nando da giovane."
      ] },
    { id: "tony", n: "Tony «il Biondo»", r: "L'allibratore del quartiere", core: 0, g: "m",
      pub: "Bar, scommesse e «favori» a Trastevere. Conosce tutti e tutti gli devono qualcosa. Stasera è venuto per il vino.",
      look: "Camicia aperta, occhiali scuri, capelli ossigenati, stuzzicadenti.",
      sec: "[[lallo]] ti deve 300 euro e ti ha promesso che stasera ti avrebbe pagato. Anche il parroco del quartiere scommette con te, ma di nascosto.",
      obj: ["Riavere i tuoi 300 euro.", "Non far capire a tutti che lavoro fai davvero.", "Scoprire chi ha ucciso Nando: era un buon cliente."],
      know: ["[[lallo]] ti ha mandato un messaggio alle 22:42, durante il buio: «Ce li ho, te li porto dopo»."],
      acts: [
        "Fai il simpatico. Chiedi a [[lallo]], a bassa voce ma non troppo, se si è ricordato «quella cosa».",
        "Quando si parla della cassa, racconta del messaggio di [[lallo]] delle 22:42.",
        "Apri un «banco scommesse» sul colpevole: chi punta su chi? Poi chiedi a [[kevin]] se PokeLove ha bisogno di «protezione»."
      ] },
    { id: "greta", n: "Greta Lindqvist", r: "La studentessa Erasmus", core: 0, g: "f",
      pub: "Svedese, studia Antropologia a Roma e scrive una tesi su «La carbonara come costruzione identitaria». Prende appunti su tutto.",
      look: "Taccuino, maglione di lana, entusiasmo.",
      sec: "A casa metti la panna nella carbonara. Se qualcuno lo scopre, sei finita.",
      obj: ["Ottenere un'intervista da [[ottavio]].", "Non far scoprire la storia della panna.", "Capire chi è il vero autore della ricetta."],
      know: ["Ieri hai intervistato [[ottavio]]. Ti ha detto: «Questa ricetta è mia, e un giorno lo sapranno tutti»."],
      acts: [
        "Fai domande antropologiche a tutti: «Cosa rappresenta per te il guanciale?». Chiedi a [[pina]] di raccontarti la storia della trattoria.",
        "Leggi dal tuo taccuino la frase che [[ottavio]] ti ha detto ieri.",
        "Esponi la tua teoria sul delitto come se fosse la discussione della tesi. Se qualcuno parla di panna, svieni."
      ] }
  ],
  extra: [
    { r: "Cliente abituale", pub: "Viene da Nando da anni e non si perde una festa. Conosce tutti, almeno di vista.", sec: "Ti sei infilato alla festa senza invito.", obj: ["Non farti scoprire senza invito.", "Raccogliere tre pettegolezzi su tre persone diverse."], acts: ["Chiedi a {{r1}} da quanto conosceva Nando.", "Chiedi a {{r2}} dove fosse durante il buio e riferisci la risposta a {{r3}}.", "Fai la tua accusa motivandola con almeno due indizi."] },
    { r: "Cameriere di rinforzo", pub: "Assunto solo per stasera per aiutare in sala. Non conosce nessuno e tutti gli danno ordini.", sec: "Hai rotto tre bicchieri e li hai nascosti sotto il bancone.", obj: ["Servire almeno un giro di qualcosa a tutti.", "Scoprire chi entrava e usciva dalla cucina."], acts: ["Chiedi a {{r1}} se ha bisogno di qualcosa e intanto osserva.", "Chiedi a {{r2}} se è entrato in cucina stasera.", "Racconta a tutti chi secondo te mentiva di più."] },
    { r: "Turista spaesato", pub: "Cercava il Colosseo ed è finito qui. Parla un italiano molto creativo.", sec: "Sei in realtà un critico gastronomico in incognito.", obj: ["Assaggiare tutto e dare un voto a ogni portata.", "Scoprire il colpevole prima degli italiani."], acts: ["Chiedi a {{r1}} di spiegarti cos'è la carbonara.", "Chiedi a {{r2}} chi in questa famiglia è il più arrabbiato.", "Rivela chi sei davvero e dai il tuo verdetto sul delitto."] },
    { r: "Musicista di strada", pub: "Suona la fisarmonica davanti alla trattoria da dieci anni. Stasera è stato invitato dentro per la prima volta.", sec: "Nando ti pagava per non suonare sotto le finestre della signora di sopra.", obj: ["Dedicare una canzone (anche inventata) al morto.", "Capire chi odiava Nando più di te."], acts: ["Chiedi a {{r1}} quale fosse la canzone preferita di Nando.", "Chiedi a {{r2}} cosa ha sentito durante il buio.", "Annuncia la tua accusa con un accompagnamento musicale."] }
  ]
});
