# JuraRain Studios — contexto del proyecto

Sitio web de un estudio ficticio de videojuegos. Es el proyecto del curso de
Desarrollo Frontend (UX/UI, Design Thinking, Atomic Design). Todo el contenido
visible va en español.

## Stack y reglas generales

- HTML5, CSS3 y JavaScript puro. Sin frameworks, sin build, sin npm.
- No agregar librerías ni CDNs sin preguntar antes. Única excepción acordada:
  la tipografía de Google Fonts indicada abajo.
- Rutas siempre con `/`, nunca `\`. Nombres de archivo sin espacios ni mayúsculas.
- Las rutas dentro del CSS son relativas al archivo `.css` (ej: `../image/hero.jpg`).
- Nada de `!important`. Nada de imágenes enlazadas desde otros sitios.

## Estructura

Sitio de varias páginas: cada vista es su propio archivo `.html`.

```
index.html          # Inicio
about.html          # Sobre nosotros
projects.html       # Proyectos
technologies.html   # Tecnologías
contact.html        # Contacto
login.html          # Iniciar sesión
game-chrono-shade.html   # detalle de juego (tráiler, galería, calificación, descripción)
game-aetherforge.html    # detalle de juego
game-void-drifter.html   # detalle de juego
game.js             # carrusel de la galería de las vistas de juego
video/              # tráilers de muestra (<juego>-trailer.mp4)
styles/styles.css   # estilos compartidos por todas las páginas
javascripy.js       # script compartido (el nombre tiene un typo: NO renombrarlo por ahora)
image/              # imágenes del sitio (ver lista abajo)
design/             # capturas de la maqueta (solo referencia, no se publican)
```

Capturas en `design/`: `inicio.png`, `about.png`, `projects.png`,
`technologies.png`, `login.png` (la de contacto está pendiente).

### Navegación

El menú enlaza a los archivos (`index.html`, `about.html`, `projects.html`,
`technologies.html`, `contact.html`, `login.html`). No hay navegación por hash ni
lógica de vistas en JavaScript: no crear `javascript.js` ni migrar a una sola página.
Cada página lleva `<body data-page="...">` (`home`, `about`, `projects`,
`technologies`, `contact`, `login`) y el `id` de su sección principal
(`inicio`, `about`, `projects`, `technologies`, `contact`, `login`).

- En cada página, el enlace de esa página lleva `class="is-active"` y `aria-current="page"`.
- Header y footer tienen el mismo HTML en las seis páginas. Se construyen primero en
  `index.html` y se copian a las demás cuando les toque.
- Mientras una página no esté rediseñada conserva su header y footer antiguos. Por eso
  `styles.css` mantiene sus estilos en un bloque aparte, "vistas pendientes", limitado
  con `body:not([data-page="home"])`, para que sigan usables.
- `javascripy.js` ya maneja los formularios (`#search-form`, `#contact-form` con
  `#contact-feedback`, `#login-form` con `#login-feedback`). No modificarlo; el
  formulario "Únete a la Forja" debe usar los ids `contact-form` y `contact-feedback`
  para que funcione con él.

## Cómo leer las capturas

- `inicio.png` es la referencia de escritorio: úsala para ancho, espaciado,
  tamaños y estilo general.
- Las demás capturas salieron con layout apilado o roto (en Proyectos el
  header se encima, en Sobre Nosotros el logo sale cortado). Úsalas para el
  contenido y el orden de las secciones, y construye el layout como en Inicio:
  contenedor centrado de unos 1200px, grids de 2 a 4 columnas en escritorio y
  una columna en móvil.

## Diseño

Estilo: fondo casi negro azulado, tarjetas índigo oscuro con borde sutil y
esquinas redondeadas, acento verde neón, títulos en negrita, una etiqueta
pequeña en mayúsculas y color verde (eyebrow) sobre cada título de sección,
imágenes con overlay oscuro, bandas de fondo un poco más claras para separar
secciones.

