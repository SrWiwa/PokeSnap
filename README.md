# PokéSnap

Juego de cartas Pokémon estilo Marvel Snap, para móvil y PC.
Contra la máquina o online contra otra persona con código de sala.
La partida se guarda en el dispositivo de cada jugador.

## Cómo está montado

- `index.html` es un cargador pequeño.
- El juego sin arte va en `chunk-000.txt` (texto, sin binarios).
- El arte va en archivos `art/<clave>.txt` (base64 del WebP/PNG de
  cada imagen) y solo se descarga cuando la imagen se va a ver.
- `sw.js` es un service worker versionado que cachea el chunk y
  el arte; el cargador va a red primero para no quedarse en una
  versión antigua.
- Al abrir la página. el cargador descarga el chunk y monta el
  juego en la misma página.

Versión: `fc05a0096f78` (chunk de 2.345.397 bytes.
2.276 imágenes de arte aparte. incluidas las 210 de los
105 Fakemons nuevos con su Shiny).
