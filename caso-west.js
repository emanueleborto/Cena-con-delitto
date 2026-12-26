(window.CASI = window.CASI || []).push({
  id: "west", code: "W", genre: "Western", acc: "#d8a25e", fx: "dust", world: "otto", year: 1881,
  title: "Ultimo whisky a Silver Creek",
  premise: "Silver Creek, Arizona, settembre 1881: è arrivato il primo treno. Il Colonnello Blackwood offre da bere a tutta la città e ha annunciato sul giornale che un fuorilegge vive tra loro. Alle 22:00, mentre tutti sparano in aria per festa, qualcuno spara un colpo di troppo nel suo ufficio.",
  hl: ["Western: saloon, sceriffi, pianisti e manifesti da ricercato.","Un orologio fermo, una Derringer e una Bibbia scavata.","Tutti sparano alle 22:00: chi ha sparato davvero?"],
  sub: "Arriva la ferrovia, la città spara in aria e qualcuno spara un colpo di troppo.",
  place: "Saloon Golden Spur, Silver Creek (Arizona)",
  era: "Settembre 1881", tone: "Western", durata: "circa 2 ore e 30", min: 10,
  dress: "Far West: cappelli da cowboy, gilet, foulard al collo, stivali, abiti da saloon con le piume, stelle da sceriffo di latta, baffi finti. Le pistole sono vietate al tavolo (anche quelle ad acqua).",
  menu: "Antipasto: nachos e pannocchie · Primo: chili con carne · Secondo: costine BBQ con fagioli · Dolce: torta di mele del Missouri · Caffè di cowboy e whisky.",
  vittima: { nome: "Colonnello Cornelius Blackwood", desc: "Padrone della miniera d'argento e di mezza città. Ha portato la ferrovia a Silver Creek e non lascia mai che nessuno lo dimentichi." },
  art: `<circle class="glow fg" cx="190" cy="34" r="16"/><path class="m" d="M8 140 H232"/>
    <path class="a" d="M50 140 V84 a10 10 0 0 1 20 0 V140 M50 108 h-10 a6 6 0 0 1 -6 -6 V92 M70 100 h10 a6 6 0 0 0 6 -6 V84"/>
    <path d="M110 140 V70 H182 V140"/><path class="m" d="M110 70 l36 -18 l36 18"/><path class="m" d="M126 120 v20 M166 120 v20"/>
    <g class="cloche"><path class="a" d="M128 100 h16 v20 h-16 Z M148 100 h16 v20 h-16 Z"/></g>
    <path d="M120 86 h52" class="m"/><path class="w" d="M206 130 q8 -6 16 0"/>
    <g class="float"><path d="M20 52 q16 -16 32 0 q-16 4 -32 0 Z M24 52 q12 -2 24 0"/></g>`,
  steps: [
    { k: "aperitivo", course: "Aperitivo", title: "Arriva la ferrovia",
      cine: [["saloon", "Silver Creek, 1881. Il Golden Spur è pieno."], ["toast", "Whisky per tutti: è arrivata la ferrovia!"]],
      read: "Benvenuti al Golden Spur, il saloon più rumoroso dell'Arizona! Stamattina il primo treno è arrivato a Silver Creek e stasera il Colonnello Cornelius Blackwood offre da bere a tutta la città. Alle 22:00 in punto, come da tradizione, tutti gli uomini usciranno in strada a sparare in aria per festeggiare.\nIl Colonnello ha fatto stampare sul giornale di stamattina: «Stasera grande annuncio: un fuorilegge vive tra noi».\nFuori si è alzata una tempesta di sabbia: stanotte nessuno lascia la città. Ognuno si presenti: nome, mestiere, e cosa deve al Colonnello." },
    { k: "delitto", course: "Il delitto", title: "Un colpo di troppo",
      cine: [["clock", "22:00. Spari di festa in strada."], ["door", "Al piano di sopra, una porta socchiusa."], ["body", "Il Colonnello è morto."]],
      read: "Alle 22:00 il saloon si svuota: quasi tutti in strada, pistole al cielo, spari, urla, il pianista che suona più forte che può. Il Colonnello non scende: dice che ha «una lettera importante da scrivere» nel suo ufficio, al piano di sopra.\nAlle 22:20 lo sceriffo sale a chiamarlo per l'annuncio. La porta è socchiusa. Il Colonnello è a terra accanto alla scrivania, colpito al petto da un solo colpo. Il suo orologio da taschino si è fermato nella caduta: segna le 22:00 in punto.\nLa tempesta di sabbia ha chiuso tutte le strade. Chi ha ucciso il Colonnello beve whisky a questa tavola." },
    { k: "atto", course: "Antipasto", title: "Il manifesto strappato",
      cine: [["cloche", "Nachos e pannocchie."], ["letter", "Un vecchio manifesto: WANTED."]],
      read: "Lo sceriffo ha chiuso il saloon: nessuno esce finché non si scopre il colpevole. Regola della serata: ognuno può tacere o mentire sui propri segreti, ma solo l'assassino può mentire su dove era e cosa ha visto attorno al delitto.",
      clues: [
        "Il proiettile è un calibro .41: quello di una Derringer, una pistola minuscola che si nasconde in un palmo. In città tutti gli uomini portano una Colt calibro .45. Alle 22:00 tutta Silver Creek sparava in aria: nessuno poteva distinguere un colpo in più.",
        "Sulla scrivania c'è un vecchio manifesto del Texas, del 1874: «WANTED. Jack il Muto, rapinatore di diligenze. 5.000 dollari». Il volto è stato strappato via. Accanto, a penna, la grafia del Colonnello: «È qui da sette anni. Stasera lo dico a tutti.»"
      ] },
    { k: "atto", course: "Primo", title: "La stufa e la scala",
      cine: [["footprints", "Polvere sulla scala sul retro."], ["fire", "Qualcosa brucia nella stufa."]],
      read: "Arriva il chili. Lo sceriffo è salito di nuovo nell'ufficio con una lanterna...",
      clues: [
        "Nella stufa dell'ufficio c'è il pezzo strappato del manifesto, mezzo bruciato. Si vede solo un orecchio disegnato con cura: al ricercato manca il lobo dell'orecchio sinistro, come staccato da un colpo di pistola.",
        "L'ufficio si raggiunge anche con una scala esterna, sul retro, che dà sul vicolo della cappella. Sulla sabbia dei gradini ci sono due serie di impronte che salgono e scendono: sopra, le più fresche, stivali con speroni; sotto, mezze coperte, scarpe da città senza speroni. Stasera gli speroni li portavano tutti i cowboy della festa."
      ] },
    { k: "atto", course: "Secondo", title: "La Bibbia leggera",
      cine: [["book", "Una Bibbia troppo leggera."], ["letter", "Un telegramma da Fort Worth."]],
      read: "Arrivano le costine. Il telegrafista ha attraversato la tempesta con un foglio in mano, e qualcuno ha dato un'occhiata nella cappella. Ecco gli ultimi indizi.",
      clues: [
        "Nella cappella, sotto il pulpito, c'è una Bibbia con le pagine scavate a forma di piccola pistola. È vuota, ma dentro c'è odore di polvere da sparo fresca.",
        "Risposta al telegramma che il Colonnello aveva mandato stamattina a Fort Worth: «Jack il Muto evaso nel 1874. Mai ripreso. Si dice viva sotto falso nome fingendosi uomo di chiesa. Molto abile con la Derringer.»"
      ] },
    { k: "accuse", course: "Dolce", title: "Il giudizio del saloon",
      cine: [["cake", "La torta di mele del Missouri."], ["vote", "Chi ha sparato al Colonnello?"]],
      read: "Arriva la torta di mele. La tempesta si calma: all'alba arriverà il giudice da Tucson. Chi vuole si alza e fa la sua accusa: chi, come e perché. Poi si vota in segreto passando il telefono: ognuno tocca il proprio nome e sceglie il colpevole." },
    { k: "soluzione", course: "Caffè", title: "La soluzione" }
  ],
  sol: {
    chi: "crane",
    movente: "Il reverendo Josiah Crane è Jack il Muto, il rapinatore di diligenze evaso nel 1874. Il Colonnello l'aveva riconosciuto da un vecchio manifesto e stasera voleva smascherarlo davanti a tutta la città: per Jack voleva dire la forca.",
    metodo: "Alle 21:55 il reverendo ha detto che andava in cappella a pregare. Ha preso la Derringer nascosta nella Bibbia scavata, è salito dalla scala sul retro e alle 22:00, mentre tutta la città sparava in aria, ha colpito il Colonnello. Ha strappato il suo volto dal manifesto e l'ha gettato nella stufa, che però non l'ha bruciato tutto. È sceso dal vicolo e ha rimesso la pistola nella Bibbia; poi ci ha ripensato, l'ha gettata nel pozzo dietro la cappella ed è rientrato nel saloon dalla porta sul retro alle 22:12.",
    prove: [
      "Il proiettile è di una Derringer, e la Bibbia del reverendo è scavata per nasconderne una.",
      "Le impronte sulla scala sono di scarpe da città senza speroni, e la scala dà sul vicolo della cappella.",
      "Al ricercato manca il lobo sinistro: il barbiere ha visto che manca anche al reverendo.",
      "Il telegramma: Jack il Muto vive fingendosi uomo di chiesa. Il reverendo è arrivato in città sette anni fa."
    ],
    falsi: "Dolly ha una Derringer nella giarrettiera, ma alle 22:00 cantava sul palco. Maria Vega è salita alle 22:05 per riprendersi l'atto della sua terra e ha trovato il Colonnello già morto. Eli giocava a poker con Lucky, che barava. Lo sceriffo guidava gli spari in strada. Rose è un'agente Pinkerton, Doc beve, Sam si fa pagare il silenzio, Ezra legge i telegrammi di tutti."
  },
  chars: [
    { id: "crane", n: "Reverendo Josiah Crane", r: "Il predicatore", core: 1, g: "m", killer: 1,
      pub: "Arrivato a Silver Creek sette anni fa, ha costruito con le sue mani la cappella in fondo al vicolo. Voce profonda, sermoni infuocati, non tocca mai una pistola. Porta i capelli lunghi sulle orecchie.",
      look: "Abito nero, colletto bianco, Bibbia sempre in mano, scarpe da città senza speroni.",
      sec: "Sei Jack il Muto, rapinatore di diligenze in Texas, evaso nel 1874. Ti manca il lobo dell'orecchio sinistro e sotto il pulpito della cappella, in una vecchia Bibbia scavata, tieni una Derringer. Il Colonnello ti ha riconosciuto.",
      obj: ["Non farti scoprire.", "Far ricadere i sospetti su [[dolly]], [[maria]] o [[eli]].", "Benedire la tavola e far dire «amen» a tutti almeno una volta."],
      know: ["[[dolly]] porta una Derringer nella giarrettiera: lo sa mezza città.", "[[maria]] odiava il Colonnello: le ha rubato la terra con un atto falso.", "[[eli]] ha perso al gioco il ranch di famiglia: lo sai dalle sue confessioni."],
      acts: [
        "Benedici la tavola con voce tonante e fai dire «amen» a tutti. Di' che alle 22:00 eri in cappella a pregare per la città. Ricorda che [[maria]] odiava il Colonnello.",
        "Quando esce la Derringer, ricorda (con dolore cristiano) che [[dolly]] ne porta una nella giarrettiera. Quando escono le impronte senza speroni, di' che anche i giocatori e i banchieri portano scarpe da città.",
        "Sulla Bibbia scavata: «Qualcuno vuole incastrare un uomo di Dio». Sul telegramma: «Ci sono cento predicatori nel West». Non scoprire mai l'orecchio sinistro."
      ],
      killer_info: {
        truth: "Alle 21:55 hai detto che andavi in cappella. In cappella hai preso la Derringer dalla Bibbia scavata, sei salito dalla scala sul retro e alle 22:00, mentre tutti sparavano in aria, hai colpito il Colonnello. Hai strappato il tuo volto dal manifesto e l'hai gettato nella stufa. Sei sceso nel vicolo e hai rimesso la pistola nella Bibbia; poi ci hai ripensato, l'hai gettata nel pozzo dietro la cappella e alle 22:12 sei rientrato nel saloon dalla porta sul retro. Alle 21:55 ti ha visto entrare nel vicolo una cercatrice d'oro.",
        tips: "Sei l'unico che può mentire sul delitto. Nessuno sospetta di un uomo di chiesa: usa la tua aria santa e indica i peccati degli altri. Vinci se al voto finale non sei il più accusato."
      } },
    { id: "hollis", n: "Sceriffo Wyatt Hollis", r: "Lo sceriffo", core: 1, g: "m",
      pub: "Sceriffo di Silver Creek da dieci anni. Baffi a manubrio, passo lento, poche parole. Dice che la legge è uguale per tutti.",
      look: "Stella da sceriffo, cappello, gilet, baffi.",
      sec: "Sei sul libro paga del Colonnello: 100 dollari al mese per chiudere un occhio sui suoi affari, compreso l'atto falso della terra dei Vega.",
      obj: ["Non far scoprire i soldi del Colonnello.", "Condurre le indagini: fai domande a tutti.", "Arrestare (simbolicamente) il colpevole."],
      know: ["Alle 22:00 eri in mezzo alla strada a dare il via agli spari: tutta la città ti ha visto.", "Stamattina il Colonnello ti ha detto: «Stasera ti consegno un pezzo da 5.000 dollari, sceriffo»."],
      acts: [
        "Prendi in mano la situazione: nessuno esce. Chiedi a [[dolly]] cosa porta nella giarrettiera.",
        "Racconta la frase del Colonnello: «un pezzo da 5.000 dollari». Chiedi chi è arrivato in città negli ultimi sette anni.",
        "Se scoprono i soldi del Colonnello, ammettilo con un sospiro: «Anche lo sceriffo mangia». Poi chiedi al reverendo [[crane]] di mostrare la sua Bibbia."
      ] },
    { id: "dolly", n: "Dolly Fairweather", r: "La padrona del saloon", core: 1, g: "f",
      pub: "Padrona del Golden Spur, cantante, la donna più rispettata (e temuta) di Silver Creek. Porta una Derringer nella giarrettiera e non lo nasconde.",
      look: "Abito da saloon con piume, guanti lunghi, ventaglio, giarrettiera.",
      sec: "Il saloon è tuo solo sulla carta: il Colonnello ti prestò i soldi e stasera voleva riprenderselo. Avevi più di un motivo per odiarlo.",
      obj: ["Non far sapere del debito con il Colonnello.", "Cantare (anche solo un verso) davanti a tutti.", "Dimostrare che la tua Derringer non ha sparato."],
      know: ["Alle 22:00 eri sul palco a cantare per la festa: [[lucky]] ed [[eli]] ti guardavano dal tavolo da poker.", "La tua Derringer è carica, con entrambi i colpi. Puoi mostrarla (a parole)."],
      acts: [
        "Accogli tutti da regina del saloon. Chiedi a [[hollis]] se stasera è in servizio o in vacanza.",
        "Quando esce la Derringer, mostra la tua: è carica, non ha sparato. Ricorda che alle 22:00 eri sul palco.",
        "Se scoprono il debito, rivendicalo: «Il saloon l'ho costruito io, i soldi erano suoi». Poi canta un verso dedicato al colpevole."
      ] },
    { id: "eli", n: "Eli Blackwood", r: "Il figlio del Colonnello", core: 1, g: "m",
      pub: "Unico figlio del Colonnello, ventotto anni, elegante, annoiato, sempre al tavolo da poker. Il padre lo chiamava «la mia delusione».",
      look: "Giacca di velluto, gilet di seta, carte in mano.",
      sec: "Hai perso al poker il ranch di famiglia: l'atto di proprietà ora è di [[lucky]]. Tuo padre non lo sapeva.",
      obj: ["Non far scoprire il ranch perduto.", "Riprendere a [[lucky]] l'atto del ranch (a carte, a parole o con l'astuzia).", "Scoprire chi ha ucciso tuo padre."],
      know: ["Alle 22:00 eri al tavolo da poker con [[lucky]]: non vi siete alzati nemmeno per gli spari.", "Tuo padre stamattina ti ha detto: «Il reverendo predica bene, ma ha le mani di uno che ha tenuto pistole»."],
      acts: [
        "Fai il figlio indifferente, poi sconvolto. Sfida [[lucky]] a una mano di poker (anche immaginaria).",
        "Conferma che eri al poker con [[lucky]]. Racconta la frase di tuo padre sulle mani del reverendo.",
        "Se scoprono il ranch perduto, accusa [[lucky]] di barare. Poi chiedi al reverendo [[crane]] perché porta i capelli così lunghi."
      ] },
    { id: "lucky", n: "«Lucky» Lou Dumont", r: "Il giocatore d'azzardo", core: 1, g: "m",
      pub: "Giocatore di New Orleans, arrivato in diligenza tre settimane fa. Sorriso d'oro, cappello piatto, non perde mai.",
      look: "Cappello piatto, gilet a righe, anello d'oro, mazzo di carte.",
      sec: "Bari: hai sempre un asso nella manica. Il ranch di [[eli]] l'hai vinto truccando le carte.",
      obj: ["Non farti scoprire a barare.", "Vincere almeno una scommessa durante la cena.", "Tenerti l'atto del ranch."],
      know: ["Alle 22:00 eri al tavolo da poker con [[eli]]. Da lì vedevi il palco: [[dolly]] cantava.", "Alle 22:12 hai visto il reverendo [[crane]] rientrare dalla porta sul retro, con la sabbia sulle scarpe. Ha ordinato un whisky. Un reverendo!"],
      acts: [
        "Fai il giocatore elegante: proponi scommesse su tutto. Chiedi a [[ezra]] se arrivano telegrammi da New Orleans.",
        "Conferma che [[eli]] era al tavolo con te e che [[dolly]] cantava. Racconta il reverendo rientrato alle 22:12.",
        "Se ti accusano di barare, ammettilo con classe e restituisci l'atto a [[eli]]. Poi apri le scommesse sul colpevole."
      ] },
    { id: "maria", n: "Maria Esperanza Vega", r: "L'allevatrice", core: 1, g: "f",
      pub: "Allevatrice di cavalli, figlia di un ranchero messicano. Il Colonnello si è preso la terra della sua famiglia con un atto di proprietà che lei giura falso.",
      look: "Cappello a tesa larga, poncho o scialle, stivali con speroni.",
      sec: "Alle 22:05 sei salita dalla scala sul retro per rubare dalla cassaforte l'atto della tua terra. Il Colonnello era già a terra, morto. Hai preso l'atto e sei scappata senza dire niente.",
      obj: ["Riavere la tua terra.", "Non far scoprire che eri nell'ufficio.", "Trovare il vero assassino, perché tutti sospetteranno di te."],
      know: ["Alle 22:05, salendo dalla scala sul retro, hai sentito la stufa scoppiettare: qualcuno l'aveva appena riempita di carta.", "Un attimo prima, arrivando nel vicolo, hai visto un uomo vestito di nero camminare svelto verso la cappella."],
      acts: [
        "Fai l'allevatrice fiera. Chiedi a [[hollis]] perché non ha mai indagato sull'atto falso della tua terra, e a [[eli]] se sapeva cosa faceva suo padre.",
        "Racconta che l'atto della tua terra era falso. Se ti chiedono dove eri alle 22:05, puoi rifiutarti di rispondere, ma non mentire.",
        "Se ti scoprono, ammetti di essere salita alle 22:05 e di aver trovato il Colonnello già morto. Racconta la stufa e l'uomo vestito di nero nel vicolo."
      ] },
    { id: "doc", n: "Doc Holloway", r: "Il medico (e dentista)", core: 1, g: "m",
      pub: "Unico medico di Silver Creek, cava anche i denti e fa da veterinario. Dicono che operi meglio da ubriaco.",
      look: "Bombetta, giacca lisa, borsa da medico, fiaschetta.",
      sec: "Due anni fa, ubriaco, hai amputato la gamba sbagliata a un minatore. Il Colonnello ha pagato perché nessuno lo sapesse.",
      obj: ["Non far scoprire l'incidente della gamba.", "Fare una visita (a parole) ad almeno due persone.", "Bere un whisky per ogni portata."],
      know: ["Il colpo è stato sparato da molto vicino: il Colonnello conosceva il suo assassino e lo ha fatto avvicinare senza difendersi.", "Alle 22:00 eri al bancone a bere: il barista può confermarlo."],
      acts: [
        "Visita qualcuno a caso: «Apra la bocca». Chiedi a [[sam]] se ha già preso le misure per la bara.",
        "Spiega che il colpo è stato sparato da vicino: il Colonnello si fidava del suo assassino. Chiedi chi poteva entrare nel suo ufficio senza allarmarlo.",
        "Se scoprono la storia della gamba, confessa e prometti di smettere di bere (domani). Poi accusa chi, secondo te, il Colonnello avrebbe fatto avvicinare."
      ] },
    { id: "rose", n: "Miss Rose Whitaker", r: "La maestra di scuola", core: 1, g: "f",
      pub: "Maestra arrivata da Boston due mesi fa. Gentile, precisa, occhiali tondi. Insegna a leggere ai figli dei minatori.",
      look: "Abito accollato, occhiali tondi, libro di grammatica.",
      sec: "Non sei una maestra: sei un'agente dell'agenzia Pinkerton, mandata a Silver Creek per trovare Jack il Muto.",
      obj: ["Mantenere la copertura fino al secondo.", "Trovare Jack il Muto.", "Correggere la grammatica di almeno due persone."],
      know: ["Il fascicolo Pinkerton dice: a Jack il Muto manca il lobo dell'orecchio sinistro, staccato da un colpo di pistola nel 1873. Si fa chiamare in molti modi.", "Il Colonnello è venuto a trovarti ieri: «So chi cercate. Domani sera ve lo consegno davanti a tutti»."],
      acts: [
        "Fai la maestrina: correggi chi parla male. Chiedi a [[ezra]] se arrivano spesso telegrammi da Boston.",
        "Quando esce il manifesto di Jack il Muto, fai domande precise, da investigatrice. Chiedi chi è arrivato in città sette anni fa.",
        "Rivela chi sei davvero e mostra il distintivo Pinkerton (a parole). Racconta il dettaglio del lobo dell'orecchio sinistro."
      ] },
    { id: "sam", n: "Sam Lee", r: "Il barbiere e becchino", core: 1, g: "m",
      pub: "Barbiere di giorno, becchino quando serve. Taglia capelli, cava denti quando Doc è ubriaco, prende le misure per le bare. Sa tutto delle teste di Silver Creek.",
      look: "Grembiule bianco, forbici, metro da sarto al collo.",
      sec: "Ti fai pagare il silenzio: quello che vedi sulla poltrona del barbiere lo vendi a chi paga di più.",
      obj: ["Non far scoprire il tuo commercio di segreti.", "Prendere (a parole) le misure per la bara del Colonnello.", "Vendere un segreto a qualcuno durante la cena."],
      know: ["La settimana scorsa hai tagliato i capelli al reverendo [[crane]]: gli manca il lobo dell'orecchio sinistro. Ti ha dato un dollaro d'argento per non dirlo a nessuno.", "Alle 22:00 eri in strada a sparare in aria con gli altri."],
      acts: [
        "Offri a tutti un taglio di capelli e osserva le loro teste. Chiedi a [[doc]] quante bare servono questo mese.",
        "Quando esce l'orecchio del manifesto, fai capire che sai qualcosa, ma che il silenzio costa un dollaro.",
        "Rivela che al reverendo [[crane]] manca il lobo sinistro e restituisci il dollaro d'argento davanti a tutti."
      ] },
    { id: "ezra", n: "Ezra Pike", r: "Il telegrafista", core: 1, g: "m",
      pub: "Telegrafista della stazione, occhiali spessi, dita velocissime. Ogni messaggio che arriva in città passa dalle sue mani.",
      look: "Visiera verde, bretelle, matita dietro l'orecchio.",
      sec: "Leggi tutti i telegrammi e vendi le notizie al giornale di Tucson.",
      obj: ["Non far scoprire che vendi le notizie.", "Consegnare un telegramma (inventato) a qualcuno.", "Scoprire chi aveva più da perdere dall'annuncio del Colonnello."],
      know: ["Stamattina il Colonnello ha mandato un telegramma a Fort Worth per chiedere notizie di Jack il Muto. La risposta l'hai ricevuta tu stasera.", "Alle 22:00 eri all'ufficio del telegrafo: hai sentito gli spari dalla finestra."],
      acts: [
        "Consegna un telegramma inventato a qualcuno («Sua zia del Kansas sta bene»). Chiedi a [[rose]] perché riceve telegrammi da Chicago e non da Boston.",
        "Racconta che il Colonnello ha telegrafato a Fort Worth stamattina, ma non dire per chi.",
        "Quando esce la risposta di Fort Worth, aggiungi che il reverendo [[crane]] non ha mai ricevuto un telegramma in sette anni. Proprio mai."
      ] },
    { id: "kate", n: "Calamity Kate", r: "La cercatrice d'oro", core: 0, g: "f",
      pub: "Cercatrice d'oro, beve come un minatore e spara come uno sceriffo.",
      look: "Cappello sformato, setaccio, sacchetto di pepite.",
      sec: "Le tue pepite sono ottone dipinto.",
      obj: ["Vendere una pepita a qualcuno.", "Non farti scoprire.", "Sfidare qualcuno a braccio di ferro."],
      know: ["Alle 21:55 hai visto il reverendo [[crane]] entrare nel vicolo dietro il saloon, «per pregare per i peccatori», diceva."],
      acts: ["Offri una pepita a [[lucky]].", "Racconta chi hai visto entrare nel vicolo alle 21:55.", "Accusa il colpevole «sulla mia pepita più grossa»."] },
    { id: "pemberton", n: "Mr. Pemberton", r: "Il banchiere", core: 0, g: "m",
      pub: "Direttore della banca di Silver Creek, cappello a cilindro, conta tutto, anche i sorsi.",
      look: "Cilindro, panciotto, orologio da taschino.",
      sec: "Hai falsificato tu l'atto della terra dei Vega per il Colonnello.",
      obj: ["Non far scoprire l'atto falso.", "Far aprire un conto (a parole) a qualcuno.", "Capire chi erediterà la miniera."],
      know: ["Sette anni fa il reverendo [[crane]] ha depositato in banca 5.000 dollari in monete d'oro del Texas, il giorno stesso del suo arrivo."],
      acts: ["Chiedi a [[eli]] cosa farà della miniera.", "Rivela il deposito del reverendo sette anni fa.", "Proponi una ricompensa per chi smaschera il colpevole."] },
    { id: "joe", n: "Little Joe", r: "Il pianista del saloon", core: 0, g: "m",
      pub: "Pianista del Golden Spur, suona qualsiasi cosa purché gli paghino da bere.",
      look: "Bretelle, cappello piatto, sigaro spento.",
      sec: "Non sai leggere la musica: suoni tutto a orecchio.",
      obj: ["Canticchiare una melodia a ogni portata.", "Non far scoprire che non leggi la musica.", "Dedicare una canzone al morto."],
      know: ["Alle 22:00 accompagnavi [[dolly]] sul palco: non si è mai mossa."],
      acts: ["Chiedi a [[dolly]] cosa vuole cantare dopo.", "Conferma che [[dolly]] alle 22:00 cantava.", "Suona (a voce) la marcia funebre per il colpevole."] },
    { id: "hank", n: "Hank", r: "Il fabbro", core: 0, g: "m",
      pub: "Fabbro e maniscalco, braccia come incudini.",
      look: "Grembiule di cuoio, martello.",
      sec: "Ferri i cavalli rubati senza fare domande.",
      obj: ["Stringere la mano (fortissimo) a tre persone.", "Non far scoprire i cavalli rubati.", "Capire chi ha una pistola nascosta."],
      know: ["Tre anni fa il reverendo [[crane]] ti ha chiesto di pulire una piccola Derringer «trovata sotto il pulpito». Sapeva smontarla a occhi chiusi."],
      acts: ["Chiedi allo sceriffo [[hollis]] quanti ferri servono ai suoi cavalli.", "Racconta della Derringer che hai pulito tre anni fa.", "Batti il pugno sul tavolo e accusa il colpevole."] },
    { id: "billy", n: "Billy", r: "Lo strillone", core: 0, g: "m",
      pub: "Ragazzo dei giornali, grida le notizie per tutta la città.",
      look: "Coppola, bretelle, pacco di giornali.",
      sec: "Inventi metà delle notizie che gridi.",
      obj: ["Gridare almeno tre notizie (inventate).", "Vendere un giornale a tutti.", "Avere lo scoop finale."],
      know: ["Il giornale di stamattina l'ha fatto stampare il Colonnello: «Stasera grande annuncio: un fuorilegge vive tra noi»."],
      acts: ["Grida la notizia del giornale di stamattina.", "Chiedi a [[rose]] se a Boston si leggono giornali migliori.", "Grida il titolo dell'edizione straordinaria, con il nome del colpevole."] },
    { id: "zelda", n: "Madame Zelda", r: "L'indovina ambulante", core: 0, g: "f",
      pub: "Arrivata con il carro delle meraviglie: carte, sfera di cristallo e tonico miracoloso.",
      look: "Foulard, orecchini enormi, mazzo di carte.",
      sec: "Il tonico miracoloso è whisky con lo zucchero.",
      obj: ["Leggere le carte a tre persone.", "Vendere il tonico a qualcuno.", "Indovinare il colpevole."],
      know: ["Ieri il Colonnello si è fatto leggere le carte: sono usciti l'Impiccato e il Papa. Ha riso: «Allora avevo ragione»."],
      acts: ["Leggi le carte a [[eli]].", "Racconta le carte uscite al Colonnello.", "Fai la tua predizione finale sul colpevole."] }
  ],
  extra: [
    { r: "Mandriano di passaggio", pub: "Porta mille capi di bestiame verso il Kansas. Stasera si gode il saloon.", sec: "Hai perso tre mucche per strada e non l'hai detto al padrone.", obj: ["Raccontare la tua pista più dura.", "Capire chi è salito al piano di sopra."], acts: ["Chiedi a {{r1}} se conosceva bene il Colonnello.", "Chiedi a {{r2}} dove era alle 22:00.", "Fai la tua accusa citando almeno due indizi."] },
    { r: "Ballerina del saloon", pub: "Balla il cancan al Golden Spur e conosce tutti i segreti dei clienti.", sec: "Stai per scappare con un minatore.", obj: ["Ballare (anche solo un passo) davanti a tutti.", "Raccogliere tre pettegolezzi."], acts: ["Chiedi a {{r1}} un ballo e una confidenza.", "Racconta a {{r2}} un pettegolezzo (inventato) e guarda come reagisce.", "Dichiara chi hai visto più nervoso stasera."] },
    { r: "Fotografo ambulante", pub: "Gira il West con una macchina fotografica sul treppiede.", sec: "Lavori per un giornale di New York in cerca di storie di fuorilegge.", obj: ["Fare (o fingere) un ritratto di gruppo.", "Trovare la storia del secolo."], acts: ["Chiedi a {{r1}} di posare per un ritratto.", "Chiedi a {{r2}} chi è arrivato in città da poco.", "Presenta la «foto segnaletica» del colpevole."] }
  ]
});
