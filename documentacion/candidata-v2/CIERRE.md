# Candidata v2 · Cierre: auditoría final, menú, Soporte e integración

Fecha: 2026-11-29/30. Rama: `integracion/airi-candidata-v2` (desde `c7355fa`). Rama oficial: `main` (predeterminada en
GitHub). Ninguna operación remota: sin push, PR ni despliegue.

## 1. Estado inicial comprobado

| Elemento | Estado |
|---|---|
| `Airi-candidata` (worktree) | `integracion/airi-candidata-v2` en `c7355fa`, limpia |
| `Airi-oficial` (worktree del mismo repositorio) | `fix/accesos-personales-airi-v0.7` en `223dd82`; cambios locales del propietario (`publico/wrangler.produccion.jsonc`, `revision_paola.diff`) que no se tocaron |
| `main` local / `origin/main` | `312ee0d` / `2f52b2e`; la candidata contiene ambos (0 commits de `main` fuera de la candidata) |
| PR abiertas | #17 (Brayan), #19 (Yair) y #21 (Paola): ya integradas en la candidata. **#20** (`fix/accesos-personales-airi-v0.7`, v0.7.4 de los códigos de acceso): **no** estaba en la candidata |
| #20 frente a la candidata | Se fusionan sin conflictos y no tocan ningún archivo en común (`git merge-tree`) |
| Otras ramas remotas con commits fuera de la candidata | Solo dos ramas de documentación antiguas (`docs/plan-publico-airi-v0.7`, `docs/planificacion-airi-v0.1-20261111`), que no forman parte de `main` |

## 2. Auditoría

Hechos comprobados (en el código o con pruebas) y, aparte, recomendaciones.

### Hechos comprobados

| Área | Hallazgo | Evidencia |
|---|---|---|
| Micrófono | Chrome hace el reconocimiento en un servidor y Firefox no lo ofrece (MDN, caniuse). AIRI desactiva «Hablar» con una explicación si no hay soporte, pide permiso explícito para el reconocimiento en línea y traduce cada error (`not-allowed`, `audio-capture`, `no-speech`, `network`) a un mensaje con solución | `interfaz/chat/microfono.js`; `e2e_microfono` 41/41 |
| Voz | Las voces se cargan de forma asíncrona y Chromium corta las frases largas (unos 15 s) sin emitir `end`. AIRI escucha `voiceschanged`, divide el texto en partes de hasta 180 caracteres y tiene un temporizador de respaldo | `interfaz/mascota/voz.js`; `e2e_voz_chat` 24/24 |
| Chat y privacidad | Las condiciones de Gemini para el nivel gratuito permiten usar las entradas para mejorar productos y que las lean personas revisoras. AIRI lo dice tal cual en el consentimiento y lo exige antes de enviar | `index.html` (consentimiento); `e2e_chat` 35/35 |
| Accesibilidad del menú | `aria-selected` solo se anuncia en pestañas, opciones o filas. En un botón de navegación lo correcto es `aria-current="page"` (MDN). El menú usaba solo `aria-selected` | **Corregido** (ver §4) |
| Tamaño táctil | WCAG 2.2, criterio 2.5.8 (AA): al menos 24 × 24 px. Lo comprueban las E2E; los controles nuevos miden 32 px | `e2e_cierre` |
| Ayuda | El heurístico «ayuda y documentación» (Nielsen Norman Group) pide ayuda fácil de encontrar, centrada en tareas, con pasos concretos y que no se imponga. AIRI no tenía una sección de ayuda: la ayuda estaba repartida entre la mascota y cada sección | **Añadida** la sección Soporte |
| Experiencias de usuarios | En aplicaciones de registro de acuarios, las quejas más repetidas son la falta de soporte y la pérdida de datos. En los foros de arrecife, los chatbots fallan sobre todo en cálculos de dosificación y planes de población | Soporte aclara que no hay un servicio de atención y que AIRI no guarda mediciones. El chat ya no se presenta como fuente de cálculos de AIRI |
| Estabilidad de las pruebas | Con otros procesos pesados en el equipo (emulador de Android, 537–627 MB libres), Chrome tardó más de 30 s en cargar la página, sin llegar ni a `DOMContentLoaded`. Con el mismo código y el equipo liberado, cargó en 0,3–2 s. Los fallos F16 («un clic esperó 30 s») y la falta de memoria de esta sesión encajan con esto | `sonda_carga` (5 de 5 cargas correctas tras liberar el equipo); véase §5 |

