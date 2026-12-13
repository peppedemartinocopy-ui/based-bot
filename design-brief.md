# Design — Landing caso studio New Energy

Layout e struttura ispirati a apsales.eu. Palette presa dai post Instagram @peppedemartino.bsns.
Tutto il codice è in questa cartella: `styles.css` (stile completo), `solar-background.js` (sfondo a pannelli) e `anteprima-sfondo.html` (pagina di prova).

---

## 1. Carattere generale

- **Nero + un solo giallo.** Sezioni scure su nero #0D0D0D, alternate a fasce chiare (#F7F7F5 e bianco).
- **Titoli grandi e stretti**, in due righe, con la parola chiave in peso 800 o evidenziata in giallo.
- **Sfondo a pannelli fotovoltaici** disegnato in codice (vedi sezione 6): nessuna immagine esterna.
- **Niente effetti fluorescenti**: nessun alone luminoso sui bottoni, nessun riflesso lucido sui blocchi. Solo ombre scure normali.
- **Eyebrow normali**: testo semplice, minuscolo, grigio chiaro. Niente maiuscolo spaziato e niente numerazione "01 ·".

---

## 2. Colori

| Token | HEX | Uso |
|---|---|---|
| `--yellow` | `#F5C518` | Unico accento: bottone primario, parole chiave, colonna evidenziata, card feedback, blocchi, logo |
| `--yellow-hover` | `#FFD233` | Hover del bottone primario |
| `--on-yellow` | `#0D0D0D` | Testo sopra il giallo (sempre nero) |
| `--pitch` | `#0D0D0D` | Sfondo principale scuro |
| `--void` | `#060606` | Footer |
| `--ink` | `#141414` | Testo su chiaro |
| `--card-dark` | `#161616` | Card su scuro |
| `--paper` | `#F7F7F5` | Sezioni chiare |
| `--bone` | `#FBF3D3` | Riquadro citazione (giallo molto tenue) |
| `--white` | `#FFFFFF` | Sezione bianca, card su chiaro, barra di ricerca, badge Google |
| `--on-dark` | `#EDEDED` | Testo su scuro |
| `--muted-dark` | `#A8A8A8` | Testo secondario su scuro |
| `--muted-light` | `#666666` | Testo secondario su chiaro |
| `--line-dark` | `#262626` | Bordi su scuro (0.8px) |
| `--line-light` | `#E4E4E0` | Bordi su chiaro |
| `--hero-bg` | `linear-gradient(160deg,#141414 0%,#0A0A0A 55%,#060606 100%)` | Sfondo di hero e call finale |

Altri valori: eyebrow su scuro `rgba(255,255,255,.62)`, su chiaro `#75756F`; stelle del badge Google `#F2A900`; errore/✕ `#D41616`.

---

## 3. Tipografia

```html
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,700;1,800&family=Inter+Tight:wght@400;500;700&display=swap" rel="stylesheet">
```

| Ruolo | Font | Peso | Note |
|---|---|---|---|
| Titoli | Plus Jakarta Sans | 600 (base), 800 (parola chiave), 800 corsivo per la seconda riga | tracking -3% |
| Testo e UI | Inter Tight | 400 testo, 500 bottoni e label, 700 bottone primario | tracking +1% |

| Stile | Dimensione | Line-height |
|---|---|---|
| H1 | `clamp(38px, 6.4vw, 64px)` (36px su mobile) | 1.02 |
| H2 | `clamp(32px, 4.6vw, 48px)` | 1.06 |
| H3 | `clamp(20px, 2vw, 22px)` | 1.2 |
| Lead | `clamp(17px, 1.9vw, 20px)` | 1.45 |
| Testo | 16px | 1.45 |
| Eyebrow | 16px, peso 500, nessun tracking | |
| Label / nota | 13px | 1.35 |
| Numero grande | `clamp(28px, 3vw, 34px)`, peso 800, tracking -4% | 1 |

---

## 4. Layout

- Container: 1120px; colonna stretta per i testi centrati: 840px.
- Gutter orizzontale `clamp(16px, 4vw, 24px)`; padding verticale sezioni `clamp(80px, 10vw, 128px)`.
- Header fisso alto 65px, `rgba(13,13,13,.85)` con sfocatura, logo giallo a sinistra e bottone "Parliamone" a destra.
- Bottone flottante in basso a destra: compare dopo l'hero e sparisce sulla sezione contatti.
- Raggi: bottoni 5px, tile 9px, riquadri 12px, card 16px, pillole 999px. Bordi sottili 0.8px.

---

## 5. Componenti

| Componente | Stile |
|---|---|
| Bottone primario | sfondo giallo, testo nero peso 700, alto 50px, raggio 5px, senza ombra né alone |
| Bottone secondario | trasparente, bordo 0.8px `#F7F7F5`, testo bianco |
| Bottone flottante | pillola gialla, testo nero, ombra scura `0 4px 14px rgba(0,0,0,.35)` |
| Tag | pillola con bordo e fondo bianco al 4%, puntino giallo |
| Card su scuro | `#161616`, bordo `#262626`, raggio 16px |
| Card evidenziata | sfondo giallo pieno, testo nero |
| Card su chiaro | bianca, ombra soft, raggio 16px |
| Parola chiave su fondo scuro | testo giallo |
| Parola chiave su fondo chiaro | evidenziatore giallo con testo nero (il giallo non si legge come testo su bianco) |
| Tabella confronto | colonna "Oggi" in giallo pieno con testo nero, angoli arrotondati in alto e in basso |
| Barra di ricerca | pillola bianca piena, testo scuro, contenuto sempre sopra lo sfondo |
| Badge Google | pillola bianca, cinque stelline dorate, "Vedi attività su Google ↗", ombra scura |
| Grafico hero | linea che sfuma da bianco a giallo, tre nodi, si disegna in 2.2s |

---

## 6. Sfondo a pannelli fotovoltaici

Disegnato su un `<canvas class="pixels" data-pixels="...">` posizionato in basso nella sezione, alto il 62%, con una maschera che lo sfuma verso l'alto.

- **Prospettiva:** punto di fuga al centro in alto. Un punto del mondo `(X, z)` va sullo schermo in `x = centro + X * larghezza / z`, `y = altezza / z`.
- **Pannello:** 6 colonne × 10 righe di celle, vetro scuro `#121212`–`#1B1B1B`, cornice chiara al 24% di opacità, spazio tra un pannello e l'altro. Linee delle celle al 8%, busbar sottili al 5%.
- **Riflesso:** una fascia bianca all'6% che scorre lentamente (12 secondi) solo sopra le celle. Nessun alone.
- **Prestazioni:** il disegno statico viene fatto una volta sola su un canvas nascosto; ad ogni frame si ricopia e si aggiunge il riflesso. Si ferma quando la sezione non è visibile.
- **Accessibilità:** con `prefers-reduced-motion` lo sfondo resta fermo.
- **Regola importante:** il contenuto sopra lo sfondo deve avere `position: relative; z-index: 2`, altrimenti il canvas lo copre e lo schiarisce.

Per usarlo: inserire `<canvas class="pixels" data-pixels="x" aria-hidden="true"></canvas>` dentro una sezione `.section` e caricare `solar-background.js`.

---

## 7. Animazioni

- Comparsa dei blocchi allo scroll (`.reveal`): sale di 18px e appare in 0.7s.
- Hover dei bottoni: sale di 1px.
- Tutto si disattiva con `prefers-reduced-motion`.