- **Tipografía:** parece Outfit (Google Fonts). Confirmar en Figma antes de fijarla.
- **Colores (aproximados, afinar con cuentagotas sobre la maqueta):**
  mantener `--primary-color` (verde neón). Fondo de página ≈ `hsla(245, 50%, 4%, 1)`,
  superficie de tarjeta ≈ `hsla(250, 55%, 9%, 1)`, banda de sección ≈ `hsla(250, 50%, 12%, 1)`,
  borde de tarjeta ≈ `hsla(250, 40%, 20%, 1)`. Reemplazar los tokens morados actuales
  en vez de duplicarlos.
- **Iconos:** SVG en línea o archivos locales, estilo de trazo fino (tipo Lucide):
  correo, ubicación, gamepad, terminal, base de datos, cubo, check, estrella, flecha.
- **Botones:** primario (verde sólido, texto oscuro), secundario (superficie oscura
  con texto blanco) y contorno (borde verde, usado en "Inicio de Sesión").
- **Header:** logo (icono verde + JURARAIN / STUDIOS), navegación (Inicio, Sobre
  Nosotros, Proyectos, Tecnologías, Contacto; la activa va en píldora con borde
  verde) y botón de contorno "Inicio de Sesión" a la derecha. El diseño no
  tiene buscador: quitar el actual.
- **Footer:** logo y descripción ("Creando experiencias de juego inmersivas que
  marcan época. La próxima generación de mecánicas y arte digital está aquí."),
  tres columnas: NAVEGACIÓN (Inicio, Sobre Nosotros, Proyectos, Tecnologías),
  SOPORTE (Base de Conocimientos, Reportar Error, Foros Públicos, Preguntas
  Frecuentes) y LEGAL (Términos de Servicio, Política de Privacidad, EULA de
  Juegos, Código de Conducta). Abajo: "© 2026 JuraRain Studios. Todos los
  derechos reservados. Diseñado para el multiverso." y cuatro iconos sociales.

## Imágenes necesarias en `image/`

`hero-cyberpunk.jpg` (ciudad con silueta frente a monitores; también es el fondo
de Tecnologías y de Iniciar sesión), `studio-forja.jpg` (dos personas en un
estudio; también es el hero de Sobre Nosotros), `game-chrono-shade.jpg`,
`game-aetherforge.jpg`, `game-void-drifter.jpg`, `team-lucia.jpg`,
`team-mateo.jpg`, `team-nadia.jpg`, `team-elias.jpg`, `logo.svg`, `search.svg`
(ya no se usa). Si falta un archivo, usar un marcador de posición con ese nombre.

## Contenido por vista (texto exacto de la maqueta)

### Inicio (`index.html`)
- **Hero** con imagen de fondo: badge "NUEVO PROYECTO: VOID DRIFTER EN DESARROLLO"
  (punto verde); título "Forjamos el Futuro del **Entretenimiento Digital**"
  (las dos últimas líneas en verde); "En JuraRain Studios combinamos tecnología de
  vanguardia, mecánicas innovadoras y un arte visual deslumbrante para crear mundos
  donde tú eres el protagonista."; botones "Explorar Juegos" (primario, icono de
  gamepad, va a Proyectos) y "Ver Tecnologías" (secundario).
- **Barra de cifras** (tarjeta con 4 columnas): 12M+ DESCARGAS ACTIVAS · 98% RESEÑAS
  POSITIVAS · 4+ MUNDOS ABIERTOS · 24/7 SOPORTE Y EVENTOS.
- **Historia** (2 columnas, imagen a la izquierda con etiqueta "FORJA DE IDEAS"):
  eyebrow "NUESTRA HISTORIA"; "Rompiendo las Barreras de la Realidad Virtual y Física";
  "JuraRain Studios nació de la pasión de un grupo de desarrolladores veteranos
  obsesionados con la fidelidad gráfica y las físicas dinámicas. No creamos
  experiencias efímeras; moldeamos narrativas robustas que permanecen contigo.";
  "Desde motores gráficos propietarios hasta integraciones híbridas en la nube,
  optimizamos cada línea de código para que tu inmersión sea perfecta y libre de
  latencia."; lista con check: "Inmersión sensorial optimizada para la nueva
  generación", "Soporte multiplataforma garantizado desde el lanzamiento",
  "Sistemas de IA avanzados para NPCs con libre albedrío".