### Clasificación de mejoras

| Propuesta | Problema / beneficio | ¿Necesaria para presentar? | Riesgo | Trabajo | Decisión |
|---|---|---|---|---|---|
| Chat tras Inicio (propuesta del equipo) | El chat es la función más usada en una demostración; estaba al final | Sí (pedida) | Bajo: el código no depende del orden | Mínimo | **Hecha** |
| Soporte (propuesta del equipo) | No había ayuda reunida ni solución de problemas | Sí (pedida) | Bajo: sección nueva y aislada | Medio | **Hecha** |
| `aria-current="page"` en el menú | Los lectores de pantalla no anunciaban la sección actual | Recomendable | Muy bajo: se mantiene `aria-selected` para los estilos | 1 línea | **Hecha** |
| Encabezado fijo tapando títulos del índice | Encontrado por la prueba nueva en tableta y móvil | Imprescindible (defecto de lo nuevo) | Ninguno | 1 línea | **Corregido** |
| Integrar la PR #20 (v0.7.4) | Sin ella, `main` quedaría por detrás de la versión de los códigos que usa el piloto | Sí, para no retroceder | Bajo: sin archivos en común | Fusión | **Fusionada en la candidata** (commit propio) |
| Exportar `VERSION` desde la mascota | Soporte no puede mostrar su versión | No | Bajo | Pequeño | No ahora: Soporte la omite en lugar de inventarla |
| Sustituir `aria-selected` por `aria-current` en todo el menú | Semántica más limpia | No | Medio: estilos de Paola y 3 pruebas | Medio | No ahora |
| Prohibir expresamente al chat los cálculos de dosificación | Error frecuente de los chatbots según los foros | Recomendable | Cambia las instrucciones del chat, y no puede validarse sin peticiones reales a Gemini | Pequeño | No ahora (pendiente documentado) |
| Búsqueda dentro de Soporte | Útil con mucha documentación | No: hay un índice de 5 apartados | — | — | Descartada |
| Canal de contacto | — | No: no existe y no se inventa | — | — | Descartada |

## 3. Mejoras implementadas

- **Menú** (`interfaz/prototipo/index.html`): Inicio, **Chat con AIRI**, Parámetros del agua, Fichas de especies,
  Compatibilidad, Próximas versiones y **Soporte**. Es el mismo orden en la barra de escritorio y en el menú lateral de
  tableta y móvil. La sección activa lleva `aria-current="page"`, además del `aria-selected` que ya existía.
- **Soporte**:
  - Contenido (`index.html`): guía en 8 pasos con botones «Ir a…», 7 preguntas frecuentes, y solución de problemas
    del chat, el micrófono, la voz y la navegación. Los mensajes citados son los textos reales de la interfaz.
  - `interfaz/explicaciones/soporte.js`: genera «Capacidades y limitaciones» con `AIRICapacidades`, la misma fuente
    que usa la mascota, y muestra las versiones de cada módulo cargado. También registra el mensaje de la mascota
    con el mismo mecanismo que usa `chat.js`.
  - `soporte.css`: misma paleta que el «Resumen de tu acuario», en modo claro y oscuro.
  - No hay correos, teléfonos, enlaces externos ni servicios inventados.
- **Documentación**: `README.md` y la guía de Paola (`documentacion/GUIA_USO_INTERFAZ.md`) se actualizaron con las
  siete secciones, la sección 10 «Soporte» y dos datos que ya no eran ciertos: «seis fichas preliminares» (ahora son
  79) y «la compatibilidad todavía requiere pruebas en navegador».

## 4. Pruebas

