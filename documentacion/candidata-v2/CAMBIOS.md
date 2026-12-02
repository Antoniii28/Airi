# Candidata v2 · Cambios por módulo y responsable

Base: `c07633a` (candidata v1.1). Rama: `integracion/airi-candidata-v2` (local, sin publicar). Todos los commits
llevan la línea `Co-Authored-By` del asistente. No se reescribió el historial ni se tocaron `main` ni las ramas
personales.

| Commit | Resumen |
|---|---|
| `a5e0e5a` | Chat: el 413 llega siempre al cliente |
| `9c4bddd` | Compatibilidad: 13 relaciones nuevas, primeras compatibilidades documentadas y una contradicción |
| `2f05a12` | Mascota y explicaciones: mensaje de Compatibilidad, estados nuevos, globo que no tapa controles, avisos de sección |
| `2c19d1d` | Pantalla de compatibilidad: selector de ejemplares, resultado desactualizado, ayuda, instrucciones, «Arriba» |
| `172c8f2` | Fichas: la imagen del tiburón bambú es una fotografía CC BY 2.0 |
| `a2dfaf3` | Chat: todos los rechazos previos descartan el cuerpo |
| `901dd34` | Chat: el servidor local sirve el módulo de compatibilidad; las E2E del chat navegan por el menú lateral |
| `cab5cfa` | Mascota: tocar a AIRI con el globo compacto lo expande; E2E de la mascota con el aviso pendiente |
| (último) | Documentación y evidencias de la v2 |

## José (motor, mascota, explicaciones, integración)

- `interfaz/mascota/mascota.js` (v0.3.0): mensaje `compatibilidad`; estados `ayuda`, `resultado`, `precaucion` y
  `conflicto`; globo compacto con «Ver mensaje completo»; aviso pendiente cuando ni compacto cabe; preferencia
  «Avisos de sección» (`airi.mascota.avisos`). Lo que pide la persona se abre completo.
- `interfaz/mascota/mascota.css`: estilos de lo anterior; contraste del botón pulsado (4,18 → 7,32:1).
- `interfaz/mascota/voz.js`: matiz de voz para los cuatro estados nuevos.
- `interfaz/mascota/integracion-prototipo.js`: escucha `airi:compatibilidad`; el aviso de sección solo se abre la
  primera vez o si los avisos están activados.
- `interfaz/explicaciones/airi-explicaciones.js` (v1.1.0): `mensajeMascota` y `mensajeMascotaError`.
- `interfaz/explicaciones/explicaciones.css`: selector de ejemplares, aviso de desactualizado, ayuda e instrucciones.
- Pruebas: `mascota.test.js` (5 pestañas), `explicaciones.test.js` (+2, sobre los 3081 pares) y la E2E nueva
  `integracion/pruebas/e2e_candidata_v2.py` (347 comprobaciones).

## Paola (interfaz) · adaptaciones de integración

Se conservaron su diseño, su navegación, el modo oscuro y la estructura de la pantalla. Los estilos nuevos están
en el CSS de José, no en su bloque.

- `interfaz/prototipo/compatibilidad.js`:
  - **Por qué:** A2, A4 y A6. La cantidad era un campo «×» sin etiqueta visible; el resultado quedaba obsoleto sin
    aviso; la mascota no conocía el resultado.
  - **Qué:** lista numerada con «Número de ejemplares», − / +, campo editable (1–20) y «Quitar» con texto; firma de
    la entrada evaluada y aviso de resultado desactualizado; evento `airi:compatibilidad` (también ante errores y
    ejemplos); dos ejemplos reales nuevos (r06, r07). No contiene reglas biológicas: todo sale del evaluador.
- `interfaz/prototipo/index.html`:
  - **Por qué:** M4, A5 y M3.
  - **Qué:** ayuda rápida opcional en «Antes de comparar»; una línea de instrucciones en Agua y Especies (se
    conserva su advertencia); rótulo «Arriba» en la burbuja de «Volver arriba».

## Yair (compatibilidad)

- `compatibilidad/herramientas/generar_ejemplos.js` y `compatibilidad/pruebas/compatibilidad.test.js`:
  - **Por qué:** el par «payaso + camarón limpiador», que usaban como ejemplo de «sin evidencia», ahora tiene
    evidencia.
  - **Qué:** r01 usa «payaso + pez fuego» (misma intención); la prueba comprueba además que «payaso + limpiador» es
    compatible y cita su fuente. Ejemplos nuevos r06 y r07. **El evaluador no cambia.**
- Regenerados: `compatibilidad/ejemplos/*`.

## Brayan (fichas)