- **Títulos Destacados:** eyebrow "CATÁLOGO DE JUEGOS", botón "Ver Todos los Juegos"
  a la derecha. Tres tarjetas con imagen, etiqueta de género, año y puntuación:
  1. RPG de Acción · 2026 · ★ 4.9 — "Chrono-Shade: Cybernetic Outlaw" — "Sumérgete en
     las profundas sombras de una megalópolis corrupta y maneja la distorsión del
     tiempo para desmantelar megacorporaciones tiránicas."
  2. MMORPG · 2025 · ★ 4.8 — "AetherForge Online" — "Un vasto universo voxel de
     fantasía steampunk donde la minería de recursos raros y la forja de naves
     voladoras dicta el poder geopolítico mundial."
  3. Space Racer · 2026 · ★ 4.7 — "Void Drifter: Gravity Shift" — "Compite a través
     de agujeros de gusano y cinturones de asteroides cambiantes utilizando mecánicas
     magnéticas de rotación de 360 grados."
  Cada una termina con "VER DETALLES →".
- **Poder de Procesamiento Moderno** (centrado, eyebrow "TECNOLOGÍA E INFRAESTRUCTURA",
  4 tarjetas con icono): Unreal Engine 5 — "Gráficos fotorrealistas de nueva generación";
  WebGPU & Rust — "Optimización extrema y baja latencia nativa"; NexaNet Cloud —
  "Infraestructura global para partidas masivas"; Voxel Physics — "Entornos
  destructibles dinámicamente".
- **Únete a la Forja** (2 columnas): eyebrow "HABLEMOS DEL PRÓXIMO HIT"; "¿Eres
  desarrollador, distribuidor o creador de contenido? Nos encantaría coordinar una
  sesión de pruebas o discutir colaboraciones globales."; contacto@jurarain.com;
  "Neo Tokio Gaming District, Sector 4". Tarjeta "Enviar Mensaje" con NOMBRE COMPLETO
  (Tu nombre), EMAIL CORPORATIVO (usuario@correo.com), MENSAJE (Cuéntanos sobre tu
  propuesta o consulta técnica...) y botón "Transmitir Señal" con icono de envío.

### Sobre nosotros (`about.html`)
- **Hero** con imagen: eyebrow "QUIÉNES SOMOS"; "Forjamos mundos para quienes imaginan
  más allá"; "Somos un estudio independiente que une arte, ingeniería y narrativa
  para construir experiencias digitales memorables."; botón "Conoce al equipo".
- **Historia:** eyebrow "NUESTRA HISTORIA"; "De un prototipo nocturno a una forja
  global"; "JuraRain nació en 2017 alrededor de una pregunta: ¿qué ocurre cuando la
  simulación deja de ser decorado y empieza a responder de verdad? Desde entonces
  reunimos especialistas de videojuegos, cine, IA y sistemas distribuidos.". Tres
  tarjetas de línea de tiempo: 2017 "Primera chispa" — "Un equipo de seis personas
  crea el prototipo que definió nuestra filosofía."; 2021 "Universos conectados" —
  "Lanzamos nuestra infraestructura persistente y alcanzamos 4M de jugadores.";
  2026 "La próxima frontera" — "Void Drifter abre una nueva etapa de mundos físicos,
  sociales y vivos."
- **Filosofía** (banda más clara, centrada): eyebrow "NUESTRA FILOSOFÍA"; "Crear con
  intención. Innovar sin atajos."; tres tarjetas: "Imaginación rigurosa" —
  "Exploramos ideas imposibles con la disciplina necesaria para volverlas jugables.";
  "Tecnología con propósito" — "Cada sistema existe para amplificar emoción, agencia
  y comunidad."; "Mundos que perduran" — "Diseñamos experiencias vivas que crecen
  con quienes las habitan."