Véase `PRUEBAS.md` (quinta revisión). Resumen: la E2E nueva `e2e_cierre.py` da **160/160** en 5 vistas, y las
unitarias, de integración y del Worker pasan. **La regresión E2E completa sobre el código final no pudo terminar**:
el sistema la detuvo por falta de memoria al empezar. El equipo tenía a la vez un emulador de Android y otros
procesos ajenos a AIRI.

## 5. F16 y F21

- **F16** (clic que esperó 30 s en `e2e_analisis`): no se reprodujo en 6 ejecuciones el 2026-11-28. El 2026-11-29,
  con el equipo cargado, se observó el mismo síntoma con más fuerza: la página no terminaba de cargar en 30 s. Con el
  equipo liberado, el mismo código cargó en 0,3–2 s. **Causa probable: falta de recursos del equipo durante la
  prueba.** No se ha demostrado y no se declara corregido.
- **F21** («movimiento reducido» en `e2e_voz_chat`): 0 fallos en 11 ejecuciones. Sin causa confirmada; no se declara
  corregido.

## 6. Decisión de integración

El 2026-11-29 no se integró porque la regresión E2E se había detenido por falta de memoria. El 2026-11-30, con el equipo liberado, la regresión completa pasó (12 suites, `PRUEBAS.md`, sexta revisión) y la candidata se integró en `main` con una fusión `--no-ff` (§7).

## Fuentes consultadas

