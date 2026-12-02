---
name: "dmc-sesiones-capacitacion"
description: "Crea decks .pptx de sesiones de capacitación DMC Institute (taller Arquitectura y BD con IA u otros) desde el plan docente del repo, con la identidad visual DMC y storytelling."
---

# Sesiones de capacitación DMC Institute

Genera la presentación de una sesión (3 horas, teórico-práctica) con la identidad visual DMC y un hilo narrativo. El resultado es un .pptx con notas del docente en cada lámina, porque así se dicta y se versiona la serie.

## 1. Fuente del contenido: siempre el plan del repo

Repo: `JuliusCordova/dmc_taller_arquitectura_bd_apps_con_ia` (público).

- Clonar por git (el MCP de GitHub puede responder 404 aunque el repo exista):
  `GIT_LFS_SKIP_SMUDGE=1 git clone --depth 1 https://github.com/JuliusCordova/dmc_taller_arquitectura_bd_apps_con_ia <dir>`
  Si falla, llamar primero a `add_repo` (owner JuliusCordova) y reintentar.
- Leer `docs/sesiones/sesion_NN/README.md` y `01_plan_docente_3_horas.md`: pregunta guía, idea fuerza, contenido oficial, agenda con minutos, talleres, prompt ATLAS, entregables y Definition of Done.
- Leer también el README de la sesión siguiente (para la lámina puente y el cierre) y `docs/design_system/01_slide_masters.md`.
- Casos del programa: Crédito Ágil 360 (banca), Siniestro Fácil (seguros), Stock Único (retail). En los decks de BD multi-nube se usa además el caso e-commerce de **Pedidos** (Sesiones 10-14).
- Nunca inventar el plan. Si no se puede leer el repo, pedir el contenido al usuario antes de construir.

## 2. Storytelling (obligatorio)

La sesión se cuenta como una historia, no como una lista de temas.

1. **Conflicto al inicio**: después de agenda y puente, una lámina con un escenario ficticio pero realista sobre el caso (p. ej. "Un mal día en Pedidos": línea de tiempo 09:12 → 10:40 donde cada paso es un error del tema). Cierra con una pregunta al grupo.
2. **Capítulos**: cada bloque del plan es un capítulo (divider "CAPÍTULO N") que explica un tramo del conflicto; los títulos de las láminas hacen referencia a él ("el 09:31 no hizo falta escalar").
3. **Objetivos amarrados a la historia**: cada objetivo indica qué parte del conflicto resuelve.
4. **Talleres = resolución**: cada taller cierra un punto concreto de la historia y deja evidencia.
5. **Rebobinar en el cierre**: repetir la línea de tiempo inicial, ahora en verde, con el control que detiene cada paso.
6. Terminar con mensaje final + "Antes de la próxima sesión" + "Próxima sesión".

Marcar siempre el escenario como ficticio. En temas de seguridad: ataques solo en "laboratorio controlado", sin colecciones de payloads; enfocarse en el principio y la mitigación.

## 3. Identidad visual DMC (plantilla oficial)

Fuente de verdad: `assets/plantilla_general_presentaciones.pptx` (plantilla oficial DMC Institute). El logo oficial (DMC | INSTITUTE) ya viene **integrado en los fondos**; no se dibuja ni se recrea el logo con texto.

### Assets incluidos en este skill (`assets/`)
| Archivo | Uso |
|---|---|
| `bg_cover.jpg` | **Portada**: degradado azul, símbolo blanco/azul a la derecha, logo blanco arriba a la izquierda |
| `bg_gradient.jpg` | **Degradado** cian→navy, logo blanco arriba a la derecha y 4 puntos abajo a la izquierda: dividers de capítulo, "Presentación" y "Gracias" |
| `bg_content.jpg` | **Contenido**: blanco, logo a color arriba a la derecha y 4 puntos cian/azul abajo a la izquierda |
| `dmc_logo_color.png` | Logo a color suelto (639×99 px, proporción 6.45:1) para documentos o fondos propios; en los decks no hace falta porque los fondos ya lo traen |
| `plantilla_general_presentaciones.pptx` | Plantilla original (fondos en `ppt/media/image1-4.jpg`) |

