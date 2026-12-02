# Candidata v2 · Pruebas

Ejecutadas el 2026-11-22 sobre el código final de la rama (`cab5cfa` + documentación), en Windows 11 con Chrome
estable (Playwright). `<ruta>` = `C:/Program Files/Google/Chrome/Application/chrome.exe`.

## Unitarias, integración y generadores

| Suite | Comando | Resultado |
|---|---|---|
| Motor (Python) | `python -m unittest discover -s motor/pruebas` | **84/84** |
| Motor (Node, paridad) | `node --test interfaz/motor/pruebas/motor.test.js` | **11/11** |
| Chat (Node) | `node --test interfaz/chat/pruebas/habla.test.js interfaz/chat/pruebas/markdown.test.js` | **16/16** |
| Mascota (Node) | `node --test interfaz/mascota/pruebas/*.test.js` | **42/42** (expectativas de capacidades actualizadas) |
| Compatibilidad de Yair | `node --test compatibilidad/pruebas/compatibilidad.test.js` | **26/26** |
| Ejemplos al día | `node compatibilidad/herramientas/generar_ejemplos.js --comprobar` | correcto |
| Fichas de Brayan al día | `python especies/herramientas/generar_fichas.py --comprobar` | **79 validadas** |
| Integración + explicaciones + capacidades | `node --test integracion/pruebas/integracion.test.js integracion/pruebas/explicaciones.test.js integracion/pruebas/capacidades.test.js` | **29/29** (antes 20) |
| Worker del piloto | `cd publico && node --test` | **57/57** |
| Servidor y control de uso | `python -m unittest discover -s tests` | **8/8** |
| Servidor del chat | `python -m unittest discover -s chat/pruebas` | **32/32** (antes 29); 31/31 en 5 repeticiones seguidas antes de añadir la prueba nº 32 |

## Navegador (E2E)

| Prueba | Comando | Resultado final |
|---|---|---|
| **Uso real de la v2 (nueva)** | `python integracion/pruebas/e2e_candidata_v2.py --chrome <ruta>` | **356/356** (5 vistas: escritorio claro y oscuro, tableta, móvil claro y oscuro) |
| Uso real de la v1 | `python integracion/pruebas/e2e_candidata.py --chrome <ruta> --capturas <carpeta> --informe <archivo>` | **319/319** |
| Explicaciones v1.1 | `python integracion/pruebas/e2e_explicaciones.py --chrome <ruta> --evidencias <carpeta>` | **255/255** |
| Análisis del agua | `python interfaz/motor/pruebas/e2e_analisis.py --chrome <ruta>` | **60/60** en 6 de 7 ejecuciones (véase abajo) |
| Mascota | `python interfaz/mascota/pruebas/e2e_mascota.py --chrome <ruta>` | **76/76** |
| Piloto con la CSP de producción | `python publico/pruebas/e2e_piloto.py --chrome <ruta>` | **37/37** |
| Chat (Gemini simulado) | `python interfaz/chat/pruebas/e2e_chat.py --chrome <ruta>` | **35/35** (nueva en la batería) |
| Micrófono (simulado) | `python interfaz/chat/pruebas/e2e_microfono.py --chrome <ruta>` | **41/41** (nueva en la batería) |
| «Pensando» | `python interfaz/chat/pruebas/e2e_pensando.py --chrome <ruta>` | **17/17** (nueva en la batería) |
| Voz del chat (simulada) | `python interfaz/chat/pruebas/e2e_voz_chat.py --chrome <ruta>` | **24/24** en 3 de 4 ejecuciones (véase abajo) |

Ninguna prueba usa códigos personales reales ni el servicio público de chat: Gemini, la voz, el micrófono, Turnstile
y Cloudflare están simulados. Ninguna hizo peticiones externas.

### Qué comprueba la E2E de la v2

Coherencia (en cada caso se recalcula en la página `AIRICompatibilidad.evaluar → explicarCompatibilidad →
mensajeMascota` con la misma entrada):

- La pantalla muestra el estado del evaluador y la mascota dice exactamente el mensaje derivado de él, en 6 casos:
  compatible documentado, precaución, incompatible, información insuficiente, contradicción entre fuentes, y datos
  no válidos o error recuperable.
- La cantidad llega al evaluador («Cantidad: 2» en el detalle).
- El mensaje llega a la región `aria-live` y el globo nunca deja el centro de un control debajo.

