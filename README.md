# Lucas Wedding Video — le due landing

Due pagine **separate e indipendenti**: chi arriva da sposo non carica niente della pagina
per le aziende, e viceversa. Il passaggio da una all'altra è un bottone esplicito in testata e
nel piede, mai un rimando automatico.

```
index.html            per le AZIENDE — video della struttura, listino riservato, provvigione
sposi.html            per gli SPOSI — portfolio, servizi di bassa stagione, tempi di consegna
moodboard.html        il percorso per le COPPIE — tre domande, moodboard dal vivo
reel.html             il percorso per i FORNITORI — tre domande, lista di riprese dal vivo
testi-aziende.md      TUTTI i testi di index.html     — si modifica qui, non nell'HTML
testi-sposi.md        TUTTI i testi di sposi.html     — idem
testi.md              TUTTI i testi di moodboard.html — idem
testi-reel.md         TUTTI i testi di reel.html      — idem, liste di riprese comprese
assets/site.css       foglio unico, condiviso dalle tre pagine
assets/site.js        sette comportamenti: comparsa dei blocchi, play dei video, barra fissa
                      mobile, percorso della moodboard, testi dai file .md, domande e
                      risposte, parola girevole nel marchio
serve.py              anteprima locale senza cache — si usa questo, non http.server
assets/img/           10 foto WebP (pNN-800 in griglia, pNN-1600 in apertura) + band-dark
assets/video/         hero-loop (webm+mp4, muto), showreel.mp4, alice-e-igor.mp4, poster-*.webp
```

## Regole a cui il codice deve rispondere

Sono vincoli del proprietario, non gusti: chi tocca il CSS li rispetti.

- **Nessuna animazione `scale` o `pulse`**, in nessuna forma, nemmeno su hover. Dove serviva un
  segnale al passaggio del mouse si cambia sfondo o colore, mai la dimensione. La parola
  girevole del marchio (`.gira`) segue la stessa regola: cambia solo l'opacità, e con il
  movimento ridotto resta ferma sulla prima parola. L'elenco sta nei file dei testi, chiave
  `testata.parole`; il nome accessibile del collegamento è fisso nell'`aria-label`, così chi
  usa un lettore di schermo non si sente cambiare il marchio sotto le dita.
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
- **Le fasce** (`.fascia`, dentro `section.lavoro`) non raccontano i nostri passaggi interni ma
  le consegne: quando, cosa, una riga. Quattro momenti per pagina, ognuno a tutta larghezza con
  il suo fondo, così scorrendo si attraversano invece di leggerli in elenco. Il tempo è scritto
  grosso a sinistra perché è la cosa che si ricorda. **La fascia delle 72 ore è l'unica scura**:
  è lì che sta l'argomento, e il fondo è `--terra-deep` e non la terracotta piena perché su
  avorio quella non regge il contrasto di un testo piccolo (misurati 6,5 sul titolo e 5,3 sul
  corpo). Il filetto in fondo alla sezione serve perché l'ultima fascia è chiara come la sezione
  che la segue.
- **Le 72 ore sono la consegna del film completo, compresa per tutti** — non un'anteprima, e non
  un extra a pagamento. Non esistono più i 90 giorni: se qualcuno rimette in pagina un tempo di
  consegna più lungo, sta contraddicendo l'argomento principale del sito.

## Cose da sapere prima di modificare