Aplicar con `slide.background = { path: '<skill>/assets/bg_*.jpg' }`. Si faltan los assets, extraerlos de la plantilla o pedirla; nunca sustituir el logo por texto.

Zonas reservadas por los fondos (no poner contenido encima):
- Logo en contenido/degradado: x 10.55–12.7 in, y 0.45–0.8 in → el título de lámina va con w ≤ 9.9 in.
- Puntos abajo a la izquierda: x 0.45–1.25 in, y 6.5–7.3 in → barra inferior y pie empiezan en x 1.45.
- Portada: logo arriba a la izquierda (y ≈ 0.6–1.0 in) y símbolo a la derecha (x > 9.7 in) → título y datos entre x 0.9 y 9.3.

### Formato y tipografía
- 16:9 ancho (`LAYOUT_WIDE`, 13.333 × 7.5 in).
- La plantilla usa Geometria / Panton / Akhand-Black, que no suelen estar instaladas: usar **Arial** (todo) y **Courier New** (código).

### Colorimetría oficial
- **Azul DMC (primario)** `0165FE`: kickers, círculos numerados, flechas, líneas.
- **Cian DMC** `00EDFF`: texto destacado sobre fondos oscuros/degradado, etiquetas en paneles oscuros, píldoras de capítulo.
- **Navy** `0B235A`: títulos de lámina sobre blanco. Panel oscuro (barra idea clave, código, idea fuerza) `0B2A5E`, texto `FFFFFF`, código `E9F2FF`.
- Degradado de marca (solo vía imagen de fondo): cian `00B8E6` → navy `052C65`.
- Texto de cuerpo `5F6B7A`; pie `8A94A3`; texto secundario sobre degradado `DCEBFF`.
- Tarjeta blanca `FFFFFF` con borde `D9E1EE` (1 pt), esquinas ~0.08 in. Tarjeta de énfasis azul claro `E8F1FF` con borde `B9D3FF`.
- Semánticos (con moderación): verde `1F8A5F`, ámbar `B7791F` / `FDF3E0`, rojo `C74634` / `FBEAE8`, morado `6B4FA0`.
- Por nube: GCP azul DMC, AWS ámbar, Azure `0078D4`, OCI rojo.

### Esqueleto de cada lámina
- Fondo: `assets/bg_content.jpg`.
- Kicker (0.5, 0.28): MAYÚSCULAS, 10 pt, negrita, azul DMC `0165FE`, espaciado 1 (p. ej. "BLOQUE B · SQL INJECTION", "TALLER 2 · ROLES · 20 MIN").
- Título (0.5, 0.66, w 9.9): 26 pt negrita navy. Subtítulo (0.5, 1.2): 13 pt gris, en minúscula y con tono narrativo.
- Contenido entre y 1.7 y y 6.35 (sin invadir los puntos de la esquina inferior izquierda).
- Barra inferior (1.45, 6.55, 11.38 × 0.5, `0B2A5E`): "Idea clave:" / "Entregable:" / "Pregunta:" en cian `00EDFF` negrita + frase en blanco, 11.5 pt.
- Pie (1.45, 7.12): "DMC Institute · Sesión NN — <Título>" 8 pt; número de página a la derecha con 2 dígitos.
- Notas del docente en cada lámina: duración, qué preguntar, qué recalcar.

