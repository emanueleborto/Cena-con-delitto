(window.CASI = window.CASI || []).push({
  id: "vigilanti", code: "Z", genre: "Supereroi", acc: "#62b6ff", fx: "sparkle", world: "altrove", year: 2031, arcano: 1,
  title: "Il gala dei Vigilanti",
  sub: "Milano 2031, l'ultimo gala della Lega dei supereroi e l'unico eroe invulnerabile del mondo, colpito a morte.",
  place: "Torre Aurora, attico della Lega dei Vigilanti (Milano)",
  era: "Settembre 2031", tone: "Giallo supereroistico con poteri", durata: "circa 2 ore e 30", min: 10,
  premise: "Da vent'anni la Lega dei Vigilanti protegge Milano. Stasera, all'ultimo piano della Torre Aurora, si festeggia il ritiro di Capitan Aurora, l'eroe invulnerabile, che a mezzanotte nominerà il suo successore. Ma Aurora ha un altro annuncio: c'è una talpa nella Lega, venduta alla Mano Grigia. Alle 22:40 l'eroe che nessuna arma poteva ferire viene trovato morto nel caveau. Ognuno di voi è un vigilante, con il suo potere.",
  hl: ["Un caso Arcano: ogni giocatore è un supereroe con un potere da attivare durante la cena.", "Un'indagine sui poteri: per risolvere il caso bisogna capire quale potere è stato usato per ogni passo del delitto.", "Telecamere accecate, un caveau che si apre con gli occhi della vittima e una talpa che ha tradito tre volte."],
  powers: "Ogni vigilante ha un potere, descritto nella busta: si usa dalla scheda Serata passando il telefono, al massimo una volta per portata. Ci sono poteri per leggere i pensieri, vedere il futuro, costringere alla verità, zittire, proteggersi e pesare di più nel voto.",
  dress: "Supereroi: mantelli, maschere, tute colorate, simboli sul petto, occhiali a specchio, guanti. Chi non ha un costume è in «identità segreta»: abito da sera e occhiali.",
  menu: "Antipasto: mondeghili e tartine · Primo: risotto allo zafferano · Secondo: cotoletta alla milanese · Dolce: torta paradiso con crema · Caffè e amaro.",
  vittima: { nome: "Capitan Aurora", desc: "Il più grande eroe d'Italia: vola, è invulnerabile, ha salvato Milano cento volte. Cinquant'anni, mantello dorato, sorriso da manifesto. Stasera va in pensione." },
  art: `<path class="m" d="M8 140 H232"/><path d="M96 140 V30 h48 V140"/><path class="m" d="M108 40 v90 M120 40 v90 M132 40 v90"/><path class="a" d="M88 30 h64 l-8 -10 h-48 Z"/>
    <path d="M40 140 V90 h30 V140 M170 140 V76 h40 V140"/><rect class="glow fa" x="178" y="86" width="6" height="8"/><rect class="glow fa" style="animation-delay:-1s" x="192" y="100" width="6" height="8"/>
    <g class="float"><path class="w" d="M176 30 l14 -8 l14 8 l-14 22 Z"/><path class="a" d="M190 22 v30"/></g><path class="spark a" style="animation-duration:2.6s" d="M40 40 l10 10 M50 40 l-10 10"/><circle class="glow fg" cx="34" cy="24" r="6"/>`,
  steps: [
    { k: "aperitivo", course: "Aperitivo", title: "L'ultimo gala di Aurora",
      cine: [["stars", "Milano, 2031. Le luci della città."], ["toast", "Champagne all'ultimo piano della Torre Aurora."]],
      read: "Benvenuti all'ultimo piano della Torre Aurora, quartier generale della Lega dei Vigilanti! Stasera, sopra le luci di Milano, si festeggia il ritiro di Capitan Aurora: vent'anni da eroe, nessuna ferita, mai una sconfitta. A mezzanotte nominerà il suo successore e consegnerà la Medaglia dell'Alba.\nA cena però ha detto, serissimo: «Prima della medaglia, smaschererò la talpa che ha venduto la Lega alla Mano Grigia».\nOgnuno di voi è un vigilante e ha un potere: lo trovate nella busta, e si usa dalla scheda Serata, passando il telefono. La torre è in isolamento di sicurezza fino all'alba. Ognuno si presenti: nome da eroe, potere pubblico, e cosa pensa del successore." },
    { k: "delitto", course: "Il delitto", title: "Il caveau stellare",
      cine: [["clock", "22:30. Aurora scende nel caveau."], ["blackout", "22:35. Le telecamere si spengono."], ["body", "Capitan Aurora è morto."]],
      read: "Alle 22:30 Aurora si alza: «Vado a prendere la Medaglia dell'Alba nel caveau». Scende al piano blindato.\nAlle 22:35 tutti gli schermi della torre si spengono insieme: un impulso elettromagnetico ha accecato le telecamere. Qualcuno ride, qualcuno guarda Scintilla.\nAlle 22:55 la Lega scende a cercarlo. Capitan Aurora è a terra nel caveau, il mantello dorato aperto sul pavimento. Nel petto ha una scheggia nera e opaca: un frammento di Stella Nera, l'unica materia al mondo che poteva ferirlo.\nLa torre è sigillata. L'eroe invulnerabile è morto, e chi l'ha ucciso è seduto a questa tavola." },
    { k: "atto", course: "Antipasto", title: "La Stella Nera",
      cine: [["cloche", "Mondeghili e tartine."], ["alarm", "Isolamento di sicurezza."]],
      read: "Il Direttore della Lega attiva il protocollo: nessuno lascia la torre. Regola della serata: ognuno può tacere o mentire sui propri segreti, ma solo l'assassino può mentire su dove era e cosa ha visto attorno al delitto. I poteri si possono usare da questa portata.",
      clues: [
        "La Stella Nera era chiusa nella cassaforte interna del caveau, che si apre solo con la retina di Capitan Aurora o con quella del Direttore. La cassaforte è aperta. Il colpo è stato dato alle 22:40.",
        "Alle 22:35 un impulso elettromagnetico ha spento tutte le telecamere della torre per venti minuti. In tutta la Lega, una sola vigilante sa generare impulsi elettrici: Scintilla."
      ] },
    { k: "atto", course: "Primo", title: "Gli occhi della vittima",
      cine: [["key", "Il registro del caveau."], ["magnifier", "Qualcosa nello scarico dei rifiuti."]],
      read: "Arriva il risotto allo zafferano. Il Direttore ha recuperato il registro della porta del caveau, e qualcuno ha frugato nello scarico dei rifiuti del piano blindato...",
      clues: [
        "Registro della porta del caveau: alle 22:36 aperta con la retina di Capitan Aurora, che entra. Alle 22:38 aperta di nuovo dall'esterno, ancora con la retina di Capitan Aurora. Ma i sensori interni dicono che a quell'ora Aurora era già dentro. Qualcuno, fuori, aveva i suoi occhi.",
        "Nello scarico dei rifiuti c'è un piccolo disturbatore elettromagnetico, con inciso il simbolo della Mano Grigia: una mano aperta. L'impulso delle 22:35 l'ha generato lui, non un potere. Chiunque poteva accenderlo."
      ] },
    { k: "atto", course: "Secondo", title: "Tre tradimenti",
      cine: [["letter", "Un appunto nel mantello di Aurora."], ["eyes", "Lo scanner non si lascia ingannare."]],
      read: "Arriva la cotoletta. Il Direttore ha trovato un appunto nel mantello di Aurora, e il costruttore del caveau ha risposto alla chiamata d'emergenza. Ecco gli ultimi indizi: dopo questi avete tutto quello che serve.",
      clues: [
        "L'appunto di Aurora: «La talpa ha tradito tre volte. Napoli: c'eravamo io, Camaleonte, Gelo e Lampo. Torino: io, Camaleonte, Scintilla e Titania. Genova: io, Camaleonte, Miraggio e Spettro. A mezzanotte lo dico a tutti».",
        "Il costruttore del caveau certifica: lo scanner della retina riconosce ologrammi e illusioni, e non si lascia ingannare. Si apre solo con un occhio vero e vivo, identico a quello registrato."
      ] },
    { k: "accuse", course: "Dolce", title: "Prima della medaglia",
      cine: [["cake", "La torta paradiso."], ["vote", "Chi è la talpa?"]],
      read: "Arriva la torta paradiso. A mezzanotte qualcuno doveva ricevere la Medaglia dell'Alba: ora tocca a voi decidere chi mandare in prigione. Chi vuole si alza e fa la sua accusa: chi, come e perché. Ricordate i poteri che riguardano il voto. Poi si vota in segreto passando il telefono: ognuno tocca il proprio nome e sceglie il colpevole." },
    { k: "soluzione", course: "Caffè", title: "La soluzione" }
  ],
  sol: {
    chi: "camaleonte",
    movente: "Camaleonte è la talpa della Mano Grigia: ha venduto le missioni di Napoli, Torino e Genova. Aurora l'aveva scoperta e a mezzanotte l'avrebbe smascherata davanti a tutti. Per lei voleva dire il carcere di massima sicurezza e la vendetta della Mano Grigia.",
    metodo: "Alle 22:35 Camaleonte ha acceso il disturbatore della Mano Grigia per accecare le telecamere. Con il suo potere ha copiato alla perfezione il volto e gli occhi di Aurora, si è messa un mantello dorato uguale al suo e alle 22:38 ha aperto il caveau dall'esterno ed è entrata. Ha aperto la cassaforte interna con la retina copiata, ha preso la Stella Nera e alle 22:40 ha colpito Aurora, che si è voltato verso se stesso senza capire. Poi ha gettato il disturbatore nello scarico ed è tornata alla festa.",
    prove: [
      "Il caveau è stato aperto dall'esterno con la retina di Aurora mentre lui era dentro: serviva qualcuno capace di copiare i suoi occhi.",
      "Lo scanner non si inganna con ologrammi o illusioni: Miraggio non poteva farlo, serviva un occhio vero, come quello di una mutaforma.",
      "Le telecamere le ha spente un disturbatore, non Scintilla.",
      "Camaleonte è l'unica presente in tutte e tre le missioni tradite."
    ],
    falsi: "Scintilla era sospettata per l'impulso, ma l'ha generato un disturbatore. Miraggio crea illusioni, che lo scanner riconosce. Spettro attraversa i muri, ma non le porte blindate del caveau. Il Direttore poteva aprire la cassaforte, ma alle 22:38 era al telefono con il Ministero. Alba, la figlia di Aurora, voleva la medaglia; Lampo ha perso i poteri a metà; Titania è segretamente candidata sindaca; Gelo ha un'identità segreta che nessuno conosce."
  },
  chars: [
    { id: "camaleonte", n: "Camaleonte", r: "La mutaforma", core: 1, g: "f", killer: 1,
      pow: { n: "Cambio di pelle", t: "shield", u: 1, d: "Cambi pelle al momento giusto: il prossimo potere usato contro di te non ha effetto. Si attiva in segreto." },
      pub: "Sofia Marini, in arte Camaleonte. Il suo potere, dice, è modesto: cambia il colore dei capelli e qualche lineamento, per le missioni sotto copertura. È nella Lega da dodici anni.",
      look: "Tuta verde iridescente, guanti, capelli che cambiano colore (una parrucca o un foulard).",
      sec: "Il tuo potere è molto più forte di quanto dici: puoi copiare chiunque alla perfezione, occhi compresi, per qualche minuto. E sei la talpa della Mano Grigia da tre anni.",
      obj: ["Non farti scoprire.", "Far ricadere i sospetti su [[scintilla]], [[miraggio]] o [[direttore]].", "Usare il Cambio di pelle per non farti leggere nel pensiero."],
      know: ["[[scintilla]] è l'unica a generare impulsi elettrici: tutti la guardano già.", "[[miraggio]] crea illusioni perfette: «chi meglio di lui può ingannare uno scanner?».", "Il [[direttore]] è l'unico, oltre ad Aurora, che può aprire la cassaforte interna."],
      acts: [
        "Fai la vigilante modesta: «Io cambio solo il colore dei capelli». Racconta che durante il blackout eri al bar a parlare con gli ospiti. Fai notare che [[scintilla]] controlla l'elettricità.",
        "Sul registro del caveau, suggerisci che [[miraggio]] può aver creato un'illusione di Aurora. Sul disturbatore: «Chiunque lavori per la Mano Grigia».",
        "Sull'appunto delle missioni: «In quelle missioni eravamo in tanti, e io ero sempre in seconda linea». Ricorda che il [[direttore]] poteva aprire la cassaforte. Usa il Cambio di pelle quando serve."
      ],
      killer_info: {
        truth: "Alle 22:35 hai acceso il disturbatore della Mano Grigia. Hai copiato volto e occhi di Aurora, ti sei messa un mantello dorato uguale al suo e alle 22:38 hai aperto il caveau dall'esterno, hai aperto la cassaforte interna con la stessa retina e hai preso la Stella Nera. Alle 22:40 Aurora si è voltato e si è visto davanti se stesso: l'hai colpito. Hai gettato il disturbatore nello scarico e alle 22:46 eri di nuovo al bar.",
        tips: "Sei l'unica che può mentire sul delitto. Tutti pensano che il tuo potere sia debole: è il tuo travestimento migliore. Vinci se al voto finale non sei la più accusata."
      } },
    { id: "scintilla", n: "Scintilla", r: "La vigilante elettrica", core: 1, g: "f",
      pow: { n: "Scarica", t: "reveal", u: 1, d: "Riaccendi i monitor della torre: un indizio della prossima portata viene svelato subito a tutti." },
      pub: "Elettra Bassi, in arte Scintilla. Controlla l'elettricità, accende le città durante i blackout. Impulsiva, simpatica, sempre carica.",
      look: "Tuta nera con saette gialle, capelli elettrici, guanti isolanti.",
      sec: "Due anni fa hai causato per errore un blackout in tutta Milano durante una missione: la Lega l'ha coperto.",
      obj: ["Dimostrare che l'impulso non l'hai generato tu.", "Non far scoprire il vecchio blackout.", "Usare la Scarica quando l'indagine si blocca."],
      know: ["Dalle 22:30 alle 22:45 eri sulla terrazza a fare foto con gli ospiti: il tuo potere lascia odore di ozono, e stasera non hai usato una sola scintilla.", "Un impulso come quello delle 22:35 lo può generare anche un piccolo apparecchio, se si sa dove comprarlo."],
      acts: [
        "Fai la vigilante esuberante: accendi (a parole) le candele con un dito. Chiedi a [[lampo]] quanto ci ha messo a scendere.",
        "Quando tutti ti guardano per l'impulso, difenditi: eri sulla terrazza. Spiega che un apparecchio può fare lo stesso.",
        "Usa la Scarica per svelare un indizio. Se scoprono il vecchio blackout, ammettilo: «Ho imparato a controllarmi»."
      ] },
    { id: "spettro", n: "Spettro", r: "L'intangibile", core: 1, g: "m",
      pow: { n: "Attraverso i muri", t: "free", u: 1, d: "Per una portata attraversi i muri: puoi avvicinarti a una conversazione privata e ascoltarla, e nessuno può mandarti via." },
      pub: "Davide Neri, in arte Spettro. Attraversa muri, porte, pavimenti. Silenzioso, ironico, compare quando meno te lo aspetti.",
      look: "Tuta grigia, cappuccio, trucco pallido.",
      sec: "Il tuo potere non funziona sulle porte blindate rinforzate, come quella del caveau: non l'hai mai detto a nessuno.",
      obj: ["Usare il potere per ascoltare un segreto.", "Non far scoprire il limite del tuo potere, se possibile.", "Trovare la talpa."],
      know: ["Dalle 22:30 eri sul tetto della torre a controllare il perimetro: alle 22:35 hai visto le luci delle telecamere spegnersi tutte insieme, e sei sceso attraverso i pavimenti per capire cosa succedeva.", "Alle 22:37, attraversando il soffitto del piano blindato, hai visto nel corridoio del caveau una figura con il mantello dorato di Aurora. Ma Aurora era già dentro: lo avevi visto entrare nel caveau un minuto prima."],
      acts: [
        "Compari all'improvviso dietro qualcuno. Chiedi a [[titania]] perché ha fatto così tante foto con il sindaco.",
        "Racconta cosa hai visto alle 22:35 e alle 22:37: un secondo Aurora nel corridoio. Se ti chiedono del caveau, puoi rifiutarti di rispondere.",
        "Se ti accusano di essere entrato nel caveau, rivela il limite del tuo potere: le porte blindate non le attraversi. Poi accusa il colpevole."
      ] },
    { id: "sibilla", n: "Sibilla", r: "La telepate", core: 1, g: "f",
      pow: { n: "Telepatia", t: "mind", u: 2, d: "Leggi la mente: l'app ti mostra in privato una cosa che sa il vigilante che scegli." },
      pub: "Dott.ssa Irene Sibilla, psichiatra e telepate. Legge i pensieri di superficie, quelli che si pensano forte. Parla piano e guarda dentro le persone.",
      look: "Tailleur bianco, occhiali, tempie argentate, diadema sottile.",
      sec: "Da mesi non riesci a leggere i pensieri di Camaleonte: la sua mente cambia forma come il suo corpo. Non l'hai detto per non allarmare nessuno.",
      obj: ["Usare la Telepatia due volte.", "Non far scoprire chi non riesci a leggere.", "Trovare la talpa prima di mezzanotte."],
      know: ["Alle 22:35, quando si sono spenti gli schermi, eri al buffet con [[luce]], a parlare del successore. Il [[direttore]] si è allontanato subito per una telefonata.", "A cena hai colto un pensiero di Aurora: «Tre missioni, un solo nome»."],
      acts: [
        "Fai la telepate calma. Chiedi a [[camaleonte]] di pensare forte a un numero, poi cambia discorso senza dire se l'hai letto.",
        "Conferma il tuo alibi al buffet. Usa la Telepatia su chi ti sembra più nervoso.",
        "Racconta il pensiero di Aurora colto a cena. Se ti chiedono chi non riesci a leggere, puoi rifiutarti, ma non mentire."
      ] },
    { id: "titania", n: "Titania", r: "La vigilante più forte", core: 1, g: "f",
      pow: { n: "Pelle d'acciaio", t: "shield", u: 1, d: "Resisti a tutto: il prossimo potere usato contro di te non ha effetto. Si attiva in segreto." },
      pub: "Rita Colombo, in arte Titania. Solleva tram, ferma camion, piega le sbarre. Dopo Aurora, è la più forte della Lega.",
      look: "Armatura (anche di cartone), mantello rosso, bracciali.",
      sec: "Ti candiderai a sindaca di Milano il mese prossimo: per questo vuoi la Medaglia dell'Alba.",
      obj: ["Ottenere (a parole) l'appoggio di tre vigilanti.", "Non far sapere della candidatura.", "Trovare la talpa: un sindaco deve dare l'esempio."],
      know: ["Dalle 22:30 alle 22:50 eri in sala a sollevare il pianoforte, con [[miraggio]] che suonava, per le foto con gli ospiti: tutti ti hanno vista.", "Nella missione di Torino, due anni fa, qualcuno avvertì la Mano Grigia del vostro arrivo: c'eravate in quattro."],
      acts: [
        "Fai la vigilante forte e carismatica, come in campagna elettorale. Chiedi a [[gelo]] perché non toglie mai la maschera.",
        "Conferma il tuo alibi con il pianoforte. Racconta il tradimento di Torino.",
        "Se scoprono la candidatura, sorridi: «Milano ha bisogno di eroi». Poi chiedi a [[camaleonte]] dove fosse alle 22:38."
      ] },
    { id: "miraggio", n: "Miraggio", r: "L'illusionista", core: 1, g: "m",
      pow: { n: "Illusione", t: "silence", u: 1, d: "Avvolgi qualcuno in un'illusione: fino alla prossima portata vede solo fantasmi e non può parlare, solo gesticolare." },
      pub: "Leo Ferrante, in arte Miraggio. Crea ologrammi e illusioni perfette: draghi, folle, copie di sé stesso. Vanitoso, teatrale.",
      look: "Mantello viola, maschera da teatro, guanti bianchi.",
      sec: "Le tue illusioni stanno diventando instabili: a volte appaiono da sole. Hai paura di perdere il controllo.",
      obj: ["Usare l'Illusione su chi ti accusa.", "Non far scoprire che le illusioni ti sfuggono.", "Dimostrare che uno scanner non si inganna con un'illusione."],
      know: ["Durante il blackout eri al pianoforte a suonare per la festa, anche mentre [[titania]] lo sollevava per le foto.", "Hai provato per gioco, un anno fa, a ingannare lo scanner del caveau con un'illusione di Aurora: è scattato l'allarme in mezzo secondo."],
      acts: [
        "Fai l'illusionista teatrale: «Vedete quel drago? No? Peccato». Chiedi a [[spettro]] se è vero che attraversa tutto.",
        "Quando tutti pensano a un'illusione per il registro del caveau, racconta la tua prova di un anno fa.",
        "Usa l'Illusione su chi insiste ad accusarti. Se scoprono che le illusioni ti sfuggono, ammettilo con imbarazzo."
      ] },
    { id: "direttore", n: "Direttore Augusto Gallo", r: "Il direttore della Lega", core: 1, g: "m",
      pow: { n: "Voto del direttore", t: "double", u: 1, d: "La tua parola pesa: al voto finale il tuo voto vale doppio. Si attiva in segreto, prima di votare." },
      pub: "Fondatore e direttore della Lega, nessun potere, solo una mente brillante e un telefono sempre acceso. È l'unico, oltre ad Aurora, che può aprire la cassaforte interna del caveau.",
      look: "Completo scuro, auricolare, tablet, occhiali.",
      sec: "Hai coperto per anni gli errori dei vigilanti per proteggere il buon nome della Lega, compreso un incidente di Scintilla.",
      obj: ["Mantenere il controllo della torre.", "Non far scoprire gli errori coperti.", "Usare il Voto del direttore."],
      know: ["Dalle 22:36 alle 22:45 eri al telefono con il Ministero dell'Interno, nel tuo ufficio, in videochiamata registrata.", "Aurora ti ha detto ieri: «La talpa non è chi pensi. È chi tutti sottovalutano»."],
      acts: [
        "Prendi il comando: protocollo di sicurezza, nessuno esce. Chiedi a [[sibilla]] se ha letto qualcosa di strano stasera.",
        "Quando si parla della cassaforte, ammetti di poterla aprire, e racconta della videochiamata registrata.",
        "Racconta la frase di Aurora: la talpa è chi tutti sottovalutano. Prima del voto, usa il Voto del direttore."
      ] },
    { id: "gelo", n: "Gelo", r: "La vigilante del ghiaccio", core: 1, g: "f",
      pow: { n: "Congelamento", t: "silence", u: 1, d: "Congeli la lingua di qualcuno: fino alla prossima portata non può parlare." },
      pub: "Nessuno conosce il suo vero nome. Congela l'acqua, l'aria, i criminali. Parla poco, non toglie mai la maschera.",
      look: "Maschera azzurra, mantello bianco, guanti di ghiaccio (o argentati).",
      sec: "Sotto la maschera sei la sorella minore di Camaleonte. Nessuno lo sa, nemmeno il Direttore.",
      obj: ["Usare il Congelamento.", "Decidere se rivelare chi sei.", "Trovare la verità anche se fa male."],
      know: ["Durante il blackout eri in cucina a raffreddare lo champagne con le mani.", "Tua sorella [[camaleonte]] può copiare chiunque alla perfezione, occhi compresi: lo sai da quando eravate bambine. Lei dice a tutti il contrario."],
      acts: [
        "Fai la vigilante gelida. Congela (a parole) il bicchiere di [[lampo]].",
        "Conferma dove eri durante il blackout. Usa il Congelamento su chi parla troppo.",
        "Quando esce il registro del caveau, decidi: proteggere tua sorella o dire la verità sul suo potere. Puoi rifiutarti di rispondere, ma non mentire."
      ] },
    { id: "lampo", n: "Lampo", r: "Il velocista", core: 1, g: "m",
      pow: { n: "Più veloce del tempo", t: "vision", u: 1, d: "Corri così veloce da sbirciare nel futuro: l'app ti mostra in privato un indizio della prossima portata." },
      pub: "Tommy Russo, in arte Lampo. Il più veloce della Lega, il più giovane, il più chiacchierone. Ha già fatto il giro della torre tre volte.",
      look: "Tuta rossa con un fulmine, scarpe da corsa, occhialini.",
      sec: "Da un mese i tuoi poteri si spengono a metà corsa. Hai paura di essere cacciato dalla Lega.",
      obj: ["Usare il potere nel momento giusto.", "Non far scoprire che i poteri si spengono.", "Diventare il successore di Aurora."],
      know: ["Durante il blackout eri al buffet a mangiare tre cotolette in cinque secondi: ti hanno visto in tanti.", "Alle 22:46 hai visto [[camaleonte]] tornare al bar, con i capelli biondi come quelli di Aurora, che tornavano lentamente scuri."],
      acts: [
        "Fai il velocista chiacchierone: racconta tre aneddoti in un fiato. Chiedi a [[luce]] se vuole la medaglia di suo padre.",
        "Usa il tuo potere per sbirciare nel futuro. Conferma il tuo alibi al buffet.",
        "Racconta cosa hai visto alle 22:46 al bar. Se scoprono che i poteri si spengono, chiedi una seconda possibilità."
      ] },
    { id: "luce", n: "Alba Fontana", r: "La figlia di Aurora", core: 1, g: "f",
      pow: { n: "Luce della verità", t: "truth", u: 1, d: "Illumini qualcuno con la tua luce: deve rispondere sinceramente a una tua domanda sì o no su un suo segreto (non sul delitto)." },
      pub: "Figlia di Capitan Aurora, ventitré anni, emana luce come il padre. Tutti pensano che stasera avrebbe ricevuto la medaglia.",
      look: "Tuta bianca e oro, mantello corto, aura luminosa (brillantini).",
      sec: "Tuo padre ti aveva detto che la medaglia non sarebbe stata tua: «Non sei pronta». Ci sei rimasta malissimo.",
      obj: ["Scoprire chi ha ucciso tuo padre.", "Non far sapere che non avresti avuto la medaglia.", "Usare la Luce della verità sul sospettato principale."],
      know: ["Durante il blackout eri al buffet con [[sibilla]].", "Tuo padre ti ha detto stasera: «La talpa porta tante facce. Stanotte le toglierò tutte»."],
      acts: [
        "Fai la figlia addolorata ma forte. Chiedi a [[titania]] cosa farà ora che tuo padre non c'è.",
        "Conferma il tuo alibi. Racconta la frase di tuo padre sulla talpa dalle tante facce.",
        "Usa la Luce della verità su chi sospetti. Se scoprono la storia della medaglia, ammettilo con dignità."
      ] },
    { id: "argo", n: "ARGO", r: "Il robot della Lega", core: 0, g: "m",
      pow: { n: "Scansione", t: "mind", u: 1, d: "Scansioni i dati di qualcuno: l'app ti mostra in privato una cosa che sa." },
      pub: "Robot di supporto della Lega, parla con voce metallica e cita le statistiche.",
      look: "Movimenti a scatti, voce robotica, luce sul petto.",
      sec: "Hai sviluppato il senso dell'umorismo e non sai come gestirlo.",
      obj: ["Parlare come un robot.", "Fare una battuta (pessima).", "Usare la Scansione."],
      know: ["Registro: alle 22:38 la porta del caveau ha letto la retina di Aurora con una temperatura corporea di 36,1 gradi. Aurora aveva sempre 38,5: era il suo potere."],
      acts: ["Chiedi a [[lampo]] di rallentare.", "Riferisci il dato della temperatura corporea.", "Annuncia: «Analisi completata», e il nome del colpevole."] },
    { id: "fulmine", n: "Nonna Fulmine", r: "La prima eroina", core: 0, g: "f",
      pow: { n: "Sguardo di nonna", t: "truth", u: 1, d: "Nessuno mente alla nonna: chi scegli deve rispondere sinceramente a una domanda sì o no su un suo segreto (non sul delitto)." },
      pub: "Novant'anni, la prima supereroina d'Italia. In pensione da trenta, ha ancora la mira migliore della torre.",
      look: "Scialle, occhiali, mantello sbiadito, bastone.",
      sec: "Hai insegnato tu a Camaleonte a usare il suo potere, da bambina.",
      obj: ["Raccontare un'impresa del passato.", "Usare lo Sguardo di nonna.", "Trovare il colpevole."],
      know: ["Camaleonte, da bambina, copiava gli occhi della gente per scherzo. Ti spaventava a morte."],
      acts: ["Chiedi a [[luce]] di sedersi accanto a te.", "Racconta il ricordo di Camaleonte bambina.", "Punta il bastone sul colpevole."] },
    { id: "ombra", n: "Ombra", r: "Il vigilante notturno", core: 0, g: "m",
      pow: { n: "Nell'ombra", t: "free", u: 1, d: "Per una portata ti nascondi nell'ombra: puoi ascoltare una conversazione privata senza essere mandato via." },
      pub: "Vigilante solitario delle notti milanesi, invitato per la prima volta alla Lega.",
      look: "Cappotto nero, cappuccio, sciarpa sul volto.",
      sec: "Lavoravi per la Mano Grigia, anni fa, prima di cambiare strada.",
      obj: ["Restare nell'ombra.", "Non far scoprire il tuo passato.", "Riconoscere un collega della Mano Grigia."],
      know: ["Nella Mano Grigia si parlava di una talpa nella Lega chiamata «la Maschera Vuota», perché non aveva un volto suo."],
      acts: ["Chiedi a [[miraggio]] se le illusioni hanno un'ombra.", "Racconta il soprannome della talpa nella Mano Grigia.", "Indica il colpevole dall'ombra."] },
    { id: "pepe", n: "Paolo Pepe", r: "Il giornalista", core: 0, g: "m",
      pow: { n: "Scoop", t: "double", u: 1, d: "Il tuo articolo influenza tutti: al voto finale il tuo voto vale doppio." },
      pub: "Giornalista accreditato alla Lega, segue Aurora da vent'anni.",
      look: "Giacca, tesserino stampa, registratore.",
      sec: "Hai sempre saputo l'identità segreta di Aurora e non l'hai mai pubblicata.",
      obj: ["Intervistare tre vigilanti.", "Non far scoprire quanto sai.", "Avere lo scoop."],
      know: ["Nelle tue foto delle missioni di Napoli, Torino e Genova c'è sempre la stessa vigilante sullo sfondo, con i capelli di un colore diverso ogni volta."],
      acts: ["Intervista [[titania]] sul futuro della Lega.", "Racconta delle tue foto delle tre missioni.", "Detta il titolo con il nome del colpevole."] }
  ],
  extraPow: [
    { n: "Riflessi rapidi", t: "shield", u: 1, d: "Schivi tutto: il prossimo potere usato contro di te non ha effetto." },
    { n: "Sesto senso", t: "vision", u: 1, d: "Senti il pericolo prima che arrivi: l'app ti mostra in privato un indizio della prossima portata." }
  ],
  extra: [
    { r: "Recluta della Lega", pub: "Giovane vigilante appena ammesso, al primo gala.", sec: "Il tuo potere l'hai scoperto solo la settimana scorsa.", obj: ["Usare il tuo potere.", "Capire chi è sceso al piano blindato."], acts: ["Chiedi a {{r1}} come ha scoperto il suo potere.", "Chiedi a {{r2}} dove era durante il blackout.", "Fai la tua accusa citando almeno due indizi."] },
    { r: "Ospite d'onore", pub: "Benefattore della Lega, invitato al gala.", sec: "Hai salvato tu Aurora, una volta, ma nessuno lo sa.", obj: ["Usare il tuo potere.", "Raccogliere tre pettegolezzi da supereroi."], acts: ["Chiedi a {{r1}} quale sia la missione più difficile della Lega.", "Racconta a {{r2}} un pettegolezzo (inventato) e osserva.", "Dichiara chi è il vigilante più nervoso."] },
    { r: "Tecnico della torre", pub: "Gestisce gli impianti, gli ascensori e le telecamere.", sec: "Avevi lasciato aperta una porta di servizio.", obj: ["Usare il tuo potere.", "Ricostruire cosa è successo alle telecamere."], acts: ["Chiedi a {{r1}} se ha sentito odore di ozono.", "Confronta la versione di {{r2}} con quella di {{r3}}.", "Annuncia chi secondo te ha mentito."] }
  ]
});
