<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/brand/logo-mark-reverse.svg">
  <source media="(prefers-color-scheme: light)" srcset="./assets/brand/logo-mark.svg">
  <img alt="Logo de video-shotcraft" src="./assets/brand/logo-mark.svg" width="96" height="96">
</picture>

# video-shotcraft

<a href="#support"><img src="https://img.shields.io/badge/%E2%98%95%20Support%20author-16803C?style=for-the-badge" alt="☕ Apoyar al autor" height="32"></a>

[English](README.md) | [中文](README_CN.md) | [繁體中文](README_TW.md) | [日本語](README_JA.md) | [Русский](README_RU.md) | [Türkçe](README_TR.md) | [العربية](README_AR.md) | **Español**

[![Gallery](https://img.shields.io/badge/Gallery-live%20previews-d3923c)](https://vincentwei1021.github.io/video-shotcraft/) <a href="#wechat-community"><img src="https://img.shields.io/badge/WeChat%20community-07C160?style=flat&amp;logo=wechat&amp;logoColor=white" alt="Comunidad de WeChat" height="20"></a>
[![Showcase](https://img.shields.io/badge/Showcase-community%20videos-7c3aed)](https://vincentwei1021.github.io/video-shotcraft/showcase.html)

[![GitHub stars](https://img.shields.io/github/stars/Vincentwei1021/video-shotcraft)](https://github.com/Vincentwei1021/video-shotcraft/stargazers)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue)](LICENSE)
[![Claude Code](https://img.shields.io/badge/Claude%20Code-skill-d97757)](SKILL.md)
[![Codex](https://img.shields.io/badge/Codex-skill-10a37f)](SKILL.md)
[![AtomGit Star](https://atomgit.com/VincentWei/video-shotcraft/star/badge.svg)](https://atomgit.com/VincentWei/video-shotcraft)

<a href="https://trendshift.io/repositories/88911?utm_source=repository-badge&amp;utm_medium=badge&amp;utm_campaign=badge-repository-88911" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/repositories/88911" alt="Vincentwei1021%2Fvideo-shotcraft | Trendshift" width="250" height="55"/></a>

<img src="./assets/readme/cover.webp" width="100%" alt="Seis tomas de la galería, de izquierda a derecha y de arriba abajo: graze-face-tour, logo-shrink-wordmark-lockup, panel-grid-moves, product-card-progressive-assemble, space-camera-moves · exploded-view, spotlight-hero-card">

[**▶ Mira las 150 tomas en la galería**](https://vincentwei1021.github.io/video-shotcraft/) · [**🎬 Mira los videos de la comunidad**](https://vincentwei1021.github.io/video-shotcraft/showcase.html)

</div>

## Qué hace

Dile a Claude Code o a Codex «haz un video promocional de mi producto». El agente captura tus páginas reales,
elige tomas de una biblioteca de recetas de movimiento ya afinadas, arma el storyboard, lo anima con
[Remotion](https://www.remotion.dev/), corta al ritmo de la música, le pone sonido, revisa cada fotograma y te
entrega un MP4 terminado que puedes seguir editando.

No es un generador de video. Cada fotograma se dibuja con código a partir de tus propias capturas y textos, así
que el resultado es nítido, respeta tu marca y se puede editar por completo.

**Cómo funciona**

![Animación de ocho segundos con el proceso: producto → captura de páginas reales → storyboard con fichas de tomas → animación en Remotion → sincronización con la música y sonido → render y revisión de fotogramas → MP4, Motion Workbench y borrador de JianYing](assets/readme/workflow.gif)

## Novedades

> [!IMPORTANT]
> ### 🎬 2026-10 · Biblioteca de tomas renovada
> Se pulieron y revisaron las 216 demos. Las mejores versiones forman ahora
> **124 fichas / 150 tomas**, con vistas previas nuevas en la galería y la imagen de video-shotcraft.

- **2026-09 · [Motion Workbench](#motion-workbench).** Sigue editando el video entregado en un editor al estilo de CapCut, dentro del navegador.
- **2026-08 · [video-talkcraft](https://github.com/Vincentwei1021/video-talkcraft)**, el proyecto
  hermano para videos narrados: entran el guion y la voz, y cada movimiento sale sincronizado con lo que se dice
  ([78 ejemplos narrados](https://vincentwei1021.github.io/video-talkcraft/)).
- **2026-08 · Exportación a JianYing (el CapCut chino).** El video final se convierte en un borrador editable: un clip
  por toma, subtítulos nativos y pistas separadas para efectos y música. Verificado en JianYing Pro 11.2 para macOS
  ([guía](references/jianying-export.md)).

## ❤️ Patrocinadores

<table>
<tr>
<td align="center" valign="middle" width="25%">
  <a href="https://hiapi.ai/invite/shotcraft?utm_source=github&amp;utm_medium=sponsor&amp;utm_campaign=video-shotcraft&amp;utm_content=readme_es"><picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/readme/sponsors/hiapi-logo-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="./assets/readme/sponsors/hiapi-logo-light.svg">
    <img src="./assets/readme/sponsors/hiapi-logo-light.svg" width="180" alt="Logo de HiAPI">
  </picture></a><br>
  <a href="https://hiapi.ai/invite/shotcraft?utm_source=github&amp;utm_medium=sponsor&amp;utm_campaign=video-shotcraft&amp;utm_content=readme_es"><b>HiAPI</b></a>
</td>
<td>
  <p><b>HiAPI | Imágenes, tomas de apoyo, voz, música y efectos para tu video, todo con una sola clave</b></p>
  <p>video-shotcraft se encarga de las tomas y del movimiento. HiAPI pone lo demás que le falte a tu video. Conecta el <b>MCP alojado</b> de HiAPI (<code>https://mcp.hiapi.sh/mcp</code>) a Claude Code o a Codex y genera los recursos sobre la marcha, sin cuentas separadas para imagen, video y audio.</p>
  <p>🖼️ <b>Imágenes y fondos</b>: Seedream 5.5 (desde &#36;0.0156 por imagen), Nano Banana 3 (desde &#36;0.0286 por imagen), GPT Image 2.6<br>
  🎬 <b>Tomas de apoyo</b>: Seedance 2.0-mini (desde &#36;0.0177/s), Kling 4.5 (desde &#36;0.0631/s), Veo 3.1<br>
  🎙️ <b>Voz y efectos</b>: ElevenLabs (efectos de sonido, &#36;0.0029/s)<br>
  🎵 <b>Música</b>: MiniMax Music 3 (unos &#36;0.16 por minuto)</p>
  <p>Más de 150 modelos con un solo saldo. Pagas lo que usas, sin cuota mensual, y <b>si una tarea falla, el saldo vuelve solo a tu cuenta</b>.</p>
  <p>🎁 <b>Exclusivo de video-shotcraft</b>: regístrate con <a href="https://hiapi.ai/invite/shotcraft?utm_source=github&amp;utm_medium=sponsor&amp;utm_campaign=video-shotcraft&amp;utm_content=readme_es">este enlace</a> y recibe <b>200 créditos gratis</b>, más un <b>5 % extra en tu primera recarga</b> (el extra llega hasta &#36;5), además del bono normal de HiAPI de hasta 12 %.</p>
  <p><a href="https://hiapi.ai/invite/shotcraft?utm_source=github&amp;utm_medium=sponsor&amp;utm_campaign=video-shotcraft&amp;utm_content=readme_es">Prueba HiAPI →</a></p>
</td>
</tr>
<tr>
<td align="center" valign="middle" width="25%">
  <a href="https://aws.amazon.com/"><img src="./assets/readme/sponsors/aws.svg" width="200" alt="Logo de AWS"></a><br>
  <a href="https://aws.amazon.com/"><b>AWS</b></a>
</td>
<td>
  <p>Amazon Web Services (AWS) ofrece servicios de nube confiables y escalables, como cómputo, almacenamiento e IA.</p>
  <p><a href="https://aws.amazon.com/">Conoce AWS →</a></p>
</td>
</tr>
</table>

## Instalación

Hecho y afinado para Claude Code y Codex. Lo más fácil es pasarle el enlace a tu agente:

```text
Instálame esta skill: https://github.com/Vincentwei1021/video-shotcraft
```

O con la herramienta [skills](https://skills.sh/):

```bash
npx skills add Vincentwei1021/video-shotcraft
```

O a mano:

```bash
git clone https://github.com/Vincentwei1021/video-shotcraft.git
cd video-shotcraft
ln -s "$(pwd)" ~/.claude/skills/video-shotcraft   # Claude Code
ln -s "$(pwd)" ~/.codex/skills/video-shotcraft    # Codex
```

En China continental, si GitHub va lento, clona desde el espejo de AtomGit:
`git clone https://atomgit.com/VincentWei/video-shotcraft.git`.

## Uso

Solo describe el video. No hace falta ningún comando.

| Di | Qué pasa |
|---|---|
| `Usa video-shotcraft para hacer un video promocional de mi producto.` | El agente te presenta la plantilla Ink Press y te pregunta si quieres usarla; luego captura tus páginas y arma el video |
| `Haz un video de lanzamiento de este repo con la plantilla Ink Press.` | El camino más rápido: tus capturas, textos y logo dentro de una plantilla ya validada |
| `Usa las tomas deck-deal-flyin y row-embed para presentar esta función.` | Tú eliges las tomas por su nombre (cópialos directamente de la galería) |
| `Diseña un primer plano del producto inspirado en spotlight-hero-card.` | Una sola toma, adaptada a tu producto |

## Biblioteca de tomas

124 fichas en 10 categorías, 150 tomas en total. Busca, filtra y copia los nombres en la
[galería](https://vincentwei1021.github.io/video-shotcraft/).

<table>
<tr>
<td align="center" width="50%"><b>Apertura y marca</b> · 11 tomas<br><img src="./assets/readme/examples/opening.webp" width="100%" alt="text-as-mask: un panel visto a través de letras gigantes"><br><sub>text-as-mask: el producto se ve a través del título</sub></td>
<td align="center" width="50%"><b>Cámara</b> · 13 tomas<br><img src="./assets/readme/examples/camera.webp" width="100%" alt="exploded-view: una página se inclina en 3D y sus partes se separan"><br><sub>exploded-view: la página se inclina y se desarma</sub></td>
</tr>
<tr>
<td align="center" width="50%"><b>Transiciones</b> · 19 tomas<br><img src="./assets/readme/examples/transition.webp" width="100%" alt="card-flock-tumble: unas tarjetas caen y forman una palabra gigante"><br><sub>card-flock-tumble: una bandada de tarjetas se vuelve el titular</sub></td>
<td align="center" width="50%"><b>Tipografía</b> · 25 tomas<br><img src="./assets/readme/examples/typography.webp" width="100%" alt="flying-words: palabras que vuelan por un túnel"><br><sub>flying-words: un túnel de palabras termina en el lema</sub></td>
</tr>
<tr>
<td align="center" width="50%"><b>Entrada de interfaz</b> · 22 tomas<br><img src="./assets/readme/examples/ui-entrance.webp" width="100%" alt="card-stack: un abanico de fichas que se reparte"><br><sub>card-stack: un abanico de tarjetas se reparte en su lugar</sub></td>
<td align="center" width="50%"><b>Interacción</b> · 13 tomas<br><img src="./assets/readme/examples/interaction.webp" width="100%" alt="palette-theme-ripple: un cambio de tema se extiende por la app"><br><sub>palette-theme-ripple: el tema nuevo recorre la interfaz como una onda</sub></td>
</tr>
<tr>
<td align="center" width="50%"><b>Datos</b> · 9 tomas<br><img src="./assets/readme/examples/data.webp" width="100%" alt="axis-rescale-shock: un gráfico se dispara y su eje cambia de escala"><br><sub>axis-rescale-shock: el pico rompe el eje</sub></td>
<td align="center" width="50%"><b>Luz y énfasis</b> · 23 tomas<br><img src="./assets/readme/examples/effects.webp" width="100%" alt="spotlight-sweep: un reflector revela el título"><br><sub>spotlight-sweep: una luz de escenario encuentra el título</sub></td>
</tr>
<tr>
<td align="center" width="50%"><b>Ritmo</b> · 8 tomas<br><img src="./assets/readme/examples/rhythm.webp" width="100%" alt="paparazzi-flash: tres flashes que cortan entre encuadres"><br><sub>paparazzi-flash: tres flashes, tres encuadres, un número</sub></td>
<td align="center" width="50%"><b>Cierre</b> · 7 tomas<br><img src="./assets/readme/examples/outro.webp" width="100%" alt="input-morph-assemble: un cuadro de texto se convierte en el logo"><br><sub>input-morph-assemble: el cuadro de chat arma el logo</sub></td>
</tr>
</table>

Cada ficha está en `references/shots/<category>/<card>.md` y su versión en Remotion, en
`demos/<category>/<card>/` (en [demos/README.md](demos/README.md) se explica cómo conectar una a tu proyecto).

## Motion Workbench

Al terminar, la skill abre en tu navegador un editor al estilo de CapCut
(`node workbench/scripts/open.mjs <project>`). El video aparece separado en pistas de tomas, transiciones,
subtítulos y efectos, tal como se creó. Elige una toma para cambiar sus textos, tamaños de letra y colores; mueve,
recorta o cambia la velocidad de los clips; arrastra cualquiera de las 150 tomas de la biblioteca y exporta con
Remotion. La vista previa y el render son idénticos, fotograma a fotograma.

![Motion Workbench](workbench/docs/overview.png)

[Guía del Workbench, con capturas de cada panel](workbench/GUIDE.md) (en chino) ·
[Contrato de integración](references/workbench.md)

## Qué recibes

| Entrega | Detalle |
|---|---|
| Video final | `MP4`, 1920×1080, 30 fps, h264, con música y diseño de sonido |
| Proyecto de Remotion | Todo el código de tu video: cada toma es un componente de React que puedes cambiar tú o el agente |
| Motion Workbench | Se abre al terminar: pistas, inspector, cambio de velocidad, reemplazo de tomas y exportación ([detalles](#motion-workbench)) |
| Borrador de JianYing | Opcional: un proyecto editable de JianYing (el CapCut chino) con un clip por toma, subtítulos y pistas de audio |
| Publicación en redes | Opcional, si lo pides: publica el video con Upload-Post en TikTok, Instagram, YouTube, LinkedIn, X y más. Primero confirmas la descripción y las redes, y se hace un ensayo antes de publicar ([guía](references/publish-upload-post.md)) |

También incluye componentes de Remotion reutilizables (cámara 2.5D sobre la página, subtítulos, cortes con flash,
números que giran), herramientas para buscar y descargar efectos de Freesound, 5 pistas de música, scripts para
capturar páginas y el propio método de producción (captura, dirección visual, storyboard, sonido, sincronización y
revisión final) en [references/](references/pipeline.md).

## Videos de la comunidad

**Comparte tu video.** ¿Hiciste algo con video-shotcraft?
[Envíalo](https://github.com/Vincentwei1021/video-shotcraft/issues/new?template=showcase.yml) con el
formulario de Showcase. Después de la revisión aparece en la
[página de la comunidad](https://vincentwei1021.github.io/video-shotcraft/showcase.html).

## Requisitos

| Necesitas | Para |
|---|---|
| Node.js y npm | El render de Remotion, la plantilla y el Workbench |
| ffmpeg / ffprobe | Revisar fotogramas y el control final |
| [uv](https://docs.astral.sh/uv/) | Solo para analizar el ritmo de la música (ejecuta un script de Python una vez) |
| puppeteer | Solo para capturar páginas; el script de captura lo instala cuando hace falta |

Remotion descarga su propio Chrome sin ventana en el primer render. Probado en macOS; en Linux funciona con las notas de abajo.

<details>
<summary><b>Notas para Linux sin pantalla y CI</b></summary>

Al renderizar en un Linux sin pantalla (probado con 2 núcleos y Node 22) aparecen tres obstáculos:

1. **Límite de concurrencia.** En equipos con pocos núcleos, `remotion still/render` falla con "Maximum for
   --concurrency is 2". Usa `--concurrency=1`.
2. **Se eliminó el modo headless antiguo.** Los Chrome/Chromium recientes ya no lo traen, así que Remotion no arranca
   con el Chromium del sistema. Usa el binario chrome-headless-shell en lugar del Chrome completo.
3. **CDN bloqueado.** Si no hay acceso a remotion.media (común en China continental), falla la descarga automática de
   headless-shell. Usa `--browser-executable=<ruta-al-chrome-headless-shell-local>`.

Con estos tres ajustes, los fotogramas de la plantilla incluida se renderizan bien.

</details>

<details>
<summary><b>Estructura del repositorio</b></summary>

```text
video-shotcraft/
├── SKILL.md                 # Punto de entrada del agente y reglas principales
├── references/
│   ├── pipeline.md          # Proceso de producción de principio a fin
│   ├── shots/               # 124 fichas de tomas en 10 categorías
│   ├── sequences/           # Estructuras de video completas y secuencias reutilizables
│   ├── aesthetic-rules.md   # Criterios de revisión visual
│   ├── music-beat-sync.md   # Análisis de la música y sincronización con el ritmo
│   ├── sound-design.md      # Guía y ejemplos de diseño de sonido
│   ├── sfx-sourcing.md      # Búsqueda, descarga, análisis y créditos de Freesound
│   ├── jianying-export.md   # Guía para exportar a JianYing (el CapCut chino)
│   ├── publish-upload-post.md # Publicación opcional en redes (API de Upload-Post)
│   └── workbench.md         # Motion Workbench: contrato del manifiesto y reglas de edición
├── demos/                   # Versiones de referencia en Remotion (mismas categorías)
├── gallery/                 # Galería estática con vistas previas
├── template/                # Plantilla de video completa y ejecutable
├── jianying-export/         # Instaladores de borradores de JianYing (probados en Mac, sin probar en Windows)
├── publish/                 # Publicador opcional (Python sin dependencias) y pruebas sin conexión
├── workbench/               # Editor posterior a la entrega (Vite + Remotion Player)
└── assets/
    ├── lib/                 # Componentes de Remotion reutilizables
    ├── scripts/             # Captura de páginas, herramienta de Freesound y pruebas sin conexión
    └── audio/
        └── bgm/             # 5 músicas de fondo; los efectos se descargan por proyecto
```

El proceso completo está en [SKILL.md](SKILL.md), en el [flujo de producción](references/pipeline.md) y en los
[criterios de revisión visual](references/aesthetic-rules.md).

</details>

## Audio y recursos

Los efectos de sonido vienen directo de [Freesound](https://freesound.org) y se descargan en el proyecto de cada
video. La biblioteca compartida de efectos ya no existe. La [guía de búsqueda](references/sfx-sourcing.md) explica
cómo buscar, filtrar por CC0 / CC BY, descargar vistas previas en MP3, medirlas y registrar fuentes y créditos. La
herramienta en Python usa solo la biblioteca estándar; para descargar y analizar hace falta FFmpeg. No se necesita
ninguna clave de API. [Diseño de sonido](references/sound-design.md) trata los tiempos y la mezcla. La plantilla
conserva su audio histórico para reproducirla y comprobar que nada cambie; los videos nuevos toman sus efectos de
Freesound. Las músicas de fondo siguen en `assets/audio/bgm/`.

Las capturas de producto que trae la plantilla son de demostración. Cámbialas por las de tu producto antes de
publicar y revisa si hay datos del producto, de clientes o personales que debas ocultar.

## Licencia

- Código y documentación: [Apache-2.0](LICENSE).
- Audio de Freesound: cada archivo se rige por la licencia que tiene registrada; conserva el manifiesto del proyecto y publica los créditos que exige CC BY.
- Música de fondo: ver [ATTRIBUTION.md](assets/audio/ATTRIBUTION.md). Audio histórico de la plantilla: ver los [créditos de la plantilla](template/public/audio/ATTRIBUTION.md).
- [Remotion](https://www.remotion.dev/) tiene su propia
  [licencia](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md): gratis para personas y equipos
  pequeños; las empresas pueden necesitar una licencia de pago.

## Agradecimientos

Muchas recetas salieron de estudiar el lenguaje de movimiento de grandes videos oficiales de producto, como los de
**ClickUp, Perplexity, Slack, Notion, Figma, Framer, Bear, Raycast, Pitch, Miro, Superhuman y Loom**. Las fichas
documentan técnicas (tiempos, curvas, coreografía) hechas de nuevo desde cero; no se incluye metraje, arte ni
recursos de marca de esos videos. Todas las marcas son de sus dueños, y ninguna de esas empresas está afiliada a este
proyecto ni lo respalda.

La forma de buscar en Freesound se inspiró en **[vibe-motion/sound](https://github.com/vibe-motion/sound)**. Gracias a
sus autores por compartir la idea de elegir sonidos por su descripción, duración, descargas, valoraciones y licencia.
La herramienta de búsqueda y descarga de Video Shotcraft se escribió por separado.

Gracias también a **[Remotion](https://www.remotion.dev/)**, que mueve todas las demos y plantillas de aquí; a
**[Freesound](https://freesound.org)** y a quienes aportan sus efectos; a **[Mixkit](https://mixkit.co/)** por la
música y el audio histórico de la plantilla; a las comunidades de animación y de «game feel», cuyos principios
inspiran varias fichas; y a **Claude Code**, con el que esta biblioteca se construyó, se mejoró y se revisó siguiendo el
mismo proceso que enseña la skill.

<a id="support"></a>

## ☕ Apoya este proyecto

Si este proyecto te sirvió, puedes invitarme un café y apoyar su desarrollo y mantenimiento.

<a href="https://ko-fi.com/vincentwei"><img src="https://storage.ko-fi.com/cdn/kofi2.png?v=6" alt="Invítame un café en Ko-fi" height="40"></a>

Una propina única en Ko-fi, con tarjeta o PayPal. ¿Estás en China continental? Usa WeChat:

<img src="assets/wechat-sponsor.jpg" alt="Código QR para apoyar por WeChat" width="280">

Escanéalo con WeChat; cualquier monto se agradece. En el celular, guarda la imagen y elígela de tu álbum en la función Escanear de WeChat.

El apoyo es totalmente opcional. Las estrellas, los comentarios y compartirlo ayudan igual. Apoyar no cambia los términos de la licencia de este proyecto.

## Sígueme

<p>
  <a href="https://x.com/VincentWei93"><img alt="Sigue a Vincent en X" src="https://img.shields.io/badge/X-Follow_Me-000000?style=for-the-badge&logo=x&logoColor=white"></a>
  <a href="https://www.douyin.com/user/MS4wLjABAAAAK1pkjBxilk2Oi_9h_vFyD-lTAu9CTlvhmOtkosDvvxg"><img alt="Sigue a Vincent en Douyin" src="https://img.shields.io/badge/Douyin-Follow_Me-000000?style=for-the-badge&logo=tiktok&logoColor=white"></a>
  <a href="https://xhslink.cn/m/At9iP2d5C1V"><img alt="Sigue a Vincent en Red Note" src="https://img.shields.io/badge/Red_Note-Follow_Me-FF2442?style=for-the-badge&logo=xiaohongshu&logoColor=white"></a>
</p>

## Historial de estrellas

<a href="https://www.star-history.com/?repos=Vincentwei1021%2Fvideo-shotcraft&type=date&legend=top-left">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=Vincentwei1021/video-shotcraft&type=date&theme=dark&legend=top-left&sealed_token=DQ8_yn0k8in6tP80CRd9Ghuk1fcdEW7poFh9ticGB3wMNO-E_i6g51sUiQWCAQYP0u0bjRweuIfGoRS8FnrIz86oFp1lcl5zu2vrEJrQOoNvwdUSwmm8XNPkAiln1o-EBAX0uU8k6ReIlSRufGLqpoxsWshMSZ9mmok6ox5XXIUO77b7zOgp2yRIH6yR" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=Vincentwei1021/video-shotcraft&type=date&legend=top-left&sealed_token=DQ8_yn0k8in6tP80CRd9Ghuk1fcdEW7poFh9ticGB3wMNO-E_i6g51sUiQWCAQYP0u0bjRweuIfGoRS8FnrIz86oFp1lcl5zu2vrEJrQOoNvwdUSwmm8XNPkAiln1o-EBAX0uU8k6ReIlSRufGLqpoxsWshMSZ9mmok6ox5XXIUO77b7zOgp2yRIH6yR" />
    <img alt="Gráfico del historial de estrellas" src="https://api.star-history.com/chart?repos=Vincentwei1021/video-shotcraft&type=date&legend=top-left&sealed_token=DQ8_yn0k8in6tP80CRd9Ghuk1fcdEW7poFh9ticGB3wMNO-E_i6g51sUiQWCAQYP0u0bjRweuIfGoRS8FnrIz86oFp1lcl5zu2vrEJrQOoNvwdUSwmm8XNPkAiln1o-EBAX0uU8k6ReIlSRufGLqpoxsWshMSZ9mmok6ox5XXIUO77b7zOgp2yRIH6yR" />
  </picture>
</a>

<a id="wechat-community"></a>

## 💬 Comunidad de WeChat

Para unirte a la comunidad de IA de Vincent, escanea con WeChat el código QR de abajo y agrega a «宇宙常数» como contacto. Esa cuenta te invitará al grupo, donde se conversa sobre aplicaciones de IA, programación y creación de videos.

<a href="assets/wechat-group.png?v=contact-eb806142-v2"><img src="assets/wechat-group.png?v=contact-eb806142-v2" alt="Código QR de WeChat para agregar a 宇宙常数 como contacto" width="400"></a>

Este código agrega un contacto; no te une directamente al grupo. En el celular, guarda la imagen, abre la función Escanear de WeChat y elígela de tu álbum.

Si tienes problemas para agregar el contacto o entrar al grupo, [escríbele a Vincent en X](https://x.com/VincentWei93).
