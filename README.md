# Cena con delitto

[Gioca su GitHub Pages](https://emanueleborto.github.io/Cena-con-delitto/)

25 storie da giocare senza master. L’ultima carbonara accoglie 8–40 persone, le altre 10–40. I ruoli oltre il cast originale ricevono incarichi di squadra.

## Sviluppo

Il sito è statico. Per il test locale esegui `python -m http.server 8080` e apri http://localhost:8080. Per i test delle regole esegui `node --test session.test.js`.

- `index.html` carica la struttura e gli script.
- `style.css` e `archive.css` contengono stili e layout responsive.
- `app.js` gestisce serata, libro pop-up, schede, prologhi e audio Web Audio.
- `session.js` contiene le regole di convalida condivise con i test.
- `storie.js` contiene le storie codificate per evitare spoiler casuali.
- `qr.js` usa qrcode-generator di Kazuhiko Arase, licenza MIT.
- `sw.js` e `manifest.webmanifest` gestiscono la cache e l’installazione. Aggiornare la versione della cache quando cambiano le risorse.

## Partita

Le buste individuali funzionano anche senza connessione dopo il caricamento delle risorse. Le aperture su telefoni diversi non sono sincronizzate. I vecchi link restano leggibili. Conserva il link di trasferimento in privato perché contiene la partita, compresi appunti e voti. La funzione di recupero mantiene una copia locale precedente. Dopo la rivelazione i voti sono definitivi.