### Layouts reutilizables
- **Portada**: fondo `bg_cover.jpg`. Kicker temático 12 pt cian, "Sesión NN" 20 pt `DCEBFF`, título 38 pt blanco en 2 líneas, bajada 14.5 pt, "Docente: …" 14 pt negrita blanco, caja "IDEA FUERZA" semitransparente con borde cian; todo entre x 0.9 y 9.3.
- **Cierre "Gracias"**: fondo `bg_gradient.jpg`, "GRACIAS" centrado en cian 36 pt negrita.
- **Agenda**: mosaicos con círculo numerado de color, minutos arriba a la derecha, título y "→ resultado" en cursiva; 2 filas de 5 si hay pausa y talleres; 3 tarjetas de enfoque debajo.
- **Puente**: 3 tarjetas (✓ lo que ya dominan / ＋ lo que empieza hoy / → hacia dónde vamos) y una caja con la pregunta guía a 20 pt.
- **Divider de capítulo**: fondo `bg_gradient.jpg`; píldora "CAPÍTULO N" con borde y texto cian `00EDFF`, título 30 pt blanco, bajada 15 pt `DCEBFF`, línea cian "MINUTOS a–b · RESULTADO: …".
- **Tarjetas numeradas** (3-6 en fila o en grilla): círculo de color, título 11.5-12.5 pt, cuerpo 9.5-10.5 pt.
- **Antes/Después**: dos columnas, roja (`FBEAE8`) y menta, cada una con bloque de código oscuro y explicación.
- **Flujo/arquitectura**: cajas en fila con flechas azul DMC (`0165FE`); límites de confianza como líneas rojas punteadas con etiqueta.
- **Línea de tiempo**: línea horizontal, círculos numerados, hora en color y tarjeta por evento.
- **Taller**: pasos o fases (p. ej. BREAK → REFINE → EVIDENCE) + bloque de código + caja de evidencia; barra "Entregable:".
- **Tabla/matriz**: encabezado `14213D` con texto blanco, bordes `D9E1EE`, prioridades en rojo/ámbar.
- **ATLAS**: prompt en bloque de código a la izquierda y 5 tarjetas A-T-L-A-S a la derecha + "Generate → Critique → Refine".
- **Entregables + DoD**: árbol de carpetas en código y checklist con casillas menta.

## 4. Estructura típica (~25-28 láminas)

Portada → Agenda → Puente → Conflicto → Objetivos → [por bloque: Divider + 2-4 láminas de contenido] → Síntesis/matriz → Divider de talleres → 1 lámina por taller → ATLAS → Entregables + DoD → Rebobinar → Cierre.

Incluir en el contenido los minutos de la agenda del plan, los nombres exactos de los entregables (`docs/...`, `evidence/...`) y la conexión con la sesión siguiente.

## 5. Construcción

- Leer el SKILL.md de pptx y construir con **pptxgenjs**, con helpers: `base()` (fondo oficial con logo, kicker, título, subtítulo, pie, notas), `box()`, `circle()`, `arrow()`, `keybar()`, `code()`, `numCard()`, `divider()`.
- Usar `margin: 0` e `isTextBox: true` en los textos; colores hex sin `#`.
- Revisar comandos y hechos técnicos (sintaxis SQL/CLI, nombres de servicios cloud) antes de ponerlos en una lámina.
- Nombre del archivo: `DMC_Sesion_NN_<Tema_Corto>.pptx`.

## 6. QA (obligatorio)

1. `python scripts/office/validate.py deck.pptx`
2. Convertir a PDF con `scripts/office/soffice.py`, luego `pdftoppm -jpeg -r 70`, y revisar todas las láminas (en grillas de 6).
3. Errores típicos: títulos de tarjeta que ocupan dos líneas y pisan el cuerpo (bajar el cuerpo o acortar el texto), texto que se sale de la tarjeta, cajas que se solapan en los flujos, bajadas de divider que chocan con la línea de minutos, títulos que tocan el logo del fondo, contenido sobre los puntos de la esquina.
4. Corregir en el generador, volver a construir y a renderizar solo las láminas cambiadas.

Entregar el .pptx con una línea de contexto. Si alguna parte del plan no pudo leerse, decir qué supuesto se tomó.