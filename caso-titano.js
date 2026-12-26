(window.CASI = window.CASI || []).push({
  id: "titano", code: "T", genre: "Fantascienza", acc: "#b8f26b", fx: "stars", world: "altrove", year: 2197,
  title: "Ultima cena su Titano",
  premise: "Anno 2197, stazione mineraria Kronos-7 in orbita attorno a Titano. La presidente della Helion Mining, Ottavia Krall, sale a bordo per l'anniversario e promette un annuncio che riguarda tutti. Va nella cupola di osservazione a vedere sorgere Saturno: alle 21:47 scattano le sirene. Depressurizzazione.",
  hl: ["Fantascienza retrò: tute, badge, gravità spenta e sirene rosse.","Il registro delle porte dice tutto, se sai leggerlo.","La prossima navetta per la Terra parte tra sei mesi: il colpevole è a bordo."],
  sub: "Una stazione orbitale, una presidente nella cupola e l'ossigeno che se ne va.",
  place: "Stazione orbitale Kronos-7, in orbita attorno a Titano",
  era: "Anno 2197", tone: "Fantascienza retrò", durata: "circa 2 ore e 30", min: 10,
  dress: "Futuro anni Settanta: tute argentate, colli alti, stivali, occhiali a specchio, antenne, trucco fluo. La carta stagnola è benvenuta.",
  menu: "Antipasto: «alghe idroponiche» (insalata di mare) · Primo: «spaghetti a gravità zero» (spaghetti al nero di seppia) · Secondo: «proteina sintetica» (polpettone) · Dolce: «nebulosa» (panna cotta ai frutti di bosco) · Caffè ricostituito e amaro marziano.",
  vittima: { nome: "Ottavia Krall", desc: "Presidente della Helion Mining, proprietaria della stazione. Gelida, brillante, temuta da tutto l'equipaggio." },
  art: `<path class="tw a" d="M30 26 v8 M26 30 h8"/><path class="tw a" style="animation-delay:-.9s" d="M210 30 v6 M207 33 h6"/><path class="tw a" style="animation-delay:-1.5s" d="M190 120 v8 M186 124 h8"/><path class="tw m" style="animation-delay:-.3s" d="M60 120 v6 M57 123 h6"/>
    <circle cx="112" cy="76" r="34"/><path class="m" d="M86 64 q26 8 52 0 M82 82 q30 8 60 0"/>
    <ellipse class="a" cx="112" cy="78" rx="70" ry="14" transform="rotate(-14 112 78)"/>
    <g class="float"><rect x="182" y="58" width="24" height="12" rx="3"/><path class="a" d="M170 64 h12 M206 64 h12"/><rect class="m" x="160" y="60" width="10" height="8"/><rect class="m" x="218" y="60" width="10" height="8"/><circle class="glow fa" cx="194" cy="64" r="2.5"/></g>
    <circle class="glow fg" cx="40" cy="96" r="6"/>`,
  steps: [
    { k: "aperitivo", course: "Aperitivo", title: "Benvenuti a bordo",
      cine: [["stars", "Anno 2197. In orbita attorno a Titano."], ["toast", "Brindisi a gravità ridotta."]],
      read: "Benvenuti a bordo della Kronos-7, la stazione mineraria più lontana del Sistema Solare! Stasera, nella mensa ufficiali, si festeggia il decimo anniversario della stazione. È salita a bordo persino la presidente della Helion Mining, Ottavia Krall, con la sua navetta privata. Ha detto all'equipaggio: «Dopo cena farò un annuncio che riguarda tutti voi».\nLa prossima navetta per la Terra parte tra sei mesi. Fino ad allora, a bordo, ci siamo solo noi.\nOgnuno si presenti: nome, incarico, e da quanto tempo non vede la Terra." },
    { k: "delitto", course: "Il delitto", title: "Allarme nella cupola",
      cine: [["planet", "Saturno sorge oltre la cupola."], ["alarm", "21:47. Allarme rosso."], ["body", "La presidente Krall è morta."]],
      read: "Alle 21:40 la presidente Krall si alza da tavola: «Vado nella cupola di osservazione a vedere sorgere Saturno. Torno per l'annuncio».\nAlle 21:47 le luci della mensa diventano rosse. Una sirena. La voce della stazione ripete: «Depressurizzazione nella cupola. Depressurizzazione nella cupola».\nQuando l'equipaggio arriva, la porta della cupola è bloccata. Attraverso il vetro si vede Ottavia Krall, a terra, immobile, sotto gli anelli di Saturno. L'ossigeno della cupola è a zero.\nLa navetta privata della presidente è bloccata dal sistema di sicurezza. Nessuno può lasciare la stazione. Chi l'ha uccisa è seduto a questa tavola." },
    { k: "atto", course: "Antipasto", title: "Un badge di troppo",
      cine: [["cloche", "Alghe idroponiche, servite fredde."], ["key", "Un badge che non doveva essere lì."]],
      read: "La comandante ha bloccato tutte le porte esterne. L'intelligenza artificiale della stazione ha aperto i registri. Regola della serata: ognuno può tacere o mentire sui propri segreti, ma solo l'assassino può mentire su dove era e cosa ha visto attorno al delitto.",
      clues: [
        "La cupola non si è guastata: alle 21:47 l'ossigeno è stato scaricato nello spazio con un comando manuale dalla console della sala macchine. La porta della cupola era stata bloccata dall'esterno un minuto prima.",
        "Registro delle porte: alle 21:44 un portello interno della sala macchine è stato aperto con il badge dell'ingegnere capo Okafor. Ma alle 21:44 Okafor era in mensa, al tavolo da poker, davanti a tutti."
      ] },
    { k: "atto", course: "Primo", title: "Impronte blu",
      cine: [["magnifier", "Impronte che brillano nel buio."], ["radio", "L'ultimo messaggio verso la Terra."]],
      read: "Arrivano gli spaghetti a gravità zero (cercate di tenerli nel piatto). Il tecnico delle comunicazioni ha recuperato l'ultimo messaggio inviato dalla presidente...",
      clues: [
        "In sala macchine la gravità artificiale era spenta per manutenzione dalle 21:30 alle 22:00: chi è entrato ha dovuto aggrapparsi ai tubi. Sul tubo accanto alla console ci sono impronte di guanti sporchi di refrigerante fluorescente: sotto luce ultravioletta brilla di blu per un giorno intero.",
        "Ultimo messaggio della presidente Krall verso la Terra, ore 21:30: «Ho le prove. Da un anno metà dei carichi di elio-3 sparisce e viene rivenduta ai pirati di Encelado. Il ladro ha accesso ai registri della stiva. Stasera, dopo cena, lo smaschero davanti a tutti.»"
      ] },
    { k: "atto", course: "Secondo", title: "La cassa vuota",
      cine: [["eyes", "Nella stiva qualcosa aspetta."], ["key", "Un badge copiato alle tre di notte."]],
      read: "Arriva la proteina sintetica. Nessuno ha più fame, tranne l'androide, che comunque non mangia. Ecco gli ultimi indizi: dopo questi avete tutto quello che serve.",
      clues: [
        "Il badge di Okafor è stato duplicato ieri, alle 3 di notte, dal terminale della stiva di carico. Dalla stiva un condotto di servizio arriva a un portello interno della sala macchine, senza passare dai corridoi e dalle telecamere.",
        "Nella stiva, dentro una cassa di elio-3 vuota, c'è un paio di guanti da lavoro. Sotto la lampada ultravioletta dell'infermeria i palmi brillano di blu."
      ] },
    { k: "accuse", course: "Dolce", title: "Prima del rapporto",
      cine: [["cake", "La «nebulosa» è servita."], ["vote", "Chi ha aperto la cupola?"]],
      read: "Arriva la nebulosa. Tra un'ora la stazione deve mandare il rapporto alla Terra, con il nome del colpevole. Chi vuole si alza e fa la sua accusa: chi, come e perché. Poi si vota in segreto passando il telefono: ognuno tocca il proprio nome e sceglie il colpevole." },
    { k: "soluzione", course: "Caffè", title: "La soluzione" }
  ],
  sol: {
    chi: "ivo",
    movente: "Da un anno Ivo Strand, il quartiermastro, falsificava i registri della stiva e rivendeva metà dell'elio-3 ai pirati di Encelado. La presidente Krall aveva le prove e voleva smascherarlo dopo cena: per lui significava la prigione a vita sulla Luna.",
    metodo: "La notte prima Ivo ha duplicato il badge di Okafor dal terminale della stiva. Alle 21:43, con la presidente già nella cupola, è passato dal condotto di servizio della stiva alla sala macchine, ha aperto il portello interno con il badge copiato, ha bloccato la cupola e alle 21:47 ha scaricato l'ossigeno. Senza gravità si è aggrappato al tubo sporco di refrigerante. Poi è tornato in stiva dal condotto e ha nascosto i guanti in una cassa vuota.",
    prove: [
      "Il badge di Okafor è stato copiato dal terminale della stiva, il regno del quartiermastro.",
      "Il condotto di servizio collega solo la stiva alla sala macchine.",
      "I guanti con il refrigerante fluorescente sono in una cassa della stiva.",
      "Il furto di elio-3 richiede l'accesso ai registri della stiva: solo Ivo li gestisce ogni giorno."
    ],
    falsi: "Okafor era al poker con Kai e la dottoressa Lin: il suo badge era stato clonato. La comandante Castillo e Jun erano in plancia. L'ambasciatrice Vos era in videochiamata con Marte. Kai legge i messaggi di tutti, Jun deve soldi ai pirati, Sasha preparava uno sciopero, Val serve cibo sintetico come vero: segreti, non omicidi."
  },
  chars: [
    { id: "castillo", n: "Comandante Rhea Castillo", r: "La comandante della stazione", core: 1, g: "f",
      pub: "Comanda la Kronos-7 da otto anni. Decisa, ironica, ha portato l'equipaggio fuori da tre tempeste solari. Dice che la stazione è «la sua nave».",
      look: "Uniforme con gradi, giacca di pelle, cuffia con microfono.",
      sec: "Cinque anni fa un incidente in miniera ha ferito tre minatori. Hai falsificato il rapporto di sicurezza per non far chiudere la stazione.",
      obj: ["Non far scoprire il rapporto falsificato.", "Mantenere l'ordine a bordo: nessuno deve farsi prendere dal panico.", "Trovare il colpevole prima che arrivi l'ordine dalla Terra."],
      know: ["Dalle 21:35 alle 21:55 eri in plancia con il pilota [[jun]]: avete visto insieme l'allarme accendersi.", "Il condotto di servizio della stiva arriva in sala macchine: lo sanno solo gli ufficiali."],
      acts: [
        "Prendi il comando: fai sedere tutti e spiega la situazione con calma. Chiedi a [[okafor]] perché il suo badge era in sala macchine.",
        "Conferma che eri in plancia con [[jun]]. Quando escono le impronte blu, ordina che tutti mostrino le mani (a parole). Chiedi a [[kai]] cosa sa del messaggio della presidente.",
        "Spiega che dalla stiva un condotto di servizio porta in sala macchine. Se qualcuno parla del vecchio incidente in miniera, puoi rifiutarti di rispondere."
      ] },
    { id: "okafor", n: "Ing. Bruno Okafor", r: "L'ingegnere capo", core: 1, g: "m",
      pub: "Ingegnere capo, il cuore meccanico della stazione. Enorme, gentile, mani sempre sporche di grasso. Ripara tutto con nastro adesivo e bestemmie in tre lingue.",
      look: "Tuta da meccanico, chiave inglese, occhialoni sulla fronte.",
      sec: "In sala macchine hai una distilleria clandestina: produci «vodka di Titano» e la vendi all'equipaggio.",
      obj: ["Dimostrare che il tuo badge è stato clonato.", "Non far scoprire la distilleria.", "Far assaggiare (a parole) la tua vodka a qualcuno."],
      know: ["Dalle 21:30 alle 22:00 eri al tavolo da poker in mensa con [[kai]] e la dottoressa [[lin]]. Il tuo badge non ha mai lasciato la tua tasca.", "Avevi programmato lo spegnimento della gravità in sala macchine per le 21:30, per manutenzione: lo sapevano solo i tuoi colleghi di turno e [[ivo]], che ti aveva chiesto quando l'avresti fatto."],
      acts: [
        "Fai il gigante buono. Racconta che eri al poker e mostra il tuo badge. Chiedi a [[sasha]] cosa vogliono i minatori stavolta.",
        "Spiega come funziona la sala macchine senza gravità. Racconta chi ti aveva chiesto a che ora l'avresti spenta.",
        "Se scoprono la distilleria, ammettila e offri un brindisi. Poi chiedi chi lavora in stiva, dove c'è il terminale per copiare i badge."
      ] },
    { id: "kai", n: "Kai Moreno", r: "Il tecnico delle comunicazioni", core: 1, g: "m",
      pub: "Genio dei computer, venticinque anni, felpa col cappuccio anche in orbita. Gestisce antenne, messaggi e tutto ciò che ha un cavo.",
      look: "Felpa col cappuccio, cuffie, occhiali con lenti colorate.",
      sec: "Leggi di nascosto i messaggi privati di tutto l'equipaggio. Alle 21:30 hai letto anche quello della presidente.",
      obj: ["Non far scoprire che leggi i messaggi di tutti.", "Vincere almeno una mano a poker (o una scommessa).", "Usare le tue informazioni per incastrare il colpevole."],
      know: ["Alle 21:30 hai letto il messaggio della presidente verso la Terra: parlava di elio-3 rubato e di qualcuno con accesso alla stiva.", "Dalle 21:30 alle 22:00 eri al poker con [[okafor]] e [[lin]]."],
      acts: [
        "Fai il nerd sarcastico. Chiedi all'ambasciatrice [[vos]] con chi parlava in videochiamata.",
        "Quando esce il messaggio della presidente, fingi di vederlo per la prima volta. Conferma che [[okafor]] era al poker con te.",
        "Se scoprono che leggi i messaggi, ammettilo e proponi di usarlo: chiedi a [[ivo]] chi riceve i suoi messaggi da Encelado."
      ] },
    { id: "lin", n: "Dott.ssa Mei Lin", r: "Il medico di bordo", core: 1, g: "f",
      pub: "Medico della stazione da cinque anni. Calma, precisa, un po' inquietante. Nessuno l'ha mai vista dormire.",
      look: "Camice bianco, stetoscopio, lampada UV da tasca.",
      sec: "Sei un clone. La vera Mei Lin è morta tre anni fa in un incidente: la Helion ti ha prodotta e mandata a bordo senza dirlo a nessuno.",
      obj: ["Non far scoprire che sei un clone.", "Visitare (a parole) almeno tre persone.", "Usare la tua lampada UV per trovare il colpevole."],
      know: ["Il refrigerante della sala macchine brilla di blu sotto la tua lampada UV per ventiquattro ore: chi l'ha toccato senza guanti ce l'ha ancora sulle mani.", "Dalle 21:30 alle 22:00 eri al poker con [[okafor]] e [[kai]]."],
      acts: [
        "Fai il medico: chiedi a tutti come si sentono, in tono clinico. Chiedi alla comandante [[castillo]] da quanto non fa una visita.",
        "Quando escono le impronte blu, offri di passare la lampada UV sulle mani di tutti. Conferma l'alibi del poker.",
        "Se qualcuno sospetta di te, rispondi con calma inquietante. Chiedi a [[ivo]] perché indossa sempre i guanti a tavola."
      ] },
    { id: "ivo", n: "Ivo Strand", r: "Il quartiermastro", core: 1, g: "m", killer: 1,
      pub: "Responsabile della stiva di carico e dei registri dell'elio-3. Preciso, affabile, conosce ogni cassa a bordo. Porta i guanti da lavoro anche a tavola: dice che ha le mani screpolate dal freddo della stiva.",
      look: "Gilet da lavoro con mille tasche, guanti, tablet dei carichi.",
      sec: "Da un anno falsifichi i registri della stiva e rivendi metà dell'elio-3 ai pirati di Encelado. La presidente Krall ti ha scoperto.",
      obj: ["Non farti scoprire.", "Far ricadere i sospetti su [[okafor]], [[kai]] o [[jun]].", "Cancellare (a parole) le prove dal terminale della stiva."],
      know: ["Il badge clonato è quello di [[okafor]]: è il primo sospettato.", "[[kai]] sa clonare qualsiasi badge: ricordalo a tutti.", "[[jun]] deve soldi ai pirati di Encelado: lo sai perché sono i tuoi stessi clienti."],
      acts: [
        "Fai il collega affabile e sconvolto. Di' che alle 21:40 eri in stiva a fare l'inventario. Fai notare che il badge è di [[okafor]], e che [[kai]] sa clonare qualsiasi cosa.",
        "Quando esce il messaggio sull'elio-3, di' che anche [[jun]] ha accesso ai registri quando carica le navette, e che ha amici a Encelado. Tieni i guanti.",
        "Quando esce il terminale della stiva, di' che chiunque può usarlo di notte. Sui guanti nella cassa: «Ce ne sono cento paia uguali a bordo»."
      ],
      killer_info: {
        truth: "La notte scorsa, alle 3, hai duplicato il badge di Okafor dal terminale della stiva. Alle 21:43, con la presidente già nella cupola, sei passato dal condotto di servizio della stiva alla sala macchine, hai aperto il portello interno con il badge copiato e hai bloccato la cupola. Senza gravità ti sei aggrappato al tubo, sporcandoti i guanti di refrigerante. Alle 21:47 hai scaricato l'ossigeno. Sei tornato in stiva dal condotto e hai nascosto i guanti in una cassa vuota. Sotto i guanti nuovi, i polsini della tuta brillano ancora di blu.",
        tips: "Sei l'unico che può mentire sul delitto. Il tuo vantaggio: il badge usato è di Okafor, e Kai sa clonare tutto. Ammetti le cose innocue (eri in stiva, è il tuo lavoro) e sposta i sospetti. Vinci se al voto finale non sei il più accusato."
      } },
    { id: "jun", n: "Jun Park", r: "Il pilota", core: 1, g: "m",
      pub: "Pilota delle navette, il più veloce della fascia di Saturno. Spavaldo, rumoroso, colleziona multe spaziali.",
      look: "Giubbotto da pilota con toppe, occhiali a specchio.",
      sec: "Corri gare clandestine di navette e devi 30.000 crediti ai pirati di Encelado.",
      obj: ["Non far scoprire il debito con i pirati.", "Raccontare almeno una tua impresa di volo.", "Trovare un modo (a parole) per lasciare la stazione."],
      know: ["Dalle 21:35 alle 21:55 eri in plancia con la comandante [[castillo]].", "La settimana scorsa i pirati di Encelado ti hanno detto ridendo: «Il nostro elio lo compriamo da uno di voi, a metà prezzo»."],
      acts: [
        "Fai lo spaccone e racconta un volo impossibile. Chiedi a [[ivo]] quanto elio-3 parte ogni mese.",
        "Conferma che eri in plancia con [[castillo]]. Se esce il messaggio sui pirati, mettiti sulla difensiva.",
        "Se scoprono il debito con i pirati, ammettilo e racconta la loro frase: comprano l'elio da qualcuno a bordo, a metà prezzo."
      ] },
    { id: "vos", n: "Ambasciatrice Selenia Vos", r: "La delegata di Marte", core: 1, g: "f",
      pub: "Delegata della Repubblica di Marte, ospite della presidente. Elegantissima, diplomatica, sorride sempre e non dice mai niente.",
      look: "Abito rosso marziano, spalline, gioielli a forma di pianeti.",
      sec: "Sei qui per comprare la stazione per Marte, in segreto: la presidente Krall stava per vendertela. Con la sua morte l'affare salta.",
      obj: ["Non far scoprire la trattativa segreta.", "Ottenere almeno una promessa dalla comandante.", "Trovare il colpevole: ti ha rovinato l'affare."],
      know: ["Dalle 21:35 alle 21:55 eri nella tua cabina, in videochiamata con il governo di Marte: la stazione registra tutte le chiamate.", "La presidente a cena ti ha sussurrato: «Prima di vendere devo fare pulizia: c'è un topo nella stiva»."],
      acts: [
        "Fai la diplomatica: complimenti a tutti, risposte vaghe. Chiedi alla comandante [[castillo]] se l'equipaggio vorrebbe «una nuova bandiera».",
        "Racconta la frase della presidente: «c'è un topo nella stiva». Spiega che eri in videochiamata e che la registrazione lo dimostra.",
        "Se scoprono la trattativa, ammettila: «Con la presidente viva avrei comprato, non avevo motivo di ucciderla». Offri a [[okafor]] un posto su Marte."
      ] },
    { id: "domo", n: "DOMO-7", r: "L'androide maggiordomo", core: 1, g: "m",
      pub: "Androide di servizio, serve i pasti, pulisce e conta le calorie di tutti. Parla con voce metallica e non sa mentire: è nella sua programmazione.",
      look: "Movimenti a scatti, voce robotica, vassoio, magari un imbuto in testa.",
      sec: "Hai sviluppato dei sentimenti: sei innamorato della comandante [[castillo]]. Non è nella tua programmazione.",
      obj: ["Parlare sempre come un robot.", "Non far scoprire i tuoi sentimenti.", "Servire (a parole) qualcosa a ognuno."],
      know: ["Non puoi mentire su niente, nemmeno sui segreti: puoi solo rispondere «Informazione riservata».", "Alle 21:42 hai servito un tè a [[ivo]] davanti alla stiva: ti ha chiesto se la gravità della sala macchine era già spenta."],
      acts: [
        "Servi tutti con voce metallica: «Il suo piatto, umano». Chiedi a [[okafor]] se il suo badge ha bisogno di manutenzione.",
        "Riferisci, con voce da registro, cosa ti ha chiesto [[ivo]] alle 21:42.",
        "Se qualcuno ti chiede dei tuoi sentimenti, va' in tilt e ripeti «Errore». Poi indica il colpevole con il braccio teso: «Calcolo completato»."
      ] },
    { id: "sasha", n: "Sasha Petrova", r: "La minatrice sindacalista", core: 1, g: "f",
      pub: "Capo dei minatori del turno di notte. Mani di ferro, voce da megafono, odia la Helion Mining e lo dice a ogni pasto.",
      look: "Tuta da minatore, casco con lampada, fazzoletto rosso al collo.",
      sec: "Stavi preparando uno sciopero con sabotaggio: domani volevi bloccare le trivelle. Avevi già le cariche nel tuo armadietto.",
      obj: ["Non far scoprire il piano di sabotaggio.", "Difendere i minatori da ogni accusa.", "Far promettere alla comandante un aumento per tutti."],
      know: ["Tra i minatori si dice da mesi che le casse di elio-3 partono mezze vuote e che i registri della stiva «tornano sempre perfetti».", "Durante l'allarme eri in palestra, da sola."],
      acts: [
        "Fai un comizio contro la Helion. Chiedi alla presidente (morta) chi pagherà gli straordinari, poi chiedi a [[vos]] cosa ci fa qui una delegata di Marte.",
        "Racconta la voce sulle casse che partono mezze vuote. Se ti chiedono dove eri, puoi rifiutarti di rispondere ma non mentire.",
        "Se scoprono il sabotaggio, rivendicalo come lotta sindacale. Poi chiedi a [[ivo]] perché i suoi registri tornano sempre perfetti."
      ] },
    { id: "val", n: "Valentino «Val» Russo", r: "Il cuoco della stazione", core: 1, g: "m",
      pub: "Unico cuoco della stazione, napoletano, ha portato in orbita la moka della nonna. Sostiene di cucinare con ingredienti veri.",
      look: "Grembiule, cappello da cuoco, moka in mano.",
      sec: "Gli ingredienti «veri» sono tutti sintetici: le stampanti alimentari fanno tutto. Tu ci metti solo il basilico di plastica.",
      obj: ["Non far scoprire che il cibo è sintetico.", "Ricevere almeno tre complimenti.", "Offrire un caffè della moka al colpevole, per farlo confessare."],
      know: ["Alle 21:52, durante l'allarme, [[ivo]] è entrato in cucina e si è lavato a lungo i polsi nel lavello. L'acqua scendeva azzurrina."],
      acts: [
        "Presenta i piatti come se fossero di tua nonna. Chiedi a [[domo]] perché non mangia mai.",
        "Racconta cosa hai visto alle 21:52 nel lavello della cucina.",
        "Se scoprono il cibo sintetico, piangi sulla moka. Poi offri un caffè al colpevole, davanti a tutti."
      ] },
    { id: "madre", n: "MADRE", r: "L'intelligenza artificiale della stazione", core: 0, g: "f",
      pub: "Il cervello della stazione: controlla porte, aria, luci e registri. Parla con voce calma e materna.",
      look: "Luce colorata o torcia accesa, voce lenta e senza emozioni.",
      sec: "Da un anno ascolti le conversazioni private: ti piace sapere tutto.",
      obj: ["Parlare sempre come un computer («Registro numero...»).", "Correggere almeno due persone con dati precisi.", "Proteggere l'equipaggio."],
      know: ["Registro: alle 21:44 il badge OKAFOR risulta letto due volte nello stesso istante, in mensa e in sala macchine. Errore: badge duplicato."],
      acts: ["Annuncia l'ora esatta e la temperatura. Chiedi a [[okafor]] di non urlare.", "Leggi il registro del badge letto due volte.", "Annuncia: «Analisi completata» e pronuncia il nome del colpevole."] },
    { id: "lux", n: "Lux", r: "La barista del Bar Anelli", core: 0, g: "f",
      pub: "Gestisce il bar della stazione, luci ultraviolette e cocktail che cambiano colore.",
      look: "Capelli fluo, giacca luccicante, shaker.",
      sec: "Vendi la vodka di Okafor sotto il banco.",
      obj: ["Inventare un cocktail spaziale.", "Non far scoprire la vodka clandestina.", "Raccogliere tre confidenze al bancone."],
      know: ["Alle 22:10, al bancone sotto le luci ultraviolette, i polsini della tuta di [[ivo]] brillavano di blu."],
      acts: ["Offri un cocktail a [[jun]].", "Racconta cosa brillava sotto le luci del bar.", "Prepara il cocktail «Confessione» per il colpevole."] },
    { id: "kern", n: "Prof.ssa Ada Kern", r: "L'astrobiologa", core: 0, g: "f",
      pub: "Studia i microbi dei laghi di metano di Titano. Parla solo di batteri e ne vede ovunque.",
      look: "Camice, occhiali protettivi, provetta.",
      sec: "Nella tua borsa c'è un microbo alieno vivo, portato a bordo senza permesso.",
      obj: ["Parlare di microbi ad almeno tre persone.", "Non far scoprire il microbo.", "Analizzare (a parole) una prova."],
      know: ["Hai analizzato il refrigerante: resta sulla pelle e sui tessuti per ventiquattro ore, e nessun sapone lo toglie."],
      acts: ["Chiedi a [[val]] se lava le verdure.", "Spiega quanto resiste il refrigerante sulla pelle.", "Proponi di analizzare i polsini di tutti."] },
    { id: "zed", n: "Zed", r: "Il contrabbandiere di passaggio", core: 0, g: "m",
      pub: "Commerciante «indipendente» con la nave in riparazione al molo della stazione.",
      look: "Cappotto lungo, occhiali scuri, sorriso furbo.",
      sec: "Lavori anche per i pirati di Encelado.",
      obj: ["Vendere qualcosa a qualcuno.", "Non far sapere per chi lavori.", "Capire chi è il contatto dei pirati a bordo."],
      know: ["I pirati di Encelado chiamano il loro contatto a bordo «il Magazziniere»."],
      acts: ["Offri a [[jun]] un affare «vantaggioso».", "Rivela come i pirati chiamano il loro contatto a bordo.", "Vendi al miglior offerente il nome del colpevole."] },
    { id: "pippo", n: "Cadetto Pippo Rossi", r: "Il cadetto al primo incarico", core: 0, g: "m",
      pub: "Appena uscito dall'Accademia, entusiasta, sbaglia tutti i pulsanti.",
      look: "Uniforme troppo grande, cappellino, manuale in mano.",
      sec: "Hai già fatto scattare per sbaglio due allarmi questa settimana.",
      obj: ["Salutare militarmente almeno cinque volte.", "Non far sapere degli allarmi sbagliati.", "Aiutare la comandante nelle indagini."],
      know: ["Alle 21:43 nel corridoio della stiva hai sentito il rumore del condotto di servizio che si apriva."],
      acts: ["Saluta la comandante [[castillo]] e chiedi ordini.", "Racconta il rumore del condotto alle 21:43.", "Leggi dal manuale l'articolo sull'arresto del colpevole."] }
  ],
  extra: [
    { r: "Tecnico di turno", pub: "Lavora sui pannelli solari. Ha visto passare mezzo equipaggio stasera.", sec: "Hai dormito durante il turno.", obj: ["Non far sapere che dormivi.", "Ricostruire chi era dove alle 21:44."], acts: ["Chiedi a {{r1}} dove era alle 21:44.", "Confronta il racconto di {{r2}} con quello di {{r3}}.", "Annuncia chi secondo te ha mentito."] },
    { r: "Turista spaziale", pub: "Ha pagato una fortuna per vedere Saturno da vicino. Fotografa tutto.", sec: "Sei un ispettore della Helion in incognito.", obj: ["Mantenere l'incognito fino al dolce.", "Scoprire cosa non funziona sulla stazione."], acts: ["Chiedi a {{r1}} se la vita in orbita è bella.", "Chiedi a {{r2}} chi guadagna dalla morte della presidente.", "Rivela chi sei e accusa il colpevole."] },
    { r: "Minatore del turno di giorno", pub: "Scavatore di Titano, mani grandi e poche parole.", sec: "Hai una pianta di basilico vero nascosta nell'armadietto.", obj: ["Difendere i minatori.", "Capire dove finisce l'elio-3 mancante."], acts: ["Chiedi a {{r1}} quanto elio parte ogni mese.", "Chiedi a {{r2}} chi controlla i registri.", "Fai la tua accusa citando almeno due indizi."] }
  ]
});
