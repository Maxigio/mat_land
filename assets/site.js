// Script unico delle due landing. Tre comportamenti, niente di piu'.
//
// Ogni pezzo controlla di avere qualcosa su cui lavorare: le due pagine non hanno
// le stesse sezioni, e un querySelector a vuoto qui dentro fermerebbe tutto il
// resto dello script — compresa la comparsa dei contenuti, che senza JS resterebbero
// invisibili.

// 1. I blocchi compaiono salendo, una volta sola.
const daRivelare = document.querySelectorAll('.reveal');
if (daRivelare.length) {
  const osservatore = new IntersectionObserver(
    (voci) =>
      voci.forEach((v) => {
        if (v.isIntersecting) {
          v.target.classList.add('in');
          osservatore.unobserve(v.target);
        }
      }),
    { threshold: 0.06 }
  );
  daRivelare.forEach((el) => osservatore.observe(el));
}

// 2. I video del portfolio partono al click sulla copertina.
//    La copertina e' un <button>: si raggiunge col tab e parte con Invio, cosa che
//    un <div> con addEventListener non fa.
document.querySelectorAll('.film').forEach((riquadro) => {
  const video = riquadro.querySelector('video');
  const copertina = riquadro.querySelector('.cover');
  if (!video || !copertina) return;

  copertina.addEventListener('click', () => {
    copertina.hidden = true;
    video.setAttribute('controls', '');
    video.play();
  });
  // Tornato all'inizio (finito o riavvolto) si rimette la copertina.
  video.addEventListener('pause', () => {
    if (video.currentTime === 0) copertina.hidden = false;
  });
});

// 3. La barra fissa del telefono compare quando l'hero e' uscito dallo schermo.
const hero = document.querySelector('.hero');
const barra = document.getElementById('stickyCta');
if (hero && barra) {
  new IntersectionObserver((voci) => voci.forEach((v) => barra.classList.toggle('show', !v.isIntersecting)), {
    threshold: 0,
  }).observe(hero);
}

// 4. Il percorso della moodboard (solo moodboard.html).
//    Tre domande — colori, posto, data — una alla volta. Niente invii e niente
//    memoria: le scelte restano in questa pagina e compongono il testo di un
//    messaggio WhatsApp. L'immagine eventualmente caricata non lascia mai il
//    browser: si legge in un canvas per ricavarne i colori, e finisce li'.
// I testi modificabili da testi.md. Vuoto finche' il file non e' stato letto:
// ogni lettura passa da t(), che ha sempre la parola di riserva scritta qui.
const TESTI = {};
const t = (chiave, riserva) => TESTI[chiave] || riserva;

// Poche marcature, quelle che servono a chi scrive: corsivo, grassetto, link,
// e l'a capo. Tutto il resto viene neutralizzato prima, cosi' il file non puo'
// introdurre marcatura di nascosto.
const scrivi = (testo) =>
  testo
    .replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c])
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\[(.+?)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\n/g, '<br>');


// Le minuscole che in italiano restano tali: "Villa della Regina", non
// "Villa Della Regina".
const MINUSCOLE = new Set(['di', 'de', 'del', 'dello', 'della', 'dei', 'degli', 'delle', 'da', 'dal', 'dalla', 'e', 'il', 'lo', 'la', 'i', 'gli', 'le', 'a', 'al', 'alla', 'ai', 'in', 'su', 'sul', 'sulla', 'con', 'per', 'd']);

