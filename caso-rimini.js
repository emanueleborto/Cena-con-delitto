(window.CASI = window.CASI || []).push({
  id: "rimini", code: "D", genre: "Anni '80", acc: "#ff5fd2", fx: "sparkle", world: "nove", year: 1986,
  title: "Notte al Paradise",
  premise: "Ferragosto 1986, al Paradise di Riccione, la discoteca più famosa della Riviera. Il padrone Gigi Baldini, il Re della Notte, ha promesso una sorpresa durante il lento dell'una. Sale nel suo ufficio a prenderla, e quando si riaccendono le luci è a terra, colpito con il suo disco d'oro.",
  hl: ["Anni Ottanta: spalline, Polaroid, cassette e lenti che durano troppo.","Una registrazione con quattro minuti di troppo.","Commedia di Riviera: buttafuori, PR, cantanti in cerca di gloria."],
  sub: "Ferragosto in Riviera, la discoteca più famosa d'Italia e un lento che dura quattro minuti di troppo.",
  place: "Discoteca Paradise, Riccione",
  era: "Ferragosto 1986", tone: "Commedia anni Ottanta", durata: "circa 2 ore e 30", min: 10,
  dress: "Anni Ottanta: spalline enormi, capelli cotonati, scaldamuscoli, Ray-Ban, giacche con le maniche arrotolate, colori fluo, paninari col piumino anche ad agosto. Walkman al collo, se ce l'avete ancora.",
  menu: "Antipasto: cocktail di gamberi e tartine · Primo: pennette alla vodka · Secondo: scaloppine ai funghi con patatine · Dolce: tartufo gelato (o una torta gelato a strati) · Caffè e amaro del capo.",
  vittima: { nome: "Gigi «Re della Notte» Baldini", desc: "Proprietario del Paradise, 48 anni, catenina d'oro e giacca bianca. Ha inventato l'estate in Riviera, dice lui. Stanotte aveva una sorpresa per tutti." },
  art: `<path class="m" d="M120 8 V34"/><circle cx="120" cy="56" r="22"/><path class="m" d="M100 48 H140 M98 58 H142 M102 68 H138 M112 36 V76 M128 36 V76"/>
    <path class="wave a" d="M106 76 L60 140"/><path class="wave a" style="animation-delay:-.5s" d="M134 76 L184 140"/><path class="wave w" style="animation-delay:-1s" d="M120 78 L120 140"/>
    <path class="tw fa" d="M40 30 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3 Z"/><path class="tw fa" style="animation-delay:-1.2s" d="M200 40 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 Z"/>
    <path d="M20 140 H220"/><rect class="m" x="28" y="112" width="34" height="28" rx="3"/><circle class="a" cx="45" cy="126" r="8"/><circle class="m" cx="45" cy="126" r="2"/>`,
  steps: [
    { k: "aperitivo", course: "Aperitivo", title: "Ferragosto in Riviera",
      cine: [["disco", "Riccione, Ferragosto 1986."], ["toast", "Analcolici per i ragazzi, champagne per il privé."]],
      read: "Benvenuti al Paradise, la discoteca più famosa della Riviera! È la notte di Ferragosto del 1986, fuori c'è la coda fino al lungomare, dentro la musica non si ferma mai. Il padrone, Gigi «Re della Notte» Baldini, ha riservato la sala VIP agli amici, ai dipendenti e a qualche nemico.\nGigi ha annunciato al microfono: «All'una, durante il lento, ci sarà una sorpresa che non vi scorderete».\nA mezzanotte i carabinieri hanno chiuso il lungomare per i fuochi: fino all'alba non si esce. Ognuno si presenti: nome, cosa fa al Paradise e la sua canzone dell'estate." },
    { k: "delitto", course: "Il delitto", title: "Il lento",
      cine: [["spotlight", "L'una. Luci spente, parte il lento."], ["door", "Al piano di sopra, l'ufficio di Gigi."], ["body", "Gigi Baldini è morto."]],
      read: "L'una in punto. Il DJ abbassa le luci, accende la strobo e fa partire il lento più lungo dell'estate. Coppie abbracciate, accendini alzati, qualcuno piange per amore.\nGigi sale nel suo ufficio al piano di sopra: «Vado a prendere la sorpresa».\nAll'una e un quarto le luci si riaccendono. Gigi non è sceso. Lo trovano nel suo ufficio, a terra accanto alla scrivania, colpito alla testa. Accanto a lui, il suo disco d'oro, staccato dal muro.\nGigi Baldini è morto. Il lungomare è chiuso fino all'alba. Chi l'ha ucciso ha ballato il lento con voi." },
    { k: "atto", course: "Antipasto", title: "Il disco d'oro",
      cine: [["cloche", "Cocktail di gamberi."], ["clock", "Uno Swatch rotto segna l'1:04."]],
      read: "Il buttafuori ha chiuso tutte le porte. La musica è spenta, per la prima volta dall'inizio dell'estate. Regola della serata: ognuno può tacere o mentire sui propri segreti, ma solo l'assassino può mentire su dove era e cosa ha visto attorno al delitto.",
      clues: [
        "Gigi è stato colpito alla testa con il suo disco d'oro di «Estate Paradise», due chili di ottone dorato. Lo Swatch che portava al polso si è rotto nella caduta: segna l'1:04, nel pieno del lento.",
        "L'ufficio di Gigi si raggiunge in due modi: dalla scala principale, sorvegliata dal buttafuori, oppure dal corridoio di servizio che parte dalla cabina del DJ e passa davanti ai camerini delle cubiste."
      ] },
    { k: "atto", course: "Primo", title: "Il disco che salta",
      cine: [["letter", "L'agenda di Gigi, aperta su Ferragosto."], ["cassette", "Una cassetta, registrata stanotte."]],
      read: "Arrivano le pennette alla vodka. Qualcuno ha trovato l'agenda di Gigi, e il DJ registra ogni notte su cassetta per vendere le compilation in spiaggia...",
      clues: [
        "Sulla scrivania di Gigi c'è un astuccio di velluto, vuoto. Nell'agenda, alla pagina di Ferragosto: «Ore 1: lento. Ore 1:15: chiedo a Sam di sposarmi, sul palco, davanti a tutti. Max non la prenderà bene».",
        "Sulla cassetta registrata stanotte in cabina, durante il lento, dall'1:02 all'1:06 il disco salta sempre sullo stesso punto: «...ti amo... ti amo... ti amo...». Per quattro minuti nessuno l'ha sistemato."
      ] },
    { k: "atto", course: "Secondo", title: "La Polaroid",
      cine: [["camera", "Una Polaroid scattata all'1:03."], ["rings", "Un anello nascosto tra i dischi."]],
      read: "Arrivano le scaloppine. Fuori si sentono i fuochi di Ferragosto. Ecco gli ultimi indizi: dopo questi avete tutto quello che serve.",
      clues: [
        "Una Polaroid scattata all'1:03 sulla pista, sotto la strobo: si vede Samantha che balla sul cubo. Sullo sfondo, la cabina del DJ: vuota, con il disco che gira.",
        "Nella cabina del DJ, infilato nella copertina di un 45 giri di Sanremo, c'è un anello di fidanzamento con un brillante. All'interno è inciso: «Gigi & Sam, Ferragosto '86»."
      ] },
    { k: "accuse", course: "Dolce", title: "L'ultimo ballo",
      cine: [["cake", "Il tartufo gelato."], ["vote", "Chi ha fermato la musica?"]],
      read: "Arriva il tartufo gelato. All'alba riaprirà il lungomare e arriveranno i carabinieri. Chi vuole si alza e fa la sua accusa, come un vocalist: chi, come e perché. Poi si vota in segreto passando il telefono: ognuno tocca il proprio nome e sceglie il colpevole." },
    { k: "soluzione", course: "Caffè", title: "La soluzione" }
  ],
  sol: {
    chi: "max",
    movente: "Max, il DJ, è l'ex fidanzato di Samantha e non l'ha mai dimenticata. Alle 23:30, entrando nell'ufficio di Gigi per chiedere un aumento, ha visto l'anello e l'agenda: all'una e un quarto Gigi avrebbe chiesto a Sam di sposarlo davanti a tutti. Max non l'ha sopportato.",
    metodo: "All'una Max ha fatto partire il lento in versione extended, nove minuti, per avere tempo. All'1:02 ha lasciato la cabina dal corridoio di servizio, è salito nell'ufficio e all'1:04 ha colpito Gigi con il disco d'oro. Ha preso l'anello dall'astuccio ed è tornato in cabina all'1:06: il disco intanto saltava da quattro minuti. Ha nascosto l'anello nella copertina di un 45 giri.",
    prove: [
      "La scala principale era sorvegliata da Tony: l'assassino è passato dal corridoio di servizio, che parte dalla cabina del DJ.",
      "Dall'1:02 all'1:06 il disco è saltato senza che nessuno lo sistemasse: il DJ non era in cabina.",
      "La Polaroid dell'1:03 mostra la cabina vuota e Samantha sul cubo, lontana dal corridoio.",
      "L'anello del fidanzamento era nascosto tra i dischi della cabina del DJ."
    ],
    falsi: "Samantha ballava sul cubo, illuminata. Tony sorvegliava la scala. Renato era alla cabina telefonica del parcheggio a trattare la vendita del Paradise. Ferruccio, a cui Gigi doveva 50 milioni, era nel privé: da morto Gigi non poteva pagarlo. Ricky e Kelly ballavano il lento. Lorena piangeva al bar da Cinzia."
  },
  chars: [
    { id: "max", n: "Max Ventura", r: "Il DJ", core: 1, g: "m", killer: 1,
      pub: "DJ resident del Paradise, il più famoso della Riviera. Cuffie sempre al collo, giacca con le maniche arrotolate, registra ogni notte la sua compilation su cassetta. Dice di non lasciare mai la consolle, «nemmeno per andare in bagno».",
      look: "Giacca con le spalline e le maniche arrotolate, cuffie al collo, occhiali da sole, catenina.",
      sec: "Sei l'ex fidanzato di [[samantha]] e non l'hai mai dimenticata. Alle 23:30, nell'ufficio di Gigi, hai visto l'anello e l'agenda: voleva sposarla stanotte.",
      obj: ["Non farti scoprire.", "Far ricadere i sospetti su [[renato]], [[ferruccio]] o [[samantha]].", "Far ballare (o almeno ondeggiare) tutta la tavola almeno una volta."],
      know: ["[[renato]], il fratello di Gigi, voleva vendere il Paradise e Gigi diceva di no.", "[[ferruccio]] prestava soldi a Gigi a interessi da strozzino.", "Anche dai camerini di [[samantha]] si arriva al corridoio di servizio."],
      acts: [
        "Fai il DJ carismatico: annuncia le portate come se fossero hit. Di' che durante il lento eri in cabina, come sempre. Ricorda a tutti che [[renato]] voleva vendere il Paradise.",
        "Quando esce l'agenda, fingi indifferenza: «Sam è storia vecchia». Sulla cassetta: «Il disco era graffiato, ho provato a sistemarlo ma la puntina saltava». Fai notare che dai camerini di [[samantha]] si arriva al corridoio.",
        "Sulla Polaroid: «Ero chinato a cercare un disco, dal basso non si vede». Sull'anello: «Chiunque può entrare in cabina». Se serve, rivela che [[ferruccio]] è uno strozzino."
      ],
      killer_info: {
        truth: "All'una hai fatto partire il lento in versione extended, nove minuti. All'1:02 sei uscito dal corridoio di servizio, sei salito nell'ufficio e all'1:04 hai colpito Gigi con il disco d'oro. Hai preso l'anello dall'astuccio e sei tornato in cabina all'1:06: il disco saltava da quattro minuti. Hai nascosto l'anello nella copertina di un 45 giri di Sanremo. Sul polsino della camicia ti sono rimasti dei brillantini dorati del disco.",
        tips: "Sei l'unico che può mentire sul delitto. Tutti pensano che il DJ non lasci mai la consolle: è il tuo alibi. Ammetti le cose innocue (Sam è la tua ex) e indica chi ha moventi di soldi. Vinci se al voto finale non sei il più accusato."
      } },
    { id: "samantha", n: "Samantha «Sam» Riva", r: "La cubista", core: 1, g: "f",
      pub: "La cubista più famosa della Riviera, sui manifesti di mezza Romagna. Ballava sul cubo centrale anche durante il lento, sotto l'occhio di bue. Ex fidanzata del DJ.",
      look: "Body fluo, scaldamuscoli, capelli cotonati, orecchini enormi.",
      sec: "Una settimana fa hai già detto sì a Gigi, in segreto: stanotte lui voleva solo rifare la proposta in pubblico. Non l'hai detto a nessuno, tanto meno a [[max]].",
      obj: ["Non far scoprire il fidanzamento segreto (finché puoi).", "Ballare (anche seduta) almeno una volta davanti a tutti.", "Scoprire chi ti ha tolto Gigi."],
      know: ["Durante il lento eri sul cubo centrale, illuminata dall'occhio di bue: tutti ti hanno vista.", "Stanotte Gigi ti ha detto: «Dopo il lento ti porto una sorpresa». Speravi che fosse l'anello."],
      acts: [
        "Fai la regina della pista. Chiedi a [[kelly]] se è vero che è inglese.",
        "Quando esce l'agenda, rivela che avevi già detto sì a Gigi una settimana fa. Ricorda che durante il lento eri sul cubo.",
        "Quando esce l'anello, piangi. Poi chiedi a [[max]], davanti a tutti, perché l'anello era tra i suoi dischi."
      ] },
    { id: "tony", n: "Tony «Bomber» Ferrari", r: "Il buttafuori", core: 1, g: "m",
      pub: "Buttafuori del Paradise, due metri di muscoli e una giacca nera che non chiude. Decide chi entra e chi no. Non ha mai lasciato la sua postazione.",
      look: "Giacca nera, occhiali scuri, auricolare, braccia incrociate.",
      sec: "Fai entrare gli amici senza pagare e intaschi i biglietti di chi paga.",
      obj: ["Non far scoprire i biglietti intascati.", "Fare il duro con almeno due persone.", "Proteggere il Paradise."],
      know: ["Durante il lento eri in fondo alla scala principale, quella che porta all'ufficio di Gigi: dopo Gigi, fino all'una e un quarto, non è salito nessuno.", "A mezzanotte e quarantacinque [[max]] ti ha chiesto: «Quanto dura il lento stasera? Gigi ha detto quanto sta di sopra?»."],
      acts: [
        "Fai il buttafuori: «Tu non entri». Chiedi a [[ricky]] se ha pagato il biglietto.",
        "Giura che dalla scala principale non è salito nessuno durante il lento. Racconta la domanda che ti ha fatto [[max]] a mezzanotte e quarantacinque.",
        "Se scoprono i biglietti intascati, ammettilo: «Era la mia mancia». Poi blocca (a parole) il colpevole alla porta."
      ] },
    { id: "renato", n: "Renato Baldini", r: "Il fratello e socio", core: 1, g: "m",
      pub: "Fratello minore di Gigi e socio al 30% del Paradise. Fa i conti, paga i fornitori e vive all'ombra del fratello famoso.",
      look: "Completo grigio, calcolatrice al polso, borsello.",
      sec: "Avevi già trovato un compratore milanese per il Paradise: due miliardi. Gigi non voleva vendere. Stanotte gli avresti fatto firmare a qualunque costo.",
      obj: ["Non far scoprire la trattativa segreta.", "Salvare gli affari del Paradise.", "Scoprire chi ha ucciso tuo fratello."],
      know: ["Alle 23:00 Gigi ti ha detto: «Il Paradise non si vende. E dopo il lento ho una sorpresa per tutti».", "Alle 23:30 hai visto [[max]] uscire dall'ufficio di Gigi con la faccia stravolta."],
      acts: [
        "Fai il fratello affranto, ma parla subito di soldi. Chiedi a [[ferruccio]] quanto gli doveva Gigi.",
        "Racconta cosa ti ha detto Gigi alle 23:00. Se ti chiedono dove eri durante il lento, puoi rifiutarti di rispondere ma non mentire.",
        "Se scoprono la trattativa, ammetti che eri alla cabina telefonica del parcheggio con il compratore milanese. Racconta di [[max]] che usciva dall'ufficio alle 23:30."
      ] },
    { id: "ricky", n: "Ricky «Timberland» Lodi", r: "Il paninaro milanese", core: 1, g: "m",
      pub: "Paninaro di San Babila, in vacanza in Riviera con la Vespa e il piumino anche ad agosto. Parla solo per marche e dice «gallo» ogni tre parole.",
      look: "Piumino, jeans stretti, Timberland, cintura con la fibbia grande.",
      sec: "Sei povero in canna: il piumino è falso, le Timberland sono di tuo cugino e dormi in tenda al campeggio.",
      obj: ["Non far scoprire che sei al verde.", "Nominare almeno cinque marche durante la cena.", "Conquistare [[kelly]]."],
      know: ["Durante il lento ballavi con [[kelly]]: non vi siete mai staccati.", "Mentre ballavi hai alzato gli occhi verso la cabina del DJ: era buia e vuota. Hai pensato «che gallo, il DJ è andato in bagno»."],
      acts: [
        "Fai il paninaro: commenta l'abbigliamento di tutti. Chiedi a [[tony]] perché non ti fa entrare nel privé.",
        "Conferma che ballavi il lento con [[kelly]]. Racconta che la cabina del DJ era vuota mentre ballavate.",
        "Se scoprono che sei al verde, ammettilo e offri a [[kelly]] un giro in Vespa (prestata). Poi accusa il colpevole «senza paura, gallo»."
      ] },
    { id: "kelly", n: "Kelly Grand", r: "La cantante inglese", core: 1, g: "f",
      pub: "Cantante «inglese» con una sola hit, «Summer in Paradise», che Gigi ha lanciato l'anno scorso. Parla un italiano stentatissimo con accento britannico.",
      look: "Giacca con le spalline, capelli platino, guanti di pizzo senza dita.",
      sec: "Non sei inglese: ti chiami Concetta e sei di Frosinone. L'accento è inventato da Gigi per il marketing.",
      obj: ["Mantenere l'accento inglese il più a lungo possibile.", "Cantare (anche solo il ritornello inventato) della tua hit.", "Non farti scoprire."],
      know: ["Durante il lento ballavi con [[ricky]].", "Il disco d'oro appeso nell'ufficio di Gigi l'hai consegnato tu sul palco l'anno scorso: pesa due chili ed è dipinto con una vernice che lascia brillantini dorati su tutto quello che tocca."],
      acts: [
        "Fai la star inglese: «Oh, darling!». Chiedi a [[samantha]] se ha mai pensato di cantare.",
        "Quando esce il disco d'oro, racconta dei brillantini dorati che lascia su chi lo tocca. Conferma che ballavi con [[ricky]].",
        "Se scoprono che sei di Frosinone, rispondi nel tuo vero dialetto. Poi guarda i polsini di tutti alla ricerca di brillantini."
      ] },
    { id: "lorena", n: "Lorena Baldini", r: "L'ex moglie di Gigi", core: 1, g: "f",
      pub: "Ex moglie di Gigi, separata da cinque anni. Viene al Paradise ogni Ferragosto «per vedere com'è invecchiato». Abbronzatura perenne.",
      look: "Abito di paillettes, occhiali da sole in testa, bracciali d'oro.",
      sec: "Vivi degli alimenti di Gigi e hai debiti con mezza Riviera. Se Gigi si risposava, gli alimenti finivano.",
      obj: ["Non far sapere dei tuoi debiti.", "Scoprire chi era la nuova fidanzata di Gigi.", "Lanciare almeno tre frecciatine all'ex marito, anche se è morto."],
      know: ["La settimana scorsa Gigi ti ha detto al telefono: «Smetto di pagarti: mi risposo».", "Durante il lento eri al bar, a piangere davanti a [[cinzia]]."],
      acts: [
        "Fai l'ex moglie velenosa: racconta un difetto di Gigi. Chiedi a [[samantha]] da quanto tempo conosceva Gigi.",
        "Racconta la telefonata della settimana scorsa: «Mi risposo». Conferma che eri al bar con [[cinzia]].",
        "Se scoprono i tuoi debiti, ammettili: «Con Gigi vivo almeno mi pagava». Poi brinda alla memoria del Re della Notte."
      ] },
    { id: "moira", n: "Moira Sbarra", r: "La fotografa di «Cronaca Rosa»", core: 1, g: "f",
      pub: "Fotografa di un settimanale di gossip, con la Polaroid sempre pronta. Fotografa vip, amori estivi e cadute dal cubo.",
      look: "Gilet con le tasche, Polaroid al collo, frangia cotonata.",
      sec: "Vendi le foto compromettenti ai diretti interessati, perché non vengano pubblicate.",
      obj: ["Scattare (o fingere) almeno tre foto durante la cena.", "Non far scoprire il tuo piccolo ricatto.", "Avere lo scoop del secolo."],
      know: ["All'1:03 hai scattato una Polaroid sulla pista per il giornale. Non l'hai ancora guardata bene.", "Ieri hai fotografato [[max]] e [[samantha]] che litigavano in spiaggia: lui le urlava «Non puoi stare con quel vecchio!»."],
      acts: [
        "Fotografa tutti: «Sorridete per Cronaca Rosa!». Chiedi a [[lorena]] se vuole rilasciare un'intervista.",
        "Racconta la lite in spiaggia tra [[max]] e [[samantha]], e offri la foto al miglior offerente.",
        "Quando esce la Polaroid dell'1:03, rivendicala: l'hai scattata tu. Annuncia il titolo di copertina con il nome del colpevole."
      ] },
    { id: "cinzia", n: "Cinzia", r: "La barista", core: 1, g: "f",
      pub: "Barista del Paradise da sei estati: cocktail colorati, chewing gum e un orecchio per le confidenze di tutti.",
      look: "Canottiera, fascia nei capelli, shaker, chewing gum.",
      sec: "Ti tieni metà delle mance della cassa comune.",
      obj: ["Non far scoprire le mance.", "Preparare (a parole) un cocktail inventato per qualcuno.", "Raccogliere tre confidenze."],
      know: ["Durante il lento eri al bancone: [[lorena]] piangeva davanti a te.", "All'1:20, appena riaccese le luci, [[max]] è passato al bar a chiederti un bicchiere d'acqua: era sudatissimo e sul polsino della camicia aveva dei brillantini dorati."],
      acts: [
        "Offri un cocktail inventato a [[renato]]. Chiedi a [[moira]] se fotografa anche le bariste.",
        "Conferma che [[lorena]] era al bar con te durante il lento.",
        "Racconta di [[max]] all'1:20, sudato e con i brillantini sul polsino. Se scoprono le mance, offri un giro a tutti."
      ] },
    { id: "ferruccio", n: "Commendator Ferruccio Zocca", r: "Il re delle piadine", core: 1, g: "m",
      pub: "Industriale della piadina, «il re della Riviera dopo Gigi». Sempre nel privé con lo champagne e i sigari. Presta soldi agli amici.",
      look: "Camicia aperta, catena d'oro grossa, sigaro, Rolex.",
      sec: "Fai lo strozzino: Gigi ti doveva 50 milioni di lire a interessi altissimi.",
      obj: ["Non far scoprire che presti soldi a strozzo.", "Recuperare i tuoi 50 milioni da qualcuno.", "Offrire champagne (a parole) a tutti."],
      know: ["Con Gigi morto, i tuoi 50 milioni sono persi: non avevi nessun interesse a ucciderlo.", "All'1:06, dal privé, hai sentito sbattere la porta del corridoio di servizio, quella che dà sulla cabina del DJ."],
      acts: [
        "Fai il commendatore generoso: offri champagne. Chiedi a [[renato]] chi erediterà i debiti del Paradise.",
        "Se ti chiedono dove eri durante il lento, puoi rifiutarti di rispondere ma non mentire. Racconta la porta del corridoio di servizio che sbatte all'1:06.",
        "Se scoprono i prestiti, spiega che da vivo Gigi ti serviva di più. Poi chiedi i tuoi soldi al colpevole."
      ] },
    { id: "gianni", n: "Gianni il Bagnino", r: "Il bagnino", core: 0, g: "m",
      pub: "Bagnino del Bagno 42, abbronzatura color mogano, fischietto e canotta rossa.",
      look: "Canotta rossa, fischietto, occhiali a specchio.",
      sec: "Non sai nuotare bene.",
      obj: ["Fischiare almeno una volta per richiamare l'ordine.", "Non far scoprire che non sai nuotare.", "Conquistare una turista."],
      know: ["Ieri in spiaggia hai sentito [[max]] urlare a [[samantha]]: «Se resti con lui, giuro che...». Poi si è fermato."],
      acts: ["Chiedi a [[kelly]] se vuole lezioni di nuoto.", "Racconta cosa hai sentito ieri in spiaggia.", "Fischia e indica il colpevole."] },
    { id: "ingrid", n: "Ingrid", r: "La turista tedesca", core: 0, g: "f",
      pub: "Turista di Monaco, in Riviera da quindici estati. Adora l'Italia e parla un italiano da canzone.",
      look: "Sandali con i calzini, cappello di paglia, guida turistica.",
      sec: "Sei innamorata del bagnino da quindici anni.",
      obj: ["Dire «wunderbar» almeno tre volte.", "Non far scoprire la tua cotta.", "Capire come funzionano gli italiani."],
      know: ["Durante il lento eri vicina alla cabina del DJ: era vuota. Hai pensato che in Italia i DJ vanno in pausa durante le canzoni lente."],
      acts: ["Chiedi a [[ricky]] perché porta il piumino ad agosto.", "Racconta della cabina vuota durante il lento.", "Accusa il colpevole «con precisione tedesca»."] },
    { id: "luciano", n: "Luciano", r: "Il tecnico delle luci", core: 0, g: "m",
      pub: "Tecnico delle luci del Paradise, governa strobo, laser e occhio di bue dalla regia.",
      look: "Gilet nero, torcia, cacciavite.",
      sec: "Ti sei addormentato in regia due volte questa estate.",
      obj: ["Spiegare a tutti come funziona la strobo.", "Non far scoprire i sonnellini.", "Illuminare il colpevole."],
      know: ["Dalla regia vedevi la cabina del DJ: durante il lento, dall'1:02 all'1:06, era vuota. E l'occhio di bue era fisso su [[samantha]], sul cubo."],
      acts: ["Chiedi a [[samantha]] come fa a ballare sotto la strobo.", "Racconta cosa vedevi dalla regia durante il lento.", "Accendi la torcia del telefono sul colpevole."] },
    { id: "mitch", n: "Mitch", r: "Il vocalist", core: 0, g: "m",
      pub: "Vocalist del Paradise: urla «mani in alto!» sopra ogni canzone.",
      look: "Canottiera, microfono, fascetta in testa.",
      sec: "Sei stonatissimo: il microfono è spento da due estati.",
      obj: ["Urlare «mani in alto!» almeno tre volte.", "Non far scoprire il microfono spento.", "Annunciare il colpevole come una hit."],
      know: ["All'una meno dieci [[max]] ti ha detto: «Stasera metto la versione extended del lento, nove minuti, fammi un favore e non disturbarmi»."],
      acts: ["Fai alzare le mani alla tavola.", "Racconta cosa ti ha detto [[max]] prima del lento.", "Annuncia il nome del colpevole come una hit dell'estate."] },
    { id: "spillo", n: "Spillo", r: "Il ragazzo dei volantini", core: 0, g: "m",
      pub: "Distribuisce i volantini del Paradise su tutta la spiaggia. Conosce tutti e tutti lo ignorano.",
      look: "Cappellino, mazzetta di volantini, zainetto.",
      sec: "Butti metà dei volantini nel cassonetto.",
      obj: ["Dare un «volantino» (un tovagliolo) a tutti.", "Non far scoprire il cassonetto.", "Essere notato da qualcuno."],
      know: ["Alle 23:30 hai visto [[max]] scendere dalle scale dell'ufficio di Gigi con un'espressione stravolta, mormorando «un anello... un anello»."],
      acts: ["Dai un volantino a [[ferruccio]].", "Racconta cosa hai visto alle 23:30.", "Prepara un volantino con la faccia del colpevole."] }
  ],
  extra: [
    { r: "Ragazza della coda", pub: "Ha fatto due ore di coda per entrare. Non lascerà il Paradise per niente al mondo.", sec: "Sei entrata con il biglietto omaggio di un'altra persona, rubato dal suo borsello.", obj: ["Ballare almeno una volta.", "Capire chi è entrato nel corridoio di servizio."], acts: ["Chiedi a {{r1}} se conosceva bene Gigi.", "Chiedi a {{r2}} dove era durante il lento.", "Fai la tua accusa citando almeno due indizi."] },
    { r: "Fotoromanziere", pub: "Attore di fotoromanzi, in Riviera per un servizio fotografico.", sec: "Nei fotoromanzi ti doppiano: hai la voce stridula.", obj: ["Mettersi in posa a ogni portata.", "Raccogliere tre pettegolezzi."], acts: ["Chiedi a {{r1}} di posare con te.", "Racconta a {{r2}} un pettegolezzo (inventato) e osserva.", "Dichiara chi aveva la faccia più colpevole della serata."] },
    { r: "Cameriere del privé", pub: "Porta champagne e ghiaccio nel privé tutta la notte.", sec: "Hai bevuto tre flûte di nascosto.", obj: ["Servire (a parole) da bere a tutti.", "Ricostruire chi è passato dal privé."], acts: ["Chiedi a {{r1}} se vuole del ghiaccio e osserva le sue mani.", "Chiedi a {{r2}} se è salito al piano di sopra.", "Annuncia chi aveva le mani più dorate della serata."] }
  ]
});