- MDN, [Web Speech API](https://developer.mozilla.org/Web/API/Web_Speech_API) y [SpeechRecognition](https://developer.mozilla.org/docs/Web/API/SpeechRecognition); caniuse, [Speech Recognition API](https://caniuse.com/speech-recognition); Mozilla, [bug 1248897](https://bugzilla.mozilla.org/show_bug.cgi?id=1248897).
- MDN, [aria-current](https://developer.mozilla.org/docs/Web/Accessibility/ARIA/Attributes/aria-current) y [aria-selected](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-selected).
- W3C, [Understanding SC 2.5.8 Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html).
- Google, [Gemini API: Data logging and sharing](https://ai.google.dev/gemini-api/docs/logs-policy) y las [condiciones adicionales](https://ai.google.dev/gemini-api/terms-archive/terms_05_20_25) (versión archivada de mayo de 2025).
- Nielsen Norman Group, [Help and Documentation](https://www.nngroup.com/articles/help-and-documentation/) y [10 Usability Heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/).
- Voz en navegadores: [Readium, SpeechSynthesis in browsers and OSes](https://readium.org/speech/docs/WebSpeech.html); [phetsims/utterance-queue#60](https://github.com/phetsims/utterance-queue/issues/60) (corte a los 15 s en Chromium).
- Reseñas de aplicaciones de acuario (App Store): [Aquarimate](https://apps.apple.com/us/app/id587215055), [AquaticLog](https://apps.apple.com/us/app/aquaticlog/id583895470), [aquaPlanner](https://apps.apple.com/us/app/aquaplanner/id411731366).
- Experiencias de aficionados con chatbots: Reef2Reef, [Chat GPT Stocking recommendation](https://www.reef2reef.com/threads/chat-gpt-stocking-recommendation.1092892/post-13235305) y [TOS Question: ChatGPT](https://www.reef2reef.com/threads/tos-question-chatgpt.1088595/post-13159377) (anecdóticas, de finales de 2024).

Las reseñas y los foros son experiencias aisladas, no estudios. Se usaron para buscar problemas que AIRI pudiera
tener, no como prueba de que los tenga.

## 7. Integración en `main` (2026-11-30)

- Fusión `git merge --no-ff integracion/airi-candidata-v2` en `main` local: commit `93778ca`. Se hizo en el worktree
  `Airi-candidata`, porque `main` no estaba activa en ningún worktree. El worktree `Airi-oficial` (rama
  `fix/accesos-personales-airi-v0.7` y cambios locales del propietario) no se tocó.
- Comprobaciones: la candidata no tiene ningún commit fuera de `main` y los árboles son idénticos. `main` contiene
  `origin/main`, las ramas de José, Paola, Yair y Brayan, y la PR #20. El historial y la autoría se conservan.
- Pruebas sobre `main`:
  - Worker 77/77, mascota 43/43, integración 36/36, motor Node 11/11, compatibilidad 26/26, 79 fichas validadas,
    chat Python 32/32 y `tests` 8/8.
  - E2E: cierre 160/160, resumen 316/316, piloto 37/37 y chat 35/35.
- Ejecución: `node publico/preparar-estaticos.mjs` y `node publico/dev/servidor-dev.mjs` sirven AIRI en
  http://127.0.0.1:8787/ (`/api/estado`: versión 0.7.4). Se revisó en un navegador real en escritorio, tableta y
  móvil: menú en el nuevo orden, Soporte con sus 4 grupos de capacidades, chat del piloto pidiendo el código, sin
  errores de consola y sin desplazamiento horizontal.
- Sin push, PR ni despliegue. Al publicar `main`, GitHub marcaría como fusionadas las PR #17, #19, #20 y #21.

## 8. Galería de fichas y publicación (2026-12-01)

- **Galería y recorrido entre especies** (`fichas.js`/`fichas.css`, commit `2f123ec`): detalle en `CAMBIOS.md` y
  `PRUEBAS.md` (séptima revisión). La galería recorre las especies visibles, porque cada especie tiene una sola
  imagen (decisión del propietario).
- **Versión** `publico/version.mjs`: 0.8.0 (`803f9ed`).
- **Push:** `main` 2f52b2e → 803f9ed en GitHub, por avance directo. Con él, las PR #17, #19, #20 y #21 quedan
  incluidas en `main`.
- **Alojamiento verificado:**
  - El servicio que ejecuta AIRI completa es el **Cloudflare Worker `airi`** (`publico/worker.js` + recursos
    estáticos de `publico/dist` + Durable Object de cuotas).
  - No hay archivo `CNAME` ni dominio propio: el subdominio es el de Cloudflare, `airi.florescuamatzijoseantonio.workers.dev`.
  - GitHub Pages está activo en `antoniii28.github.io/Airi`, publicado desde la rama antigua
    `feature/motor-analisis-airi-v0.4`. Solo sirve archivos estáticos (sin Worker ni chat) y **se dejó como estaba**
    por decisión del propietario.
- **Secretos:** se comprobaron solo sus nombres (`GEMINI_API_KEY`, `TURNSTILE_SECRET`, `AIRI_CODIGOS`, `AIRI_SAL`).
  Ningún valor se mostró ni se versionó. La sitekey de Turnstile, que es pública, procede de la configuración local
  del propietario (`wrangler.produccion.jsonc`, sin versionar).
- **Despliegue:** se siguió el procedimiento de `PILOTO_v0.7.md`: pruebas del Worker 77/77, `--dry-run` correcto
  (la protección del paso `build` revisó la configuración) y `wrangler deploy`. Id. de versión de Cloudflare:
  `822e0bb4-373e-47c8-a7f6-431d5c848d01`.
- **Verificación del sitio publicado:**
  - `verificar-despliegue.mjs`: 20/22. Versión 0.8.0, archivos idénticos a `dist` local, sin secretos, cabeceras y
    rechazos correctos.
  - Las 2 restantes no son defectos de AIRI. Cloudflare redirige `/interfaz/prototipo/index.html` a
    `/interfaz/prototipo/` (307, comportamiento predeterminado de sus recursos estáticos) y el verificador no sigue
    redirecciones. Se comprobó a mano que la página final (200) es idéntica a la local y que su CSP coincide
    exactamente.
- **Chrome sobre el sitio publicado** (escritorio, tableta y móvil):
  - Menú de 7 secciones, 79 fichas, recorrido 3→4, galería 4→5 con la imagen cargada, Escape cierra solo la
    galería, Soporte con 4 grupos, y el chat del piloto activo pidiendo el código.
  - Sin desplazamiento horizontal. Capturas `publicado_*.jpg`.
  - Los avisos de consola y el 401 proceden del widget de Turnstile (sonda de Private Access Token), no de AIRI.
  - No se envió ninguna pregunta al chat ni se usó ningún código.
