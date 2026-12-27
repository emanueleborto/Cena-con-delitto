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