- **CTA WhatsApp**: numero `+39 352 072 7252`, con testo precompilato **diverso fra le due
  pagine** (una dice "ci sposiamo", l'altra "rappresento un'attività"). Cambiare il numero =
  cercare `wa.me/393520727252` e `tel:+393520727252` in entrambi i file.
- **Font**: Cormorant Garamond + Jost da Google Fonts.
- **La fotografia dietro alle due pagine-strumento** sta al 12% di opacità: si sente che c'è e
  non tocca il contrasto del testo. La sceglie una classe sul `.wiz` — `.sfondo-colori` per la
  moodboard, `.sfondo-riprese` per i reel — e il percorso dell'immagine è relativo al foglio di
  stile, quindi `img/pNN-1600.webp` e non `assets/img/...`.
- **Palette**: avorio `#FAF6F0`, bruno `#2C2420`, terracotta `#9C6B4A` — variabili in `:root`.
  Il verde notte `#1F2B21` è il fondo della **sola** apertura di `moodboard.html`: il bruno
  `--dark` resta a chiusura e barra fissa delle altre due pagine.
- **Chi siamo, la versione vera**: Lucas e Samuele fanno le stesse cose nello stesso modo e si
  alternano su tutto — non c'è il pezzo che sa fare solo uno. Il progetto è sulla partita IVA di
  Lucas, con Samuele in collaborazione: per un'azienda è un interlocutore solo anche in fattura,
  ed è per questo che sta scritto in pagina. Non riscrivere «Lucas dietro la macchina, Samuele
  al montaggio»: è falso.
- **Recensioni**: nella sezione c'è **solo il widget ufficiale** di matrimonio.com. Le
  citazioni scritte a mano, le stelline e la riga «5,0 su 5» sono state tolte: il widget porta
  le stesse recensioni, aggiornate da solo.
- **Il widget delle recensioni è la seconda risorsa esterna dopo i font, ed è la prima che
  esegue codice.** Carica `cdn1.matrimonio.com/js/wp-widget.js`, che a sua volta tira giù un
  foglio di stile da `matrimonio.com` e disegna il blocco da solo: tipografia, colori e
  impaginazione sono loro, non nostri. La chiamata `wpShowReviews(303017, "white")` sta in
  fondo alla pagina, dopo il contenuto, per non bloccare il disegno; il blocco
  `#wp-widget-preview` scritto a mano è il contenuto di riserva e resta visibile se il widget
  non arriva. Verificato: si ridimensiona da solo da 266px a 2223px di larghezza e non sfonda
  a nessuna misura.
  **Questa scelta scavalca la riga «nessun tracking» qui sotto** ed è stata presa
  esplicitamente dal proprietario: uno script di terze parti può leggere e scrivere cookie e
  vedere chi visita la pagina. Se un giorno lo si toglie, tornano il badge statico e la regola
  originale.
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

## I testi stanno nei file .md

I testi delle tre pagine **non si modificano nell'HTML**: si modificano nel file di testo
corrispondente, si salva, si ricarica la pagina. Chi scrive non tocca il codice.

| Pagina | File dei testi | Chiavi |
|---|---|---|
| `index.html` | `testi-aziende.md` | 80 |
| `sposi.html` | `testi-sposi.md` | 88 |
| `moodboard.html` | `testi.md` | 41 |
| `reel.html` | `testi-reel.md` | 45 |

Ogni pagina dichiara il proprio file nel `<body data-testi="...">`: è l'unico posto da toccare
se un file viene rinominato.

**In locale la pagina si aggiorna da sola**: il file si ricontrolla ogni secondo e mezzo, e
anche ogni volta che si torna sulla scheda del browser — che è il momento vero, perché chi
scrive sta nell'editor e Chrome strozza i timer nelle schede in secondo piano. Si salva il
`.md`, si passa al browser, il testo è già cambiato. In rete il controllo periodico non parte
nemmeno una volta: sarebbe traffico buttato su un file che cambia quando cambia il sito.

La richiesta del file usa `cache: 'no-store'`. Senza, il browser tiene la sua copia e chi
scrive salva, ricarica e vede ancora il testo di prima.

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

## reel.html — il regalo per i fornitori

Simmetrico a `moodboard.html`: là le coppie, qui chi lavora nel wedding.

**La promessa: girano loro col telefono, finiamo noi entro 48 ore.** È quello che rende la
cosa sostenibile — le riprese non scalano, la rifinitura sì — e la trasforma da regalo una
tantum in rapporto ricorrente: i reel sono ogni mese, il video della struttura era una volta
sola.

- **Tre passi**: chi siete, che materiale avete, come mandarcelo. A fianco si compone **cosa
  torna indietro**, che dipende dal *tipo di materiale* e non dal mestiere — un'intervista si
  monta allo stesso modo per un fiorista e per un celebrante, e fingere il contrario voleva dire
  presumere di sapere il mestiere altrui.
- **Il mestiere si scrive o si sceglie**: il campo è un `input` normale con un `<datalist>`
  attaccato, cioè testo libero più tendina. Le voci del catalogo di Matrimonio.com stanno in
  `testi-reel.md` sotto `catalogo`, **una per riga**: il portale cambia le sue categorie e non
  deve cambiare il codice. Nessuna lista di riquadri, perché nessuna lista di riquadri sta
  dietro a trentadue categorie.
- **L'ultimo passo non ha un bottone**, ed è voluto: la campagna gira su WhatsApp, chi arriva
  qui ha già la chat aperta, e rimandarcelo con un link `wa.me` è girare a vuoto. Il terzo passo
  dice cosa fare — rispondere al messaggio, allegare **come documento** — e finisce lì.
- **Il confronto prima/dopo** (`#confronto`) sono due video sovrapposti, quello finito
  ritagliato da un `input type="range"` vero — si prende col dito, si muove con le frecce, lo
  trova il tab. Vuole due file: **`assets/video/reel-prima.mp4`** e **`reel-dopo.mp4`**, lo
  stesso spezzone verticale grezzo e finito. Finché non ci sono **il blocco resta nascosto da
  solo**: la pagina sta in piedi lo stesso.
- **Il fondo è bruno e non verde** come la moodboard: due pubblici diversi non devono trovarsi
  in due pagine identiche.
- **Del software di montaggio non si parla in pagina**, ed è voluto. Al fiorista non interessa
  come, gli interessa quando; e raccontarlo regala l'unica cosa che non possono copiare.
- **Niente logo dentro i loro video.** Il legame è che scrivono ogni mese, non un marchio in un
  angolo.
- **Il numero di attività seguite** (`contingente`) è scritto a mano con la data accanto, non è
  un contatore che scende: va aggiornato quando cambia, e se non si aggiorna si vede.

## Anteprima locale

```bash
python3 serve.py
```

**Non usare `python3 -m http.server`.** Quello non manda nessuna intestazione di cache e
Chrome allora decide da solo: tiene `site.css` e `site.js` per un pezzo e continua a servire la
copia vecchia. Si salva, si ricarica, non cambia niente, e si passa mezz'ora a cercare
l'errore nel codice. `serve.py` è lo stesso server con `Cache-Control: no-store` su ogni
risposta. In rete non c'entra: Netlify serve il sito con le sue intestazioni.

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
