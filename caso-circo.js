(window.CASI = window.CASI || []).push({
  id: "circo", code: "K", genre: "Circo dei prodigi", acc: "#ff7b6b", fx: "confetti", world: "nove", year: 1928, arcano: 1,
  title: "Il circo delle meraviglie",
  sub: "Un tendone nella nebbia, artisti con doni veri e una voce che parla dopo la morte.",
  place: "Gran Circo Meraviglia, alle porte di Ferrara",
  era: "Ottobre 1928", tone: "Mistero circense con poteri", durata: "circa 2 ore e 30", min: 10,
  premise: "Il Gran Circo Meraviglia gira la pianura padana da trent'anni, e nasconde un segreto: alcuni dei suoi artisti hanno doni veri. La mentalista legge davvero i pensieri, la cartomante vede davvero il futuro, il domatore parla davvero con i leoni. Stasera, dopo l'ultimo spettacolo della stagione, il direttore ha annunciato una «notizia che cambierà la vita di tutti». Alle dieci tutti sentono la sua voce. Ma il veterinario del circo giura che a quell'ora era già morto.",
  hl: ["Un caso Arcano: gli artisti del circo hanno doni veri, e ognuno può usarli durante la cena.", "Un'impossibilità al centro del delitto: una voce sentita da tutti un quarto d'ora dopo la morte.", "Un testimone a quattro zampe: il leone ha visto tutto, ma solo il domatore sa farlo parlare."],
  powers: "Ogni artista ha un dono, descritto nella busta: si usa dalla scheda Serata passando il telefono, al massimo una volta per portata. I doni servono a leggere i pensieri, a vedere il futuro, a far tacere o a proteggere. Alcuni si usano una sola volta: scegliete bene il momento.",
  dress: "Circo anni Venti: costumi di paillettes, calzamaglie, mantelli da illusionista, cilindri, trucco da clown, baffi a manubrio, piume. Gli americani in completo da città.",
  menu: "Antipasto: salumi e coppia ferrarese · Primo: cappellacci di zucca · Secondo: salama da sugo con purè · Dolce: zuccherini, croccante e zucchero filato · Caffè e grappa.",
  vittima: { nome: "Cav. Amilcare Zampieri", desc: "Direttore e padrone del Gran Circo Meraviglia, imbonitore dalla voce tonante. Ha raccolto i suoi artisti dalle fiere di mezza Europa e li tratta come figli, o come merce." },
  art: `<path class="m" d="M8 140 H232"/><path d="M40 140 V84 L120 36 L200 84 V140"/><path class="a" d="M40 84 Q80 96 120 84 Q160 96 200 84"/><path class="m" d="M80 84 L120 36 L160 84 M120 36 V140"/>
    <g class="float"><path class="w" d="M120 36 V18 l16 6 l-16 6"/></g><path class="a" d="M104 140 V112 a16 16 0 0 1 32 0 V140"/>
    <circle class="tw fa" cx="60" cy="40" r="3"/><circle class="tw fw" style="animation-delay:-.7s" cx="186" cy="34" r="3"/><circle class="tw fg" style="animation-delay:-1.3s" cx="210" cy="60" r="2.5"/>`,
  steps: [
    { k: "aperitivo", course: "Aperitivo", title: "L'ultimo spettacolo della stagione",
      cine: [["spotlight", "Ferrara, ottobre 1928. Il tendone si accende."], ["toast", "Festa sotto il tendone, a luci basse."]],
      read: "Benvenuti al Gran Circo Meraviglia! È l'ultima sera della stagione e, finito lo spettacolo, gli artisti cenano sotto il tendone vuoto, tra la segatura e le luci a petrolio. Fuori la nebbia della pianura copre tutto.\nIl pubblico non lo sa, ma alcuni artisti di questo circo hanno doni veri: leggono i pensieri, vedono il futuro, parlano con gli animali. Ognuno di voi ha un dono: lo trovate nella busta, e si usa dalla scheda Serata, passando il telefono.\nIl direttore, il cavalier Zampieri, ha annunciato: «Stasera, al gran finale, vi do una notizia che cambierà la vita di tutti». Ognuno si presenti: nome d'arte, numero, e cosa pensa del direttore." },
    { k: "delitto", course: "Il delitto", title: "Una voce dal carrozzone",
      cine: [["clock", "21:30. Il direttore si chiude nel carrozzone."], ["radio", "Alle 22:00 la sua voce, dal megafono."], ["body", "Il cavalier Zampieri è morto."]],
      read: "Alle 21:30 il direttore si chiude nel suo carrozzone, «a sistemare le ultime carte». Gli artisti finiscono i numeri per la festa.\nAlle 22:00 in punto, dal carrozzone, il suo vocione rimbomba nel megafono: «Signore e signori, fra dieci minuti il gran finale!». Tutti lo sentono, e tutti si preparano.\nAlle 22:15 il direttore non arriva. Lo trovano nel carrozzone, a terra, colpito alla testa con il suo bastone dal pomo d'argento.\nLa nebbia è così fitta che nessuno può lasciare il circo fino all'alba. Chi ha ucciso il direttore è sotto questo tendone." },
    { k: "atto", course: "Antipasto", title: "La voce di un morto",
      cine: [["cloche", "Salumi e coppia ferrarese."], ["question", "Una voce dopo la morte."]],
      read: "Il fratello del direttore ha fatto chiudere i cancelli. Regola della serata: ognuno può tacere o mentire sui propri segreti, ma solo l'assassino può mentire su dove era e cosa ha visto attorno al delitto. I doni si possono usare da questa portata.",
      clues: [
        "Il veterinario del circo, l'unico che sappia di medicina, giura: quando l'hanno trovato, alle 22:15, il direttore era morto da almeno mezz'ora. È stato ucciso prima delle 21:45.",
        "Eppure alle 22:00 tutto il circo ha sentito la sua voce nel megafono, chiarissima. O il veterinario sbaglia, o qualcuno ha parlato con la voce di un morto. In questo circo qualcuno sa imitare qualsiasi voce."
      ] },
    { k: "atto", course: "Primo", title: "Il contratto americano",
      cine: [["footprints", "Impronte nel fango dietro il carrozzone."], ["letter", "Un contratto da firmare domani."]],
      read: "Arrivano i cappellacci. Qualcuno è uscito nella nebbia con una lanterna a guardare dietro il carrozzone, e qualcun altro ha letto le carte sulla scrivania del direttore...",
      clues: [
        "Dietro il carrozzone, nel fango (ha cominciato a piovere alle 21:50), ci sono impronte fresche di stivaletti da donna con il tacco, che arrivano e se ne vanno verso le 22:00. Accanto, buttato nel fango, c'è il megafono del direttore.",
        "Sulla scrivania c'è un contratto da firmare domani: il circo, con tutti gli artisti «dotati di doni», viene venduto al dottor Thaddeus Crane di Boston, per il suo Museo dei Prodigi: gli artisti vivranno in vetrine, studiati e mostrati al pubblico. A margine, a matita: «Prima di tutti Madame Echo: Crane la paga il doppio. Glielo dico stasera alle 21:30»."
      ] },
    { k: "atto", course: "Secondo", title: "Il testimone a quattro zampe",
      cine: [["magnifier", "Rossetto sul bocchino del megafono."], ["eyes", "Il leone ha visto tutto."]],
      read: "Arriva la salama da sugo. Il domatore è tornato dalle gabbie con una faccia strana, e qualcuno ha pulito il megafono dal fango. Ecco gli ultimi indizi: dopo questi avete tutto quello che serve.",
      clues: [
        "Sul bocchino del megafono c'è un'impronta di rossetto color ciliegia. Stasera le donne del circo portano rossetti diversi: color ciliegia Madame Echo, nero Zarina, corallo Miss Prudence; Nina ed Ercolina non si truccano.",
        "Sultano, il leone, la cui gabbia è accanto al carrozzone, alle 21:40 ha ruggito e ha rifiutato la cena. Il domatore, che parla con gli animali, riferisce le sue parole: «È entrata la signora che parla con la bambola. È uscita da sola. Lui non parlava più»."
      ] },
    { k: "accuse", course: "Dolce", title: "Il gran finale",
      cine: [["cake", "Zuccherini e zucchero filato."], ["vote", "Chi ha parlato con la voce di un morto?"]],
      read: "Arrivano i dolci. È il momento del gran finale: chi vuole sale sulla pista e fa la sua accusa, chi, come e perché. Ricordate i doni che riguardano il voto. Poi si vota in segreto passando il telefono: ognuno tocca il proprio nome e sceglie il colpevole." },
    { k: "soluzione", course: "Caffè", title: "La soluzione" }
  ],
  sol: {
    chi: "echo",
    movente: "Il direttore stava vendendo il circo e i suoi artisti al Museo dei Prodigi di Boston, dove sarebbero vissuti in vetrina come curiosità. Stasera ha detto a Madame Echo che lei sarebbe partita per prima, venduta al doppio. Echo, che ha passato l'infanzia esibita nelle fiere, ha giurato che nessuno l'avrebbe mai più chiusa in una vetrina.",
    metodo: "Alle 21:35 Echo è entrata nel carrozzone. Dopo la notizia, ha colpito il direttore con il suo bastone. Alle 21:42 è uscita. Alle 22:00, nascosta dietro il carrozzone sotto la pioggia, ha imitato la sua voce nel megafono con il suo dono, per spostare l'ora del delitto e costruirsi un alibi. Poi ha gettato il megafono nel fango e se n'è andata, lasciando le impronte dei suoi stivaletti.",
    prove: [
      "Il direttore era morto prima delle 21:45: la voce delle 22:00 era imitata, e il dono di imitare le voci è di Madame Echo.",
      "Le impronte dietro il carrozzone sono di stivaletti da donna con il tacco, nel fango della pioggia delle 21:50.",
      "Il rossetto color ciliegia sul megafono è quello di Echo.",
      "Il leone ha visto entrare «la signora che parla con la bambola»: la ventriloqua."
    ],
    falsi: "Il professor Mente era sul palco a leggere i pensieri al pubblico. Zarina leggeva le carte a Miss Prudence nella sua tenda. Ercolina e Bubu si scaldavano insieme dietro le quinte. Nina era al trapezio. Annibale contava l'incasso con il cassiere. Fumino non ha alibi, ma alle 22:00 sputava fuoco in pista davanti a tutti. Tito era con i leoni, e il leone lo scagiona."
  },
  chars: [
    { id: "echo", n: "Madame Echo", r: "La ventriloqua", core: 1, g: "f", killer: 1,
      pow: { n: "Voce rubata", t: "free", u: 1, d: "Per una volta parli con la voce di un altro: annunci una frase come se l'avesse detta lui, e lui non può smentirla fino alla prossima portata." },
      pub: "Ventriloqua di Vienna, con il suo pupazzo Fagiolino che dice tutto quello che lei non dice. In pista fa parlare i bicchieri, le sedie, perfino il pubblico. Il suo dono, dicono, è solo tecnica.",
      look: "Abito nero e guanti neri con le paillettes, stivaletti con il tacco, rossetto color ciliegia, un pupazzo (o un calzino con gli occhi).",
      sec: "Il tuo dono è vero: puoi imitare qualsiasi voce, alla perfezione. Da bambina ti esibivano nelle fiere come un fenomeno, chiusa in una gabbia di vetro. Stasera il direttore ti ha detto che ti avrebbe venduta per prima al Museo dei Prodigi.",
      obj: ["Non farti scoprire.", "Far ricadere i sospetti su [[fumino]], [[tito]] o [[zarina]].", "Usare la tua Voce rubata per confondere le acque."],
      know: ["[[fumino]] non ha alibi tra le 21:35 e le 21:45, e odiava il direttore.", "[[tito]] era da solo con i leoni: nessuno può confermare dove fosse.", "[[zarina]] ha previsto la morte del direttore nelle carte, ieri, davanti a tutti."],
      acts: [
        "Fai la ventriloqua elegante, e fai dire a Fagiolino le cose più sfacciate. Racconta che alle 21:35 eri nel tuo carrozzone a provare. Ricorda che [[zarina]] aveva previsto la morte del direttore.",
        "Sulla voce delle 22:00: «Qui ci sono dieci persone che imitano il direttore per scherzo». Quando esce il contratto, fingi stupore. Fai notare che [[fumino]] non ha alibi.",
        "Sul rossetto: «Fagiolino bacia tutti i megafoni». Sul leone: «Gli animali dicono quello che vuole il domatore», e guarda [[tito]]. Usa la Voce rubata se ti serve."
      ],
      killer_info: {
        truth: "Alle 21:35 sei entrata nel carrozzone del direttore. Ti ha detto, ridendo, che saresti partita per prima per Boston. L'hai colpito con il suo bastone e sei uscita alle 21:42. Alle 22:00, nascosta dietro il carrozzone sotto la pioggia, hai imitato la sua voce nel megafono per spostare l'ora della morte. Hai lasciato il megafono nel fango, con il tuo rossetto sul bocchino.",
        tips: "Sei l'unica che può mentire sul delitto. Tutti credono che il direttore fosse vivo alle 22:00: è il tuo alibi. Tienilo in piedi più a lungo che puoi. Vinci se al voto finale non sei la più accusata."
      } },
    { id: "mente", n: "Professor Lucius Mente", r: "Il mentalista", core: 1, g: "m",
      pow: { n: "Lettura del pensiero", t: "mind", u: 2, d: "Leggi un pensiero: l'app ti mostra in privato una cosa che sa la persona che scegli." },
      pub: "Mentalista dagli occhi di ghiaccio, indovina i numeri, i nomi e i segreti del pubblico. Dice che è tutto un trucco. Mente.",
      look: "Frac, turbante o cilindro, sguardo fisso, mani alle tempie.",
      sec: "I tuoi trucchi sono un dono vero, ma da qualche anno è debole: senti solo frammenti. Ti vergogni a dirlo.",
      obj: ["Usare la Lettura del pensiero due volte.", "Non far scoprire che il tuo dono si sta spegnendo.", "Trovare il colpevole «leggendolo»."],
      know: ["Dalle 21:30 alle 21:50 eri sul palco a leggere i pensieri di un gruppo di spettatori rimasti per la festa.", "Poco prima delle 21:30, passando davanti al carrozzone, hai colto un pensiero del direttore: «Due volte il prezzo, per quella che parla con la bambola»."],
      acts: [
        "Indovina (a modo tuo) il numero pensato da qualcuno. Chiedi al fratello del direttore, [[annibale]], cosa pensava davvero di lui.",
        "Usa la Lettura del pensiero su chi ti sembra nascondere qualcosa. Racconta il pensiero del direttore colto davanti al carrozzone.",
        "Esponi la tua lettura finale del colpevole. Se scoprono che il dono si spegne, ammettilo con un velo di tristezza."
      ] },
    { id: "zarina", n: "Zarina", r: "La cartomante", core: 1, g: "f",
      pow: { n: "Sfera di cristallo", t: "vision", u: 1, d: "La sfera ti mostra il futuro: l'app ti mostra in privato un indizio della prossima portata." },
      pub: "Cartomante del circo, legge la mano, i tarocchi e i fondi di caffè. Ieri, davanti a tutti, ha previsto «una morte sotto il tendone».",
      look: "Scialle con le frange, tanti anelli, rossetto nero, mazzo di tarocchi.",
      sec: "Le tue visioni sono vere, ma ti fanno paura: ieri hai visto la morte del direttore e non hai fatto niente per impedirla.",
      obj: ["Usare la Sfera di cristallo.", "Leggere le carte ad almeno due persone.", "Liberarti dal senso di colpa trovando il colpevole."],
      know: ["Dalle 21:30 alle 22:00 eri nella tua tenda a leggere le carte a Miss [[prudence]], l'americana.", "Nella visione di ieri c'era una mano con un guanto nero di paillettes sul pomo d'argento di un bastone."],
      acts: [
        "Leggi la mano a [[ercolina]] con aria sinistra. Ammetti la previsione di ieri.",
        "Conferma che eri con [[prudence]]. Usa la Sfera per sbirciare il futuro e annuncia una profezia vaga.",
        "Racconta la visione del guanto nero di paillettes sul bastone. Poi guarda chi porta le paillettes."
      ] },
    { id: "ercolina", n: "Ercolina", r: "La donna forzuta", core: 1, g: "f",
      pow: { n: "Braccia d'acciaio", t: "shield", u: 1, d: "Ti metti in guardia: il prossimo potere usato contro di te non ha effetto. Si attiva in segreto." },
      pub: "Solleva un cavallo con una mano e il direttore con due. Gentile come una nonna, forte come un toro. Non si trucca mai.",
      look: "Body leopardato, bilanciere di cartone, braccia scoperte.",
      sec: "Sei innamorata di Fumino, il mangiafuoco, da dieci anni. Lui non se n'è mai accorto.",
      obj: ["Sollevare (a parole) qualcosa di enorme.", "Non far scoprire il tuo amore per [[fumino]].", "Proteggere [[fumino]] dalle accuse."],
      know: ["Dalle 21:35 alle 21:50 eri dietro le quinte a fare riscaldamento con [[bubu]], il clown.", "Alle 22:00, sentendo la voce del direttore, hai pensato: «Strano, non tossisce». Il direttore tossiva sempre dopo ogni frase."],
      acts: [
        "Fai la forzuta dal cuore tenero. Sfida [[annibale]] a braccio di ferro.",
        "Conferma che eri con [[bubu]]. Racconta il dettaglio della tosse mancante nella voce delle 22:00.",
        "Se accusano [[fumino]], difendilo con tutta la tua forza. Se scoprono il tuo amore, arrossisci e solleva il tavolo (a parole)."
      ] },
    { id: "tito", n: "Tito Leoni", r: "Il domatore", core: 1, g: "m",
      pow: { n: "Lingua delle bestie", t: "reveal", u: 1, d: "Gli animali del circo hanno visto tutto: fai svelare subito a tutti un indizio della prossima portata." },
      pub: "Domatore di leoni, frusta che non usa mai. Si dice che i leoni gli obbediscano perché lui parla con loro. È vero.",
      look: "Giacca rossa con alamari, stivali, frusta, baffi.",
      sec: "Sultano, il leone, è vecchio e malato: se il direttore lo avesse saputo, l'avrebbe venduto a un macello. Glielo nascondevi da una settimana.",
      obj: ["Proteggere Sultano.", "Usare la Lingua delle bestie al momento giusto.", "Far parlare il testimone più importante: il leone."],
      know: ["Dalle 21:30 alle 22:00 eri con gli altri leoni, nel serraglio, da solo. La gabbia di Sultano è più in là, accanto al carrozzone del direttore.", "Alle 21:40 Sultano ha ruggito come non faceva da anni. Gli hai chiesto perché: ti ha detto che te lo racconta dopo cena, quando si calma."],
      acts: [
        "Fai il domatore orgoglioso. Chiedi a [[nina]] se ha paura dei leoni.",
        "Ammetti che eri solo con i leoni. Racconta il ruggito delle 21:40. Usa la Lingua delle bestie se l'indagine si blocca.",
        "Quando esce il testimone a quattro zampe, conferma e aggiungi: «Sultano non mente mai». Se scoprono che nascondevi la sua malattia, difendilo."
      ] },
    { id: "nina", n: "Nina Volante", r: "La trapezista", core: 1, g: "f",
      pow: { n: "Volo", t: "free", u: 1, d: "Voli sopra la tavola: per una portata puoi sederti tra due persone che parlano in privato, e devono lasciarti ascoltare." },
      pub: "La regina del trapezio, vola senza rete. Ride sempre, non si trucca, non ha paura di niente tranne che di stare ferma.",
      look: "Body azzurro con le paillettes, scarpette da ginnasta, capelli raccolti.",
      sec: "Stai per scappare con un artista di un circo rivale. Hai già fatto la valigia.",
      obj: ["Usare il Volo almeno una volta.", "Non far scoprire la fuga.", "Trovare il colpevole prima di partire."],
      know: ["Dalle 21:30 alle 21:45 eri al trapezio per il numero di festa: tutti ti guardavano.", "Dall'alto del trapezio, da un'apertura del tendone, alle 21:42 hai visto nella nebbia una figura in nero uscire dal carrozzone del direttore e correre verso i carrozzoni degli artisti. Aveva qualcosa in braccio, come un bambino."],
      acts: [
        "Fai la trapezista allegra. Chiedi a [[zarina]] cosa dicono le carte sul tuo futuro.",
        "Conferma il tuo alibi al trapezio. Usa il Volo per ascoltare una conversazione privata.",
        "Racconta la figura in nero vista alle 21:42, con qualcosa in braccio. Se scoprono la fuga, ammettila ridendo."
      ] },
    { id: "bubu", n: "Bubu", r: "Il clown", core: 1, g: "m",
      pow: { n: "Risata contagiosa", t: "silence", u: 1, d: "Fai ridere qualcuno fino alle lacrime: fino alla prossima portata non riesce a dire una frase seria." },
      pub: "Clown del circo, naso rosso e scarpe enormi. Fa ridere tutti, tranne il direttore, che lo voleva licenziare.",
      look: "Naso rosso, parrucca colorata, scarpe enormi, fiore che spruzza acqua.",
      sec: "Sei il figlio segreto del direttore. Lui non ti ha mai riconosciuto.",
      obj: ["Far ridere la tavola almeno una volta.", "Decidere se rivelare chi sei.", "Usare la Risata contagiosa su chi parla troppo."],
      know: ["Dalle 21:35 alle 21:50 eri dietro le quinte con [[ercolina]].", "Tuo padre imitava sempre la voce degli altri per scherzo, e diceva: «L'unica che sa fare la mia voce meglio di me è Madame Echo»."],
      acts: [
        "Fai una gag (anche brutta). Chiedi a [[mente]] di leggerti il pensiero: «Scommetto che non trova niente».",
        "Conferma il tuo alibi con [[ercolina]]. Usa la Risata contagiosa su chi accusa troppo.",
        "Racconta la frase di tuo padre su chi sapeva imitare la sua voce. Se vuoi, rivela di essere suo figlio."
      ] },
    { id: "fumino", n: "Fumino", r: "Il mangiafuoco", core: 1, g: "m",
      pow: { n: "Fiamma della verità", t: "truth", u: 1, d: "Accendi una fiamma davanti a qualcuno: deve rispondere sinceramente a una tua domanda sì o no su un suo segreto (non sul delitto)." },
      pub: "Mangiafuoco e sputafuoco, sopracciglia bruciate, sorriso storto. Litigava con il direttore ogni sera per la paga.",
      look: "Canottiera, pantaloni a sbuffo, torcia (spenta), fuliggine sulle guance.",
      sec: "Hai dato fuoco per errore al vecchio tendone tre anni fa, e il direttore ti ricattava da allora.",
      obj: ["Usare la Fiamma della verità.", "Non far scoprire l'incendio.", "Dimostrare che non sei tu il colpevole."],
      know: ["Dalle 21:35 alle 21:45 eri da solo a preparare le torce: nessuno ti ha visto.", "Dalle 21:45 alle 22:05 eri in pista a sputare fuoco: alle 22:00, sentendo la voce del direttore dal megafono, hai pensato che arrivasse da dietro il carrozzone, non da dentro."],
      acts: [
        "Fai il mangiafuoco burbero. Chiedi a Miss [[prudence]] quanto paga l'America un mangiafuoco.",
        "Ammetti che dalle 21:35 alle 21:45 eri solo. Racconta da dove sembrava arrivare la voce delle 22:00.",
        "Usa la Fiamma della verità su chi ti accusa. Se scoprono l'incendio, confessa e chiedi perdono."
      ] },
    { id: "annibale", n: "Annibale Zampieri", r: "Il fratello del direttore", core: 1, g: "m",
      pow: { n: "Diritto di direzione", t: "double", u: 1, d: "Ora il circo è tuo: al voto finale il tuo voto vale doppio. Si attiva in segreto, prima di votare." },
      pub: "Fratello minore del direttore, tiene i conti, i cavalli e i rancori. Nessun dono, solo un registro e una penna.",
      look: "Gilet, maniche nere, occhiali, registro dei conti.",
      sec: "Non sapevi niente della vendita: il fratello ti avrebbe lasciato senza un soldo. Ora il circo è tuo.",
      obj: ["Tenere il circo unito.", "Non far sapere quanto ti conviene questa morte.", "Usare il Diritto di direzione al voto."],
      know: ["Dalle 21:30 alle 22:10 eri nel botteghino a contare l'incasso con Gastone, il cassiere.", "Tuo fratello ti ha detto stamattina: «Stasera faccio piangere qualcuno, e ridere il nostro conto in banca»."],
      acts: [
        "Fai il fratello pratico e diffidente. Chiedi a [[echo]] perché stasera è così silenziosa.",
        "Conferma il tuo alibi nel botteghino. Quando esce il contratto, sii sinceramente sconvolto: non sapevi niente.",
        "Racconta la frase di tuo fratello stamattina. Prima del voto, usa il Diritto di direzione."
      ] },
    { id: "prudence", n: "Miss Prudence Hale", r: "L'agente americana", core: 1, g: "f",
      pow: { n: "Dossier", t: "mind", u: 1, d: "Consulti il tuo dossier: l'app ti mostra in privato una cosa che sa la persona che scegli." },
      pub: "Agente del dottor Thaddeus Crane di Boston, in Italia «per affari». Tailleur, taccuino, nessun dono. Rossetto corallo.",
      look: "Tailleur, cappellino a cloche, rossetto corallo, valigetta.",
      sec: "Sei qui per far firmare il contratto di vendita domani. Senza il direttore, il tuo affare salta.",
      obj: ["Salvare (a parole) l'affare con qualcun altro.", "Non far scoprire subito per chi lavori.", "Usare il Dossier."],
      know: ["Dalle 21:30 alle 22:00 eri nella tenda di [[zarina]] a farti leggere le carte.", "Il dottor Crane voleva soprattutto la ventriloqua: «La donna delle mille voci vale da sola il viaggio», diceva."],
      acts: [
        "Fai l'americana gentile e fredda. Chiedi a [[annibale]] se il circo è in vendita.",
        "Conferma il tuo alibi con [[zarina]]. Quando esce il contratto, ammetti per chi lavori.",
        "Racconta quanto il dottor Crane voleva la ventriloqua. Usa il Dossier su chi ti sembra più agitato."
      ] },
    { id: "sultano", n: "Sultano", r: "Il leone", core: 0, g: "m",
      pow: { n: "Ruggito", t: "silence", u: 1, d: "Ruggisci: chi scegli resta senza parole fino alla prossima portata." },
      pub: "Il vecchio leone del circo. Non parla, ruggisce. Solo il domatore lo capisce.",
      look: "Criniera (anche una sciarpa), coda, artigli di cartone.",
      sec: "Hai mangiato le scarpe di Bubu.",
      obj: ["Comunicare solo con ruggiti e gesti.", "Farti accarezzare da tre persone.", "Indicare il colpevole."],
      know: ["Alle 21:35 è entrata nel carrozzone la signora che parla con la bambola. Alle 21:42 è uscita da sola."],
      acts: ["Ruggisci contro [[annibale]].", "Fai capire a gesti cosa hai visto alle 21:35.", "Ruggisci in faccia al colpevole."] },
    { id: "gastone", n: "Gastone", r: "Il cassiere", core: 0, g: "m",
      pow: { n: "Conto esatto", t: "double", u: 1, d: "I conti tornano sempre: al voto finale il tuo voto vale doppio. Si attiva in segreto." },
      pub: "Cassiere del circo da vent'anni, conta tutto due volte.",
      look: "Visiera, maniche nere, monete.",
      sec: "Ti tieni una moneta ogni cento.",
      obj: ["Contare (a parole) qualcosa.", "Non far scoprire la moneta ogni cento.", "Usare il Conto esatto."],
      know: ["Dalle 21:30 alle 22:10 [[annibale]] era con te nel botteghino."],
      acts: ["Chiedi a [[prudence]] quanto vale il circo.", "Conferma l'alibi di [[annibale]].", "Fai il conto finale delle prove contro il colpevole."] },
    { id: "lu", n: "Piccola Lù", r: "La funambola", core: 0, g: "f",
      pow: { n: "Equilibrio", t: "shield", u: 1, d: "Resti in equilibrio su ogni accusa: il prossimo potere usato contro di te non ha effetto." },
      pub: "Funambola, cammina sul filo con un ombrellino.",
      look: "Tutù, ombrellino, scarpette.",
      sec: "Hai paura del vuoto.",
      obj: ["Camminare (a parole) su un filo.", "Non far scoprire la paura.", "Trovare il colpevole."],
      know: ["Alle 21:55, sul filo sopra il cortile, hai visto Madame Echo uscire dal suo carrozzone con lo scialle sulla testa, sotto la pioggia, verso quello del direttore."],
      acts: ["Chiedi a [[nina]] come si vola.", "Racconta cosa hai visto alle 21:55.", "Indica il colpevole con l'ombrellino."] },
    { id: "arturo2", n: "Don Arturo", r: "Il parroco del paese", core: 0, g: "m",
      pow: { n: "Confessione", t: "truth", u: 1, d: "Chi scegli deve rispondere sinceramente a una tua domanda sì o no su un suo segreto (non sul delitto)." },
      pub: "Parroco del paese vicino, ama il circo più della predica.",
      look: "Tonaca, cappello tondo, rosario.",
      sec: "Da ragazzo volevi fare il clown.",
      obj: ["Benedire il tendone.", "Non far scoprire il sogno da clown.", "Convincere il colpevole a confessare."],
      know: ["Ieri il direttore ti ha detto: «Padre, domani vendo delle anime all'America, e una vale doppio»."],
      acts: ["Benedici il tendone e chiedi a [[bubu]] se è felice.", "Racconta la frase del direttore.", "Invita il colpevole a confessare."] }
  ],
  extraPow: [
    { n: "Fiuto da imbonitore", t: "mind", u: 1, d: "Capisci al volo la gente: l'app ti mostra in privato una cosa che sa chi scegli." },
    { n: "Biglietto omaggio", t: "vision", u: 1, d: "Hai un posto in prima fila sul futuro: l'app ti mostra in privato un indizio della prossima portata." }
  ],
  extra: [
    { r: "Spettatore rimasto alla festa", pub: "Ha comprato il biglietto e non è più voluto andare via.", sec: "Hai un dono anche tu, ma non sai ancora quale.", obj: ["Usare il tuo potere.", "Capire chi era dietro il carrozzone alle 22:00."], acts: ["Chiedi a {{r1}} quale sia il suo dono.", "Chiedi a {{r2}} dove era alle 21:40.", "Fai la tua accusa citando almeno due indizi."] },
    { r: "Garzone del serraglio", pub: "Pulisce le gabbie e dà da mangiare agli animali.", sec: "Hai liberato per sbaglio le scimmie la settimana scorsa.", obj: ["Usare il tuo potere.", "Raccogliere tre pettegolezzi."], acts: ["Chiedi a {{r1}} se gli animali erano nervosi stasera.", "Racconta a {{r2}} un pettegolezzo (inventato) e osserva.", "Dichiara chi aveva le scarpe più infangate."] },
    { r: "Giornalista della Gazzetta", pub: "Scrive di fiere e spettacoli per il giornale di Ferrara.", sec: "Sospetti da anni che i doni siano veri.", obj: ["Intervistare tre artisti.", "Trovare il titolo del secolo."], acts: ["Intervista {{r1}} sul suo numero.", "Chiedi a {{r2}} chi ci guadagna dalla morte del direttore.", "Detta il titolo con il nome del colpevole."] }
  ]
});