Uso:

- Mensaje de entrada en Compatibilidad, sin repetirse al volver.
- − / + con ratón y teclado, límites 1 y 20, número escrito, foco tras quitar una especie y tras un error.
- Resultado desactualizado (cantidad, quitar especie, escenario) y aviso retirado al volver a lo evaluado.
- Globo compacto, «Ver mensaje completo» y aviso pendiente.
- «Avisos de sección» (se guarda y se respeta).
- «Volver arriba» (rótulo, sin solaparse con AIRI, lleva al inicio).
- Ayuda rápida y ficha del tiburón bambú con su crédito.

Accesibilidad: contraste WCAG AA de toda la sección en ambos temas, foco visible con el tabulador, objetivos de al
menos 24 px y ningún desplazamiento horizontal.

## Fallos intermitentes (no ocultos)

| Prueba | Ejecuciones | Observación |
|---|---|---|
| `e2e_analisis.py` | 1 fallo en 7 (clic que esperó 30 s a «Validar entradas») | No se reprodujo en una sonda; las otras 6 dieron 60/60 |
| `e2e_voz_chat.py`, «movimiento reducido: indica que habla» | 1 fallo en 4 en la v2; 0 de 1 en la v1.1 | Pasa aislado; la prueba espera 150 ms tras pulsar «Escuchar» |
| Chat (Python) | Antes de la v2: ~1 de 5 | **Causa encontrada y corregida** (cuerpo sin leer al rechazar); 0 fallos después |

## Defectos que encontraron las pruebas durante el desarrollo

Están registrados en `AUDITORIA.md` (F8–F12, F17–F21). Las pruebas que se adaptaron lo hicieron por un cambio de
comportamiento intencionado y documentado (`CAMBIOS.md`), nunca para ocultar un fallo.

## Evidencias

`evidencias/`: 37 capturas JPEG (3,0 MB) y `resultados_e2e_v2.json` con las 356 comprobaciones. Los nombres siguen
el patrón `caso_vista_tema.jpg`.

## Segunda revisión (coherencia de mensajes)

Tras los cambios de capacidades se repitió todo:

| Grupo | Resultado |
|---|---|
| Unitarias | Motor 84, Node 124 (incluye 7 de capacidades), fichas 79, `tests` 8, chat 32 y Worker 57 (incluye la paridad de las instrucciones) |
| E2E | v2 356/356, candidata v1 319/319, explicaciones 255/255, análisis 60/60, mascota 76/76, piloto 37/37, chat 35/35, micrófono 41/41, pensando 17/17 y voz 24/24 |

Dos defectos que encontraron las pruebas durante la revisión:

- La respuesta pedida a «¿Qué puedes hacer?» salía compacta (E2E v2).
- El saludo de Inicio había perdido la advertencia «no observo un acuario real ni hago diagnósticos»
  (`e2e_analisis`). Se recuperó en el saludo; la prueba no se tocó.

## Tercera revisión: resumen integral (2026-11-23)

Sobre el código del resumen integral, antes del commit.

### Unitarias (todas ejecutadas)

| Suite | Resultado |
|---|---|
| Motor (Python) | 84/84 |
| Motor (Node) | 11/11 |
| Chat (Node) | 16/16 |
| Mascota (Node) | **43/43** (antes 42; prueba nueva: cuándo aparece «Resúmeme mi acuario») |
| Compatibilidad de Yair | 26/26; ejemplos al día |
| Fichas de Brayan | 79 validadas |
| Integración + explicaciones + capacidades + **resumen** | **36/36** (antes 29; `resumen.test.js` añade 7, una de ellas sobre los 3081 pares reales) |
| `tests` | 8/8 |
| Chat (Python) | 32/32 |
| Worker del piloto | 57/57 |

**Comprobación de que las pruebas del resumen detectan errores**: se introdujeron a mano tres defectos en
`airi-resumen.js` y se restauró el original después de cada uno.

| Defecto introducido | Pruebas que fallaron |
|---|---|
| «Sin datos» clasificado como «verificado» | 3 |
| Perder los pasos del agua | 5 |
| Perder los datos que faltan | 3 |

El último no se detectaba al principio; se añadió esa propiedad a la prueba.

### Navegador

