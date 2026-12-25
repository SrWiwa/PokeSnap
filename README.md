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

Versión: `9bc15c170f3d` (chunk de 2.258.333 bytes,
2.066 imágenes de arte aparte).
