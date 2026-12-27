# Luce, materiali e incipit · 27 dicembre 2026

[Libro e Tre Lune](docs/luce11.jpg) · [Villa in verticale](docs/mobile11.jpg)

La copertina mantiene la texture WebP della correzione iOS. Lo shader aggiunge grana alla pelle, riflessi sulla lamina, fibre alla carta, variazioni nella pietra e un anello luminoso sulle pagine di Arcana. Gli incipit recuperano i movimenti di camera specifici e leggono la preferenza degli effetti dalle impostazioni. Cinque famiglie di luce accompagnano le ambientazioni. Nessuna nuova dipendenza, modifica ai dati delle storie o intervento audio.

Test locali in Chrome con Playwright e SwiftShader. Generazione del markup di 206 scene su 25 storie, controllo dell’esclusione degli effetti nelle aperture con preferenza disattivata e movimento ridotto. Verifiche visive a campione a 1200 × 800 e 390 × 785, apertura e ritorno del libro, pausa e cambio scena nelle Tre Lune. Con movimento ridotto verificati il fallback del libro e l’avvio manuale di un incipit. Restano da misurare gli FPS su GPU fisica e da verificare Safari iOS e Android reali.

# Il viaggio del libro · PR 8

[Dodici fotogrammi desktop](docs/viaggio-notturno.jpg) · [Nove fotogrammi verticali](docs/viaggio-verticale.jpg)

Il prologo con dorso a nervi e medaglione apre una sequenza continua. Il primo foglio si solleva dopo la copertina, il cielo cambia colore e il castello nasce sul libro. La camera attraversa l’arco e si avvicina al portone. I battenti ruotano sugli stipiti. Il fulmine accompagna la transizione verso l’Olimpo, poi il colonnato si ripiega e appaiono le torri di Valdombra.

I ritratti si selezionano anche toccando il disegno. Nome, ruolo pubblico e collegamento corrispondono ai dati del caso. Arcana rientra nelle pagine e il foglio successivo porta alle tre copertine interattive. I comandi per accedere alle 25 storie e alle regole restano disponibili. Il cursore e le frecce funzionano nei due versi. Su desktop un indice laterale permette i salti diretti.

## Verifiche

Chrome Windows automatizzato, font remoti disabilitati. Controllo visivo a 1200 × 800 e 390 × 844, prova di rotazione a 844 × 390. Verificati apertura, salto ad Arcana, freccia indietro, cambi rapidi sul cursore, ritorno al prologo, selezione dei tre nomi e tocco sul ritratto di Van Hellen. La rotazione conserva la selezione di Persefone e il link apre Olimpo. La copertina centrale apre Villa Ardenza. Provati lettura a movimento ridotto, accesso al catalogo e avvio della pagina anteprima.

Nuovi disegni e geometrie generati in codice. Nessuna dipendenza aggiunta. Cache aggiornata. Test sui dispositivi fisici e misure dei tempi GPU ancora da eseguire.

---

# Notturno · homepage

Base 4c4b380. Il prologo riprende la cornice delle introduzioni con un paesaggio SVG originale. Il libro WebGL si sposta verso il centro durante lo scorrimento. Si apre anche con click, tocco o tastiera. Il collegamento alle storie resta disponibile con movimento ridotto. Stessa regia sui due ingressi. Nessuna nuova dipendenza. Aggiornata la versione della cache.

[Desktop](docs/home-notturno.jpg) · [Telefono](docs/home-verticale.jpg)

Controlli locali in Chrome Windows con risorse esterne disattivate. Schermate a 1440 × 900, 768 × 1024, 390 × 844, 375 × 740 e 844 × 390 senza eccedenze orizzontali. Apertura, ritorno con freccia, accesso ai 25 casi, avvio dell’anteprima e lettura statica. Safari reale, Android fisico e resa dei font remoti ancora da verificare.

---

# Teatro inciso · revisione successiva al merge della PR 6

Base verificata bec2136. Branch feature/teatro-inciso. Le note dopo il separatore documentano la precedente versione del libro.

## Immagini dal browser

![Sei introduzioni](docs/sipario.jpg)

![Il viaggio sul libro](docs/viaggio.jpg)

![Il libro verticale](docs/verticale.jpg)

![Otto scene dell’Olimpo su telefono simulato](docs/seq.jpg)

## Modifiche

- Una regia condivisa per le 25 introduzioni con apertura ad arco, movimento delle quinte, oggetti, segni celesti e didascalie. I testi, i dati, le sequenze e la maggior parte degli SVG sono quelli dei casi. Rielaborati in particolare il tempio sull’Olimpo, il palazzo a Venezia e il cielo di Valdombra.
- Pausa, ripresa, scena precedente e successiva. Corretto il passaggio rapido fra due introduzioni. Sul libro il cursore sotto la testata permette di cambiare punto della storia. Il puntatore sposta leggermente la camera. I collegamenti dei mondi portano ai casi.
- Rimosso il vecchio codice di sintesi, incluse atmosfere e suoni delle azioni. Cinque nuove partiture strumentali Web Audio, con tempi, voci, armonie e frasi differenti. Le storie variano trasposizione e punto di ingresso. Un solo volume, preferenza locale e avvio su gesto. Nessun file musicale esterno.
- Nessuna dipendenza aggiunta. Cache aggiornata. Nessun cambiamento ai dati dei casi o alle regole.

