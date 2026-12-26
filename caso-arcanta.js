(window.CASI = window.CASI || []).push({
  id: "arcanta", code: "E", genre: "Fantasy magico", acc: "#b39cff", fx: "stars", world: "altrove", year: 0, arcano: 1,
  title: "La notte dei sette incantesimi",
  sub: "Un'accademia di magia, un rettore colpito da un fulmine nero e un incantesimo per ogni mago.",
  place: "Accademia di Arcanta, la torre dei maghi sulle scogliere",
  era: "Un'epoca di maghi e lanterne", tone: "Fantasy con poteri, tra mistero e ironia", durata: "circa 2 ore e 30", min: 10,
  premise: "Ogni sette anni i maestri dell'Accademia di Arcanta lanciano insieme i Sette Incantesimi che proteggono la torre. Stanotte, prima del rito, il rettore ha promesso di fare un nome: qualcuno ruba la scintilla magica degli studenti. Alle 23:20 il grande orologio si ferma, un lampo nero illumina la Torre della Luna e il rettore cade. Ognuno di voi è un mago, e ogni mago ha un incantesimo.",
  hl: ["Un caso Arcano: ogni giocatore è un mago con un incantesimo da lanciare durante la cena.", "Il marchio sul petto è la firma di un solo maestro, e l'orologio fermo quella di un'altra: troppo facile?", "Una lente che mostra il vero colore della magia, un gatto testimone e un fantasma bibliotecario che zittisce chi parla troppo."],
  powers: "Ognuno di voi conosce un incantesimo, descritto nella busta. Si lancia dalla scheda Serata passando il telefono, al massimo uno per portata. Usateli per leggere i pensieri degli altri maghi, per proteggervi, per zittire o per cambiare il voto finale.",
  dress: "Maghi e streghe: tuniche e mantelli lunghi, cappelli a punta, una bacchetta (va bene anche un bastoncino), una sciarpa del colore della propria scuola: viola l'Illusione, nero le Ombre, oro il Tempo, rosso il Fuoco, blu l'Acqua, bianco l'Aria, verde la Natura.",
  menu: "Antipasto: pane delle fate (focaccine alle erbe), formaggi e miele · Primo: zuppa del calderone (vellutata di zucca) · Secondo: arrosto del drago (arrosto al rosmarino con patate) · Dolce: torta delle stelle (crostata ai frutti di bosco) · «Pozione blu» (succo o cocktail con sciroppo di violetta) e tisane.",
  vittima: { nome: "Arcimaestro Corvin Valmoor", desc: "Rettore di Arcanta da quarant'anni. Severo, ironico, amatissimo dagli studenti. Stanotte avrebbe guidato il rito dei Sette Incantesimi, e aveva promesso di fare un nome." },
  art: `<path class="m" d="M8 140 H232"/><path d="M20 140 L58 120 L94 126 L118 140"/><path d="M140 140 V62 M164 140 V62"/><path class="a" d="M134 64 H170 L152 28 Z"/><rect class="a" x="148" y="80" width="8" height="12"/><path d="M164 104 H192 V140"/>
    <circle class="glow fg" cx="58" cy="36" r="12"/><path class="spark w" style="animation-duration:2.6s" d="M206 22 L196 44 L206 44 L192 70"/>
    <path class="tw a" d="M100 30 v8 M96 34 h8"/><path class="tw a" style="animation-delay:-1.2s" d="M222 96 v6 M219 99 h6"/><path class="tw a" style="animation-delay:-.6s" d="M30 70 v6 M27 73 h6"/>`,
  steps: [
    { k: "aperitivo", course: "Aperitivo", title: "Il banchetto delle sette lanterne",
      cine: [["castle", "Accademia di Arcanta, la torre sulle scogliere."], ["candles", "Sette lanterne per sette scuole di magia."]],
      read: "Benvenuti all'Accademia di Arcanta, la torre dei maghi sulle scogliere. Ogni sette anni, a mezzanotte, i maestri lanciano insieme i Sette Incantesimi che rinnovano le protezioni della torre. Stanotte è quella notte, e la Sala Grande è illuminata da sette lanterne, una per ogni scuola di magia.\nIl rettore, l'Arcimaestro Corvin Valmoor, alza il calice e fa un annuncio che gela la sala: «Prima del rito farò un nome. Qualcuno in questa torre ruba ciò che abbiamo di più prezioso». Poi sale nel suo studio, in cima alla Torre della Luna, a preparare il rito.\nOgnuno di voi è un mago e conosce un incantesimo: lo trovate nella busta, e si lancia dalla scheda Serata passando il telefono. Ognuno si presenti: nome, scuola di magia e che cosa pensa che intendesse il rettore." },
    { k: "delitto", course: "Il delitto", title: "Il fulmine nero",
      cine: [["clock", "23:20. Il grande orologio si ferma."], ["lightning", "Un lampo nero nella Torre della Luna."], ["question", "L'Arcimaestro Valmoor è morto."]],
      read: "Alle 23:00 la Sala Grande si svuota: chi va alla Prova di Mezzanotte, chi all'Osservatorio a vedere la cometa, chi a preparare il proprio incantesimo per il rito.\nAlle 23:20 il grande orologio della torre si ferma. Nello stesso istante un lampo nero illumina la finestra della Torre della Luna, e per un attimo tutte le protezioni di Arcanta tremano. Tre minuti dopo l'orologio riparte.\nAlle 23:25 Quercio, il custode, trova la porta dello studio aperta e il rettore a terra, senza vita, con un marchio nero sul petto.\nNessuno può lasciare la torre: senza il rettore il rito non si può compiere, e le protezioni si sono chiuse su di voi. Chi ha ucciso l'Arcimaestro è seduto a questa tavola." },
    { k: "atto", course: "Antipasto", title: "Il marchio dell'ombra",
      cine: [["cloche", "Pane delle fate, formaggi e miele."], ["eyes", "Tutti guardano il maestro delle Ombre."]],
      read: "Arrivano il pane delle fate e i formaggi, ma nessuno ha fame. Regola della serata: ognuno può tacere o mentire sui propri segreti, ma solo il colpevole può mentire su dove era e su cosa ha visto attorno al delitto. Da questa portata si possono lanciare gli incantesimi, uno a testa per portata.",
      clues: [
        "Sul petto del rettore c'è un marchio nero a forma di saetta: è il segno del Fulmine Nero, l'incantesimo più temuto della scuola delle Ombre. Ad Arcanta solo il maestro Morvan Ombra sa lanciarlo, e la settimana scorsa tutti l'hanno sentito litigare con il rettore.",
        "Il grande orologio della torre si è fermato dalle 23:20 alle 23:23, proprio mentre il lampo nero illuminava la finestra dello studio. Solo la maestra del Tempo, Ilaria, sa fermare il grande orologio."
      ] },
    { k: "atto", course: "Primo", title: "Il quaderno del rettore",
      cine: [["book", "Un quaderno aperto sullo scrittoio."], ["scroll", "Il registro della Prova di Mezzanotte."]],
      read: "Arriva la zuppa del calderone, fumante e appena luminosa. Sullo scrittoio del rettore è stato trovato il suo quaderno, e dalla Sala delle Prove è arrivato il registro dell'esame di stanotte.",
      clues: [
        "Il quaderno del rettore, aperto all'ultima pagina: «Sette studenti hanno perso la scintilla in un anno. Qualcuno pratica il Rito della Spoliazione, che strappa la scintilla dei giovani per restare giovane. Il rito è scritto solo nel Codice delle Scintille, nella Biblioteca Proibita, e la parola d'ordine la conoscono quattro maestri: Morvan, Selvaggia, Ilaria e Brann. Stanotte farò il nome».",
        "Il registro della Prova di Mezzanotte annota l'ora di ogni incantesimo, con la firma dei presenti. Dalle 23:00 alle 23:45 Morvan e Brann hanno esaminato Zefira, Ondina e Lorien senza mai lasciare la sala. Alle 23:20 Morvan stava lanciando una barriera d'ombra davanti a tutti. E il Fulmine Nero si lancia solo toccando il bersaglio con la mano."
      ] },
    { k: "atto", course: "Secondo", title: "La lente di luna",
      cine: [["moon", "La luna è alta: la lente mostra il vero colore della magia."], ["mask", "Qualcuno indossava un volto non suo."]],
      read: "Arriva l'arrosto del drago. La luna è alta, ed è il momento di guardare le cose per quello che sono davvero. Ecco gli ultimi indizi: dopo questi avete tutto quello che serve.",
      clues: [
        "Sotto la Lente di Luna di Aurelia, che mostra il vero colore di ogni magia, il marchio nero sul petto del rettore brilla di viola: il colore dell'Illusione. Era un'illusione dipinta sul corpo. Sotto non c'è nessuna ferita: il rettore è morto spento, con i capelli diventati bianchi, perché qualcuno gli ha strappato la scintilla. È il segno della Spoliazione.",
        "Grimaldello, il gatto del rettore, giura di aver visto la maestra Ilaria salire le scale della Torre della Luna alle 23:15. Ma venti studenti giurano che dalle 23:00 alle 23:40 Ilaria era con loro nell'Osservatorio a guardare la cometa, insieme ad Aurelia. Chi è salito dal rettore indossava il volto di Ilaria."
      ] },
    { k: "accuse", course: "Dolce", title: "Il consiglio dei maghi",
      cine: [["cake", "La torta delle stelle è servita."], ["vote", "Chi consegnerete al Consiglio dei Maghi?"]],
      read: "Arriva la torta delle stelle. Prima dell'alba il consiglio dei maghi deve scegliere chi consegnare al Consiglio. Chi vuole si alza e fa la sua accusa: chi, come e perché. Ricordate gli incantesimi che riguardano il voto. Poi si vota in segreto passando il telefono: ognuno tocca il proprio nome e sceglie il colpevole." },
    { k: "soluzione", course: "Caffè", title: "La soluzione" }
  ],
  sol: {
    chi: "selvaggia",
    movente: "Selvaggia Lume insegna ad Arcanta da sessant'anni e ne dimostra trenta. Da un anno, a ogni luna nuova, pratica il Rito della Spoliazione e ruba la scintilla degli studenti per restare giovane. Il rettore l'aveva scoperto e stanotte, prima del rito, avrebbe fatto il suo nome davanti a tutti e all'ispettore del Consiglio dei Maghi.",
    metodo: "A cena Ilaria le ha confidato che alle 23:20 avrebbe fermato il grande orologio per la cometa. Alle 23:15 Selvaggia ha preso con un'illusione il volto di Ilaria ed è salita nella Torre della Luna: il rettore ha aperto la porta alla sua erede. A orologio fermo ha compiuto la Spoliazione e gli ha strappato la scintilla. Poi gli ha dipinto sul petto l'illusione di un Fulmine Nero, la firma di Morvan, con un lampo nero e silenzioso alla finestra. È scesa invisibile per le scale, lasciando dietro di sé solo un profumo di violetta.",
    prove: [
      "Sotto la Lente di Luna il marchio è viola: un'illusione. Il rettore è morto per la Spoliazione, che è scritta solo nel Codice delle Scintille.",
      "Il Codice lo può aprire solo chi conosce la parola d'ordine della Biblioteca Proibita: Morvan, Selvaggia, Ilaria e Brann.",
      "Morvan e Brann erano alla Prova di Mezzanotte; Ilaria era nell'Osservatorio con venti studenti, quindi chi è salito alle 23:15 portava il suo volto per illusione.",
      "Ad Arcanta le illusioni le sanno fare solo Selvaggia e il suo apprendista Lorien, che era alla Prova. E Selvaggia insegna da sessant'anni con il volto di una trentenne."
    ],
    falsi: "Morvan è l'unico che sa lanciare il Fulmine Nero, ma il marchio era un'illusione e lui era alla Prova di Mezzanotte. Ilaria ha fermato l'orologio, ma dall'Osservatorio e per la cometa. Brann aveva litigato con il rettore, ed era con Morvan alla Prova. Lorien è apprendista di Illusione, ma non sa farle ed era alla Prova anche lui. Aurelia inventa le profezie, Quercio vende pozioni vietate, Ondina ha imbrogliato all'esame, Zefira vola di notte al villaggio, Pagina presta libri proibiti: segreti, non delitti."
  },
  chars: [
    { id: "selvaggia", n: "Selvaggia Lume", r: "La maestra di Illusione", core: 1, g: "f", killer: 1,
      pow: { n: "Sguardo dello specchio", t: "mind", u: 1, d: "Ogni specchio è una finestra: l'app ti mostra in privato una cosa che sa la persona che scegli." },
      pub: "Insegna Illusione ad Arcanta da sessant'anni, eppure ne dimostra trenta: «Un'illusione ben fatta», dice ridendo. Elegante, ironica, adorata dagli studenti. Conosce la parola d'ordine della Biblioteca Proibita, come gli altri tre maestri anziani.",
      look: "Abito viola, guanti lunghi, uno specchietto appeso alla cintura.",
      sec: "La tua giovinezza, che un tempo era davvero un'illusione, ora è rubata. Da un anno, a ogni luna nuova, compi il Rito della Spoliazione e strappi un po' di scintilla agli studenti mentre dormono. Il rettore l'aveva scoperto, e stanotte avrebbe fatto il tuo nome.",
      obj: ["Non farti scoprire.", "Far ricadere i sospetti su [[morvan]] o su [[ilaria]].", "Scoprire con il tuo incantesimo chi sa troppo."],
      know: ["A cena [[ilaria]] ti ha confidato che alle 23:20 avrebbe fermato il grande orologio per tre minuti, per far durare la cometa.", "[[morvan]] ha litigato con il rettore la settimana scorsa: voleva diventare rettore al suo posto.", "Il tuo apprendista [[lorien]] è un disastro con le illusioni, ma gli altri non lo sanno."],
      acts: [
        "Sii la maestra brillante e spiritosa. Racconta che alle 23:20 eri nella Galleria degli Specchi a preparare il tuo incantesimo per il rito. Fai notare a tutti che il Fulmine Nero è la firma di [[morvan]].",
        "Sul quaderno del rettore: «Quattro di noi conoscono la parola d'ordine, e io sono la prima a voler sapere chi è stato». Ricorda che il grande orologio può fermarlo solo [[ilaria]].",
        "Quando esce la lente di luna: «Un'illusione? Allora cercate chi sa farle: il mio apprendista [[lorien]] si esercita giorno e notte». Sul volto di Ilaria: «Forse era davvero lei, e gli studenti si sono confusi»."
      ],
      killer_info: {
        truth: "A cena Ilaria ti ha detto che alle 23:20 avrebbe fermato il grande orologio. Alle 23:15 hai preso il suo volto con un'illusione e sei salita nella Torre della Luna: il rettore ha aperto la porta alla sua erede. Alle 23:20, a orologio fermo, hai compiuto la Spoliazione e gli hai strappato la scintilla. Poi gli hai dipinto sul petto l'illusione di un Fulmine Nero, la firma di Morvan, con un lampo nero e senza rumore alla finestra. Sei scesa invisibile per le scale, lasciando solo un profumo di violetta, e sei tornata nella Galleria degli Specchi.",
        tips: "Sei l'unica che può mentire sul delitto. Hai due capri espiatori pronti: il Fulmine Nero di Morvan e l'orologio di Ilaria. Quando scopriranno che il marchio è un'illusione, punta su Lorien. Usa lo Sguardo dello specchio per capire chi ha notato qualcosa. Vinci se al voto finale non sei la più accusata."
      } },
    { id: "morvan", n: "Morvan Ombra", r: "Il maestro delle Ombre", core: 1, g: "m",
      pow: { n: "Mantello d'ombra", t: "shield", u: 1, d: "Ti avvolgi nelle ombre: il prossimo incantesimo lanciato contro di te (Lettura, Verità, Silenzio) non ha effetto. Si attiva in segreto." },
      pub: "Maestro delle Ombre, cupo e severo, vestito sempre di nero. È l'unico ad Arcanta capace di lanciare il Fulmine Nero, l'incantesimo più temuto della sua scuola. La settimana scorsa ha litigato con il rettore: lo hanno sentito urlare in tutta la torre.",
      look: "Mantello nero, guanti neri, una piccola lanterna sempre accesa alla cintura.",
      sec: "Hai paura del buio. Da sempre. Hai studiato le ombre per tenerle a bada, e dormi con la lanterna accesa.",
      obj: ["Dimostrare che il Fulmine Nero non è opera tua.", "Non far scoprire la tua paura del buio.", "Scoprire chi vuole incastrarti."],
      know: ["Il Fulmine Nero si lancia solo toccando il bersaglio con la mano, e lascia un odore di ferro bruciato.", "Dalle 23:00 alle 23:45 eri nella Sala delle Prove a esaminare [[zefira]], [[ondina]] e [[lorien]], insieme a [[brann]]. Alle 23:20 stavi lanciando una barriera d'ombra davanti a tutti.", "La settimana scorsa il rettore ti ha detto che non saresti mai diventato rettore: aveva già scelto [[ilaria]]."],
      acts: [
        "Quando parlano del Fulmine Nero, alzati offeso: «Il Fulmine Nero lascia odore di ferro bruciato». Chiedi a [[quercio]] che odore c'era nello studio.",
        "Ricorda che alle 23:20 eri alla Prova di Mezzanotte. Poi chiedi a [[ilaria]] perché il rettore avesse scelto proprio lei come erede.",
        "Chiedi ad [[aurelia]] di che colore era il marchio sotto la lente. Se qualcuno spegne una candela vicino a te, trattieni a fatica il panico."
      ] },
    { id: "ilaria", n: "Ilaria Tempo", r: "La maestra del Tempo", core: 1, g: "f",
      pow: { n: "Accelerare il tempo", t: "reveal", u: 1, d: "Fai correre le lancette: un indizio della prossima portata viene svelato subito a tutti." },
      pub: "Maestra del Tempo, precisa e gentile. Porta al collo una clessidra ed è l'unica che sa fermare il grande orologio della torre. Tutti dicono che il rettore la considerasse come una figlia.",
      look: "Abito color sabbia, clessidra al collo, orologio da taschino.",
      sec: "Il rettore ti aveva scelta come erede: dopo il rito avrebbe annunciato il tuo nome. Hai accettato, e non l'hai detto a nessuno.",
      obj: ["Spiegare l'orologio fermo senza rivelare troppo.", "Non far sapere che eri l'erede, finché non serve.", "Vendicare il rettore."],
      know: ["Alle 23:20 hai fermato il grande orologio per tre minuti, per far durare la cometa. Dalle 23:00 alle 23:40 eri nell'Osservatorio con venti studenti e [[aurelia]].", "A cena l'avevi detto solo a [[selvaggia]], che sedeva accanto a te.", "Ieri il rettore ti ha confidato: «So chi ruba le scintille. È qualcuno di cui ti fidi»."],
      acts: [
        "Quando parlano dell'orologio, resta calma: «Sì, l'ho fermato io. Ma non ero nella torre». Non dire ancora dove eri: chiedi prima a [[morvan]] dove era lui.",
        "Racconta cosa ti aveva confidato il rettore ieri. Chiedi a [[selvaggia]] e a [[brann]] quando sono entrati l'ultima volta nella Biblioteca Proibita.",
        "Quando esce la storia del gatto, racconta dell'Osservatorio e chiedi conferma ad [[aurelia]]. Poi chiedi alla tavola: «Chi sapeva che avrei fermato l'orologio?»."
      ] },
    { id: "brann", n: "Brann Fuoco", r: "Il maestro del Fuoco", core: 1, g: "m",
      pow: { n: "Prova del fuoco", t: "truth", u: 1, d: "Accendi una fiamma davanti a qualcuno: deve rispondere sinceramente a una tua domanda sì o no su un suo segreto (non sul delitto)." },
      pub: "Maestro del Fuoco, barba rossa e voce tonante. Stasera all'aperitivo ha litigato con il rettore, che voleva chiudere il corso di Fuoco dopo l'incendio dell'ala ovest.",
      look: "Gilet di cuoio, maniche bruciacchiate, un acciarino in tasca.",
      sec: "L'incendio dell'ala ovest l'hai causato tu, con un esperimento finito male. Hai lasciato che la colpa ricadesse su una studentessa, [[zefira]].",
      obj: ["Salvare il corso di Fuoco.", "Non far scoprire la verità sull'incendio.", "Trovare l'assassino prima che accusino [[morvan]]."],
      know: ["Dalle 23:00 alle 23:45 eri nella Sala delle Prove con [[morvan]] a esaminare [[zefira]], [[ondina]] e [[lorien]]: Morvan non è mai uscito.", "Il mese scorso, in una notte di luna nuova, hai visto una donna uscire dalla Biblioteca Proibita alle tre di notte. Non l'hai riconosciuta: ti è sembrata vecchissima, con i capelli bianchi.", "All'aperitivo il rettore ti ha detto: «Il fuoco non è il problema più grave di questa torre»."],
      acts: [
        "Sbotta: «Sì, ho litigato con il rettore, e allora? Il fuoco si accende, non si nasconde». Chiedi a [[morvan]] perché il rettore gli avesse detto di no.",
        "Conferma che Morvan era con te alla Prova di Mezzanotte. Racconta della donna vecchissima uscita dalla Biblioteca Proibita.",
        "Lancia la Prova del fuoco su chi ti sembra più falso. Se qualcuno parla dell'incendio, cambia argomento con un brindisi."
      ] },
    { id: "aurelia", n: "Aurelia Stellanera", r: "La maestra delle Stelle", core: 1, g: "f",
      pow: { n: "Carta celeste", t: "vision", u: 1, d: "Le stelle ti mostrano il futuro: l'app ti mostra in privato un indizio della prossima portata." },
      pub: "Maestra delle Stelle e della Divinazione, misteriosa e teatrale. Custodisce la Lente di Luna, un antico cristallo che mostra il vero colore di ogni magia: ogni scuola ha il suo.",
      look: "Scialle blu con le stelle, molti anelli, una lente di cristallo al collo.",
      sec: "Da dieci anni non vedi più niente nelle stelle. Le profezie le inventi la sera prima. La Lente di Luna, per fortuna, funziona da sola.",
      obj: ["Non far scoprire che le tue profezie sono inventate.", "Usare la Lente di Luna al momento giusto.", "Fare almeno una profezia drammatica a tavola."],
      know: ["Dalle 23:00 alle 23:40 eri nell'Osservatorio con [[ilaria]] e venti studenti, a guardare la cometa. Ilaria non si è mai allontanata.", "Sotto la Lente di Luna ogni scuola ha il suo colore: le Ombre sono nero-blu, il Fuoco rosso, il Tempo oro, l'Illusione viola.", "Stamattina [[selvaggia]] ti ha chiesto, ridendo, se la Lente di Luna vede anche attraverso le illusioni. Le hai risposto di sì."],
      acts: [
        "Fai una profezia drammatica: «Le stelle dicono che il colpevole siede a questa tavola». Poi chiedi a [[quercio]] cosa ha visto entrando nello studio.",
        "Annuncia che alla prossima portata, con la luna alta, esaminerai il marchio con la Lente di Luna. Spiega i colori delle scuole e chiedi a [[lorien]] quanto è bravo con le illusioni.",
        "Conferma che Ilaria era con te nell'Osservatorio. Racconta che cosa ti ha chiesto [[selvaggia]] stamattina sulla lente."
      ] },
    { id: "quercio", n: "Quercio", r: "Il custode della torre", core: 1, g: "m",
      pow: { n: "Radici in ascolto", t: "mind", u: 2, d: "Le piante della torre hanno sentito tutto: l'app ti mostra in privato una cosa che sa la persona che scegli." },
      pub: "Custode e giardiniere di Arcanta, un vecchio druido con la barba piena di foglie. Parla con le piante e le piante, giura, gli rispondono. È stato lui a trovare il rettore.",
      look: "Mantello verde, barba con foglie, un bastone nodoso.",
      sec: "In cantina distilli di nascosto pozioni di mandragora, severamente vietate, e le vendi agli studenti prima degli esami.",
      obj: ["Non far scoprire la distilleria.", "Raccontare bene che cosa hai trovato nello studio.", "Usare le radici per scoprire due segreti."],
      know: ["Alle 23:20 hai visto il lampo nero dal cortile e sei corso su. Sulle scale hai sentito un fruscio di seta e un profumo di violetta, ma non c'era nessuno.", "Alle 23:25 hai trovato la porta dello studio aperta e il rettore a terra. Il marchio sul petto non aveva nessun odore: niente ferro bruciato.", "I capelli del rettore erano diventati bianchi in una notte, come quelli di chi ha perso la propria scintilla."],
      acts: [
        "Racconta come hai trovato il rettore, con la calma di un vecchio druido. Chiedi a [[morvan]] se il Fulmine Nero lascia un odore.",
        "Racconta del fruscio e del profumo sulle scale. Chiedi a [[pagina]] chi entra di notte nella Biblioteca Proibita.",
        "Usa le Radici in ascolto, se ti restano. Poi chiedi alla tavola chi, tra voi, profuma di violetta."
      ] },
    { id: "ondina", n: "Ondina", r: "La studentessa dell'Acqua", core: 1, g: "f",
      pow: { n: "Pioggia improvvisa", t: "free", u: 1, d: "Fai piovere su un discorso: interrompi un'accusa o una difesa in corso, che va rimandata alla portata successiva. Si lancia annunciandolo ad alta voce." },
      pub: "La studentessa più brillante dell'Accademia, maga dell'Acqua. Da un mese però è pallida e stanca, e la sua magia non funziona più come prima.",
      look: "Abito azzurro, capelli raccolti con un nastro, una boccetta d'acqua al collo.",
      sec: "Alla Prova di Mezzanotte hai imbrogliato: la boccetta al collo contiene una pozione di mandragora comprata da [[quercio]].",
      obj: ["Superare la serata senza far scoprire la pozione.", "Capire che cosa ti sta spegnendo.", "Aiutare a trovare l'assassino del rettore."],
      know: ["Dalle 23:00 alle 23:45 eri alla Prova di Mezzanotte con [[zefira]] e [[lorien]], esaminati da [[morvan]] e [[brann]].", "L'ultima notte di luna nuova ti sei svegliata e hai visto una donna vecchissima, con i capelli bianchi, china sul tuo letto. Poi è sparita, e la mattina dopo non riuscivi più a far bollire nemmeno una tazza d'acqua.", "Il rettore ti aveva chiesto di tenere un diario della tua stanchezza: «Mi serve una prova»."],
      acts: [
        "Mostrati stanca ma decisa. Chiedi a [[ilaria]] se il tempo può far invecchiare qualcuno.",
        "Quando esce il quaderno del rettore, racconta della donna vecchissima china sul tuo letto. Chiedi a [[zefira]] se anche lei si sente più debole.",
        "Chiedi a [[selvaggia]] e ad [[aurelia]] come si fa a restare giovani per sempre. Usa la Pioggia improvvisa se un'accusa ti sembra sbagliata."
      ] },
    { id: "zefira", n: "Zefira", r: "La studentessa dell'Aria", core: 1, g: "f",
      pow: { n: "Vento indiscreto", t: "free", u: 1, d: "Il vento ti porta le parole: per una portata puoi ascoltare una conversazione privata, e nessuno può mandarti via. Si lancia annunciandolo." },
      pub: "Studentessa di magia dell'Aria, ribelle e insofferente alle regole. L'anno scorso è stata punita per l'incendio dell'ala ovest, e giura di essere innocente.",
      look: "Mantello bianco, stivali, capelli spettinati dal vento.",
      sec: "Di notte esci in volo dalla torre per andare al villaggio da un ragazzo senza magia. Se si sa, vieni espulsa.",
      obj: ["Non far scoprire i voli notturni.", "Dimostrare che l'incendio non era colpa tua.", "Scoprire chi ha ucciso il rettore, che ti aveva difesa."],
      know: ["Alle 23:20 eri alla Prova di Mezzanotte e [[morvan]] stava esaminando proprio te: non si è mai mosso.", "Dalla finestra della Sala delle Prove hai visto il lampo nero sulla Torre della Luna. Un vero Fulmine Nero fa tremare i vetri: questo non ha fatto nessun rumore.", "La notte dell'incendio hai visto [[brann]] uscire di corsa dall'ala ovest con le maniche fumanti."],
      acts: [
        "Fai la ribelle: «In questa torre si punisce sempre la persona sbagliata». Chiedi a [[brann]] dove era la notte dell'incendio.",
        "Racconta del lampo senza rumore. Conferma che Morvan era davanti a te alla Prova.",
        "Usa il Vento indiscreto su una conversazione sospetta. Poi chiedi a [[lorien]] se un'illusione fa rumore."
      ] },
    { id: "lorien", n: "Lorien", r: "L'apprendista di Illusione", core: 1, g: "m",
      pow: { n: "Doppio illusorio", t: "double", u: 1, d: "La tua illusione vota con te: al voto finale il tuo voto vale doppio. Si attiva in segreto, prima di votare." },
      pub: "Apprendista della maestra Selvaggia e unico studente di Illusione dell'Accademia. Timido, distratto, adora la sua maestra.",
      look: "Tunica viola sgualcita, occhiali tondi, un mazzo di carte in tasca.",
      sec: "Sei un disastro con le illusioni: ti riescono solo i trucchi con le carte, e la tua maestra ti copre da due anni.",
      obj: ["Non far scoprire che non sai fare illusioni.", "Difendere la tua maestra.", "Capire perché la tua maestra è strana a ogni luna nuova."],
      know: ["Dalle 23:00 alle 23:45 eri alla Prova di Mezzanotte, esaminato da [[morvan]] e [[brann]].", "Ad Arcanta solo due persone sanno fare illusioni: tu e la tua maestra [[selvaggia]]. E tu sei negato.", "A ogni luna nuova [[selvaggia]] annulla la lezione e si chiude nella Galleria degli Specchi. Profuma sempre di violetta."],
      acts: [
        "Fai lo studente timido e difendi la tua maestra [[selvaggia]] da ogni sospetto. Fai un trucco con le carte a [[pagina]].",
        "Conferma che eri alla Prova di Mezzanotte. Se si parla della Biblioteca, racconta che la tua maestra a ogni luna nuova si chiude nella Galleria degli Specchi.",
        "Quando esce la lente di luna, entra nel panico: «Io non so fare illusioni, lo giuro!». Se qualcuno parla del profumo di violetta, ammetti a malincuore chi lo porta."
      ] },
    { id: "pagina", n: "Pagina", r: "Lo spirito della Biblioteca", core: 1, g: "f",
      pow: { n: "Silenzio di biblioteca", t: "silence", u: 1, d: "«Sssh!»: la persona che scegli, fino alla prossima portata, può solo sussurrare e non può accusare nessuno." },
      pub: "Il fantasma della bibliotecaria di Arcanta, morta trecento anni fa e ancora affezionata ai suoi libri. Di solito non lascia la Biblioteca, ma nella Notte dei Sette Incantesimi gli spiriti possono girare per la torre.",
      look: "Veli bianchi o grigi, occhiali sulla punta del naso, un libro sotto il braccio.",
      sec: "Presti i libri proibiti agli studenti in cambio di caramelle al miele. Ne hai già prestati undici.",
      obj: ["Non far scoprire i prestiti proibiti.", "Proteggere i tuoi libri.", "Zittire almeno una persona troppo rumorosa."],
      know: ["Nella Biblioteca Proibita si entra solo dicendo la parola d'ordine, che conoscono quattro maestri: [[morvan]], [[selvaggia]], [[ilaria]] e [[brann]].", "Quest'anno il Codice delle Scintille è stato aperto tre volte, sempre a luna nuova. Chi diceva la parola d'ordine aveva una voce di donna.", "Il Codice descrive il Rito della Spoliazione: chi lo compie strappa la scintilla di un altro mago e ne ruba gli anni."],
      acts: [
        "Lamentati del rumore a tavola. Chiedi a [[lorien]] perché ha sempre le mani piene di carte.",
        "Quando esce il quaderno, spiega chi conosce la parola d'ordine e quante volte è stato aperto il Codice. Chiedi a [[ilaria]] e a [[selvaggia]] dove erano nelle notti di luna nuova.",
        "Usa il Silenzio di biblioteca su chi parla troppo. Poi spiega che cosa fa il Rito della Spoliazione a chi lo compie."
      ] },
    { id: "grimaldello", n: "Grimaldello", r: "Il gatto del rettore", core: 0, g: "m",
      pow: { n: "Sesto senso felino", t: "vision", u: 1, d: "Senti le cose prima che accadano: l'app ti mostra in privato un indizio della prossima portata." },
      pub: "Il gatto nero e parlante del rettore, suo famiglio da vent'anni. Snob, pigro, dorme ovunque.",
      look: "Orecchie da gatto, coda, un fiocco nero al collo.",
      sec: "Ogni giorno rubi il pesce dalla cucina di Madama Pentola.",
      obj: ["Farti accarezzare da tutti.", "Non far scoprire i furti di pesce.", "Vendicare il tuo padrone."],
      know: ["Alle 23:15 hai visto la maestra Ilaria salire le scale della Torre della Luna. Strano: profumava di violetta, e Ilaria profuma di sabbia di clessidra."],
      acts: ["Fai le fusa a [[ilaria]], poi soffiale contro.", "Racconta che cosa hai visto alle 23:15 sulle scale, e che profumo c'era.", "Indica il colpevole con la zampa e miagola forte."] },
    { id: "pentola", n: "Madama Pentola", r: "La cuoca dell'Accademia", core: 0, g: "f",
      pow: { n: "Brodo della verità", t: "truth", u: 1, d: "Servi un brodo incantato: chi scegli deve rispondere sinceramente a una tua domanda sì o no su un suo segreto (non sul delitto)." },
      pub: "Cuoca-strega dell'Accademia: tutto quello che cucina è leggermente incantato.",
      look: "Grembiule a fiori, mestolo di legno, cuffia storta.",
      sec: "La zuppa di stasera è venuta troppo incantata: fa ridere senza motivo. Non l'hai detto a nessuno.",
      obj: ["Far assaggiare a tutti la tua cucina.", "Scoprire chi ruba il pesce.", "Usare il Brodo della verità."],
      know: ["Stamattina la maestra Selvaggia ti ha chiesto una tisana contro la vecchiaia. Contro la vecchiaia! Lei che ne dimostra trenta."],
      acts: ["Servi da bere e chiedi a [[brann]] di non bruciare niente.", "Racconta della tisana che ti ha chiesto la maestra Selvaggia.", "Chiedi a [[quercio]] che cosa nasconde in cantina."] },
    { id: "barnabo", n: "Barnabò Pergamena", r: "L'ispettore del Consiglio dei Maghi", core: 0, g: "m",
      pow: { n: "Sigillo del Consiglio", t: "double", u: 1, d: "Il Consiglio pesa più degli altri: al voto finale il tuo voto vale doppio. Si attiva in segreto, prima di votare." },
      pub: "Ispettore del Consiglio dei Maghi, invitato per assistere al rito. Pignolo, pieno di moduli e di timbri.",
      look: "Cappello a cilindro, pergamene sotto il braccio, un timbro al collo.",
      sec: "Hai perso la bacchetta in viaggio e stasera usi un mestolo dipinto di nero.",
      obj: ["Far compilare un modulo a tutti.", "Non far scoprire il mestolo.", "Portare al Consiglio il vero colpevole."],
      know: ["Il rettore ti aveva scritto: «Venite stanotte. Vi consegnerò una maga che ruba la giovinezza agli studenti»."],
      acts: ["Chiedi a tutti di compilare (a voce) un modulo con nome, scuola e alibi.", "Leggi ad alta voce la lettera del rettore.", "Annuncia che il Consiglio rispetterà il voto della tavola."] },
    { id: "aldebrando", n: "Sir Aldebrando", r: "Il fantasma del fondatore", core: 0, g: "m",
      pow: { n: "Attraversare i muri", t: "free", u: 1, d: "Per una portata puoi alzarti e sederti accanto a chiunque per ascoltare una conversazione privata, e nessuno può mandarti via. Si lancia annunciandolo." },
      pub: "Il fantasma del fondatore di Arcanta, vissuto mille anni fa. Esce solo nella Notte dei Sette Incantesimi, e si lamenta di come è cambiata la scuola.",
      look: "Veli grigi, una corona storta, catene di cartone.",
      sec: "Non hai fondato tu Arcanta: l'ha fondata tua moglie, e tu ti sei preso il merito.",
      obj: ["Ricordare a tutti com'era Arcanta ai tuoi tempi.", "Non far scoprire chi l'ha fondata davvero.", "Raccontare la leggenda della Spoliazione."],
      know: ["Mille anni fa un maestro di Arcanta praticò il Rito della Spoliazione: restava giovane, ma ogni tanto la sua vera età gli affiorava sul volto, come una crepa in uno specchio."],
      acts: ["Lamentati di come erano migliori i tuoi tempi. Chiedi a [[pagina]] se si ricorda di te.", "Racconta la leggenda del maestro che rubava gli anni.", "Proclama con solennità il nome che sceglierebbe il fondatore."] }
  ],
  extraPow: [
    { n: "Scintilla nascente", t: "vision", u: 1, d: "La tua scintilla è giovane e vede lontano: l'app ti mostra in privato un indizio della prossima portata." },
    { n: "Orecchio di gufo", t: "mind", u: 1, d: "Il tuo gufo ha ascoltato tutto: l'app ti mostra in privato una cosa che sa la persona che scegli." }
  ],
  extra: [
    { r: "Matricola del primo anno", pub: "Al primo anno, alla prima Notte dei Sette Incantesimi: tutto ti emoziona.", sec: "Hai trasformato per sbaglio il tuo compagno di stanza in un rospo, e non sai come farlo tornare.", obj: ["Fare tre domande da matricola ai maestri.", "Usare il tuo incantesimo almeno una volta."], acts: ["Chiedi a {{r1}} come si diventa maestri.", "Chiedi a {{r2}} dove era alle 23:20.", "Fai la tua accusa citando almeno due indizi."] },
    { r: "Alchimista di passaggio", pub: "Venditore ambulante di pozioni, ospite della torre per una notte.", sec: "Metà delle tue pozioni è acqua colorata.", obj: ["Vendere (a parole) una pozione a qualcuno.", "Scoprire chi compra pozioni di nascosto."], acts: ["Offri a {{r1}} una pozione contro i sospetti.", "Chiedi a {{r2}} se ha mai bevuto qualcosa per sembrare più giovane.", "Dichiara quale pozione servirebbe all'assassino."] },
    { r: "Bardo dell'Accademia", pub: "Il cantastorie dell'Accademia: mette tutto in rima.", sec: "Hai scritto una ballata che prendeva in giro il rettore.", obj: ["Comporre una rima sul delitto.", "Raccogliere i pettegolezzi della serata."], acts: ["Chiedi a {{r1}} un ricordo del rettore.", "Chiedi a {{r2}} chi ci guadagna dalla sua morte.", "Canta i versi finali con il nome del colpevole."] }
  ]
});
