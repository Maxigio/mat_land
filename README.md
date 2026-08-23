# Lucas Wedding Video — le due landing

Due pagine **separate e indipendenti**: chi arriva da sposo non carica niente della pagina
per le aziende, e viceversa. Il passaggio da una all'altra è un bottone esplicito in testata e
nel piede, mai un rimando automatico.

```
index.html            per le AZIENDE — video della struttura, listino riservato, provvigione
sposi.html            per gli SPOSI — portfolio, servizi di bassa stagione, tempi di consegna
moodboard.html        il percorso — tre domande, moodboard dal vivo, messaggio WhatsApp
testi.md              TUTTI i testi di moodboard.html: si modifica qui, non nell'HTML
assets/site.css       foglio unico, condiviso dalle tre pagine
assets/site.js        sei comportamenti: comparsa dei blocchi, play dei video, barra fissa
                      mobile, percorso della moodboard, testi da testi.md, domande e risposte
assets/img/           10 foto WebP (pNN-800 in griglia, pNN-1600 in apertura) + band-dark
assets/video/         hero-loop (webm+mp4, muto), showreel.mp4, alice-e-igor.mp4, poster-*.webp
```

## Regole a cui il codice deve rispondere

Sono vincoli del proprietario, non gusti: chi tocca il CSS li rispetti.

- **Nessuna animazione `scale` o `pulse`**, in nessuna forma, nemmeno su hover. Dove serviva un
  segnale al passaggio del mouse si cambia sfondo o colore, mai la dimensione.
- **Da 320px a 4K** senza scroll orizzontale. Le griglie usano tutte
  `minmax(min(100%, Xrem), 1fr)`: senza il `min()` la colonna pretende `Xrem` anche quando lo
  schermo è più stretto, e sfonda.
- **I corpi del testo si scrivono in `rem`, mai in `px`.** Tutta la scala della pagina pende da
  `html { font-size }`, che cresce a 1920, 2560 e 3520px: un solo `font-size` in px resta
  piantato a quella misura e su un 4K diventa illeggibile. I filetti da 1px, i bordi e i raggi
  restano in px, che è giusto: quelli non devono crescere.
- **Sopra i 1900px non si allarga la colonna, si ingrandisce tutto.** Un paragrafo largo 2000px
  non si legge; `82rem` si legge uguale a qualsiasi scala. Le soglie sono in `rem` e il browser
  le valuta sempre a 16px, quindi non si rincorrono con la base che stanno cambiando.
- **Le correzioni in coda al foglio stanno lì per un motivo.** L'ultimo blocco (`iPhone SE`,
  `pointer: coarse`) riscrive regole scritte più sopra e ha la stessa specificità: spostarlo
  prima lo disattiva silenziosamente. È già successo una volta.
- **Niente codice morto.** Se una classe non compare in nessuna delle due pagine, si cancella.
- I numeri (contatori, date, prezzi) usano il **sans con cifre tabulari**, mai il serif del
  corpo: quel serif ha cifre da testo, con le code sotto la riga, e in un contatore sembrano un
  errore di battitura.

## Cose da sapere prima di modificare