- **Equipo:** eyebrow "PERSONAS DETRÁS DEL CÓDIGO"; "Un equipo multidisciplinar, una
  visión compartida"; cuatro tarjetas con foto: Lucía Ferrer (Dirección creativa),
  Mateo Ishikawa (Tecnología y motores), Nadia Okafor (Diseño de mundos), Elías Rojas
  (Producción ejecutiva). El rol va en verde.

### Proyectos (`projects.html`)
- **Encabezado:** eyebrow "CATÁLOGO JURARAIN"; "Experiencias que desafían las reglas";
  "De ciudades cyberpunk a universos de gravedad variable: cada proyecto nace de una
  mecánica imposible y evoluciona hasta convertirse en un mundo vivo."; filtros
  (chips): Todos (activo), Disponibles, En desarrollo, Actualizaciones. Los filtros
  deben funcionar con JavaScript sobre las tarjetas de "Mundos abiertos" (cuando le toque a esa página).
- **Destacado:** tarjeta grande con imagen, "SPACE RACER · EN DESARROLLO", "Void Drifter:
  Gravity Shift", "Domina la gravedad en circuitos imposibles más allá del cinturón de
  Orión.", "VER DETALLES →". A su lado, tarjeta "EN PRODUCCIÓN" — "Diario de la
  tripulación" con Estado: Alpha cerrada; Lanzamiento: Q4 2026; Plataformas: PC · PS5 ·
  Xbox; Hito actual: Física orbital; botón "Seguir desarrollo".
- **Todos los títulos:** eyebrow "TODOS LOS TÍTULOS"; "Mundos abiertos. Historias
  propias."; tres tarjetas: "RPG DE ACCIÓN · DISPONIBLE" Chrono-Shade: Cybernetic Outlaw —
  "Distorsiona el tiempo para derribar megacorporaciones en una ciudad que nunca
  duerme."; "MMORPG · TEMPORADA 4" AetherForge Online — "Forja naves, alianzas y
  leyendas en un universo steampunk persistente."; "SPACE RACER · EN DESARROLLO"
  Void Drifter: Gravity Shift — "Domina la gravedad en circuitos imposibles más allá
  del cinturón de Orión."
- **Próximas transmisiones** (banda más clara, centrada, eyebrow "EN EL HORIZONTE"):
  ABR 2026 — "AetherForge · Expedición Boreal"; JUL 2026 — "Chrono-Shade · New Game+";
  Q4 2026 — "Void Drifter · Acceso anticipado".

### Tecnologías (`technologies.html`)
- **Hero** con imagen oscura: eyebrow "TECNOLOGÍA E INFRAESTRUCTURA"; "La ingeniería
  detrás de mundos sin límites"; "Nuestro stack combina motores de nueva generación,
  simulación distribuida y observabilidad en tiempo real."; tarjeta de métricas:
  LATENCIA GLOBAL 38 ms · UPTIME 99.99% · EVENTOS / SEG 2.4 M · REGIONES 18.
- **Capacidades:** eyebrow "CAPACIDADES PRINCIPALES"; "De cada píxel a cada paquete";
  "Una plataforma integrada para que diseño, arte y código iteren a la velocidad de la
  imaginación."; cuatro tarjetas: Unreal Engine 5 — "Iluminación global, geometría
  virtualizada y herramientas cinematográficas."; WebGPU & Rust — "Renderizado nativo
  de baja latencia con un núcleo seguro y portable."; NexaNet Cloud — "Instancias
  globales elásticas para miles de jugadores simultáneos."; Voxel Physics —
  "Destrucción, materia y gravedad calculadas en tiempo real."