| Prueba | Resultado |
|---|---|
| **Resumen integral (nueva)** `python integracion/pruebas/e2e_resumen.py --chrome <ruta>` | **316/316** en 5 vistas |
| Uso real de la v2 | 356/356 |
| Uso real de la v1 | 319/319 |
| Explicaciones v1.1 | 255/255 |
| Análisis, mascota, piloto, chat, micrófono, «pensando» y voz | **No terminaron**: el sistema detuvo la batería por falta de memoria durante `e2e_analisis.py`. No se relanzó sin tu permiso. La última ejecución completa de estas pruebas es la de la segunda revisión (antes del resumen) |

Los dos fallos que encontró la E2E nueva se corrigieron en el código, sin tocar lo que comprueba la prueba:

- **La tarjeta desaparecía al cambiar de sección.** Era un `<section>`, y el prototipo oculta todos los `<section>`
  de `<main>`. Ahora es un `<div role="region">`.
- **«Ver N paso(s) más» medía 21 px de alto.** Ahora mide al menos 32 px.

Se corrigió además el método de una comprobación. La del foco visible usaba `focus()` por script, que tras un clic
no activa `:focus-visible`; ahora usa el tabulador real. El foco ya era visible.

Evidencias: 13 capturas `resumen_*.jpg` y `resultados_e2e_resumen.json` en `evidencias/`.


## Cuarta revisión: batería completa y fallos intermitentes (2026-11-28)

Sobre `32d2921` (resumen integral), sin cambios en el código de AIRI. Las E2E se ejecutaron **de una en una**: antes de
cada una se midió la memoria libre (mínimo exigido: 450 MB) y después se cerraron los navegadores automatizados que
quedaran abiertos. La memoria libre antes de cada prueba estuvo entre 685 MB y 1478 MB; ninguna se detuvo.

### Las siete E2E que no terminaron en la tercera revisión

| Prueba | Resultado |
|---|---|
| Análisis del agua | **60/60** |
| Mascota | **76/76** |
| Piloto con la CSP de producción | **37/37** |
| Chat (Gemini simulado) | **35/35** |
| Micrófono (simulado) | **41/41** |
| «Pensando» | **17/17** |
| Voz del chat (simulada) | **24/24** |

### Fallos intermitentes

| Prueba | Ejecuciones hoy | Conclusión |
|---|---|---|
| `e2e_analisis.py` (F16, clic que esperó 30 s) | 6 de 6 con 60/60 | No se reprodujo. En total, 1 fallo en 13 ejecuciones desde que se registró. Sin causa identificada; se mantiene en `PENDIENTES.md` |
| `e2e_voz_chat.py`, «movimiento reducido» (F21) | 0 fallos en 11 | No se reprodujo |
| `e2e_voz_chat.py`, «con la lectura desactivada no habla» (**F22, nuevo**) | 1 fallo en 6 antes de la corrección; 5 de 5 después | **Causa encontrada: la prueba**, no AIRI. Véase abajo |

**F22.** La prueba enviaba la pregunta y esperaba 600 ms fijos antes de comprobar que había un botón «Escuchar». En la
ejecución que falló había 685 MB libres, el mínimo de toda la batería. Una sonda aparte midió el tiempo real hasta que
aparece «Escuchar»: entre 117 y 339 ms en 12 intentos, y en ninguno habló AIRI con la lectura desactivada. Con el
equipo sin memoria, la respuesta simulada puede tardar más de 600 ms y el botón aún no existe.

Corrección (`interfaz/chat/pruebas/e2e_voz_chat.py`, función `preguntar`): espera a que el chat termine de responder
(`#airi-chat-log` con `aria-busy="false"`, que el chat pone en el mismo envío) y después la misma espera de antes.
**No se cambió ninguna comprobación.**

Para confirmar que la prueba sigue detectando el defecto real, se hizo que AIRI leyera las respuestas aunque la
lectura estuviera desactivada (`voz-chat.js`): la prueba falló en 2 comprobaciones («con la lectura desactivada no
habla» y «al desactivar la lectura, las respuestas ya no se leen»). Después se restauró el original.

### Revisión integral (repetida hoy)

| Prueba | Resultado |
|---|---|
| Resumen integral, en escritorio, tableta y móvil (claro y oscuro) | **316/316** |
| Uso real de la v2 (5 vistas) | **356/356** |
| Uso real de la v1 | **319/319** |
| Explicaciones v1.1 | **255/255** |

