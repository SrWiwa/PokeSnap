# PokéSnap

Juego de cartas Pokémon estilo Marvel Snap, para móvil y PC.
Contra la máquina o online contra otra persona con código de sala.
La partida se guarda en el dispositivo de cada jugador.

## Cómo está montado

- `index.html` es un cargador pequeño.
- El juego completo (estilos, arte y transporte online) va partido
  en archivos de texto `chunk-*.txt`, sin binarios.
- Al abrir la página, el cargador descarga los trozos, los une y
  monta el juego en la misma página.

Versión de los trozos: `3f183a64e84c` (8 archivos, 35.651.313 bytes en total).
