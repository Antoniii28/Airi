# Candidata v2 · Auditoría y línea base

Rama `integracion/airi-candidata-v2`, creada desde `c07633a` (candidata v1.1 completa). Fecha: 2026-11-22.
La auditoría se hizo antes de cambiar nada, con la misma versión que se entregó para revisar en la v1.1. Las mediciones
de navegador usan Chrome sin interfaz (Playwright) sobre `interfaz/prototipo/index.html`.

## 1. Línea base (antes de cambiar nada)

| Suite | Resultado |
|---|---|
| Motor Python / Node | 84/84 · 11/11 |
| Mascota (Node) | 42/42 |
| Compatibilidad de Yair | 26/26 |
| Integración + explicaciones | 20/20 |
| Fichas de Brayan (`--comprobar`) | 79 validadas |
| Worker del piloto | 57/57 |
| `tests` (servidor y control de uso) | 8/8 |
| Chat (Python) | 29/29, pero **intermitente** en Windows (véase F5) |
| E2E candidata v1 / explicaciones v1.1 | 319/319 · 255/255 |

Datos de compatibilidad en los 3081 pares del catálogo: **0 compatibles**, 29 incompatibles, 1829 precaución,
1223 sin datos y 36 con contradicción. Había 13 relaciones verificadas en 9 fichas y 346 afirmaciones de convivencia en
texto (sin efecto en el evaluador). 37 especies dependen solo de LiveAquaria.

Rendimiento medido: carga 483 ms, montón JS 10 MB, 1804 nodos DOM, ningún error de consola, ningún recurso externo.

## 2. Matriz de hallazgos

Gravedad: **alta** = resultado engañoso o función principal rota; **media** = dificulta el uso o la accesibilidad;
**baja** = refinamiento. «Propio» marca los defectos que introduje durante el desarrollo de la v2 y que detectaron las
pruebas nuevas antes de entregar. Se registran igualmente.