- **Red** (banda más clara, 2 columnas, gráfico a un lado): eyebrow "NEXANET CLOUD";
  "Una red preparada para el caos"; "Orquestación multirregión, migración de sesión y
  sincronización determinista mantienen cada mundo estable incluso durante eventos
  masivos."; lista: Escalado predictivo según actividad · Protección anti-DDoS
  multicapa · Observabilidad de extremo a extremo · Recuperación automática en
  segundos. El gráfico de la maqueta es un marcador (círculo dentro de un óvalo):
  reemplazarlo por un SVG sencillo de nodos conectados.
- **Pipeline:** eyebrow "PIPELINE DE PRODUCCIÓN"; "Del concepto al universo persistente";
  cinco pasos numerados: 01 Prototipo — "Validamos la mecánica central."; 02 Mundo —
  "Arte y narrativa construyen identidad."; 03 Sistemas — "Simulación, red e IA
  convergen."; 04 Escala — "Pruebas, telemetría y optimización."; 05 Live Ops — "El
  mundo aprende y evoluciona."

### Contacto (`contact.html`)
Pendiente: falta la captura. Mientras tanto, reutilizar el bloque "Únete a la Forja"
de Inicio con su formulario y datos de contacto, y no inventar más secciones.

### Iniciar sesión (`login.html`)
Fondo a pantalla completa con la imagen cyberpunk muy oscurecida. En escritorio, dos
columnas (texto a la izquierda, tarjeta a la derecha); en móvil, apiladas.
- **Texto:** "● CONEXIÓN SEGURA · TLS 1.3"; "Vuelve a tu universo"; "Accede a tu cuenta
  JuraRain para continuar partidas, gestionar recompensas y sincronizar tu progreso.";
  lista: Progreso sincronizado en todas tus plataformas · Autenticación multifactor
  disponible · Control total de privacidad y sesiones.
- **Tarjeta:** "Inicio de Sesión"; "Usa tus credenciales de JuraRain ID."; CORREO
  ELECTRÓNICO (piloto@correo.com); CONTRASEÑA; casilla "Mantener la sesión" y enlace
  "¿Olvidaste tu contraseña?"; botón "Entrar al universo"; separador "O CONTINÚA CON";
  botones STEAM, PLAYSTATION y XBOX; "¿Aún no tienes cuenta?" con enlace "Crear
  JuraRain ID"; nota "Protegido por detección de acceso anómalo y cifrado de extremo a
  extremo."

## Convenciones de CSS

- Variables en `:root`. Colores nuevos en `hsla()`.
- `box-sizing: border-box` global (ya está).
- Nombres estilo BEM: `bloque__elemento--modificador` (ej: `hero__title`, `btn-primary`).
- Unidades `rem`, `clamp()` para títulos, `grid`/`flex` para layout.
- Punto de quiebre principal: `55rem`. Revisar también a 375px de ancho.
- Organizar `styles.css` en bloques comentados siguiendo Atomic Design: tokens, base,
  átomos (botones, badges, eyebrows, inputs), moléculas (tarjetas, campos de
  formulario, ítems de lista, métricas), organismos (header, hero, footer,
  formularios, grids de tarjetas) y vistas.

## Forma de trabajar

- Una vista por vez, empezando por Inicio (incluye header y footer). Antes de editar,
  leer `index.html`, `styles.css` y `javascripy.js`.
- Cambios puntuales: no reescribir archivos completos ni tocar lo que ya funciona.
- Si falta un dato (texto, imagen, medida), preguntar en vez de inventarlo.
- HTML semántico, `alt` en imágenes, `label` en cada campo, foco visible con teclado.
- Al terminar cada tarea, decir qué archivos se tocaron y cómo probarlo.

## Vistas de juego

Cada juego tiene su propio archivo `game-<slug>.html` (`body data-page="game"`, sección `#game`). Las tarjetas de Inicio y Proyectos enlazan a ellas con "Ver detalles". La galería usa `image/<slug>-1..4.jpg` y el tráiler `video/<slug>-trailer.mp4` con poster `image/game-<slug>.jpg`. Las imágenes y los tráilers actuales son ilustraciones/clips de muestra; reemplazarlos conservando el nombre de archivo.