### Unitarias (repetidas hoy)

Motor 84/84, motor Node 11/11, chat Node 16/16, mascota 43/43, compatibilidad 26/26 con los ejemplos al día,
79 fichas validadas, integración (con el resumen) 36/36, `tests` 8/8, chat Python 32/32 y Worker 57/57.

Las capturas de la v2 en `evidencias/` se regeneraron con esta ejecución. Las de la v1 y la v1.1 también se
regeneran al ejecutar sus pruebas, pero se restauraron: son la evidencia de esas versiones.

### Incidencias del proceso (corregidas, registradas por transparencia)

- Un script auxiliar de una sesión anterior, que estaba en la carpeta temporal y se llamaba `html.py`, se ejecutó por
  error al lanzar la sonda desde esa carpeta: Python lo cargó en lugar del módulo estándar `html`. El script duplicó
  dos líneas `<script>` del resumen en `interfaz/prototipo/index.html`. Se detectó con `git status`, se restauró el
  archivo y se apartaron los scripts viejos. Ninguna de las pruebas de la tabla se ejecutó con el archivo duplicado.
- El primer intento de comprobar la prueba de voz con un defecto introducido usó una ruta relativa que se resolvió
  en otra copia local del proyecto (`Airi-oficial`). Esa copia tuvo modificada una línea de `voz-chat.js` durante
  unos minutos. Se restauró con `git checkout` y su estado volvió a ser el original (solo los cambios locales del
  propietario). No afectó a esta rama, y la comprobación se repitió con rutas absolutas.

## Quinta revisión: cierre (menú, Soporte y PR #20), 2026-11-29/30

### Ejecutadas sobre el código final (`f793484`: cierre + PR #20 fusionada)

| Suite | Resultado |
|---|---|
| **Cierre (nueva)** `python integracion/pruebas/e2e_cierre.py --chrome <ruta>` | **160/160** en 5 vistas (escritorio claro y oscuro, tableta, móvil claro y oscuro). Se ejecutó antes de fusionar la PR #20, que no toca la interfaz |
| Worker del piloto + accesos de la PR #20 | **77/77** (antes 57; la PR #20 añade 20) |
| Motor Python 84/84 · motor Node 11/11 · chat Node 16/16 · mascota 43/43 | correctas |
| Compatibilidad 26/26 y ejemplos al día · fichas 79 validadas | correctas |
| Integración, explicaciones, capacidades y resumen | 36/36 |
| `tests` 8/8 · chat Python 32/32 | correctas |

La E2E del cierre encontró un defecto en lo nuevo: en tableta y móvil, el encabezado fijo (98–114 px) tapaba los
títulos al usar el índice de Soporte. Se corrigió el margen de desplazamiento y la prueba no se cambió.

### No ejecutadas sobre el código final

La regresión E2E completa (resumen, v2, v1, explicaciones, análisis, mascota, piloto, chat, micrófono, «pensando» y
voz) se lanzó una vez, de una en una, y **el sistema la detuvo por falta de memoria durante la primera prueba**. El
equipo tenía a la vez un emulador de Android y otros procesos ajenos a AIRI. No se relanzó sin autorización. Su
última ejecución completa es la de la cuarta revisión (`c7355fa`), anterior al menú y a Soporte.

Las capturas que esa ejecución interrumpida llegó a regenerar se restauraron. Las nuevas `cierre_*.jpg` y
`resultados_e2e_cierre.json` proceden de la ejecución que dio 160/160.

### Decisión

**No se integró en `main`.** El criterio era integrar solo con las pruebas satisfactorias, y la regresión E2E no se ha
podido ejecutar sobre el código final. No hay ningún defecto conocido, pero el cambio del menú y la nueva sección
afectan a toda la navegación, que es justo lo que comprueban esas pruebas. Las dos ramas quedan intactas:

- `main` sin cambios (`312ee0d`).
- `integracion/airi-candidata-v2` con el cierre y la PR #20 (`f793484` y la documentación posterior).

Para integrar falta solo esto: con memoria suficiente (sin el emulador; al menos ~1 GB libre), ejecutar las 11 E2E de
una en una y, si pasan, fusionar la candidata en `main` con `--no-ff` y repetir las pruebas críticas sobre `main`.

## Sexta revisión: regresión completa sobre el código final (2026-11-30)