| # | Problema | Evidencia | Gravedad | Módulo (responsable) | Solución | Prueba |
|---|---|---|---|---|---|---|
| F1 | Al entrar en Compatibilidad la mascota repetía el saludo de Inicio («…comparo tus mediciones…») | Sonda: `mascota_por_seccion.compatibilidad` = texto de Inicio; `MENSAJES_PESTANA` no tenía la clave | alta | mascota (José) | Mensaje propio, estado `ayuda`; solo se abre la primera vez | `mascota.test.js` (5 pestañas); E2E v2 «A3» ×5 vistas |
| F2 | Tras comparar, la mascota no reaccionaba al resultado | Sonda: `mascota_tras_comparar` = saludo | alta | pantalla de compatibilidad (Paola) + mascota (José) | `airi:compatibilidad` con un mensaje que `AIRIExplicaciones.mensajeMascota` deriva de la explicación ya calculada (sin reevaluar) | `explicaciones.test.js`: 3081 pares + 20 con acuario; E2E v2: el texto de la mascota coincide con el recalculado en la página |
| F3 | El resultado seguía visible y sin marcar tras quitar una especie (resultado obsoleto) | Sonda: `marcado_como_desactualizado: false` | alta | pantalla de compatibilidad (Paola) | Firma de la entrada evaluada; aviso «Resultado desactualizado» al cambiar selección, cantidades, escenario o datos del acuario; se retira si se vuelve a lo evaluado | E2E v2 «A6» (cantidad, quitar, escenario, ejemplo no marcado) |
| F4 | En móvil, el globo tapaba el selector de escenario | Sonda 390 px: tapa `h3` y `select#compat-escenario` | media | mascota (José) | Globo compacto (2 líneas + «Ver mensaje completo»); si ni así cabe, no se abre: aviso pendiente (punto naranja) y texto por `aria-live` | E2E v2 «M2»: ningún control con el centro bajo el globo, en todas las vistas |
| F5 | Prueba del chat intermitente en Windows | Reproducción: 3/30 (64 KB) y 4/30 (1 MiB) `ConnectionAbortedError` en vez del 413 | alta (proceso: ocultaba fallos reales) | chat (servidor) | `a5e0e5a`: el 413 lee y descarta el cuerpo antes de responder | `test_413_llega_siempre…`: sin la corrección 3/3 fallos, con ella OK |
| F5b | La misma causa afectaba a 403/404/411/415/421 | Regresión: 1 de 5 ejecuciones falló en `test_origenes_ajenos_y_null_rechazados` | alta (proceso) | chat (servidor) | `a2dfaf3`: un único `_rechazar()` para todos los rechazos previos | `test_todos_los_rechazos_previos…`: sin la corrección 3/3 fallos, con ella 5/5; suite 31/31 en 5 repeticiones |
| F6 | Ningún par era «compatible»: sin evidencia positiva registrada | 0 de 3081 pares | alta (científica) | datos (Brayan) | 13 relaciones nuevas con cita literal, incluida una contradicción documentada; véase `COMPATIBILIDAD_CIENTIFICA.md` | `integracion.test.js` (todo compatible tiene relación positiva con fuente); prueba de Yair adaptada |
| F7 | Imagen del tiburón bambú rotulada «generada con IA», pero es una fotografía CC BY 2.0 sin crédito | El JPEG incrusta «File source: …/File:Bamboo_Shark.jpg»; Commons: foto de Steve Childs, CC BY 2.0, 4000×3000 (local 800×600, misma proporción y escena) | media (licencia y transparencia) | datos (Brayan) | Se corrige solo la procedencia (autor, licencia, URL, nota). La imagen no cambia | E2E v2 «B4»; las otras 79 imágenes no contienen rastros de procedencia externa |
| F8 | Botón de la mascota «pulsado» con contraste 4,18:1 | E2E v1 al activar «Avisos de sección» | media (WCAG 1.4.3) | mascota (José) | Fondo `#075a8f`: 7,32:1 | E2E candidata v1 (contraste) 319/319 |
| F9 | Al bajar hasta el resultado, el propio desplazamiento cerraba el globo recién abierto | E2E v2: globo cerrado tras comparar | media | integración (José) | La mascota habla cuando la posición deja de cambiar (máx. 2,5 s) | E2E v2 |
| F10 | (propio) Botones − / + encogidos a 20 px en móvil | E2E v2: `[20.125, 36, …]` | media (WCAG 2.5.8) | estilos (José) | `flex: none; min-width: 36px` | E2E v2 «≥ 24 px» |
| F11 | (propio) Foco de − / + solo con el contorno de 1 px del navegador | E2E v2 con tabulador | media (WCAG 2.4.7) | estilos (José) | Contorno naranja de 3 px como el resto | E2E v2 «foco visible» |
| F12 | (propio) Los números de la lista ordenada no se veían | Captura | baja | estilos (José) | Contador CSS | Captura `resultado_desactualizado_*` |
| F13 | «Parámetros del agua» no decía qué hacer | Revisión visual | baja (A5) | pantalla (Paola) | Instrucción breve, igual que en Compatibilidad y Especies | Captura |
| F14 | «Volver arriba» junto al pez parecía una burbuja decorativa | Captura v1 | baja (M3) | pantalla (Paola, adaptado por José en v1) | Rótulo visible «Arriba» bajo la burbuja (sin cambiar la idea) | E2E v2 «M3» |
| F15 | El pie dice «AIRI v0.6» | Pie de página | baja | pantalla (Paola) | **No cambiado**: lo comprueba la prueba del micrófono y numerar la versión es una decisión del equipo | `PENDIENTES.md` |
| F16 | Prueba de análisis del agua: un clic esperó 30 s una vez | 1 vez en la primera ejecución; véase `PRUEBAS.md` | baja (intermitente) | prueba E2E (José) | Sin cambio de código (no reproducible en la sonda); se mide con 3 repeticiones | `PRUEBAS.md` |
| F17 | Con el servidor local del chat (`python chat/servidor.py`), la pantalla de compatibilidad no cargaba su módulo: 404 en JSON y script bloqueado | `e2e_voz_chat`: «Refused to execute script … MIME type ('application/json')». Existía **desde la v1** | alta | chat (servidor) | Se sirven solo los dos archivos que publica `preparar-estaticos.mjs` | `test_sirve_solo_los_dos_archivos…` (200 con tipo JavaScript; el resto de `compatibilidad/` da 404) |
| F18 | Las 4 E2E del chat no estaban en las baterías de la v1 ni de la v1.1 y fallaban al navegar (sección dentro del menú lateral cerrado) | Clic que espera 30 s en `[data-tab="chat"]` | media (cobertura: así pasó inadvertido F17) | pruebas del chat | Ayudante `navegacion.py`; las 4 entran en la batería | chat 35/35, micrófono 41/41, pensando 17/17, voz 24/24 |
| F19 | `e2e_microfono` buscaba la versión del motor en el texto de Inicio, que Paola reescribió | Falla igual sobre `c07633a` (v1.1) | baja (prueba obsoleta) | prueba del chat | Se retira solo esa condición; se mantienen las de pie, título y chat | 41/41 |
| F20 | (propio) Con el globo compacto, tocar a AIRI lo cerraba en vez de mostrar el mensaje completo | `e2e_mascota`: «los controles funcionan con teclado» | media | mascota (José) | Tocar a AIRI con el globo compacto lo expande | `e2e_mascota` 76/76 |
| F21 | `e2e_voz_chat`, «movimiento reducido: indica que habla»: falló 1 de 3 veces en la v2 (0 de 1 en la v1.1) | Aislado pasa; la prueba espera 150 ms tras pulsar «Escuchar» | baja (intermitente) | prueba de voz | Sin cambio: no se pudo atribuir con seguridad a la v2. 2026-11-28: 0 fallos en 11 ejecuciones | `PENDIENTES.md` |
| F22 | `e2e_voz_chat`, «con la lectura desactivada no habla»: falló 1 de 6 veces el 2026-11-28 | La prueba esperaba 600 ms fijos a la respuesta; con 685 MB libres tardó más. Sonda: 117–339 ms y nunca habla con la lectura desactivada | baja (prueba) | prueba de voz | `preguntar` espera a `aria-busy="false"`; las comprobaciones no cambian. 5/5 después, y sigue fallando si AIRI lee con la lectura desactivada | `PRUEBAS.md` (cuarta revisión) |

