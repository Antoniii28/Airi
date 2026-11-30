# AIRI · Versión candidata v1 — Registro de cambios (22-11-2026)

Rama local `integracion/airi-candidata-v1` (sin publicar), creada desde `main` (`2f52b2e`). El trabajo de cada integrante
entra mediante **fusiones** que conservan sus commits y autoría. Los cambios de integración son commits aparte, de José,
cada uno con causa, módulo afectado y prueba.

## 1. Trabajo integrado (sin reescribir su historia)

| Integrante | Rama y commit | Qué aporta |
|---|---|---|
| Brayan | `equipo/brayan-fichas-especies` `05120b3` (5 commits) | Catálogo v0.8: 79 especies, 263 fuentes, imágenes, fichas Markdown, contrato, componente de fichas (tarjetas, búsqueda y ventana de detalle) |
| Yair | `equipo/yair-compatibilidad` `28b5b85` (5 commits) | Evaluador de compatibilidad v0.3.0, contrato, ejemplos ficticios y reales, 26 pruebas |
| Paola | `equipo/paola-interfaz-documentacion` `3fae552` (47 commits) | Diseño general, menú lateral, modo claro/oscuro, inicio con pecera, pantalla de compatibilidad, «volver arriba», guía de uso |
| José | `main` (motor v0.4.1 + `condicionesMedidas`) y los commits de integración de abajo | Motor, contratos, integración, pruebas |

## 2. Conflictos resueltos

| Archivo | Conflicto | Resolución | Motivo |
|---|---|---|---|
| `interfaz/prototipo/index.html` (3 bloques) | Estilos; lista preliminar de 6 especies de Paola; galería de fotos de Wikimedia de Paola | Se conservan los estilos de ambos; se retiran la lista y la galería; quedan las fichas de Brayan | Decisión de diseño acordada (se conserva el componente de Brayan). La galería enlazaba fotos sin autor ni licencia, bloqueadas por la CSP del piloto. `compatibilidad.js` de Paola ya toma las especies del catálogo completo |

## 3. Cambios de integración (José), en orden

| Commit | Módulo (propietario) | Causa | Cambio mínimo | Prueba |
|---|---|---|---|---|
| `6c70989` | Fichas (Brayan) | `--comprobar` fallaba siempre en Windows (huella sobre bytes CRLF); `--help` regeneraba archivos | Huella sobre el contenido con LF; argumentos desconocidos → ayuda y código 2 | `--comprobar` → 79 validadas |
| `23219d5` | Compatibilidad (Yair) | Comparación byte a byte: 11 ejemplos «desactualizados» en Windows | Comparación con LF; genera `ejemplos/airi-compat-ejemplos.js` (los mismos JSON, cargables con `<script>`) y lo comprueba | 26/26; `--comprobar` correcto |
| `61e63ce` | Interfaz (Paola) y piloto (José) | La pantalla de compatibilidad dependía de ramas remotas de GitHub y no podía ejecutar el módulo | Módulo, catálogo (`AIRIFichasDatos`) y ejemplos locales; mensajes de error sin «conexión a internet»; el sitio del piloto publica solo esos 2 archivos | E2E del piloto 37/37 |
| `6984e6a` | Pruebas E2E (José) | Las 3 E2E abortaban con el menú lateral; el arnés de la mascota no copiaba fichas ni compatibilidad; «payaso» ya encuentra 4 especies | Navegación como una persona (abre el menú); copia completa; búsqueda «ocellaris»; servidores detenidos aunque la prueba aborte | 57/57 · 76/76 · 37/37 |
| `d4f600e` | Datos de fichas (Brayan) con el esquema de Yair | No existía ninguna relación de convivencia estructurada | 7 relaciones verificadas literalmente en su fuente (ver `COMPATIBILIDAD_CIENTIFICA.md`) | integración 12/12; Yair 26/26 |
| `933841a` | Interfaz (Paola) | «Volver arriba» flotaba sobre las tarjetas; texto ilegible en modo oscuro | Burbuja junto al pez con reacción breve; alternativa sin mascota; colores del modo oscuro | Uso real 319/319 |
| `7dafd72` | Piloto (José) | 3 pruebas del Worker copiaban el proyecto sin `compatibilidad/` (regresión de `61e63ce`) | Las copias incluyen la carpeta | 57/57 |
| `a835388` | Fichas (Brayan), interfaz (Paola) y motor (José) | «Notas y fuentes» no listaba fuentes; 7 textos con contraste < 4,5:1 en uno u otro tema | Lista «Fuentes:» enlazada en la misma sección; solo colores | Uso real 319/319 |
| `a951361` | Integración (José) | Faltaban pruebas de los contratos entre módulos y de uso real | `integracion/pruebas/` (12 pruebas Node + recorrido en navegador) | — |

## 4. Mejora visual: «volver arriba» con la mascota (para tu decisión)

**Antes (Paola):** botón circular flotante a 155 px del borde derecho, a la altura de las tarjetas.
**Ahora:**
- Con la mascota visible: **burbuja** a la izquierda del pez (que mira hacia el centro), a media altura del avatar, con dos burbujitas. No tapa al pez ni su globo de mensajes.
- Al pulsarla: la página sube con suavidad y el pez da un **impulso breve hacia arriba** (0,9 s). El foco pasa al logotipo.
- Sin mascota: botón en la esquina, por encima de «Mostrar AIRI».
- Con movimiento reducido (del sistema o «Reducir animaciones»): sin animaciones y subida inmediata.
- Teclado (Enter o Espacio) y tamaño táctil de 46 px. La lógica de Paola (cuándo aparece y no mostrarlo en «Próximas versiones») no cambia.

Para revertirlo basta con quitar del bloque «Versión candidata v1» de `index.html` el punto 2 de los estilos y las funciones `colocar`/`mascotaVisible` del script.

## 5. Ajustes de color (accesibilidad)

| Elemento | Tema | Antes | Después |
|---|---|---|---|
| Título de tarjeta (fichas) | oscuro | 1,19:1 | ≥ 4,5:1 (`#eef6fc`) |
| Nombre científico y grupo (fichas) | oscuro | 2,04:1 | `#bccfdf` |
| Enlaces en la ventana de ficha (fondo claro) | oscuro | 1,71:1 | `#076caa` |
| Notas y contexto del motor | oscuro | 2,04 y 2,20:1 | `#c3d2df` |
| Aviso de evidencia contradictoria | oscuro | 1,07:1 | fondo `#4a2326`, texto `#ffd9d6` |
| Estado de voz y aviso del micrófono (chat) | oscuro | 1,56 y 2,40:1 | corregido |
| Botón principal y pestaña activa | ambos | 4,18:1 (ya en `main`) | `#0873b0` (≈ 5,1:1) |
| Números de paso del motor | ambos | 4,18 y 4,37:1 | `#0873b0` / `#4f6f82` |

La estructura, los espaciados y el diseño del componente de fichas de Brayan no cambian.