Sobre `fc406fc` (cierre + PR #20). Con el emulador ya cerrado, cada suite se ejecutó sola y en primer plano. Antes de
cada una se comprobó que hubiera al menos 600 MB libres y después se cerraron los navegadores automatizados. La
memoria libre antes de cada suite estuvo entre 819 MB y 2019 MB; ninguna se detuvo.

| Suite | Resultado |
|---|---|
| Cierre (menú y Soporte) | **160/160** |
| Resumen integral | **316/316** |
| Uso real de la v2 | **356/356** |
| Uso real de la v1 | **319/319** |
| Explicaciones v1.1 | **255/255** |
| Análisis del agua | **60/60** |
| Mascota | **76/76** |
| Piloto con la CSP de producción | **37/37** |
| Chat | **35/35** |
| Micrófono | **41/41** |
| «Pensando» | **17/17** |
| Voz del chat | **24/24** |

Sin fallos intermitentes en esta ejecución: F16 y F21 no aparecieron. Siguen sin declararse corregidos (véase
`CIERRE.md`, §5). Las capturas de la v2 se regeneraron con esta ejecución y las de la v1 y la v1.1 se restauraron.

### Decisión final

**Se cumplen los criterios de integración**: regresión completa correcta, unitarias correctas (Worker con accesos
77/77) y ningún defecto conocido abierto. La candidata se integra en `main` mediante una fusión `--no-ff`, que
conserva todos los commits de los integrantes. Los resultados de las pruebas críticas sobre `main` se registran en
`CIERRE.md` después de la fusión.

## Séptima revisión: galería de fichas (2026-12-01, sobre `main`)

| Suite | Resultado |
|---|---|
| **Galería y recorrido (nueva)** `python integracion/pruebas/e2e_galeria.py --chrome <ruta>` | **172/172** en 5 vistas (escritorio claro y oscuro, tableta, móvil claro y oscuro). En escritorio recorre las 79 imágenes, en orden y con su especie, y comprueba que todas cargan |
| Fichas de Brayan | 79 validadas |
| Unitarias Node (mascota, integración, capacidades, resumen, explicaciones) | 79/79 |
| Worker (con la versión 0.8.0) | 77/77 |
| E2E: v1 319/319 · v2 356/356 · cierre 160/160 · resumen 316/316 · explicaciones 255/255 · mascota 76/76 · piloto 37/37 · análisis 60/60 · chat 35/35 · micrófono 41/41 · pensando 17/17 · voz 24/24 | todas correctas |

**Comprobación de que la prueba nueva detecta errores.** Se introdujeron dos defectos en `fichas.js` y se restauró el
original después de cada uno:

- Sin recorrido circular: la ficha falla al abrirse y la prueba se detiene en las primeras comprobaciones.
- Con la galería abierta, las flechas cambian de especie: fallan las comprobaciones «→ cambia de imagen y no de
  especie», las circulares y el recorrido completo, en todas las vistas.

Evidencias: `galeria_*.jpg` y `resultados_e2e_galeria.json` en `evidencias/`.

## Octava revisión: demostración como usuario nuevo (2026-12-02)

Recorrido en Chrome sobre el sitio publicado, sin usar el chat: agua en orden, con alerta y con un dato inválido;
fichas y galería; compatibilidad compatible, con precaución, incompatible y con «Mi acuario»; resumen integral,
mascota, resultado desactualizado, Próximas versiones, Soporte y modo claro. Se encontraron 7 defectos de interfaz
(detalle en `CAMBIOS.md`) y se corrigieron en `3bdb947`.

| Suite | Resultado |
|---|---|
| **Demostración (nueva)** `python integracion/pruebas/e2e_demo.py --chrome <ruta>` | **24/24** (escritorio claro y móvil oscuro); falla con el código anterior |
| Explicaciones (unitarias, con 3 nuevas) | 39/39; las nuevas fallan con el código anterior |
| Mascota (unitarias) | 43/43 |
| E2E: explicaciones 255/255 · resumen 316/316 · micrófono 41/41 · v2 356/356 · análisis 60/60 · cierre 160/160 · galería 172/172 · v1 319/319 · piloto 37/37 | todas correctas |

El primer lote de las cinco últimas se detuvo por falta de memoria. Se repitió, de una en una y en primer plano,
cuando el propietario liberó memoria.