### Verificados sin defecto

- Foco visible: 41 de 41 controles al recorrerlos con el tabulador. El primer análisis automático marcó 12 por error,
  porque llamaba a `focus()` por programa, lo que no activa `:focus-visible`.
- Ningún objetivo táctil menor de 24 px antes de la v2, en 390 px.
- Sin desplazamiento horizontal a 683 px (zoom 200 %) ni a 320 px (zoom 400 %) en Agua, Especies y Compatibilidad.
- Ningún error de consola ni petición externa en las vistas probadas.

## 3. Memoria (el servidor de vista previa se cerró por falta de memoria en la v1.1)

| Medición | Valor |
|---|---|
| RAM del equipo | 7,6 GB; libre en reposo: 0,7–1,2 GB |
| Mayores consumidores sin AIRI | Compresión de memoria ≈ 860 MB, `claude` ×13 ≈ 445 MB–1,1 GB, `svchost` ×100 ≈ 440 MB–1 GB, Chrome del usuario ≈ 370 MB–1,4 GB, OneDrive ≈ 330 MB, CapCut ≈ 265 MB |
| Servidor de vista previa (`servidor-dev.mjs`) | 38 MB en reposo; 42 MB tras 80 peticiones |
| Pico durante la E2E v2 | Chrome sin interfaz ≈ 1 GB + Playwright (Node) ≈ 106 MB; memoria libre mínima del equipo: **0,43 GB** |
| Procesos AIRI que quedan tras las pruebas | ninguno |

**Conclusión:** AIRI no tiene una fuga de memoria demostrada; el servidor usa unos 40 MB. El cierre ocurrió con el
equipo casi sin memoria libre. Las pruebas de navegador, que suman alrededor de 1,1 GB durante unos minutos, más
el resto de programas abiertos, pueden agotarla. Recomendación: no ejecutar la batería E2E mientras se usa la
vista previa; para revisar, cerrar programas pesados (CapCut, pestañas del navegador).

## 4. Limitaciones de la auditoría

- No se probó con lectores de pantalla reales (NVDA, VoiceOver). Se comprobaron roles, nombres y regiones `aria-live`.
- No se probaron navegadores distintos de Chrome.
- LiveAquaria respondió HTTP 429 y no se intentó eludir el bloqueo. Sus afirmaciones siguen pendientes de verificar.