- `especies/datos/catalogo_inicial.json`: 13 relaciones en `lysmata_amboinensis`, `lysmata_wurdemanni` y
  `nassarius_sp`; 2 fuentes nuevas; procedencia de la imagen de `chiloscyllium_punctatum` corregida (la imagen no
  cambia). **El diseño de las fichas no cambia.**
- Regenerados con su herramienta: `especies/fichas/*.md` (3 con cambios reales) e
  `interfaz/prototipo/fichas/airi-fichas-datos.js`.

## Chat (servidor local)

- `chat/servidor.py`: `_rechazar()` lee y descarta el cuerpo (hasta 1 MiB) en todos los rechazos previos.
- `chat/pruebas/test_servidor.py`: 2 pruebas de regresión que fallan sin la corrección.
- `chat/servidor.py`: sirve también los dos archivos de compatibilidad que carga la interfaz (y nada más de esa
  carpeta). Prueba nueva.
- `interfaz/chat/pruebas/`: ayudante `navegacion.py` para el menú lateral; `e2e_microfono.py` sin la condición
  obsoleta sobre el texto de Inicio.

## Pruebas adaptadas por un cambio de comportamiento intencionado (no para aparentar)

- `interfaz/mascota/pruebas/e2e_mascota.py`: acepta «globo visible» **o** «aviso pendiente», y además exige que el
  texto correcto llegue a la región `aria-live`. Es el comportamiento pedido para no tapar controles.
- `interfaz/mascota/pruebas/mascota.test.js`: 5 pestañas en lugar de 4.
- `compatibilidad/pruebas/compatibilidad.test.js`: el par «sin evidencia» ahora tiene evidencia (véase Yair).

## Segunda revisión: coherencia de mensajes sobre capacidades

Véase `CAPACIDADES_Y_DIAGNOSTICO.md`, parte 1.

- **José**: `interfaz/explicaciones/airi-capacidades.js` (nuevo, la única lista de capacidades); `ayuda.js` y
  `mascota.js` generan sus textos a partir de ella; nueva acción «Explícame la compatibilidad». Se eliminó la
  sobrescritura de textos de `analisis-prototipo.js`. Lo que pide la persona se muestra completo. Se corrigió la
  etiqueta del avatar al quitar el aviso pendiente.
- **Paola** (adaptación): `index.html` carga `airi-capacidades.js` y la tarjeta «Especies» de Inicio deja de decir
  «Seis fichas iniciales».
- **Chat** (`chat/servidor.py` y `publico/gemini.js`, idénticos): una frase nueva que delega la compatibilidad en el
  módulo de AIRI, igual que el agua en el motor. Afecta a lo que respondería el piloto **si se desplegara**; no se
  ha desplegado nada.
- **Pruebas**: `integracion/pruebas/capacidades.test.js` (nueva, 7). En `voz.test.js` y `mascota.test.js` se
  sustituyeron las expectativas que exigían textos falsos («no evalúo…», «seis fichas»…) por la verdad actual, que
  es más exigente. E2E v2: +9 comprobaciones del menú real.

## Tercera iteración: resumen integral (autorizada el 2026-11-23)

Véase `CAPACIDADES_Y_DIAGNOSTICO.md`, parte 3.

- **José**:
  - `interfaz/explicaciones/airi-resumen.js` (nuevo): `AIRIResumen.resumir`, que agrupa sin evaluar.
  - `interfaz/explicaciones/resumen-prototipo.js` (nuevo): la tarjeta «Resumen de tu acuario» en Inicio y
    `window.airiResumen` para la mascota.
  - `explicaciones.css`: estilos de la tarjeta en ambos temas.
  - `airi-explicaciones.js` (1.2.0): devuelve `comparaciones`.
  - `airi-capacidades.js` (1.1.0): el resumen pasa a «disponible».
  - `analisis-prototipo.js`: guarda lo validado, `desactualizado()` y el evento `airi:analisis-limpio`.
  - Mascota: acción «Resúmeme mi acuario» (`ayuda.js`, `interaccion.js`) y aviso único en Inicio
    (`integracion-prototipo.js`).
- **Paola** (adaptación): `interfaz/prototipo/compatibilidad.js`.
  - **Por qué:** el resumen necesita la última comparación propia y saber si sigue vigente aunque después se
    consulte un ejemplo, que borra la firma de la pantalla.
  - **Qué:** se guarda la salida del evaluador tal cual, con su firma, y se expone `window.airiCompat.ultima()`. No
    cambia nada de lo que muestra ni de cómo evalúa.