- **CTA WhatsApp**: numero `+39 352 072 7252`, con testo precompilato **diverso fra le due
  pagine** (una dice "ci sposiamo", l'altra "rappresento un'attività"). Cambiare il numero =
  cercare `wa.me/393520727252` e `tel:+393520727252` in entrambi i file.
- **Font**: Cormorant Garamond + Jost da Google Fonts.
- **Palette**: avorio `#FAF6F0`, bruno `#2C2420`, terracotta `#9C6B4A` — variabili in `:root`.
  Il verde notte `#1F2B21` è il fondo della **sola** apertura di `moodboard.html`: il bruno
  `--dark` resta a chiusura e barra fissa delle altre due pagine.
- **Recensioni**: testi reali dal profilo matrimonio.com (`e303017`). Il badge nel blocco
  recensioni è l'embed ufficiale, ed è l'unica risorsa esterna oltre ai font.
- **Nessun tracking, nessun form**: chi arriva qui è gente con cui si sta già parlando. Se un
  giorno servisse un modulo, va rifatta la scelta, non aggiunto di nascosto.
- **La scelta è stata rifatta una volta, per `moodboard.html`**, e il vincolo regge lo stesso:
  quella pagina ha dei campi, ma **non è un form**. Non c'è `<form>`, non c'è `action`, non c'è
  backend, non c'è `localStorage`. Le scelte restano nella pagina e servono solo a comporre il
  testo di un link `wa.me`. Il testo è mostrato in chiaro sopra al bottone, e finché nessuno
  preme non parte niente. Chi tocca quella pagina non aggiunga invii silenziosi.
- Gli attributi `width`/`height` sulle immagini sono quelli **veri** dei file: servono a non far
  saltare il layout durante il caricamento. Se sostituisci una foto, aggiorna i numeri.

## moodboard.html — come è fatto

L'esca commerciale è la moodboard gratuita: si risponde a tre domande dentro la schermata
d'apertura e la moodboard si compone a fianco mentre si sceglie. Serve a farsi conoscere prima
che la coppia decida a chi affidare il video. **Nessun prezzo è scritto in pagina**, e una delle
tre domande di sotto dice a chiare lettere che la stampa non la facciamo noi: è la sola
incomprensione che costa davvero.

- **Tre passi** (`.passo-wiz`) nell'ordine colori → posto → data, uno alla volta, dentro `.wiz`.
  I colori vengono per primi perché sono la domanda a cui una coppia sa rispondere subito
  toccando un preset, mentre la location può ancora non esserci. Il bottone di destra all'ultimo
  passo smette di essere un comando e diventa il link `wa.me` vero, così funziona anche col tasto
  destro e col tocco lungo.
- **Le tacche sono bottoni** e portano a qualsiasi passo, avanti compreso: non c'è niente da
  convalidare, e in due si salta avanti e indietro di continuo a cambiare idea sui colori.
- **Il posto**: otto riquadri (solo il nome, senza «in» e «sul») più un campo libero. Se scrivono
  nel campo, i riquadri si spengono — c'è chi si sposa in un rifugio o nel giardino di casa.
- **Il link di Matrimonio.com**: incollato nel campo libero, il nome della struttura si legge
  dallo **slug dell'indirizzo** (`/categoria/nome-della-struttura--e123456`), lato client e senza
  toccare la rete. Il loro sito risponde 403 alle richieste da programma e non manda header CORS,
  quindi scaricarne la pagina è escluso: ma il nome è già nell'URL. Nel messaggio finiscono sia
  il nome sia il link, così la scheda si apre al volo. Le minuscole italiane (di, della, in…)
  restano tali: `MINUSCOLE` in `site.js`.
- **«Non l'abbiamo ancora fissata»**: la data è facoltativa e il riquadro la disattiva. Senza,
  chi non ha ancora una data si blocca all'ultimo passo.
- **I colori**: i cinque `input type="color"` sono la fonte della verità. I sei preset (`PRESET`
  in `site.js`) e l'immagine non fanno altro che riempirli; toccare un colore a mano scollega il
  preset. Per aggiungerne uno servono una voce nell'oggetto e un `.scelta` con lo stesso
  `data-preset`.
- **L'immagine**: trascinata, incollata o scelta dal disco. Si riduce a 64×64 in un canvas, si
  raggruppano i pixel in scatole da 32 livelli per canale e si prendono i cinque colori più
  frequenti che distino almeno 48 fra loro — senza quel controllo escono cinque sfumature dello
  stesso colore. Il file non lascia il browser: nessun upload, nessuna copia.
- **Pinterest**: importare un board è impossibile da una pagina statica (serve la loro API con
  OAuth e un backend), e nemmeno da un URL, perché `i.pinimg.com` non manda gli header CORS —
  i pixel non si possono leggere. Quello che funziona è **copiare l'immagine del pin e
  incollarla** (⌘V), ed è quello che la pagina suggerisce. Il drop di un collegamento da
  un'altra scheda non fallisce zitto: spiega di incollare.
- **La moodboard a fianco** (`.board`) è una moodboard, non il facsimile di una partecipazione:
  tessere di colore, l'immagine caricata se c'è, i codici esadecimali, il luogo e la data. I
  bozzetti degli elaborati li disegniamo noi dopo, non li finge il browser.
- **Sul telefono** la moodboard va sopra alle scelte e resta appiccicata in alto, stretta su due
  colonne: è l'unico modo di vederla cambiare mentre si tocca. I riquadri non scendono sotto i
  44px di altezza — si tocca con le dita, spesso in due sullo stesso schermo.
- **Nessun prezzo**, né qui né in `sposi.html`: la stampa non la gestiamo noi e un numero in
  pagina si legge come «tutto compreso».
- **Domande e risposte**: il collegamento in testata (`.qa-apri`, al posto del vecchio
  occhiello) apre un `<dialog>` nativo — Esc e clic fuori lo chiudono da soli. Lo script non
  copia la sezione: la **sposta** dentro al riquadro, così i testi restano uno solo. Senza
  JavaScript il collegamento porta alla sezione `#domande`, che resta in fondo alla pagina e si
  legge com'è.
- **Senza JavaScript** restano visibili tutti e tre i passi, la pagina si legge e il bottone
  WhatsApp funziona col testo predefinito. Per questo il percorso non usa `.reveal`, che parte
  invisibile.

## I testi stanno in testi.md

I testi di `moodboard.html` **non si modificano nell'HTML**: si modificano in `testi.md`, si
salva, si ricarica la pagina. Chi scrive non tocca il codice.

- Il file è un elenco di `## chiave` seguite dal testo. **Le chiavi non si toccano**: sono
  l'aggancio con gli attributi `data-testo` nell'HTML.
- Nel testo funzionano `*corsivo*`, `**grassetto**`, `[testo](indirizzo)` e l'a capo. Tutto il
  resto viene neutralizzato prima di finire in pagina: il file non può introdurre marcatura di
  nascosto. **Nel file si scrive `&`, non `&amp;`** — è un file di testo, non HTML.
- Un attributo si sostituisce con `data-testo-attr` (oggi solo il `placeholder` del campo del
  luogo).
- Ogni elemento con `data-testo` **tiene la sua parola scritta a mano nell'HTML**, che resta lì
  se il file manca, se una chiave è stata cancellata o se la pagina è aperta col doppio clic —
  da `file://` il browser vieta di leggere `testi.md`. Non si rompe niente, si torna alla
  riserva.
- Le stringhe che nascono nello script (etichette dei bottoni, avvisi del riquadro immagine,
  prima riga del messaggio WhatsApp) passano tutte da `t('chiave', 'riserva')` e stanno anche
  loro nel file.
- I nomi dei luoghi sono etichette e basta: lo script legge il testo del riquadro, non un
  attributo a parte, così cambiarli in `testi.md` non lascia indietro un valore vecchio.

## Anteprima locale

```bash
python3 -m http.server 4173
```

Poi `http://localhost:4173/` per le aziende, `/sposi.html` per gli sposi e `/moodboard.html`
per il configuratore.

## Rigenerare gli asset

Sorgenti: showreel e film in `~/Downloads`, foto su Cloudinary `diaaeb711`.

```bash
# hero loop (4 spezzoni dallo showreel, muto, 960x540)
ffmpeg -i showreel.mp4 -filter_complex "[0:v]trim=112.5:116,setpts=PTS-STARTPTS[a];[0:v]trim=133.5:137,setpts=PTS-STARTPTS[b];[0:v]trim=140:143.5,setpts=PTS-STARTPTS[c];[0:v]trim=152.5:156,setpts=PTS-STARTPTS[d];[a][b][c][d]concat=n=4:v=1:a=0,fps=24,scale=960:540[v]" -map "[v]" -an -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p -movflags +faststart hero-loop.mp4

# video completi
ffmpeg -i sorgente.mp4 -c:v libx264 -preset slow -crf 30 -vf scale=1280:720 -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart out.mp4

# foto
cwebp -q 78 -resize 800 0 foto.jpg -o foto-800.webp
```

## Deploy

Sito statico puro: Netlify o Vercel collegati al repo (nessuna build, publish directory = root),
oppure GitHub Pages.
