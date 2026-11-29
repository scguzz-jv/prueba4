# Proyecto Little Seeds + La Arboleda

```
proyecto/
├── index.html        <- ENTRADA del sitio: redirige a little/ (antesala con video -> web completa)
├── descargas.html    <- página de descargas (3 botones), ya no es la portada; sirve como enlace directo
├── descargas.css     <- estilos de la ventana de descarga
├── descargas.js      <- lógica de descarga (iOS / Android)
├── little/
│   ├── index.html, style.css, app.js
│   ├── manifest.json, sw.js      <- lo que hace instalable la app
│   └── media/                    <- TUS imágenes (ver lista abajo)
└── arboleda/
    ├── index.html, style.css, app.js
    ├── manifest.json, sw.js
    └── media/
```

El sitio de cada colegio se abre en `/little/` y `/arboleda/`. La raíz (`/`) es la entrada: lleva a la antesala con video y de ahí a la web completa. Desde el menú, **📲 Descargar App** abre la ventana de descarga de las dos apps; `/descargas.html` queda como enlace directo para compartir.

## Qué imágenes van en cada `media/`

No tengo tus imágenes, así que copia estas desde tu carpeta `media` original.

### `little/media/`
- `media/alc.webp`
- `media/ante.mp4`
- `media/arb.png`
- `media/art.webp`
- `media/bala.webp`
- `media/bloc.webp`
- `media/cola.webp`
- `media/cone.webp`
- `media/cotd.webp`
- `media/deci.webp`
- `media/dis.webp`
- `media/erro.webp`
- `media/expo.webp`
- `media/fig.webp`
- `media/gru.webp`
- `media/histo.webp`
- `media/libro.webp`
- `media/lit.png`
- `media/medi.webp`
- `media/merca.webp`
- `media/nin.webp`
- `media/ordn.webp`
- `media/pad.webp`
- `media/part.webp`
- `media/pir.webp`
- `media/rep.webp`
- `media/texletra.webp`
- `media/tiemp.webp`

### `arboleda/media/`
- `media/ante.mp4`
- `media/arb.png`
- `media/lit.png`

La página `descargas.html` (raíz) usa `little/media/lit.png` y `arboleda/media/arb.png`.

## Cómo funciona la descarga

- **Android:** cada app solo se instala desde su propia carpeta. El botón te lleva a `little/?instalar=android` (o `arboleda/`) y ahí aparece **Instalar ahora**.
- **iOS:** se muestran los pasos Safari > Compartir > Añadir a pantalla de inicio, en la página del colegio elegido.
- **Ambos:** son 2 apps separadas; se instalan una por una.
- Dentro de la app ya instalada se ocultan la antesala, el puente al otro colegio y los botones "Descargar App" (igual que antes).

## Para probar

Android solo ofrece instalar con **HTTPS** (o `localhost`). En tu computadora:

```
cd proyecto
python3 -m http.server 8000
```
y abre `http://localhost:8000`.

## Ícono de la app

`manifest.json` usa `media/lit.png` y `media/arb.png` como ícono (declarados como 192x192 y 512x512). Lo ideal es que sean PNG cuadrados de al menos 512x512; si no, Android puede mostrar el ícono mal o no ofrecer la instalación.

## Orden de carga

1. `/` -> `little/` -> **antesala con video** (botón Bienvenidos, ✕ para saltar, pasa sola al terminar el video).
2. **Web completa** con todo el menú: Inicio, Niveles, Calendario, Modelo educativo, Blog (con filtros), Inscripción y **📲 Descargar App**.
3. Al cambiar de colegio con los logos de arriba (o el botón de continuidad), la antesala no se repite.
4. Las apps ya instaladas siguen sin antesala ni botones de descarga.

## Calendario público (Google Calendar)

En la pestaña **Calendario** de ambos colegios hay un bloque "Calendario en vivo" con:
- la vista embebida (responsiva, zona horaria `America/Guatemala`),
- botón **Android** (Google Calendar) y botón **iPhone / iPad** (`webcal://`, suscripción nativa de Apple Calendar); se resalta el que corresponde al dispositivo,
- botones para copiar el **ID** del calendario y el **enlace .ics público** (`https://`) para Outlook o computadora.

Solo se usan enlaces públicos. Para que funcionen, el calendario debe estar en *Configuración > Permisos de acceso > Hacer público*.

## Avisos (notificaciones push) gratis y automáticos

Cada vez que subas cambios a `little/` o `arboleda/`, llega un aviso solo a quienes siguen a ese colegio. Cada colegio tiene su propia App de OneSignal.

- `notificaciones.js` (raíz): tiene el **App ID** y el **Safari Web ID** de cada colegio (son públicos).
- `little/sw.js` y `arboleda/sw.js`: ya importan el worker de OneSignal (no tocar). No hace falta subir `OneSignalSDKWorker.js`.
- `.github/workflows/notificar.yml`: envía el aviso al subir cambios. Para subir un cambio **sin avisar**, escribe `[sin aviso]` en el mensaje del commit.
- En GitHub > Settings > Secrets and variables > Actions crea estos dos secretos (la REST API Key es secreta, nunca va en el código):
  - `ONESIGNAL_API_KEY_LITTLE` = REST API Key de la App de Little Seeds
  - `ONESIGNAL_API_KEY_ARBOLEDA` = REST API Key de la App de La Arboleda
  - Si usas dominio propio, crea además la variable `SITE_URL`.
- **Aviso de prueba:** GitHub > pestaña **Actions** > "Avisar actualizaciones" > **Run workflow** > elige `little`, `arboleda` o `ambos`. Llega al instante.
- iPhone/iPad: solo funciona con iOS 16.4 o superior y con la app **instalada en la pantalla de inicio** (se abre desde el ícono, no desde Safari).