## Verifiche

Chrome Windows con risorse esterne bloccate. Generazione HTML delle 206 scene dei 25 casi. Ispezione fotografica a campione e sequenza completa dell’Olimpo. Larghezze 390, 768 e 1440 px senza eccedenze orizzontali della home. Collegamento touch dal libro alle Tre Lune, pausa per 6,5 secondi, avanti, indietro e uscita. Cinque temi con segnale misurato e silenzio dopo la disattivazione. Controllato il selettore anche in anteprima.

Restano da provare Safari e Android reali, ascolto su altoparlanti diversi, tutte le introduzioni a durata naturale e una partita completa.

---

# Il libro delle storie · 27 dicembre 2026

Branch di revisione `feature/libro-delle-storie` dalla base `ec19a44`. Nessun rilascio su Pages. Per provare il branch servire la radice con un server HTTP statico e aprire / oppure /anteprima/. La seconda pagina ora richiede anche la cartella libro.

## Audit

La versione principale usa HTML, CSS e JavaScript senza build, dati in storie.js, QR, Web Audio e service worker. La pagina anteprima contiene copie incorporate di storie e QR. La vecchia regia è disegnata in codice. Non risultano modelli GLB, homepage della spada o della pipa né un selettore di universi su questa base. Gli oggetti narrativi delle storie restano intatti. Le due pagine caricano la stessa regia mantenendo i rispettivi flussi di gioco.

## Storyboard dal browser

![Dodici fotogrammi in ordine di scorrimento](docs/storyboard.jpg)

1. Prologo e risveglio. Orbita sul volume blu notte e oro, avvicinamento alla cerniera, fogli curvi e vista dall’alto.
2. Dimora dei Carpazi. Le quinte si alzano sulla carta, la camera scende tra gli alberi, supera l’arco e raggiunge la porta illuminata.
3. Olimpo e Valdombra. La facciata si ritira, si alzano il colonnato e poi le torri sotto tre lune. Ritratti di Isabella, Van Hellen e Persefone.
4. Arcana, ritorno ed epilogo. Diagrammi e rune in orbita, allontanamento, tre copertine e accesso a storie e regole.

![Composizione verticale](docs/mobile.jpg)

## Implementazione

- libro/geometrie.js costruisce il volume, le architetture e le quinte. luce.js gestisce WebGL 2, materiali, texture e rilascio delle risorse. regia.js interpola camera e scene.
- libro.js e libro.css gestiscono scorrimento nativo, frecce, testi, focus, lettura statica e tre livelli di risoluzione. La scena si ferma fuori campo. Con movimento ridotto o senza WebGL resta il racconto leggibile con i collegamenti.
- cuoio.webp riutilizza la copertina illustrata del progetto. edizioni.webp raggruppa tre immagini del catalogo. ritratti.webp è una nuova illustrazione generata per la scena dei personaggi.
- partitura.js usa il sintetizzatore esistente con cinque arrangiamenti originali e i controlli locali. Gli effetti della home hanno una pausa minima di 950 ms e si attivano in avanti. Aggiornata la cache di sw.js. Nessuna nuova dipendenza di runtime.

## Verifiche locali

Chrome Windows automatizzato con Playwright, risorse esterne bloccate. I font remoti possono cambiare gli ingombri in produzione.

- Avvio delle due pagine, catalogo con 25 casi di cui 8 Arcani, scheda Olimpo e avvio automatico della sua introduzione. Apertura delle viste preparazione, regole e busta. Storie e QR incorporati invariati rispetto alla base.
- Acquisizioni a 800 × 550, 1200 × 800, 390 × 844 e 844 × 390. Scorrimento inverso, frecce con ritorno del focus, riduzione movimento anche a pagina aperta e WebGL disabilitato.
- AnalyserNode sull’uscita complessiva con segnale per tutte le cinque selezioni, valore zero e contesto sospeso dopo disattivazione. Preferenza salvata. La misura include l’ambiente.
- Nel tratto di avvicinamento alla dimora 90 chiamate a render in 1499 ms a 1200 × 800. Misura breve del ciclo JavaScript, non dei frame presentati dalla GPU. Registrazione e decodifica locale del canvas a 800 px, 216 fotogrammi. Il video di prova non è incluso.

## Ancora da verificare

Safari reale su macOS e iPhone, Android fisico, sessioni lunghe con profili GPU diversi, uso offline dopo aggiornamento della cache, lettore di schermo e partita completa con più partecipanti. Il diorama è stilizzato. Illuminazione e ombre sono approssimate nello shader, senza simulazione fisica completa della carta, ombre dinamiche proiettate da ogni pagina o illuminazione volumetrica. Prima del rilascio valutare i materiali in primo piano e gli incroci tra le quinte nelle transizioni.