- **Paola** (adaptación): `index.html` carga los dos archivos nuevos después de `compatibilidad.js`.
- **Pruebas**:
  - `integracion/pruebas/resumen.test.js` (nueva, 7 pruebas de propiedades sobre los 3081 pares y los informes del
    motor).
  - `integracion/pruebas/e2e_resumen.py` (nueva, 316 comprobaciones en 5 vistas).
  - Adaptadas por un cambio intencionado: `voz.test.js` (la lista de acciones incluye «Resúmeme mi acuario», más una
    prueba nueva de cuándo aparece) y `capacidades.test.js` (ya no exige «Todavía no hay un resumen conjunto», que
    ahora sería falso).

## Cuarta revisión: batería completa (2026-11-28)

Sin cambios en el código de AIRI. Un único cambio en una prueba:

- `interfaz/chat/pruebas/e2e_voz_chat.py` (prueba de la voz del chat, v0.6): `preguntar` espera a que el chat termine
  de responder (`aria-busy="false"`) antes de la espera fija. **Por qué:** la prueba suponía que la respuesta llegaba
  en menos de 600 ms y falló una vez con poca memoria libre (F22). No cambia ninguna comprobación, y se verificó que
  sigue fallando si AIRI lee con la lectura desactivada. Detalle en `PRUEBAS.md`.

## Cierre (2026-11-29/30)

- `interfaz/prototipo/index.html` (interfaz de Paola, adaptada): «Chat con AIRI» pasa a estar justo después de
  «Inicio» (propuesta del equipo), se añade «Soporte» al final y la sección activa lleva además `aria-current="page"`.
  Los botones, estilos y `aria-selected` existentes se conservan.
- Nuevo: `interfaz/explicaciones/soporte.js` y `soporte.css` (José). La sección Soporte reutiliza `AIRICapacidades`
  para las capacidades y los componentes `.airi-nivel` para las preguntas.
- `documentacion/GUIA_USO_INTERFAZ.md` (guía de Paola, adaptada): siete secciones en el nuevo orden, sección 10
  «Soporte» y dos correcciones de datos que ya no eran ciertos («seis fichas preliminares» → 79 fichas; la
  compatibilidad ya está probada en navegador).
- PR #20 (`fix/accesos-personales-airi-v0.7`, códigos de acceso v0.7.4) fusionada en la candidata con un commit de
  fusión, sin conflictos y conservando sus tres commits. **Por qué:** sin ella, `main` quedaría por detrás de la
  versión que usa el piloto.
- Detalle y auditoría: `CIERRE.md`.

## Galería de fichas (2026-12-01)

- `interfaz/prototipo/fichas/fichas.js` y `fichas.css` (módulo de Brayan, adaptado; petición del equipo):
  - La imagen de la ficha abre una galería: «Imagen i de n», flechas, ← →, recorrido circular y cierre con ×, Escape
    o clic fuera. Recorre las imágenes de las especies visibles en el orden del catálogo, porque cada especie tiene una
    sola imagen (decisión del propietario).
  - Recorrido entre especies dentro de la ficha: anterior y siguiente, «Especie i de n», ← → (no se interceptan en
    campos de texto ni con modificadores) y anuncio para lectores de pantalla.
  - Al cerrar, el foco vuelve a la tarjeta de la especie vista. Se conservan la estructura del diálogo, el crédito de
    la imagen, las notas y la búsqueda.
- `publico/version.mjs`: 0.7.4 → **0.8.0** (interfaz integrada).
- Nueva prueba: `integracion/pruebas/e2e_galeria.py`.

## Sin cambios

Motor (Python y JS), Worker del piloto (`publico/`), secretos, controles de acceso, restricciones de edad y región,
`publico/wrangler.produccion.jsonc`. `publico/dist` se regenera y no se versiona.

## Demostración como usuario nuevo (2026-12-02)

- `airi-explicaciones.js` (José): «¿Qué puedo hacer ahora?» ya no queda vacío cuando todo lo evaluado está en rango.
  El aviso de compatibilidad solo menciona los datos del acuario si se usaron.
- `compatibilidad.js` e `index.html` (interfaz de Paola, adaptada):
  - El buscador ignora las tildes.
  - El botón desactivado se ve desactivado y el estado dice qué falta.
  - La ayuda del escenario corresponde a la opción elegida.
  - Título y pie pasan a v0.8.
- `resumen-prototipo.js` (José): «los datos del agua» (antes «de el agua»).
- `e2e_microfono.py`: la expectativa de versión pasa a v0.8. Es un cambio intencionado de la versión visible, no un
  fallo oculto.
- Observaciones para el equipo, sin cambios de reglas científicas:
  - «Mi acuario» da «Faltan datos» mientras la salinidad no se pueda comparar.
  - Un ballesta agresivo de 50 cm con un payaso de 11 cm sale «Precaución», porque el módulo reserva «Incompatible»
    para conflictos documentados.