// Un indirizzo di Matrimonio.com porta gia' il nome della struttura nello
// slug: /categoria/nome-della-struttura--e123456. Si legge qui, senza
// chiedere niente a nessuno — il loro sito rifiuta le richieste da programma
// e non manda gli header che servirebbero a leggerlo dal browser.
function daMatrimonioCom(testo) {
  const t = testo.trim();
  if (!/^https?:\/\//i.test(t)) return null;
  let u;
  try { u = new URL(t); } catch { return null; }
  if (!/(^|\.)matrimonio\.com$/i.test(u.hostname)) return null;
  const slug = (u.pathname.split('/').filter(Boolean).pop() || '').split('--')[0];
  if (!slug) return null;
  const nome = slug.split('-').filter(Boolean)
    .map((p, i) => (i && MINUSCOLE.has(p) ? p : p.charAt(0).toUpperCase() + p.slice(1)))
    .join(' ');
  return { nome, link: u.href };
}

const wiz = document.getElementById('wiz');
if (wiz) {
  const NUMERO = '393520727252';
  const PRESET = {
    vigna:   ['#6e7358', '#c9b79c', '#f3ede3', '#3a3128', '#8c9a78'],
    cascina: ['#a8623f', '#7e8560', '#f2ece2', '#4a3a2a', '#d9c3a9'],
    villa:   ['#b8a06a', '#2f4a3e', '#f7f2e8', '#2c2420', '#d8cbae'],
    lago:    ['#7c93a3', '#dccfbb', '#f6f4f0', '#33393d', '#a9bcc6'],
    bosco:   ['#4c5b47', '#9c5a38', '#ede8df', '#332c25', '#7e8c6e'],
    citta:   ['#b23a2c', '#1e1b18', '#faf8f5', '#6e6a66', '#d8d2c9'],
  };

  const passi = [...wiz.querySelectorAll('.passo-wiz')];
  const tacche = [...wiz.querySelectorAll('.tacche button')];
  const pozzo = [...wiz.querySelectorAll('.pozzo input[type="color"]')];
  const codici = [...wiz.querySelectorAll('.pozzo b')];
  const swatch = [...wiz.querySelectorAll('.board-swatch i')];
  const swCodici = [...wiz.querySelectorAll('.board-swatch b')];
  const grande = wiz.querySelector('.t-grande');
  const tile1 = wiz.querySelector('.t-1');
  const tile2 = wiz.querySelector('.t-2');
  const tipo = wiz.querySelector('.board-tipo');
  const riga = wiz.querySelector('.board-riga');
  const campoLuogo = document.getElementById('luogo-libero');
  const riconosciuto = document.getElementById('riconosciuto');
  const campoData = document.getElementById('data');
  const zona = document.getElementById('zona');
  const esito = document.getElementById('esito');
  const file = document.getElementById('file');
  const avanti = document.getElementById('avanti');
  const indietro = document.getElementById('indietro');
  const messaggio = document.getElementById('messaggio');

  let corrente = 0;
  let immagine = '';   // nome del file scelto, solo per dirlo nel messaggio
  let schedaLink = ''; // indirizzo della scheda su Matrimonio.com, se incollata
  let senzaData = false;

  // --- percorso ------------------------------------------------------------
  function mostra(n) {
    corrente = Math.max(0, Math.min(passi.length - 1, n));
    passi.forEach((p, i) => (p.hidden = i !== corrente));
    tacche.forEach((t, i) => {
      t.classList.toggle('fatta', i <= corrente);
      if (i === corrente) t.setAttribute('aria-current', 'step');
      else t.removeAttribute('aria-current');
    });
    indietro.hidden = corrente === 0;
    const ultimo = corrente === passi.length - 1;
    avanti.textContent = ultimo ? t('nav.manda', 'Mandacelo su WhatsApp') : t('nav.avanti', 'Avanti');
    // All'ultimo passo il bottone smette di essere un comando e diventa il link
    // vero: cosi' funziona anche col tasto destro e col tocco lungo.
    avanti.href = ultimo ? linkWhatsapp() : '#';
    messaggio.hidden = !ultimo;
  }
  avanti.addEventListener('click', (e) => {
    if (corrente < passi.length - 1) {
      e.preventDefault();
      mostra(corrente + 1);
    }
  });
  indietro.addEventListener('click', () => mostra(corrente - 1));
  // Le tacche portano dove si vuole, avanti comprese: non c'e' niente da
  // convalidare, e in due si salta avanti e indietro di continuo.
  tacche.forEach((t) => t.addEventListener('click', () => mostra(+t.dataset.vai)));

  // --- scelte --------------------------------------------------------------
  wiz.addEventListener('click', (e) => {
    const b = e.target.closest('.scelta');
    if (!b) return;
    const gruppo = b.closest('[data-gruppo]');
    if (!gruppo) return;
    const acceso = b.getAttribute('aria-pressed') === 'true';
    gruppo.querySelectorAll('.scelta').forEach((x) => x.setAttribute('aria-pressed', 'false'));
    b.setAttribute('aria-pressed', acceso ? 'false' : 'true');

    if (gruppo.dataset.gruppo === 'colori' && !acceso) {
      PRESET[b.dataset.preset].forEach((c, i) => (pozzo[i].value = c));
      immagine = '';
      esito.textContent = t('colori.aiuto', 'Da Pinterest: tasto destro sull’immagine, «Copia immagine», poi incollate qui.');
    }
    if (gruppo.dataset.gruppo === 'dove' && !acceso) svuotaLuogo();
    if (gruppo.dataset.gruppo === 'senza-data') {
      senzaData = !acceso;
      campoData.disabled = senzaData;
      if (senzaData) campoData.value = '';
    }
    aggiorna();
  });

  pozzo.forEach((p) => p.addEventListener('input', () => {
    // Toccare un colore a mano scollega il preset: non e' piu' quello.
    wiz.querySelectorAll('[data-gruppo="colori"] .scelta').forEach((x) => x.setAttribute('aria-pressed', 'false'));
    aggiorna();
  }));
  campoData.addEventListener('input', aggiorna);

  // --- il posto ------------------------------------------------------------
  function svuotaLuogo() {
    campoLuogo.value = '';
    schedaLink = '';
    riconosciuto.hidden = true;
  }

  campoLuogo.addEventListener('input', () => {
    const scheda = daMatrimonioCom(campoLuogo.value);
    schedaLink = scheda ? scheda.link : '';
    if (scheda) {
      riconosciuto.innerHTML = 'Riconosciuta: <b></b>. Ci guardiamo la scheda.';
      riconosciuto.querySelector('b').textContent = scheda.nome;
      riconosciuto.hidden = false;
    } else {
      riconosciuto.hidden = true;
    }
    if (campoLuogo.value.trim()) {
      wiz.querySelectorAll('[data-gruppo="dove"] .scelta').forEach((x) => x.setAttribute('aria-pressed', 'false'));
    }
    aggiorna();
  });

  // --- immagine: trascinata, incollata o scelta ----------------------------
  zona.addEventListener('click', () => file.click());
  file.addEventListener('change', () => file.files[0] && leggi(file.files[0]));
  ['dragenter', 'dragover'].forEach((t) => zona.addEventListener(t, (e) => { e.preventDefault(); zona.classList.add('sopra'); }));
  ['dragleave', 'drop'].forEach((t) => zona.addEventListener(t, () => zona.classList.remove('sopra')));
  zona.addEventListener('drop', (e) => {
    e.preventDefault();
    const f = [...(e.dataTransfer.files || [])].find((x) => x.type.startsWith('image/'));
    if (f) return leggi(f);
    // Trascinata da un'altra scheda arriva un indirizzo, non un file. Quasi
    // nessun sito (Pinterest compreso) manda gli header che servirebbero a
    // leggerne i pixel, quindi qui si dice come fare invece di fallire zitti.
    esito.textContent = t('colori.aiuto-link', 'Da un altro sito arriva solo il collegamento. Copiate l’immagine e incollatela qui con ⌘V.');
  });
  // L'incollata e' la strada che funziona sempre, Pinterest compreso.
  document.addEventListener('paste', (e) => {
    const el = [...(e.clipboardData?.items || [])].find((x) => x.type.startsWith('image/'));
    if (el) leggi(el.getAsFile());
  });

  function leggi(f) {
    const url = URL.createObjectURL(f);
    const img = new Image();
    img.onload = () => {
      estrai(img).forEach((c, i) => (pozzo[i].value = c));
      wiz.querySelectorAll('[data-gruppo="colori"] .scelta').forEach((x) => x.setAttribute('aria-pressed', 'false'));
      grande.style.backgroundImage = `url("${url}")`;
      immagine = f.name || 'la vostra immagine';
      esito.textContent = t('colori.aiuto-fatto', 'Colori presi dalla vostra immagine. Ritoccateli pure qui sotto.');
      aggiorna();
    };
    img.onerror = () => { esito.textContent = t('colori.aiuto-errore', 'Quel file non si apre come immagine. Provate con un JPG o un PNG.'); };
    img.src = url;
  }

  // Colori dominanti: si riduce l'immagine a 64x64, si raggruppano i pixel in
  // scatole da 32 livelli per canale e si prendono le cinque piu' popolate che
  // siano abbastanza diverse fra loro. Senza il controllo sulla distanza
  // uscirebbero cinque sfumature dello stesso colore.
  function estrai(img) {
    const L = 64;
    const c = document.createElement('canvas');
    c.width = c.height = L;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, L, L);
    const dati = ctx.getImageData(0, 0, L, L).data;
    const scatole = new Map();
    for (let i = 0; i < dati.length; i += 4) {
      if (dati[i + 3] < 128) continue;
      const k = ((dati[i] >> 3) << 10) | ((dati[i + 1] >> 3) << 5) | (dati[i + 2] >> 3);
      const v = scatole.get(k) || [0, 0, 0, 0];
      v[0] += dati[i]; v[1] += dati[i + 1]; v[2] += dati[i + 2]; v[3]++;
      scatole.set(k, v);
    }
    const ordinate = [...scatole.values()].sort((a, b) => b[3] - a[3])
      .map((v) => [Math.round(v[0] / v[3]), Math.round(v[1] / v[3]), Math.round(v[2] / v[3])]);
    const presi = [];
    for (const col of ordinate) {
      if (presi.length === 5) break;
      if (presi.every((p) => Math.hypot(p[0] - col[0], p[1] - col[1], p[2] - col[2]) > 48)) presi.push(col);
    }
    // Immagini quasi monocrome: si completa con quello che c'e', in ordine.
    for (let i = 0; presi.length < 5 && i < ordinate.length; i++) presi.push(ordinate[i]);
    while (presi.length < 5) presi.push([120, 120, 120]);
    return presi.map(([r, g, b]) => '#' + [r, g, b].map((n) => n.toString(16).padStart(2, '0')).join(''));
  }

  // --- testo e moodboard ---------------------------------------------------
  function dove() {
    const scheda = daMatrimonioCom(campoLuogo.value);
    if (scheda) return scheda.nome;
    // Si legge l'etichetta stessa, non un attributo a parte: cosi' cambiare il
    // nome del posto in testi.md non lascia indietro un valore vecchio.
    return campoLuogo.value.trim() ||
      wiz.querySelector('[data-gruppo="dove"] .scelta[aria-pressed="true"]')?.textContent.trim() || '';
  }

  function quando() {
    if (senzaData) return 'non ancora fissata';
    if (!campoData.value) return '';
    // Mezzogiorno per non farsi spostare il giorno dal fuso orario.
    const d = new Date(campoData.value + 'T12:00:00');
    return isNaN(d) ? '' : d.toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  function testo() {
    return [
      t('messaggio.apertura', 'Ciao Lucas, ci sposiamo e vorremmo la moodboard.'),
      '',
      `Colori: ${pozzo.map((p) => p.value.toUpperCase()).join(' · ')}`,
      immagine ? 'Vi mando anche l’immagine da cui li abbiamo presi.' : '',
      dove() ? `Dove: ${dove()}` : '',
      schedaLink ? `Scheda: ${schedaLink}` : '',
      quando() ? `Quando: ${quando()}` : '',
    ].filter((r, i) => r !== '' || i === 1).join('\n');
  }
  const linkWhatsapp = () => `https://wa.me/${NUMERO}?text=${encodeURIComponent(testo())}`;

  function aggiorna() {
    const colori = pozzo.map((p) => p.value);
    colori.forEach((c, i) => {
      codici[i].textContent = c.toUpperCase().slice(1);
      swatch[i].style.background = c;
      swCodici[i].textContent = c.toUpperCase().slice(1);
    });
    if (!immagine) grande.style.backgroundImage = `linear-gradient(150deg, ${colori[0]}, ${colori[4]} 55%, ${colori[1]})`;
    tile1.style.background = colori[3];
    tile2.style.background = colori[2];
    tipo.textContent = dove() || t('board.senza-luogo', 'Il vostro matrimonio');
    riga.textContent = [quando(), immagine ? 'colori dalla vostra immagine' : 'colori scelti da voi'].filter(Boolean).join(' · ');
    messaggio.textContent = testo();
    if (corrente === passi.length - 1) avanti.href = linkWhatsapp();
  }

  // I testi arrivano dopo, in un secondo momento: qui si ridisegna quello che
  // era gia' stato scritto dal codice.
  document.addEventListener('testi-pronti', () => { mostra(corrente); aggiorna(); });

  mostra(0);
  aggiorna();
}

// 5. I testi della pagina, letti da testi.md.
//    Chi scrive i testi modifica quel file e ricarica: non tocca l'HTML. Ogni
//    elemento con data-testo tiene comunque la sua parola scritta a mano, che
//    resta li' se il file manca, se e' rotto o se la pagina e' stata aperta col
//    doppio clic (da file:// il browser vieta la lettura).
if (document.querySelector('[data-testo]')) {
  // Il file e' un elenco di "## chiave" seguite dal testo. Tutto quello che sta
  // prima della prima chiave e' spiegazione per chi scrive e viene ignorato.
  const leggi = (md) => {
    const mappa = {};
    let chiave = null;
    let righe = [];
    for (const riga of md.split(/\r?\n/)) {
      const trovata = riga.match(/^##\s+(\S+)\s*$/);
      if (trovata) {
        if (chiave) mappa[chiave] = righe.join('\n').trim();
        chiave = trovata[1];
        righe = [];
      } else if (chiave) {
        righe.push(riga);
      }
    }
    if (chiave) mappa[chiave] = righe.join('\n').trim();
    return mappa;
  };

  // Ogni pagina dichiara il proprio file nel <body data-testi="...">.
  const fonte = document.body.dataset.testi || 'testi.md';
  let ultimo = '';

  function applica(md) {
    if (md === ultimo) return; // niente e' cambiato: non si ridisegna
    ultimo = md;
    const mappa = leggi(md);
    Object.assign(TESTI, mappa);
    document.querySelectorAll('[data-testo]').forEach((el) => {
      const valore = mappa[el.dataset.testo];
      if (valore == null) return;
      const attributo = el.dataset.testoAttr;
      if (attributo) el.setAttribute(attributo, valore);
      else el.innerHTML = scrivi(valore);
    });
    document.dispatchEvent(new CustomEvent('testi-pronti'));
  }

  // cache: 'no-store' e' obbligatorio. Senza, il browser tiene la sua copia del
  // file e chi scrive salva, ricarica, e vede ancora il testo di prima.
  const prendi = () =>
    fetch(fonte, { cache: 'no-store' })
      .then((r) => (r.ok ? r.text() : Promise.reject(r.status)))
      .then(applica)
      .catch(() => {
        /* Restano i testi di riserva dell'HTML: la pagina funziona lo stesso. */
      });

  prendi();

  // In locale il file si ricontrolla da solo ogni secondo e mezzo: si salva il
  // .md e la pagina cambia sotto gli occhi, senza ricaricarla. In rete non parte
  // nemmeno una volta — sarebbe traffico buttato su un file che cambia quando
  // cambia il sito.
  if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
    setInterval(prendi, 1500);
    // Chrome strozza i timer nelle schede in secondo piano, e chi scrive i testi
    // sta nell'editor, non qui: al ritorno sulla scheda si ricontrolla subito,
    // senza aspettare il battito successivo.
    document.addEventListener('visibilitychange', () => { if (!document.hidden) prendi(); });
    window.addEventListener('focus', prendi);
  }
}

// 7. La parola che gira nel marchio: Video, Foto, Design.
//    L'elenco sta nei file dei testi, chiave testata.parole. Nessuno scale e
//    nessun pulse, come da regola: cambia solo l'opacita'. Con il movimento
//    ridotto la parola resta ferma sulla prima.
const gira = document.querySelector('.wordmark .gira');
if (gira) {
  const ridotto = window.matchMedia('(prefers-reduced-motion: reduce)');
  const parole = () =>
    t('testata.parole', 'Video, Foto, Design').split(',').map((p) => p.trim()).filter(Boolean);
  let quale = 0;
  document.addEventListener('testi-pronti', () => {
    quale = 0;
    gira.textContent = parole()[0] || gira.textContent;
  });
  setInterval(() => {
    if (ridotto.matches) return;
    const elenco = parole();
    if (elenco.length < 2) return;
    quale = (quale + 1) % elenco.length;
    gira.style.opacity = '0';
    setTimeout(() => {
      gira.textContent = elenco[quale];
      gira.style.opacity = '1';
    }, 380);
  }, 2400);
}

// 6. Le domande e risposte, dentro la pagina invece che sotto.
//    Il collegamento in testata apre un riquadro sopra alla schermata: la
//    sezione non viene copiata, viene spostata dentro al riquadro, cosi' i testi
//    restano uno solo. Senza JavaScript il collegamento porta alla sezione, che
//    resta dov'e' ed e' leggibile.
const qaApri = document.querySelector('.qa-apri');
const qaSezione = document.getElementById('domande');
if (qaApri && qaSezione && typeof HTMLDialogElement === 'function') {
  const riquadro = document.createElement('dialog');
  riquadro.className = 'qa';
  const chiudi = document.createElement('button');
  chiudi.type = 'button';
  chiudi.className = 'qa-chiudi';
  chiudi.textContent = 'Chiudi';
  riquadro.append(chiudi, qaSezione.querySelector('.wrap'));
  qaSezione.remove();
  document.body.append(riquadro);

  qaApri.addEventListener('click', (e) => { e.preventDefault(); riquadro.showModal(); });
  chiudi.addEventListener('click', () => riquadro.close());
  // Clic fuori dal contenuto: il bersaglio e' il riquadro stesso, non cio' che
  // contiene. Il tasto Esc lo chiude gia' da solo.
  riquadro.addEventListener('click', (e) => { if (e.target === riquadro) riquadro.close(); });
}

// 8. Il percorso per i fornitori (solo reel.html).
//    Chi siete, che materiale avete, come mandarcelo. Non c'e' un bottone finale
//    e non c'e' nessun link a WhatsApp: la campagna gira gia' di la', e chi
//    arriva qui ha la chat aperta. L'ultimo passo dice cosa fare, e basta.
const reel = document.getElementById('reel');
if (reel) {
  const passi = [...reel.querySelectorAll('.passo-wiz')];
  const tacche = [...reel.querySelectorAll('.tacche button')];
  const mestiere = document.getElementById('mestiere');
  const catalogo = document.getElementById('catalogo');
  const chiScelto = document.getElementById('chi-scelto');
  const ritorni = document.getElementById('ritorni');
  const notaLista = document.getElementById('nota-lista');
  const avanti = document.getElementById('avanti');
  const indietro = document.getElementById('indietro');

  let corrente = 0;

  // --- l'elenco dei mestieri --------------------------------------------------
  // Il campo e' un input normale con una tendina attaccata: si scrive quello che
  // si vuole, oppure si sceglie. Le voci stanno nei testi, una per riga, perche'
  // il catalogo di Matrimonio.com cambia e non deve cambiare il codice.
  function riempiCatalogo() {
    const voci = t('catalogo', '').split('\n').map((v) => v.trim()).filter(Boolean);
    catalogo.replaceChildren();
    for (const v of voci) {
      const o = document.createElement('option');
      o.value = v;
      catalogo.append(o);
    }
  }

  // --- percorso ---------------------------------------------------------------
  function mostra(n) {
    corrente = Math.max(0, Math.min(passi.length - 1, n));
    passi.forEach((p, i) => (p.hidden = i !== corrente));
    tacche.forEach((x, i) => {
      x.classList.toggle('fatta', i <= corrente);
      if (i === corrente) x.setAttribute('aria-current', 'step');
      else x.removeAttribute('aria-current');
    });
    indietro.hidden = corrente === 0;
    // All'ultimo passo non c'e' niente da premere: il passo stesso e' la risposta.
    avanti.hidden = corrente === passi.length - 1;
    avanti.textContent = t('nav.avanti', 'Avanti');
  }
  avanti.addEventListener('click', () => mostra(corrente + 1));
  indietro.addEventListener('click', () => mostra(corrente - 1));
  tacche.forEach((x) => x.addEventListener('click', () => mostra(+x.dataset.vai)));

  // --- scelte -----------------------------------------------------------------
  // Il materiale e' a scelta multipla: si puo' avere piu' di una cosa nel telefono.
  reel.addEventListener('click', (e) => {
    const b = e.target.closest('.scelta');
    if (!b) return;
    b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
    aggiorna();
  });
  mestiere.addEventListener('input', aggiorna);

  // --- il pannello ------------------------------------------------------------
  function aggiorna() {
    const chi = mestiere.value.trim();
    chiScelto.textContent = chi || t('lista.senza-categoria', 'Dite di cosa vi occupate');

    const scelti = [...reel.querySelectorAll('[data-ritorno][aria-pressed="true"]')];
    ritorni.replaceChildren();
    for (const s of scelti) {
      const testo = t('ritorno.' + s.dataset.ritorno, '');
      if (!testo) continue;
      const li = document.createElement('li');
      li.textContent = testo;
      ritorni.append(li);
    }
    notaLista.innerHTML = scelti.length
      ? scrivi(t('lista.nota', 'Tutto verticale e pronto da caricare, entro **48 ore**.'))
      : '';
  }

  document.addEventListener('testi-pronti', () => { riempiCatalogo(); mostra(corrente); aggiorna(); });
  riempiCatalogo();
  mostra(0);
  aggiorna();
}

// 9. Il confronto prima/dopo (solo reel.html).
//    Due video sovrapposti, quello finito ritagliato dal cursore. Il blocco
//    parte nascosto e si mostra solo se i due file esistono davvero: cosi' la
//    pagina sta in piedi anche prima che siano stati girati.
const confronto = document.getElementById('confronto');
if (confronto) {
  const prima = confronto.querySelector('.prima');
  const dopo = confronto.querySelector('.dopo');
  const cursore = confronto.querySelector('input[type="range"]');
  let pronti = 0;

  const taglia = () => confronto.style.setProperty('--taglio', cursore.value + '%');
  cursore.addEventListener('input', taglia);
  taglia();

  [prima, dopo].forEach((v) => {
    v.addEventListener('loadeddata', () => {
      if (++pronti < 2) return;
      confronto.hidden = false;
      [prima, dopo].forEach((x) => x.play().catch(() => {}));
    }, { once: true });
    // Manca il file, o non e' un video: il blocco resta nascosto e basta.
    v.addEventListener('error', () => { confronto.hidden = true; }, { once: true });
  });

  // I due video sono lo stesso spezzone e devono restare allineati: alla lunga
  // scivolano, e un confronto sfasato non confronta niente.
  prima.addEventListener('timeupdate', () => {
    if (Math.abs(dopo.currentTime - prima.currentTime) > 0.15) dopo.currentTime = prima.currentTime;
  });
}
