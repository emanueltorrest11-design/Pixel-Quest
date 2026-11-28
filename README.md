# PIXEL QUEST — Las Diez Islas

Prototipo jugable de aventura pixel art con 10 islas, 4 personajes seleccionables con habilidades reales y puzles interactivos para desbloquear el avance.

## Cómo ejecutar / instalar

**No requiere instalación obligatoria, Node.js ni dependencias.** Es una aplicación web estática (HTML, CSS y JavaScript puro).

### Opción 1: Abrir directamente (más rápida)
1. Abre la carpeta `pixel-quest`.
2. Haz doble clic en `index.html` (o ábrelo con Chrome, Edge o Firefox).

### Opción 2: Con un servidor local (recomendado para desarrollo)
Si quieres evitar restricciones de `file://` o usar recarga rápida:
- **Con Python:**
  ```bash
  python -m http.server 8080
  ```
  Luego abre `http://localhost:8080` en tu navegador.
- **Con Node.js (si lo tienes instalado):**
  ```bash
  npx serve .
  ```
- **Con VS Code:** Instala la extensión **Live Server**, haz clic derecho en `index.html` y elige **Open with Live Server**.

> Se recomienda conexión a internet la primera vez para cargar la tipografía *Press Start 2P* de Google Fonts; el juego funciona también sin conexión.

## Cómo jugar
- En el mapa de los Diez Reinos (o en la lista lateral), haz clic en un reino desbloqueado para **entrar en su mapa jugable**.
- **Solo puedes avanzar 2 casilleros por turno** (las casillas alcanzables se resaltan en verde). Muévete con **WASD / Flechas** o haciendo **clic** sobre una casilla resaltada. Pulsa **Espacio** (o **⏭️ Turno**) para iniciar el siguiente turno; los animales pacíficos del reino también se moverán.
- Sigue los caminos, visita las **🏠 posadas/cabañas**, habla con los **🧑 NPCs** (`💬`) y acércate a los **🐾 animales** pulsando `E` (o haciendo clic junto a ellos).
- **Derrota bestias y seres fantásticos (`⚔️`):** cada mapa tiene una **🚧 Barrera de Bestias** que bloquea el avance hasta que derrotes a las criaturas del sector oeste (combate por turnos con Ataque, Defensa y Pociones).
- **Supera a los Minijefes (`👑`):** hay **2 minijefes** en los reinos 1–5 y **3 minijefes** en los reinos 6–10. Cada uno bloquea un puente/paso y te plantea un acertijo medieval/fantasía; al resolverlo te recompensan con **🪙 monedas de oro, 🗡️ armas nuevas y mejoras permanentes** de Ataque, Defensa o Vida.
- **⚔️ Forja y equipo:** gasta tus monedas de oro en la pestaña **Forja** para comprar pociones, banquetes curativos o mejoras permanentes de `ATQ`, `DEF` y `Vida Máx`.
- Descubre la **📜 Tablilla** para leer una pista gratuita del reino, llega al **✨ Altar** para conquistar el fragmento principal y usa el **🌀 Portal** (o **⬅️ Reino**) para volver al mapa general.
- Resuelve el puzle (texto, selección múltiple u ordenamiento de fichas) y pulsa **Comprobar respuesta**.
- Cada isla completada entrega 1 fragmento (hasta 10/10), puntos (base + bonus rápido y sin fallos) y desbloquea la siguiente isla.
- Usa **💡 Pista** si necesitas ayuda (o **🔄 Reiniciar** en la barra superior para empezar de cero).
- En **🧙 Personajes** puedes elegir uno de los cuatro héroes en cualquier momento.
- El progreso y la puntuación se guardan automáticamente en `localStorage`.

## Biomas y desafíos
1. **Isla Brisa** (*Bosque y ruinas*) — álgebra de edades.
2. **Isla Prisma** (*Cueva de cristales*) — secuencia de diferencias exponenciales.
3. **Isla Nébula** (*Pantano luminoso*) — cifrado César (+2).
4. **Isla Volcán** (*Cráter ardiente*) — deducción lógica de cofres.
5. **Isla Coral** (*Arrecife profundo*) — ordenamiento interactivo de fichas.
6. **Isla Tótem** (*Templo antiguo*) — sistema de ecuaciones simbólicas.
7. **Isla Aurora** (*Montañas heladas*) — deducción de código de 3 cifras.
8. **Isla Mecánica** (*Fábrica abandonada*) — relación de engranajes.
9. **Isla Eclipse** (*Biblioteca oscura*) — serie de pensamiento lateral.
10. **Isla Final** (*Santuario del cielo*) — código multipaso de primos y geometría.

## Contenido
- `index.html`: estructura RPG medieval, HUD de estadísticas y modal accesible.
- `style.css`: interfaz adaptable, diálogos, forja medieval y estilo pixel/fantasía.
- `data.js`: datos de los 10 reinos, mapas, armas, tienda, 25 minijefes, bestiario y puzles.
- `game.js`: motor de mapa por turnos (2 casilleros), combate, recompensas, habilidades y guardado seguro.
- `README.md`: instrucciones.

## Los 4 personajes (habilidades activas)
- **Ari, la exploradora (🧝)**: revela una segunda pista extra en altares + 25% de golpe crítico (`+2 ATQ`) en combate.
- **Bruno, el guardián (🛡️)**: protege tu primer error en altares + `+1 DEF` adicional en combate.
- **Kira, la inventora (🧑‍🔬)**: usa pistas sin penalización de puntos + recupera `+2 ❤️` extra al defender.
- **Nox, el viajero (🧙)**: gana `+10 s` para el bonus rápido + golpe arcano (`+1 ATQ`) en cada ataque.

## Personalización rápida
- Edita `islands`, `WEAPONS` y `SHOP_ITEMS` en `data.js` para ajustar reinos, minijefes, bestias, armas y precios.
- Edita `chars` en `data.js` para ajustar los personajes.
