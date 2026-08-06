# Lucas Wedding Video — landing partner B2B

Landing statica per campagna WhatsApp rivolta ad aziende del settore wedding (planner, location, fornitori). Un solo file `index.html`, zero dipendenze e zero build: si apre e si modifica direttamente.

## Struttura

```
index.html            pagina completa (CSS e JS inline)
assets/img/           10 foto portfolio WebP (pNN-800 griglia, pNN-1600 zoom) + band-dark
assets/video/         hero-loop (webm+mp4, muto), showreel.mp4, alice-e-igor.mp4, poster-*.webp
```

## Punti da sapere

- **CTA WhatsApp**: numero +39 352 072 7252 con testo precompilato, ripetuto in hero, offerte, chiusura e barra fissa mobile. Cambiare il numero = cercare `wa.me/393520727252` (4 occorrenze) e `tel:+393520727252`.
- **Font**: Cormorant Garamond + Jost da Google Fonts.
- **Palette**: avorio `#FAF6F0`, bruno `#2C2420`, terracotta `#9C6B4A` — variabili CSS in `:root`.
- **Recensioni**: testi reali dal profilo matrimonio.com (e303017). Il badge in footer è l'embed ufficiale.
- **Nessun tracking**: niente analytics, niente cookie banner.

## Rigenerare gli asset

Sorgenti originali: showreel e film in `~/Downloads` (58MB / 18MB), foto su Cloudinary `diaaeb711`.

```bash
# hero loop (4 spezzoni dallo showreel, muto, 960x540)
ffmpeg -i showreel.mp4 -filter_complex "[0:v]trim=112.5:116,setpts=PTS-STARTPTS[a];[0:v]trim=133.5:137,setpts=PTS-STARTPTS[b];[0:v]trim=140:143.5,setpts=PTS-STARTPTS[c];[0:v]trim=152.5:156,setpts=PTS-STARTPTS[d];[a][b][c][d]concat=n=4:v=1:a=0,fps=24,scale=960:540[v]" -map "[v]" -an -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p -movflags +faststart hero-loop.mp4

# video completi
ffmpeg -i sorgente.mp4 -c:v libx264 -preset slow -crf 30 -vf scale=1280:720 -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart out.mp4

# foto
cwebp -q 78 -resize 800 0 foto.jpg -o foto-800.webp
```

## Deploy

Sito statico puro: Netlify/Vercel collegati al repo (nessuna build, publish directory = root) o GitHub Pages. Anteprima locale: `python3 -m http.server` nella cartella.
